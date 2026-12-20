using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;

internal static class Program
{
    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool UnregisterHotKey(IntPtr hWnd, int id);

    [DllImport("user32.dll")]
    private static extern int GetMessage(out MSG lpMsg, IntPtr hWnd, uint wMsgFilterMin, uint wMsgFilterMax);

    [DllImport("user32.dll")]
    private static extern bool PostThreadMessage(uint idThread, uint Msg, UIntPtr wParam, IntPtr lParam);

    [DllImport("kernel32.dll")]
    private static extern uint GetCurrentThreadId();

    [DllImport("user32.dll")]
    private static extern bool EnumWindows(EnumWindowsProc callback, IntPtr lParam);

    private delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

    [DllImport("user32.dll")]
    private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint processId);

    [DllImport("user32.dll")]
    private static extern bool IsWindowVisible(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern bool IsIconic(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern bool ShowWindow(IntPtr hWnd, int command);

    [DllImport("user32.dll")]
    private static extern bool SetForegroundWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern bool BringWindowToTop(IntPtr hWnd);

    [DllImport("user32.dll")]
    private static extern IntPtr GetForegroundWindow();

    [DllImport("user32.dll")]
    private static extern bool AttachThreadInput(uint attachThread, uint attachToThread, bool attach);

    [DllImport("user32.dll")]
    private static extern bool SetWindowPos(IntPtr hWnd, IntPtr insertAfter, int x, int y, int width, int height, uint flags);

    [DllImport("user32.dll")]
    private static extern void SwitchToThisWindow(IntPtr hWnd, bool altTab);

    [DllImport("user32.dll")]
    private static extern bool SetProcessDPIAware();

    [StructLayout(LayoutKind.Sequential)]
    private struct MSG
    {
        public IntPtr hwnd;
        public uint message;
        public UIntPtr wParam;
        public IntPtr lParam;
        public uint time;
        public int ptX;
        public int ptY;
    }

    private const uint WM_HOTKEY = 0x0312;
    private const uint WM_QUIT = 0x0012;
    private const uint MOD_NOREPEAT = 0x4000;

    private static StreamWriter writer;
    private static uint mainThreadId;
    private static int windowOwnerPid;

    private static int Main(string[] args)
    {
        writer = new StreamWriter(Console.OpenStandardOutput(), new UTF8Encoding(false));
        writer.AutoFlush = true;
        try
        {
            try { SetProcessDPIAware(); } catch { }

            if (args.Length == 1 && args[0] == "--capture")
            {
                try
                {
                    writer.WriteLine("image/png");
                    writer.WriteLine("png");
                    using (Bitmap bitmap = CaptureBitmap())
                    using (MemoryStream stream = new MemoryStream())
                    {
                        bitmap.Save(stream, ImageFormat.Png);
                        writer.WriteLine(Convert.ToBase64String(stream.GetBuffer(), 0, (int)stream.Length));
                    }
                    return 0;
                }
                catch (Exception error)
                {
                    Console.Error.WriteLine(error.Message);
                    return 1;
                }
            }

            if (args.Length < 6)
            {
                writer.WriteLine("error missing arguments");
                return 2;
            }

            int parentPid;
            int ownerPid;
            uint mod1;
            uint vk1;
            uint mod2;
            uint vk2;
            if (!int.TryParse(args[0], out parentPid) || parentPid <= 0 || !int.TryParse(args[1], out ownerPid)
                || !uint.TryParse(args[2], out mod1) || !uint.TryParse(args[3], out vk1)
                || !uint.TryParse(args[4], out mod2) || !uint.TryParse(args[5], out vk2))
            {
                writer.WriteLine("error invalid arguments");
                return 2;
            }
            windowOwnerPid = ownerPid;

            mainThreadId = GetCurrentThreadId();

            if (!RegisterHotKey(IntPtr.Zero, 1, mod1 | MOD_NOREPEAT, vk1))
            {
                writer.WriteLine("error region " + Marshal.GetLastWin32Error());
                return 2;
            }

            if (!RegisterHotKey(IntPtr.Zero, 2, mod2 | MOD_NOREPEAT, vk2))
            {
                int error = Marshal.GetLastWin32Error();
                UnregisterHotKey(IntPtr.Zero, 1);
                writer.WriteLine("error fullscreen " + error);
                return 2;
            }

            writer.WriteLine("ready");
            StartParentWatch(parentPid);

            MSG message;
            while (true)
            {
                int result = GetMessage(out message, IntPtr.Zero, 0, 0);
                if (result <= 0) break;
                if (message.message != WM_HOTKEY) continue;

                ulong id = message.wParam.ToUInt64();
                if (id == 1) CaptureAndFocus("region");
                else if (id == 2) CaptureAndFocus("fullscreen");
            }

            UnregisterHotKey(IntPtr.Zero, 1);
            UnregisterHotKey(IntPtr.Zero, 2);
            return 0;
        }
        catch (Exception error)
        {
            try
            {
                writer.WriteLine("error " + error.Message.Replace('\r', ' ').Replace('\n', ' '));
            }
            catch
            {
            }
            return 1;
        }
    }

    private static void StartParentWatch(int parentPid)
    {
        Thread watcher = new Thread(delegate()
        {
            try
            {
                Process parent = Process.GetProcessById(parentPid);
                parent.WaitForExit();
            }
            catch
            {
            }

            try
            {
                PostThreadMessage(mainThreadId, WM_QUIT, UIntPtr.Zero, IntPtr.Zero);
            }
            catch
            {
            }
        });
        watcher.IsBackground = true;
        watcher.Start();
    }

    private static void CaptureAndFocus(string mode)
    {
        try
        {
            using (Bitmap bitmap = CaptureBitmap())
            {
                // The screen is already in memory, so expose DSH at once and
                // finish PNG encoding while the window is appearing.
                FocusDshWindow();

                using (MemoryStream stream = new MemoryStream())
                {
                    bitmap.Save(stream, ImageFormat.Png);
                    string data = Convert.ToBase64String(stream.GetBuffer(), 0, (int)stream.Length);
                    writer.Write("shot " + mode + " " + data + "\n");
                }
            }
        }
        catch (Exception error)
        {
            try
            {
                writer.WriteLine("shot-error " + mode + " " + error.Message.Replace('\r', ' ').Replace('\n', ' '));
            }
            catch
            {
            }
        }
    }

    private static Bitmap CaptureBitmap()
    {
        Rectangle bounds = SystemInformation.VirtualScreen;
        if (bounds.Width <= 0 || bounds.Height <= 0)
            throw new InvalidOperationException("The screen bounds are unavailable.");
        Bitmap bitmap = new Bitmap(bounds.Width, bounds.Height);
        try
        {
            using (Graphics graphics = Graphics.FromImage(bitmap))
            {
                graphics.CopyFromScreen(bounds.Location, Point.Empty, bounds.Size);
            }
            return bitmap;
        }
        catch
        {
            bitmap.Dispose();
            throw;
        }
    }

    private static IntPtr FindDshWindow()
    {
        IntPtr found = IntPtr.Zero;
        if (windowOwnerPid > 0)
        {
            EnumWindows(delegate(IntPtr hWnd, IntPtr lParam)
            {
                if (!IsWindowVisible(hWnd)) return true;
                uint processId;
                GetWindowThreadProcessId(hWnd, out processId);
                if (processId != (uint)windowOwnerPid) return true;
                found = hWnd;
                return false;
            }, IntPtr.Zero);
        }
        return found;
    }

    private static bool FocusDshWindow()
    {
        IntPtr target = FindDshWindow();
        if (target == IntPtr.Zero) return false;
        ShowWindow(target, IsIconic(target) ? 9 : 5);
        SetForegroundWindow(target);
        BringWindowToTop(target);
        if (GetForegroundWindow() != target)
        {
            IntPtr foreground = GetForegroundWindow();
            uint ignoredPid = 0;
            uint foregroundThread = foreground == IntPtr.Zero ? 0 : GetWindowThreadProcessId(foreground, out ignoredPid);
            uint currentThread = GetCurrentThreadId();
            bool attached = foregroundThread != 0 && foregroundThread != currentThread
                && AttachThreadInput(foregroundThread, currentThread, true);
            SetWindowPos(target, IntPtr.Zero, 0, 0, 0, 0, 0x0001 | 0x0002 | 0x0040);
            BringWindowToTop(target);
            SetForegroundWindow(target);
            SwitchToThisWindow(target, true);
            if (attached) AttachThreadInput(foregroundThread, currentThread, false);
        }
        return GetForegroundWindow() == target;
    }
}
