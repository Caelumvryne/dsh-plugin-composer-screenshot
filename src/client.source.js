window.__ModuleLoader__.load({
  id: '@dsh-local/screenshot-8475ee16-d6df-4475-ba95-dc5047b3578b',
  factory(require) {
    'use strict';

    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useRef, useState } = React;

    const NS = 'screenshot-8475ee16';
    const ROUTE = '/api/screenshot-8475ee16/capture';
    const GLOBAL_CONFIG_ROUTE = '/api/screenshot-8475ee16/global-hotkeys';
    const GLOBAL_STREAM_ROUTE = '/api/screenshot-8475ee16/global-stream';
    const SHOT_ROUTE = '/api/screenshot-8475ee16/shot';
    const NOTICE_VISIBLE_MS = 6000;
    const MIN_REGION_PX = 6;
    const MODE_REGION = 'region';
    const MODE_FULLSCREEN = 'fullscreen';
    const TARGET_GLOBAL_REGION = 'globalRegion';
    const TARGET_GLOBAL_FULLSCREEN = 'globalFullscreen';
    const SHORTCUT_STORAGE_KEY = 'dsh.screenshot-8475ee16.shortcuts.v1';
    const SHORTCUT_EVENT = 'dsh-screenshot-8475ee16-shortcuts';
    const GLOBAL_STORAGE_KEY = 'dsh.screenshot-8475ee16.global-shortcuts.v1';
    const GLOBAL_EVENT = 'dsh-screenshot-8475ee16-global-shortcuts';
    const IS_MAC = /mac|iphone|ipad/i.test(navigator.platform || '');
    const GLOBAL_SHORTCUTS_SUPPORTED = /win/i.test(navigator.platform || '');
    const IS_DSH_DESKTOP = typeof window.dshDesktop !== 'undefined' || document.documentElement.dataset.platform !== undefined;
    const MODIFIER_CODES = new Set([
      'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'ShiftLeft', 'ShiftRight', 'MetaLeft', 'MetaRight',
    ]);
    const RESERVED_PRIMARY = new Set(['KeyC', 'KeyV', 'KeyX', 'KeyZ', 'KeyY', 'KeyQ', 'KeyH']);
    const DEFAULT_SHORTCUTS = {
      region: { code: 'KeyS', ctrl: true, alt: false, shift: false, meta: false },
      fullscreen: { code: 'KeyD', ctrl: true, alt: false, shift: false, meta: false },
    };
    const DEFAULT_GLOBAL_SHORTCUTS = {
      region: { code: 'KeyS', ctrl: true, alt: true, shift: false, meta: false },
      fullscreen: { code: 'KeyD', ctrl: true, alt: true, shift: false, meta: false },
    };
    const GLOBAL_SUPPORTED_CODES = new Set([
      'Space', 'Tab', 'Enter', 'Backspace', 'Insert', 'Delete', 'Home', 'End', 'PageUp', 'PageDown',
      'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown',
    ]);
    for (let index = 0; index < 26; index += 1) GLOBAL_SUPPORTED_CODES.add(`Key${String.fromCharCode(65 + index)}`);
    for (let index = 0; index < 10; index += 1) GLOBAL_SUPPORTED_CODES.add(`Digit${index}`);
    for (let index = 1; index <= 24; index += 1) GLOBAL_SUPPORTED_CODES.add(`F${index}`);
    const SHORTCUT_ERROR_KEYS = {
      modifier: 'O',
      reserved: 'P',
      duplicate: 'Q',
      invalid: 'R',
      unsupportedKey: 'S',
    };
    const CLASS = {
      anchor: '_d0',
      button: '_d1',
      status: '_d2',
      spinner: '_d3',
      srOnly: '_d4',
      toast: '_d5',
      toastIcon: '_d6',
      toastText: '_d7',
      menu: '_d8',
      menuLabel: '_d9',
      menuItem: '_da',
      menuIcon: '_db',
      menuText: '_dc',
      menuTitle: '_dd',
      menuTitleRow: '_de',
      menuKeys: '_df',
      menuDetail: '_dg',
      menuDivider: '_dh',
      regionOverlay: '_di',
      regionStage: '_dj',
      regionImage: '_dk',
      regionDimmer: '_dl',
      regionSelection: '_dm',
      regionBar: '_dn',
      regionHint: '_do',
      regionCancel: '_dp',
      dragDock: '_dq',
      dragChip: '_dr',
      dragThumb: '_ds',
      dragLabel: '_dt',
      shortcutModal: '_du',
      shortcutDialog: '_dv',
      shortcutTitle: '_dw',
      shortcutIntro: '_dx',
      shortcutRow: '_dy',
      shortcutAction: '_dz',
      shortcutKey: '_d10',
      shortcutNote: '_d11',
      shortcutSection: '_d12',
      shortcutToggle: '_d13',
      shortcutError: '_d14',
      shortcutActions: '_d15',
      shortcutSecondary: '_d16',
      shortcutPrimary: '_d17',
    };

    const zh = {
      a: '截图：选择方式',
      b: '选择截图方式',
      c: '选取区域',
      d: '立即截屏，再拖动选择',
      e: '全屏',
      f: '立即截取整个桌面',
      g: '正在截图…',
      h: '正在选取…',
      i: '正在发送消息，暂时无法添加截图',
      j: '当前 DSH 版本无法把截图加入输入框',
      k: '输入框正忙，截图未添加，请稍后重试',
      l: '没有截取到画面，请重试',
      m: '未找到系统截图程序，无法截图',
      n: '当前系统暂不支持截图',
      forbidden: '只有本机 DSH 所有者可以截图',
      o: '截图失败：{message}',
      p: '截图失败，请重试',
      q: '无法生成选区截图：{message}',
      r: '图片编码失败',
      s: '选取截图区域',
      t: '按住鼠标拖动选择区域，松开完成',
      u: '取消',
      v: '选区太小，请拖动选择更大区域',
      w: '消息发送中，截图已取消',
      x: '正在截取屏幕',
      y: '请拖动鼠标选择要发送的区域；按 Esc 取消',
      z: '截图已添加到输入框',
      A: '所选区域已添加到输入框',
      B: '截图已取消',
      C: '可拖出的截图',
      D: '拖出文件',
      E: '将截图 {name} 拖到其他应用',
      F: '自定义快捷键…',
      G: '自定义快捷键',
      H: '点击按键框后按新组合键；Esc 取消。',
      I: '选取区域截图',
      J: '全屏截图',
      K: '请按下新快捷键…',
      L: '完成',
      M: '恢复默认',
      N: '快捷键在 DSH 内可用，不影响普通打字；Ctrl+Z/X/C/V/A/Y 不允许设为截图键。',
      O: '至少需要 Ctrl、Alt 或 Win/Cmd。',
      P: '该组合用于编辑，请换一个。',
      Q: '该组合已用于另一个功能。',
      R: '无法识别该按键。',
      S: '全局键仅支持字母、数字、F1–F24 和常用导航键。',
      T: '全局键注册失败，可能被其他程序占用。',
      U: '系统全局快捷键（DSH 在后台时）',
      V: '启用系统全局快捷键',
      W: '全局 · 选取区域截图',
      X: '全局 · 全屏截图',
      Y: 'DSH 在后台也能触发；选区模式先截屏再弹出选区。停用插件后失效。',
    };

    const en = {
      a: 'Screenshot: choose a mode',
      b: 'Choose a screenshot mode',
      c: 'Select region',
      d: 'Capture now, then drag to select',
      e: 'Full screen',
      f: 'Capture the whole desktop now',
      g: 'Capturing…',
      h: 'Selecting…',
      i: 'A message is being sent; a screenshot cannot be added right now',
      j: 'This DSH version cannot add the screenshot to the composer',
      k: 'The composer is busy, so the screenshot was not added. Try again shortly',
      l: 'The screen capture was empty. Try again',
      m: 'No system screen capture tool was found',
      n: 'Screenshots are not supported on this operating system',
      forbidden: 'Only the local DSH owner can take screenshots',
      o: 'Screenshot failed: {message}',
      p: 'Screenshot failed. Try again',
      q: 'Could not create the region screenshot: {message}',
      r: 'Image encoding failed',
      s: 'Select screenshot region',
      t: 'Drag to select an area; release to finish',
      u: 'Cancel',
      v: 'The selection is too small. Drag a larger area.',
      w: 'Screenshot cancelled because a message is being sent',
      x: 'Capturing the screen',
      y: 'Drag to select an area to send. Press Escape to cancel.',
      z: 'Screenshot added to the composer',
      A: 'Selected region added to the composer',
      B: 'Screenshot cancelled',
      C: 'Screenshots available to drag out',
      D: 'Drag file',
      E: 'Drag screenshot {name} to another application',
      F: 'Customize shortcuts…',
      G: 'Customize shortcuts',
      H: 'Click a key field, then press the new combination. Esc cancels.',
      I: 'Select region',
      J: 'Full screen',
      K: 'Press the new shortcut…',
      L: 'Done',
      M: 'Restore defaults',
      N: 'Works throughout DSH without affecting typing; Ctrl+Z/X/C/V/A/Y cannot be assigned.',
      O: 'Use Ctrl, Alt, or Win/Cmd.',
      P: 'Reserved for editing; choose another.',
      Q: 'Already used by the other action.',
      R: 'Unrecognized key.',
      S: 'Use letters, digits, F1–F24, or navigation keys.',
      T: 'Registration failed; another app may use that shortcut.',
      U: 'System-wide shortcuts (while DSH is in the background)',
      V: 'Enable system-wide shortcuts',
      W: 'Global: Select region',
      X: 'Global: Full screen',
      Y: 'Works while DSH is in the background. Region mode captures first, then opens the selector. Stops when the plugin is disabled.',
    };

    const CSS = `._d0{position:relative;display:inline-flex;flex:none;align-items:center;min-width:0}._d1{display:inline-flex;align-items:center;justify-content:center;gap:2px;width:32px;height:32px;padding:0;border:0;border-radius:999px;corner-shape:round;background:var(--dsw-specific-selector);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1;font-weight:500;cursor:pointer;flex:none;transition:background-color .1s ease,color .1s ease}@media(hover:hover){._d1:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-solid)}}._d1:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}._d1:disabled{opacity:.5;cursor:default}._d1[data-active=true]{width:auto;min-width:84px;padding:0 10px;gap:6px}._d2{white-space:nowrap;font-size:12px;font-weight:500;font-variant-numeric:tabular-nums}._d3{width:13px;height:13px;flex:none;box-sizing:border-box;border-radius:50%;border:1.5px solid currentColor;border-right-color:transparent;animation:_k .8s linear infinite}._d4{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}@keyframes _k{to{transform:rotate(360deg)}}._d8{position:fixed;z-index:1100;box-sizing:border-box;width:min(248px,calc(100vw - 16px));padding:6px;border-radius:var(--dsw-radius-lg);border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-shadow-lv3);font-size:13px;line-height:20px}._d9{padding:6px 10px 4px;font-size:12px;line-height:16px;color:var(--dsw-alias-label-secondary)}._da{display:flex;align-items:flex-start;gap:10px;width:100%;box-sizing:border-box;padding:8px 10px;border:0;border-radius:var(--dsw-radius-sm);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}@media(hover:hover){._da:hover{background:var(--dsw-alias-interactive-bg-hover)}}._da:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}._db{display:grid;place-items:center;flex:none;width:18px;height:20px;color:var(--dsw-alias-label-secondary)}._dc{display:flex;flex-direction:column;min-width:0}._de{display:flex;align-items:center;justify-content:space-between;gap:8px}._dd{font-size:13px;line-height:20px;font-weight:500}._df{flex:none;padding:1px 6px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;white-space:nowrap;font-variant-numeric:tabular-nums}._dg{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}._dh{height:1px;margin:4px 6px;background:var(--dsw-alias-border-l2)}._di{position:fixed;inset:0;z-index:1200;box-sizing:border-box;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:64px 24px 24px;background:var(--dsw-alias-bg-base);cursor:crosshair;user-select:none}._di:focus{outline:none}._dj{position:relative;flex:none;line-height:0;touch-action:none;cursor:crosshair}._dk{display:block;width:auto;height:auto;max-width:calc(100vw - 48px);max-height:calc(100vh - 88px);user-select:none;-webkit-user-drag:none;pointer-events:none}._dl{position:absolute;inset:0;pointer-events:none;background:color-mix(in srgb,var(--dsw-alias-bg-base) 48%,transparent)}._dm{position:absolute;box-sizing:border-box;pointer-events:none;border:1.5px solid var(--dsw-alias-label-on-color);box-shadow:0 0 0 9999px color-mix(in srgb,var(--dsw-alias-bg-base) 55%,transparent)}._dn{position:fixed;top:18px;left:50%;transform:translate(-50%);z-index:2;display:flex;align-items:center;gap:14px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:8px 10px 8px 14px;border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-toast-bg);color:var(--dsw-alias-toast-label);box-shadow:var(--dsw-shadow-lv3);font-size:13px;line-height:20px;cursor:default}._do{min-width:0;overflow-wrap:anywhere}._dp{flex:none;padding:4px 10px;border:0;border-radius:var(--dsw-radius-sm);background:color-mix(in srgb,var(--dsw-alias-toast-label) 14%,transparent);color:var(--dsw-alias-toast-label);font:inherit;font-size:12px;line-height:18px;cursor:pointer}@media(hover:hover){._dp:hover{background:color-mix(in srgb,var(--dsw-alias-toast-label) 24%,transparent)}}._dp:focus-visible{outline:2px solid var(--dsw-alias-label-on-color);outline-offset:1px}._dq{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}._dr{display:inline-flex;align-items:center;gap:6px;height:28px;box-sizing:border-box;flex:none;padding:2px 9px 2px 2px;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:16px;white-space:nowrap;cursor:grab;user-select:none}._dr:active{cursor:grabbing}@media(hover:hover){._dr:hover{background:var(--dsw-alias-interactive-bg-hover-solid);color:var(--dsw-alias-label-primary)}}._ds{display:block;width:22px;height:22px;flex:none;border-radius:50%;object-fit:cover;pointer-events:none}._dt{pointer-events:none}._du{position:fixed;inset:0;z-index:1300;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:24px;cursor:default;background:color-mix(in srgb,var(--dsw-alias-bg-base) 62%,transparent)}._dv{width:min(430px,calc(100vw - 32px));box-sizing:border-box;padding:18px;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:var(--dsw-shadow-lv3);font-size:13px;line-height:20px}._dw{margin:0;font-size:15px;line-height:22px;font-weight:600}._dx{margin-top:4px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}._dy{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--dsw-alias-border-l2)}._dx+._dy{margin-top:12px}._dz{min-width:0}._d10{flex:none;min-width:132px;max-width:60%;padding:6px 10px;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-sm);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}._d10[data-recording=true]{border-color:var(--dsw-alias-button-info-fill);background:var(--dsw-alias-interactive-bg-hover-solid)}._d11{margin-top:2px;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}._d12{margin-top:12px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l2);font-size:12px;line-height:18px;font-weight:600}._d13{display:flex;align-items:center;gap:8px;padding:8px 0;font-size:12px;line-height:18px;cursor:pointer}._d13 input{margin:0;accent-color:var(--dsw-alias-button-info-fill)}._d10:disabled{opacity:.45;cursor:default}._d14{margin-top:8px;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary);overflow-wrap:anywhere}._d15{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px}._d16,._d17{flex:none;padding:6px 12px;border-radius:var(--dsw-radius-sm);font:inherit;font-size:12px;line-height:18px;font-weight:500;cursor:pointer}._d16{border:1px solid var(--dsw-alias-border-l2);background:transparent;color:var(--dsw-alias-label-primary)}._d17{border:0;background:var(--dsw-alias-button-info-fill);color:var(--dsw-alias-label-on-color)}@media(hover:hover){._d10:hover:not([data-recording=true]),._d16:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-solid)}}._d16:disabled{opacity:.45;cursor:default}._d10:focus-visible,._d16:focus-visible,._d17:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}._d5{position:fixed;top:40px;left:50%;z-index:1100;pointer-events:none;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(640px,calc(100vw - 48px));padding:12px 16px;border-radius:var(--dsw-radius-lg);background:var(--dsw-alias-toast-bg);color:var(--dsw-alias-toast-label);font-size:14px;line-height:22px;text-align:left;overflow-wrap:anywhere;box-shadow:var(--dsw-shadow-lv3);transform:translate(-50%);animation:dsh-screenshot-shortcut-toast-in .16s ease-out,dsh-screenshot-shortcut-toast-fade 1s ease 5s forwards}._d6{display:grid;place-items:center;flex:none;color:var(--dsw-alias-state-warn-label)}._d5[data-kind=info] ._d6{color:var(--dsw-alias-toast-label);opacity:.78}._d7{min-width:0}@keyframes dsh-screenshot-shortcut-toast-in{0%{opacity:0;transform:translate(-50%,-6px)}to{opacity:1;transform:translate(-50%)}}@keyframes dsh-screenshot-shortcut-toast-fade{to{opacity:0;visibility:hidden}}@media(prefers-reduced-motion:reduce){._d3{animation-duration:1.6s}._d5{animation:dsh-screenshot-shortcut-toast-fade 1s ease 5s forwards}}`;

    function ScreenshotIcon({ size = 18 }) {
      return h('svg', {
        viewBox: '0 0 16 16', width: size, height: size, fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h('path', { d: 'M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5', stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' }),
        h('path', { d: 'M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5', stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' }),
        h('path', { d: 'M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11', stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' }),
        h('path', { d: 'M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11', stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' }),
        h('circle', { cx: 8, cy: 8, r: 3, stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' }));
    }

    function ChevronDownIcon() {
      return h('svg', {
        viewBox: '0 0 12 12', width: 9, height: 9, fill: 'none',
        'aria-hidden': true, style: { display: 'block', opacity: 0.72 },
      },
        h('path', { d: 'M2.5 4.5 6 8l3.5-3.5', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function RegionModeIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 18, height: 18, fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h('path', { d: 'M5 2.5V11.5H14', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M2.5 5H11.5V14', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function FullscreenModeIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 18, height: 18, fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h('path', { d: 'M2 6V2h4', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M10 2h4v4', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M14 10v4h-4', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M6 14H2v-4', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function KeyboardIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 18, height: 18, fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h('rect', { x: 1.5, y: 3.5, width: 13, height: 9, rx: 1.6, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', {
          d: 'M4 6.3h.01M6.4 6.3h.01M8.8 6.3h.01M11.2 6.3h.01M4 8.3h.01M6.4 8.3h.01M8.8 8.3h.01M11.2 8.3h.01',
          stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round',
        }),
        h('path', { d: 'M5.2 10.5h5.6', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }));
    }

    function WarningIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h('path', { d: 'M8 2.2 14.2 13H1.8L8 2.2Z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' }),
        h('path', { d: 'M8 6.2V9.2', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
        h('circle', { cx: 8, cy: 11.2, r: 0.7, fill: 'currentColor' }));
    }

    function InfoIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none',
        'aria-hidden': true, style: { display: 'block' },
      },
        h('circle', { cx: 8, cy: 8, r: 6, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', { d: 'M8 7.2V11', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
        h('circle', { cx: 8, cy: 5, r: 0.75, fill: 'currentColor' }));
    }

    function clipped(value) {
      const text = String(value ?? '').replace(/\s+/gu, ' ').trim();
      return text.length > 180 ? `${text.slice(0, 177)}…` : text;
    }

    const KEY_LABELS = {
      Space: 'Space', Enter: 'Enter', Tab: 'Tab', Backspace: 'Backspace', Delete: 'Delete', Insert: 'Insert',
      Home: 'Home', End: 'End', PageUp: 'PageUp', PageDown: 'PageDown',
      ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→',
      Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';',
      Quote: "'", Comma: ',', Period: '.', Slash: '/', Backquote: '`',
    };

    function codeLabel(code) {
      if (/^Key[A-Z]$/.test(code)) return code.slice(3);
      if (/^Digit[0-9]$/.test(code)) return code.slice(5);
      if (/^F([1-9]|1[0-9]|2[0-4])$/.test(code)) return code;
      return KEY_LABELS[code] ?? code;
    }

    function cloneBinding(binding) {
      return { code: binding.code, ctrl: binding.ctrl, alt: binding.alt, shift: binding.shift, meta: binding.meta };
    }

    function defaultShortcuts() {
      return { region: cloneBinding(DEFAULT_SHORTCUTS.region), fullscreen: cloneBinding(DEFAULT_SHORTCUTS.fullscreen) };
    }

    function sameBinding(a, b) {
      return a !== null && b !== null && a !== undefined && b !== undefined
        && a.code === b.code && !!a.ctrl === !!b.ctrl && !!a.alt === !!b.alt
        && !!a.shift === !!b.shift && !!a.meta === !!b.meta;
    }

    function bindingError(binding) {
      if (binding === null || typeof binding !== 'object' || typeof binding.code !== 'string' || binding.code === '') return 'invalid';
      if (!binding.ctrl && !binding.alt && !binding.meta) return 'modifier';
      const primary = IS_MAC ? binding.meta : binding.ctrl;
      if (primary && RESERVED_PRIMARY.has(binding.code)) return 'reserved';
      if (primary && binding.code === 'KeyA' && !binding.shift) return 'reserved';
      return null;
    }

    function bindingFromEvent(event) {
      if (MODIFIER_CODES.has(event.code)) return null;
      return { code: event.code, ctrl: event.ctrlKey, alt: event.altKey, shift: event.shiftKey, meta: event.metaKey };
    }

    function matchesBinding(event, binding) {
      return binding !== null && binding !== undefined
        && event.code === binding.code && event.ctrlKey === binding.ctrl && event.altKey === binding.alt
        && event.shiftKey === binding.shift && event.metaKey === binding.meta;
    }

    function normalizeShortcutState(value) {
      const pick = (mode, fallback) => {
        const source = value !== null && typeof value === 'object' ? value[mode] : undefined;
        if (source !== null && typeof source === 'object' && typeof source.code === 'string') {
          const candidate = { code: source.code, ctrl: !!source.ctrl, alt: !!source.alt, shift: !!source.shift, meta: !!source.meta };
          if (bindingError(candidate) === null) return candidate;
        }
        return cloneBinding(fallback);
      };
      let region = pick('region', DEFAULT_SHORTCUTS.region);
      let fullscreen = pick('fullscreen', DEFAULT_SHORTCUTS.fullscreen);
      if (sameBinding(region, fullscreen)) {
        region = cloneBinding(DEFAULT_SHORTCUTS.region);
        fullscreen = cloneBinding(DEFAULT_SHORTCUTS.fullscreen);
      }
      return { region, fullscreen };
    }

    function loadShortcuts() {
      try { return normalizeShortcutState(JSON.parse(localStorage.getItem(SHORTCUT_STORAGE_KEY) ?? 'null')); }
      catch (_unavailable) { return defaultShortcuts(); }
    }

    function persistShortcuts(value) {
      const next = normalizeShortcutState(value);
      try { localStorage.setItem(SHORTCUT_STORAGE_KEY, JSON.stringify(next)); }
      catch (_unavailable) { /* keep the shortcut for this page session */ }
      window.dispatchEvent(new CustomEvent(SHORTCUT_EVENT, { detail: next }));
    }

    function formatBinding(binding) {
      const parts = [];
      if (binding.ctrl) parts.push('Ctrl');
      if (binding.alt) parts.push('Alt');
      if (binding.shift) parts.push('Shift');
      if (binding.meta) parts.push(IS_MAC ? 'Cmd' : 'Win');
      parts.push(codeLabel(binding.code));
      return parts.join('+');
    }

    function shortcutAria(binding) {
      const parts = [];
      if (binding.ctrl) parts.push('Control');
      if (binding.alt) parts.push('Alt');
      if (binding.shift) parts.push('Shift');
      if (binding.meta) parts.push('Meta');
      parts.push(codeLabel(binding.code));
      return parts.join('+');
    }

    function globalBindingError(binding) {
      const issue = bindingError(binding);
      if (issue !== null) return issue;
      if (!GLOBAL_SUPPORTED_CODES.has(binding.code)) return 'unsupportedKey';
      return null;
    }

    function defaultGlobalShortcuts() {
      return {
        enabled: true,
        region: cloneBinding(DEFAULT_GLOBAL_SHORTCUTS.region),
        fullscreen: cloneBinding(DEFAULT_GLOBAL_SHORTCUTS.fullscreen),
      };
    }

    function normalizeGlobalState(value) {
      const defaults = defaultGlobalShortcuts();
      if (value === null || typeof value !== 'object') return defaults;
      const pick = (mode) => {
        const source = value[mode];
        if (source !== null && typeof source === 'object' && typeof source.code === 'string') {
          const candidate = { code: source.code, ctrl: !!source.ctrl, alt: !!source.alt, shift: !!source.shift, meta: !!source.meta };
          if (globalBindingError(candidate) === null) return candidate;
        }
        return cloneBinding(defaults[mode]);
      };
      let region = pick('region');
      let fullscreen = pick('fullscreen');
      if (sameBinding(region, fullscreen)) {
        region = cloneBinding(defaults.region);
        fullscreen = cloneBinding(defaults.fullscreen);
      }
      return { enabled: value.enabled !== false, region, fullscreen };
    }

    function loadGlobalShortcuts() {
      try { return normalizeGlobalState(JSON.parse(localStorage.getItem(GLOBAL_STORAGE_KEY) ?? 'null')); }
      catch (_unavailable) { return defaultGlobalShortcuts(); }
    }

    function persistGlobalShortcuts(value) {
      const next = normalizeGlobalState(value);
      try { localStorage.setItem(GLOBAL_STORAGE_KEY, JSON.stringify(next)); }
      catch (_unavailable) { /* keep the shortcuts for this page session */ }
      window.dispatchEvent(new CustomEvent(GLOBAL_EVENT, { detail: next }));
    }

    async function syncGlobalHost(value) {
      if (!GLOBAL_SHORTCUTS_SUPPORTED) return true;
      try {
        const response = await fetch(GLOBAL_CONFIG_ROUTE, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(value),
        });
        let payload = null;
        try { payload = await response.json(); } catch (_invalidJson) { payload = null; }
        return response.ok && payload?.ok === true;
      } catch (_unavailable) {
        return false;
      }
    }

    function shortcutEntries(shortcuts, globalShortcuts) {
      return [
        [MODE_REGION, shortcuts.region],
        [MODE_FULLSCREEN, shortcuts.fullscreen],
        [TARGET_GLOBAL_REGION, globalShortcuts.region],
        [TARGET_GLOBAL_FULLSCREEN, globalShortcuts.fullscreen],
      ];
    }

    function describeError(t, code, message, status) {
      switch (code) {
        case 'unsupported-platform': return t('n');
        case 'capture-unavailable': return t('m');
        case 'capture-empty': return t('l');
        case 'forbidden': return t('forbidden');
        case 'capture-failed': return message ? t('o', { message: clipped(message) }) : t('p');
        default:
          if (status === 401 || status === 403) return t('forbidden');
          if (status >= 500 && message) return t('o', { message: clipped(message) });
          return t('p');
      }
    }

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function boxOf(drag) {
      return {
        left: Math.min(drag.startX, drag.currentX),
        top: Math.min(drag.startY, drag.currentY),
        width: Math.abs(drag.currentX - drag.startX),
        height: Math.abs(drag.currentY - drag.startY),
      };
    }

    function canvasToBlob(canvas, type) {
      return new Promise((resolve) => { canvas.toBlob(resolve, type); });
    }

    function composerInputOf(ctx, sessionId) {
      try {
        const sessions = ctx.get('sessions');
        const conversation = ctx.get('conversation');
        if (sessions === undefined || typeof sessions.scope !== 'function') return undefined;
        if (conversation === undefined || conversation.input === undefined || typeof conversation.input.for !== 'function') return undefined;
        const scope = sessions.scope(sessionId);
        if (scope === undefined) return undefined;
        return conversation.input.for(scope);
      } catch (_unavailable) {
        return undefined;
      }
    }

    /** Read the live composer phase so a concurrent submission cannot receive a stale screenshot. */
    function readComposerPhase(ctx, sessionId) {
      try { return composerInputOf(ctx, sessionId)?.state?.getSnapshot?.().phase; } catch (_unavailable) { return undefined; }
    }

    /** Return the keyboard to the composer after the selection overlay closes. */
    function focusComposer(ctx, sessionId) {
      try { composerInputOf(ctx, sessionId)?.focus?.(); } catch (_unavailable) { /* optional convenience */ }
    }

    const EDITOR_SELECTOR = '[contenteditable]:not([contenteditable="false"])';
    let openShortcutDialogs = 0;
    const globalCaptureControllers = new Set();

    function pickGlobalCaptureController() {
      const available = [...globalCaptureControllers].filter(controller => controller.isAvailable());
      return available.find(controller => controller.isFocused()) ?? available[0] ?? null;
    }

    /** The nearest ancestor of the trigger that owns this composer's editable input. */
    function composerBoundaryOf(trigger) {
      let node = trigger?.parentElement ?? null;
      while (node !== null && node !== document.body && node !== document.documentElement) {
        if (node.querySelector(EDITOR_SELECTOR) !== null) return node;
        node = node.parentElement;
      }
      return null;
    }

    /**
     * Prepare one original draft file for the host file-drag transport. The
     * host owns native Desktop transfers and browser DownloadURL tokens.
     */
    function useDraggableFile(actions, file, name) {
      const currentRef = useRef(undefined);
      const release = useCallback(() => {
        const current = currentRef.current;
        currentRef.current = undefined;
        current?.abort.abort();
        current?.prepared?.release();
      }, []);
      useEffect(() => release, [release, actions, file, name]);
      const prepare = useCallback(() => {
        if (actions === undefined || currentRef.current !== undefined) return;
        const current = { abort: new AbortController(), prepared: undefined, failed: false };
        currentRef.current = current;
        void actions.prepare({ kind: 'blob', blob: file, name, mediaType: file.type }, current.abort.signal).then(
          (prepared) => {
            if (current.abort.signal.aborted) prepared.release();
            else current.prepared = prepared;
          },
          () => { current.failed = true; },
        );
      }, [actions, file, name]);
      const onPointerEnter = useCallback((event) => { if (event.buttons === 0) prepare(); }, [prepare]);
      const onPointerDown = useCallback((event) => { if (event.button === 0) prepare(); }, [prepare]);
      const onPointerLeave = useCallback((event) => { if (event.buttons !== 1) release(); }, [release]);
      const onDragStart = useCallback((event) => {
        const current = currentRef.current;
        if (current?.prepared !== undefined) {
          if (!current.prepared.start(event.dataTransfer, event.currentTarget)) {
            event.preventDefault();
            release();
          }
          return;
        }
        event.preventDefault();
        if (current?.failed === true) {
          actions?.reportFailure();
          release();
        }
        prepare();
      }, [actions, prepare, release]);
      return { onPointerEnter, onPointerDown, onPointerLeave, onDragStart, onDragEnd: release };
    }

    return {
      inject: ['slots', 'locale', 'fileDrag'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'screenshot-shortcut: locale');

        ctx.effect(() => {
          if (!GLOBAL_SHORTCUTS_SUPPORTED) return undefined;
          let stopped = false;
          let lastSeq = -1;
          let reconnectTimer = null;
          const abort = new AbortController();

          const handleEvent = (event) => {
            if (event === null || typeof event !== 'object' || typeof event.seq !== 'number') return;
            if (event.seq <= lastSeq) return;
            lastSeq = event.seq;
            if (event.mode !== MODE_REGION && event.mode !== MODE_FULLSCREEN) return;
            const controller = pickGlobalCaptureController();
            if (controller !== null) {
              controller.capture(event.mode, typeof event.shotId === 'string' ? event.shotId : undefined);
            }
          };

          const streamLoop = async () => {
            if (stopped) return;
            try {
              const response = await fetch(`${GLOBAL_STREAM_ROUTE}?since=${lastSeq}`, {
                credentials: 'same-origin',
                signal: abort.signal,
              });
              if (response.ok && response.body) {
                const reader = response.body.getReader();
                const decoder = new TextDecoder();
                let buffer = '';
                while (!stopped) {
                  const { value, done } = await reader.read();
                  if (done) break;
                  buffer += decoder.decode(value, { stream: true });
                  let boundary;
                  while ((boundary = buffer.indexOf('\n\n')) >= 0) {
                    const block = buffer.slice(0, boundary).replace(/\r/gu, '');
                    buffer = buffer.slice(boundary + 2);
                    let name = 'message';
                    let data = '';
                    for (const line of block.split('\n')) {
                      if (line.startsWith('event:')) name = line.slice(6).trim();
                      else if (line.startsWith('data:')) data += line.slice(5).trim();
                    }
                    if (data === '') continue;
                    let payload = null;
                    try { payload = JSON.parse(data); } catch (_invalid) { continue; }
                    if (name === 'hotkey') handleEvent(payload);
                    else if (name === 'ready' && typeof payload?.seq === 'number') lastSeq = payload.seq;
                    else if (name === 'closing') break;
                  }
                }
              }
            } catch (_unavailable) { /* reconnect below */ }
            if (!stopped) reconnectTimer = setTimeout(streamLoop, 1000);
          };

          void streamLoop();
          return () => {
            stopped = true;
            if (reconnectTimer !== null) clearTimeout(reconnectTimer);
            abort.abort();
          };
        }, 'screenshot-shortcut: global hotkey events');

        function ComposerScreenshotButton({
          sessionId, inputActions, useInput, useSession, useDocumentPortal, t,
        }) {
          const Portal = useDocumentPortal();
          const phase = useInput(state => state.phase);
          const attachmentIds = useInput(state => state.attachmentIds);
          const uploadImages = useSession(session => session.subagent === null);
          const inputLocked = phase !== 'plain' && phase !== 'claimed';

          const [capturing, setCapturing] = useState(false);
          const [menuOpen, setMenuOpen] = useState(false);
          const [menuPos, setMenuPos] = useState(null);
          const [selection, setSelection] = useState(null);
          const [drag, setDrag] = useState(null);
          const [regionMessage, setRegionMessage] = useState('');
          const [notice, setNotice] = useState(null);
          const [announcement, setAnnouncement] = useState({ text: '', slot: 0 });
          const [shortcuts, setShortcuts] = useState(loadShortcuts);
          const [globalShortcuts, setGlobalShortcuts] = useState(loadGlobalShortcuts);
          const [globalSyncFailed, setGlobalSyncFailed] = useState(false);
          const [shortcutsOpen, setShortcutsOpen] = useState(false);
          const [recordingShortcut, setRecordingShortcut] = useState(null);
          const [shortcutError, setShortcutError] = useState(null);
          const selecting = selection !== null;

          const triggerRef = useRef(null);
          const menuRef = useRef(null);
          const menuFirstItemRef = useRef(null);
          const overlayRef = useRef(null);
          const regionCancelRef = useRef(null);
          const imageRef = useRef(null);
          const selectionUrlRef = useRef(null);
          const selectionNameRef = useRef('screenshot.png');
          const dragAttachmentsRef = useRef([]);
          const dragRef = useRef(null);
          const regionBusyRef = useRef(false);
          const noticeTimerRef = useRef(null);
          const noticeSeqRef = useRef(0);
          const announceSlotRef = useRef(0);
          const abortRef = useRef(null);
          const runRef = useRef(0);
          const shortcutDialogRef = useRef(null);
          const shortcutFirstRef = useRef(null);
          const globalSyncSeqRef = useRef(0);

          const announce = useCallback((text) => {
            announceSlotRef.current = announceSlotRef.current === 0 ? 1 : 0;
            setAnnouncement({ text, slot: announceSlotRef.current });
          }, []);

          const reportNotice = useCallback((kind, text) => {
            // The visible toast (alert/status) carries this message; clear the
            // hidden live region so it cannot keep announcing an earlier step.
            announce('');
            noticeSeqRef.current += 1;
            setNotice({ kind, text, seq: noticeSeqRef.current });
            if (noticeTimerRef.current !== null) clearTimeout(noticeTimerRef.current);
            noticeTimerRef.current = setTimeout(() => {
              noticeTimerRef.current = null;
              setNotice(null);
            }, NOTICE_VISIBLE_MS);
          }, [announce]);

          const clearNotice = useCallback(() => {
            if (noticeTimerRef.current !== null) {
              clearTimeout(noticeTimerRef.current);
              noticeTimerRef.current = null;
            }
            setNotice(null);
          }, []);

          const clearSelection = useCallback(() => {
            if (selectionUrlRef.current !== null) {
              URL.revokeObjectURL(selectionUrlRef.current);
              selectionUrlRef.current = null;
            }
            dragRef.current = null;
            regionBusyRef.current = false;
            setRegionMessage('');
            setDrag(null);
            setSelection(null);
          }, []);

          const cancel = useCallback(() => {
            runRef.current += 1;
            if (abortRef.current !== null) {
              abortRef.current.abort();
              abortRef.current = null;
            }
            setCapturing(false);
            clearSelection();
          }, [clearSelection]);

          const cancelByGesture = useCallback(() => {
            const wasSelecting = selecting;
            cancel();
            announce(t('B'));
            if (wasSelecting) focusComposer(ctx, sessionId);
          }, [announce, cancel, ctx, selecting, sessionId, t]);

          const attachFile = useCallback((file) => {
            const conversation = ctx.get('conversation');
            if (conversation === undefined
              || typeof conversation.createDrafts !== 'function'
              || typeof conversation.releaseDraftAttachments !== 'function') {
              reportNotice('error', t('j'));
              return false;
            }
            const livePhase = readComposerPhase(ctx, sessionId);
            if (livePhase !== undefined && livePhase !== 'plain' && livePhase !== 'claimed') {
              reportNotice('info', t('w'));
              return false;
            }
            let drafts;
            try {
              drafts = conversation.createDrafts(sessionId, [file], uploadImages);
              if (!inputActions.addAttachments(drafts.map(draft => draft.id))) {
                conversation.releaseDraftAttachments(drafts);
                reportNotice('error', t('k'));
                return false;
              }
              return true;
            } catch (failure) {
              if (Array.isArray(drafts) && drafts.length > 0) conversation.releaseDraftAttachments(drafts);
              reportNotice('error', t('o', { message: clipped(failure?.message ?? String(failure)) }));
              return false;
            }
          }, [ctx, inputActions, reportNotice, sessionId, t, uploadImages]);

          const revealChatAfterAttach = useCallback(() => {
            if (IS_DSH_DESKTOP) {
              try { window.focus(); } catch (_unavailable) { /* the hotkey helper already activated the window */ }
            }
            focusComposer(ctx, sessionId);
          }, [ctx, sessionId]);

          const captureNow = useCallback(async (run, captureMode, shotId) => {
            setCapturing(true);
            announce(t('x'));
            const controller = new AbortController();
            abortRef.current = controller;
            try {
              let response;
              try {
                response = shotId !== undefined
                  ? await fetch(`${SHOT_ROUTE}?id=${encodeURIComponent(shotId)}`, {
                    credentials: 'same-origin',
                    signal: controller.signal,
                  })
                  : await fetch(ROUTE, {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: { 'content-type': 'application/json' },
                    body: '{}',
                    signal: controller.signal,
                  });
              } catch (failure) {
                if (run !== runRef.current || failure?.name === 'AbortError') return;
                reportNotice('error', t('o', { message: clipped(failure?.message ?? String(failure)) }));
                return;
              }

              let payload = null;
              try { payload = await response.json(); } catch (_invalidJson) { payload = null; }
              if (run !== runRef.current) return;
              if (!response.ok || payload?.ok !== true || typeof payload.data !== 'string') {
                reportNotice('error', describeError(
                  t,
                  typeof payload?.code === 'string' ? payload.code : '',
                  typeof payload?.message === 'string' ? payload.message : '',
                  response.status,
                ));
                return;
              }

              let file;
              let fileName = 'screenshot.png';
              try {
                const binary = atob(payload.data);
                const bytes = new Uint8Array(binary.length);
                for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
                const mimeType = typeof payload.mimeType === 'string' && payload.mimeType !== '' ? payload.mimeType : 'image/png';
                fileName = typeof payload.name === 'string' && payload.name !== '' ? payload.name : 'screenshot.png';
                file = new File([bytes], fileName, { type: mimeType });
              } catch (failure) {
                reportNotice('error', t('o', { message: clipped(failure?.message ?? String(failure)) }));
                return;
              }

              const conversation = ctx.get('conversation');
              if (conversation === undefined
                || typeof conversation.createDrafts !== 'function'
                || typeof conversation.releaseDraftAttachments !== 'function') {
                reportNotice('error', t('j'));
                return;
              }

              const livePhase = readComposerPhase(ctx, sessionId);
              if (livePhase !== undefined && livePhase !== 'plain' && livePhase !== 'claimed') {
                reportNotice('info', t('w'));
                return;
              }

              if (captureMode === MODE_REGION) {
                const url = URL.createObjectURL(file);
                if (selectionUrlRef.current !== null) URL.revokeObjectURL(selectionUrlRef.current);
                selectionUrlRef.current = url;
                selectionNameRef.current = fileName;
                dragRef.current = null;
                regionBusyRef.current = false;
                setRegionMessage('');
                setDrag(null);
                setSelection({ url, name: fileName });
                announce(t('y'));
                return;
              }

              if (attachFile(file)) {
                announce(t('z'));
                revealChatAfterAttach();
              }
            } finally {
              if (run === runRef.current) {
                if (abortRef.current === controller) abortRef.current = null;
                setCapturing(false);
              }
            }
          }, [announce, attachFile, ctx, reportNotice, revealChatAfterAttach, sessionId, t]);

          const finishRegionSelection = useCallback(async (box, imageRect) => {
            const image = imageRef.current;
            const url = selectionUrlRef.current;
            if (image === null || url === null || image.naturalWidth <= 0 || image.naturalHeight <= 0) {
              regionBusyRef.current = false;
              return;
            }
            try {
              const scaleX = image.naturalWidth / imageRect.width;
              const scaleY = image.naturalHeight / imageRect.height;
              const sx = clamp(Math.round(box.left * scaleX), 0, image.naturalWidth - 1);
              const sy = clamp(Math.round(box.top * scaleY), 0, image.naturalHeight - 1);
              const sw = Math.max(1, Math.min(image.naturalWidth - sx, Math.round(box.width * scaleX)));
              const sh = Math.max(1, Math.min(image.naturalHeight - sy, Math.round(box.height * scaleY)));

              const canvas = document.createElement('canvas');
              canvas.width = sw;
              canvas.height = sh;
              const context = canvas.getContext('2d');
              if (context === null) throw new Error(t('r'));
              context.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh);

              const blob = await canvasToBlob(canvas, 'image/png');
              if (blob === null) throw new Error(t('r'));
              if (selectionUrlRef.current !== url) return;

              const base = (selectionNameRef.current || 'screenshot').replace(/\.[^.]+$/u, '');
              const file = new File([blob], `${base}-region.png`, { type: 'image/png' });
              const attached = attachFile(file);
              if (selectionUrlRef.current !== url) return;
              if (attached) {
                clearSelection();
                revealChatAfterAttach();
                announce(t('A'));
              } else {
                clearSelection();
              }
            } catch (failure) {
              if (selectionUrlRef.current === url) {
                clearSelection();
                reportNotice('error', t('q', { message: clipped(failure?.message ?? String(failure)) }));
                focusComposer(ctx, sessionId);
              }
            } finally {
              regionBusyRef.current = false;
            }
          }, [announce, attachFile, clearSelection, ctx, reportNotice, revealChatAfterAttach, sessionId, t]);

          const beginRegionDrag = useCallback((event) => {
            if (event.button !== 0 || regionBusyRef.current || imageRef.current === null) return;
            const rect = imageRef.current.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            const x = clamp(event.clientX - rect.left, 0, rect.width);
            const y = clamp(event.clientY - rect.top, 0, rect.height);
            dragRef.current = { pointerId: event.pointerId, startX: x, startY: y, currentX: x, currentY: y };
            setRegionMessage('');
            setDrag({ left: x, top: y, width: 0, height: 0 });
            try { event.currentTarget.setPointerCapture(event.pointerId); } catch (_capture) { /* optional */ }
            event.preventDefault();
          }, []);

          const moveRegionDrag = useCallback((event) => {
            const active = dragRef.current;
            if (active === null || active.pointerId !== event.pointerId || imageRef.current === null) return;
            const rect = imageRef.current.getBoundingClientRect();
            active.currentX = clamp(event.clientX - rect.left, 0, rect.width);
            active.currentY = clamp(event.clientY - rect.top, 0, rect.height);
            setDrag(boxOf(active));
          }, []);

          const finishRegionDrag = useCallback((event) => {
            const active = dragRef.current;
            if (active === null || active.pointerId !== event.pointerId || imageRef.current === null) return;
            dragRef.current = null;
            const rect = imageRef.current.getBoundingClientRect();
            active.currentX = clamp(event.clientX - rect.left, 0, rect.width);
            active.currentY = clamp(event.clientY - rect.top, 0, rect.height);
            const box = boxOf(active);
            if (box.width < MIN_REGION_PX || box.height < MIN_REGION_PX) {
              setDrag(null);
              setRegionMessage(t('v'));
              announce(t('v'));
              return;
            }
            setDrag(box);
            regionBusyRef.current = true;
            void finishRegionSelection(box, rect);
          }, [announce, finishRegionSelection, t]);

          const abandonRegionDrag = useCallback((event) => {
            const active = dragRef.current;
            if (active === null || active.pointerId !== event.pointerId) return;
            dragRef.current = null;
            setDrag(null);
          }, []);

          const startCapture = useCallback((nextMode, shotId) => {
            if (capturing || inputLocked || selecting) return;
            runRef.current += 1;
            const run = runRef.current;
            clearNotice();
            void captureNow(run, nextMode, shotId).catch((failure) => {
              if (run === runRef.current) {
                reportNotice('error', t('o', { message: clipped(failure?.message ?? String(failure)) }));
              }
            });
          }, [captureNow, capturing, clearNotice, inputLocked, reportNotice, selecting, t]);

          const openModeMenu = useCallback(() => {
            if (capturing || inputLocked || selecting) return;
            const rect = triggerRef.current?.getBoundingClientRect();
            if (rect === undefined) return;
            const width = 248;
            const left = Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - width - 8));
            const bottom = Math.max(8, window.innerHeight - rect.top + 8);
            setMenuPos({ left, bottom });
            setMenuOpen(true);
          }, [capturing, inputLocked, selecting]);

          const launchCapture = useCallback((nextMode) => {
            setMenuOpen(false);
            focusComposer(ctx, sessionId);
            startCapture(nextMode);
          }, [ctx, sessionId, startCapture]);

          const handleMenuKeyDown = useCallback((event) => {
            if (event.key === 'Tab') {
              event.preventDefault();
              setMenuOpen(false);
              triggerRef.current?.focus({ preventScroll: true });
              return;
            }
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Home' && event.key !== 'End') return;
            const menu = menuRef.current;
            if (menu === null) return;
            const items = [...menu.querySelectorAll('[role="menuitem"]')];
            if (items.length === 0) return;
            event.preventDefault();
            const current = items.indexOf(document.activeElement);
            let next = current;
            if (event.key === 'ArrowDown') next = (current + 1) % items.length;
            else if (event.key === 'ArrowUp') next = (current - 1 + items.length) % items.length;
            else if (event.key === 'Home') next = 0;
            else next = items.length - 1;
            items[next]?.focus();
          }, []);

          const handleMenuBlur = useCallback((event) => {
            const next = event.relatedTarget;
            if (next instanceof Node && menuRef.current?.contains(next)) return;
            setMenuOpen(false);
          }, []);

          useEffect(() => {
            const onShortcuts = (event) => { setShortcuts(normalizeShortcutState(event.detail)); };
            const onGlobalShortcuts = (event) => { setGlobalShortcuts(normalizeGlobalState(event.detail)); };
            window.addEventListener(SHORTCUT_EVENT, onShortcuts);
            window.addEventListener(GLOBAL_EVENT, onGlobalShortcuts);
            return () => {
              window.removeEventListener(SHORTCUT_EVENT, onShortcuts);
              window.removeEventListener(GLOBAL_EVENT, onGlobalShortcuts);
            };
          }, []);

          const openShortcutDialog = useCallback(() => {
            setMenuOpen(false);
            setRecordingShortcut(null);
            setShortcutError(null);
            setShortcutsOpen(true);
          }, []);

          const closeShortcutDialog = useCallback(() => {
            setShortcutsOpen(false);
            setRecordingShortcut(null);
            setShortcutError(null);
            triggerRef.current?.focus({ preventScroll: true });
          }, []);

          const startRecordingShortcut = useCallback((mode) => {
            setRecordingShortcut(mode);
            setShortcutError(null);
          }, []);

          const resetShortcuts = useCallback(() => {
            const next = defaultShortcuts();
            persistShortcuts(next);
            setShortcuts(next);
            if (GLOBAL_SHORTCUTS_SUPPORTED) {
              const nextGlobal = {
                enabled: globalShortcuts.enabled,
                region: cloneBinding(DEFAULT_GLOBAL_SHORTCUTS.region),
                fullscreen: cloneBinding(DEFAULT_GLOBAL_SHORTCUTS.fullscreen),
              };
              persistGlobalShortcuts(nextGlobal);
              setGlobalShortcuts(nextGlobal);
              setGlobalSyncFailed(false);
            }
            setRecordingShortcut(null);
            setShortcutError(null);
          }, [globalShortcuts.enabled]);

          useEffect(() => {
            if (!shortcutsOpen) return undefined;
            openShortcutDialogs += 1;
            return () => { openShortcutDialogs = Math.max(0, openShortcutDialogs - 1); };
          }, [shortcutsOpen]);

          useEffect(() => {
            if (!GLOBAL_SHORTCUTS_SUPPORTED) return undefined;
            const seq = ++globalSyncSeqRef.current;
            const payload = {
              enabled: globalShortcuts.enabled && openShortcutDialogs === 0,
              region: globalShortcuts.region,
              fullscreen: globalShortcuts.fullscreen,
            };
            void syncGlobalHost(payload).then((ok) => {
              if (seq !== globalSyncSeqRef.current) return;
              if (payload.enabled) {
                setGlobalSyncFailed(!ok);
                if (!ok) reportNotice('error', t('T'));
              }
            });
            return undefined;
          }, [globalShortcuts, shortcutsOpen, reportNotice, t]);

          useEffect(() => {
            if (shortcutsOpen) shortcutFirstRef.current?.focus({ preventScroll: true });
          }, [shortcutsOpen]);

          useEffect(() => {
            if (recordingShortcut === null) return undefined;
            const onKeyDown = (event) => {
              if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                setRecordingShortcut(null);
                setShortcutError(null);
                return;
              }
              if (event.key === 'Tab') {
                setRecordingShortcut(null);
                setShortcutError(null);
                return;
              }
              if (event.isComposing) return;
              event.preventDefault();
              event.stopPropagation();
              const binding = bindingFromEvent(event);
              if (binding === null) return;
              const isGlobal = recordingShortcut === TARGET_GLOBAL_REGION || recordingShortcut === TARGET_GLOBAL_FULLSCREEN;
              const error = isGlobal ? globalBindingError(binding) : bindingError(binding);
              if (error !== null) {
                setRecordingShortcut(null);
                setShortcutError(error);
                return;
              }
              if (shortcutEntries(shortcuts, globalShortcuts).some(([target, value]) =>
                target !== recordingShortcut && sameBinding(value, binding))) {
                setRecordingShortcut(null);
                setShortcutError('duplicate');
                return;
              }
              if (isGlobal) {
                const part = recordingShortcut === TARGET_GLOBAL_REGION ? 'region' : 'fullscreen';
                const next = { ...globalShortcuts, [part]: binding };
                persistGlobalShortcuts(next);
                setGlobalShortcuts(next);
                setGlobalSyncFailed(false);
              } else {
                const next = { ...shortcuts, [recordingShortcut]: binding };
                persistShortcuts(next);
                setShortcuts(next);
              }
              setRecordingShortcut(null);
              setShortcutError(null);
            };
            window.addEventListener('keydown', onKeyDown, true);
            return () => window.removeEventListener('keydown', onKeyDown, true);
          }, [recordingShortcut, shortcuts, globalShortcuts]);

          useEffect(() => {
            if (!GLOBAL_SHORTCUTS_SUPPORTED) return undefined;
            const controller = {
              isAvailable: () => {
                const trigger = triggerRef.current;
                return trigger !== null && trigger.isConnected && trigger.getClientRects().length > 0
                  && !capturing && !selecting && !inputLocked && !shortcutsOpen;
              },
              isFocused: () => composerBoundaryOf(triggerRef.current)?.contains(document.activeElement) ?? false,
              capture: (mode, shotId) => {
                setMenuOpen(false);
                startCapture(mode, shotId);
              },
            };
            globalCaptureControllers.add(controller);
            return () => { globalCaptureControllers.delete(controller); };
          }, [capturing, inputLocked, shortcutsOpen, selecting, startCapture]);

          const handleShortcutDialogKeyDown = useCallback((event) => {
            if (event.key === 'Escape') {
              if (recordingShortcut !== null) return;
              event.preventDefault();
              event.stopPropagation();
              closeShortcutDialog();
              return;
            }
            if (event.key !== 'Tab') return;
            const dialog = shortcutDialogRef.current;
            if (dialog === null) return;
            const buttons = [...dialog.querySelectorAll('button:not([disabled]), input:not([disabled])')];
            if (buttons.length === 0) return;
            event.preventDefault();
            const current = buttons.indexOf(document.activeElement);
            const step = event.shiftKey ? -1 : 1;
            buttons[(current + step + buttons.length) % buttons.length]?.focus();
          }, [closeShortcutDialog, recordingShortcut]);

          // Ctrl+S / Ctrl+D (or the user's recorded combinations) are the
          // capture shortcuts. They work even while the chat input is focused,
          // without taking over normal typing or editing combinations.
          useEffect(() => {
            const onKeyDown = (event) => {
              if (event.defaultPrevented || event.repeat || event.isComposing) return;
              const mode = matchesBinding(event, shortcuts.region) ? MODE_REGION
                : matchesBinding(event, shortcuts.fullscreen) ? MODE_FULLSCREEN : null;
              if (mode === null) return;
              event.preventDefault();
              event.stopPropagation();
              if (shortcutsOpen || capturing || selecting || inputLocked) return;
              launchCapture(mode);
            };
            window.addEventListener('keydown', onKeyDown, true);
            return () => window.removeEventListener('keydown', onKeyDown, true);
          }, [capturing, inputLocked, launchCapture, shortcuts, shortcutsOpen, selecting]);

          // Menu focus, outside dismissal, Escape, and viewport changes.
          useEffect(() => {
            if (!menuOpen) return undefined;
            menuFirstItemRef.current?.focus({ preventScroll: true });
            const close = () => { setMenuOpen(false); };
            const onPointerDown = (event) => {
              if (menuRef.current?.contains(event.target)) return;
              if (triggerRef.current?.contains(event.target)) return;
              close();
            };
            const onKeyDown = (event) => {
              if (event.key !== 'Escape') return;
              event.preventDefault();
              event.stopPropagation();
              close();
              triggerRef.current?.focus({ preventScroll: true });
            };
            window.addEventListener('pointerdown', onPointerDown, true);
            window.addEventListener('keydown', onKeyDown, true);
            window.addEventListener('resize', close);
            window.addEventListener('scroll', close, true);
            return () => {
              window.removeEventListener('pointerdown', onPointerDown, true);
              window.removeEventListener('keydown', onKeyDown, true);
              window.removeEventListener('resize', close);
              window.removeEventListener('scroll', close, true);
            };
          }, [menuOpen]);

          // Keep the cancel button keyboard-reachable while the selection overlay is modal.
          useEffect(() => {
            if (selecting) regionCancelRef.current?.focus({ preventScroll: true });
          }, [selecting]);

          // A message submitted while the capture or selection runs
          // must never give its screenshot to the next draft.
          useEffect(() => {
            if (!inputLocked || (!capturing && !selecting)) return;
            cancel();
            reportNotice('info', t('w'));
          }, [cancel, capturing, inputLocked, reportNotice, selecting, t]);

          useEffect(() => {
            if (!selecting) return undefined;
            const onKeyDown = (event) => {
              if (event.key !== 'Escape') return;
              event.preventDefault();
              event.stopPropagation();
              cancelByGesture();
            };
            window.addEventListener('keydown', onKeyDown, true);
            return () => window.removeEventListener('keydown', onKeyDown, true);
          }, [cancelByGesture, selecting]);

          useEffect(() => () => {
            runRef.current += 1;
            if (noticeTimerRef.current !== null) {
              clearTimeout(noticeTimerRef.current);
              noticeTimerRef.current = null;
            }
            if (abortRef.current !== null) {
              abortRef.current.abort();
              abortRef.current = null;
            }
            if (selectionUrlRef.current !== null) {
              URL.revokeObjectURL(selectionUrlRef.current);
              selectionUrlRef.current = null;
            }
            dragRef.current = null;
            regionBusyRef.current = false;
          }, [sessionId]);

          const active = capturing || selecting;
          const disabled = capturing || selecting || inputLocked;
          const label = capturing
            ? t('g')
            : selecting
              ? t('h')
              : inputLocked
                ? t('i')
                : t('a');

          const handleClick = useCallback(() => {
            if (capturing || selecting || inputLocked) return;
            if (menuOpen) {
              setMenuOpen(false);
              triggerRef.current?.focus({ preventScroll: true });
              return;
            }
            openModeMenu();
          }, [capturing, inputLocked, menuOpen, openModeMenu, selecting]);

          const conversationForDrag = ctx.get('conversation');
          const dragAttachments = attachmentIds.length === 0
            || conversationForDrag === undefined
            || typeof conversationForDrag.resolveDraftAttachments !== 'function'
            ? []
            : conversationForDrag.resolveDraftAttachments(attachmentIds).filter(attachment =>
              attachment.kind === 'image' && attachment.file.name.startsWith('screenshot-'));
          dragAttachmentsRef.current = dragAttachments;

          // The host attachment rail owns the screenshot thumbnail itself. Make
          // that image start the same native file drag as the explicit chip,
          // without replacing or rewriting the host rail.
          useEffect(() => {
            const actions = ctx.fileDrag.actions;
            const prepared = new Map();
            let draggedImage = null;
            const release = (image) => {
              const entry = prepared.get(image);
              if (entry === undefined) return;
              prepared.delete(image);
              entry.abort.abort();
              entry.handle?.release();
            };
            const prepare = (image, attachment) => {
              if (prepared.has(image)) return;
              const entry = { abort: new AbortController(), handle: undefined, failed: false };
              prepared.set(image, entry);
              void actions.prepare({
                kind: 'blob', blob: attachment.file, name: attachment.file.name, mediaType: attachment.file.type,
              }, entry.abort.signal).then(
                (handle) => {
                  if (entry.abort.signal.aborted) handle.release();
                  else entry.handle = handle;
                },
                () => { entry.failed = true; },
              );
            };
            const findThumbnail = (event) => {
              const path = event.composedPath?.() ?? [];
              let image = null;
              for (const node of path) {
                if (node instanceof HTMLImageElement) { image = node; break; }
              }
              if (image === null || image.closest(`.${CLASS.dragChip}`) !== null) return null;
              const boundary = composerBoundaryOf(triggerRef.current);
              if (boundary === null || !boundary.contains(image)) return null;
              const attachment = dragAttachmentsRef.current.find(item =>
                item.previewUrl === image.src || item.file.name === image.alt);
              return attachment === undefined ? null : { image, attachment };
            };
            const onPointerOver = (event) => {
              if (event.buttons !== 0) return;
              const hit = findThumbnail(event);
              if (hit !== null) {
                hit.image.draggable = true;
                prepare(hit.image, hit.attachment);
              }
            };
            const onPointerDown = (event) => {
              draggedImage = null;
              if (event.button !== 0) return;
              const hit = findThumbnail(event);
              if (hit !== null) {
                hit.image.draggable = true;
                prepare(hit.image, hit.attachment);
              }
            };
            const onPointerOut = (event) => {
              if (event.buttons === 1) return;
              const hit = findThumbnail(event);
              if (hit !== null) release(hit.image);
            };
            const onDragStart = (event) => {
              const hit = findThumbnail(event);
              if (hit === null) return;
              const entry = prepared.get(hit.image);
              if (entry?.handle !== undefined) {
                draggedImage = hit.image;
                if (!entry.handle.start(event.dataTransfer, hit.image)) {
                  event.preventDefault();
                  release(hit.image);
                }
                return;
              }
              event.preventDefault();
              if (entry?.failed === true) {
                actions.reportFailure();
                release(hit.image);
                prepare(hit.image, hit.attachment);
                return;
              }
              prepare(hit.image, hit.attachment);
            };
            const onClick = (event) => {
              if (draggedImage === null) return;
              const image = draggedImage;
              draggedImage = null;
              if ((event.composedPath?.() ?? []).includes(image)) {
                event.preventDefault();
                event.stopPropagation();
              }
            };
            window.addEventListener('pointerover', onPointerOver, true);
            window.addEventListener('pointerdown', onPointerDown, true);
            window.addEventListener('pointerout', onPointerOut, true);
            window.addEventListener('dragstart', onDragStart, true);
            window.addEventListener('click', onClick, true);
            return () => {
              window.removeEventListener('pointerover', onPointerOver, true);
              window.removeEventListener('pointerdown', onPointerDown, true);
              window.removeEventListener('pointerout', onPointerOut, true);
              window.removeEventListener('dragstart', onDragStart, true);
              window.removeEventListener('click', onClick, true);
              for (const image of [...prepared.keys()]) release(image);
            };
          }, [ctx]);

          const renderShortcutRow = (target, labelKey, binding, first, disabled) => {
            const recording = recordingShortcut === target;
            const display = recording ? t('K') : formatBinding(binding);
            return h('div', { className: CLASS.shortcutRow },
              h('span', { className: CLASS.shortcutAction }, t(labelKey)),
              h('button', {
                ref: first ? shortcutFirstRef : undefined,
                type: 'button',
                className: CLASS.shortcutKey,
                disabled: disabled === true,
                'data-recording': recording ? 'true' : undefined,
                'aria-label': `${t(labelKey)}: ${display}`,
                onClick: () => startRecordingShortcut(target),
              }, display));
          };

          return h(React.Fragment, null,
            h('style', null, CSS),
            h('span', { className: CLASS.anchor },
              h('button', {
                ref: triggerRef,
                type: 'button',
                className: CLASS.button,
                'data-active': active ? 'true' : undefined,
                'aria-label': label,
                'aria-haspopup': active ? undefined : 'menu',
                'aria-expanded': active ? undefined : menuOpen,
                'aria-busy': capturing || undefined,
                title: label,
                disabled,
                onClick: handleClick,
                onMouseDown: (event) => { event.preventDefault(); },
              },
                active
                  ? h(React.Fragment, null, h('span', { className: CLASS.spinner, 'aria-hidden': true }), h('span', { className: CLASS.status }, label))
                  : h(React.Fragment, null, h(ScreenshotIcon, { size: 16 }), h(ChevronDownIcon))),
              h('span', {
                className: CLASS.srOnly, role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true',
              },
                h('span', null, announcement.slot === 0 ? announcement.text : ''),
                h('span', null, announcement.slot === 1 ? announcement.text : ''))),
            dragAttachments.length > 0 && h('div', {
              className: CLASS.dragDock, role: 'group', 'aria-label': t('C'),
            },
              dragAttachments.map(attachment => h(ScreenshotDragChip, {
                key: attachment.id,
                actions: ctx.fileDrag.actions,
                file: attachment.file,
                previewUrl: attachment.previewUrl,
                t,
              }))),
            menuOpen && menuPos !== null && h(Portal, null,
              h('div', {
                ref: menuRef,
                className: CLASS.menu,
                role: 'menu',
                'aria-label': t('b'),
                style: { left: menuPos.left, bottom: menuPos.bottom },
                onKeyDown: handleMenuKeyDown,
                onBlur: handleMenuBlur,
              },
                h('div', { className: CLASS.menuLabel, 'aria-hidden': true }, t('b')),
                h('button', {
                  ref: menuFirstItemRef,
                  type: 'button',
                  className: CLASS.menuItem,
                  role: 'menuitem',
                  'aria-keyshortcuts': shortcutAria(shortcuts.region),
                  onClick: () => { launchCapture(MODE_REGION); },
                },
                  h('span', { className: CLASS.menuIcon, 'aria-hidden': true }, h(RegionModeIcon)),
                  h('span', { className: CLASS.menuText },
                    h('span', { className: CLASS.menuTitleRow },
                      h('span', { className: CLASS.menuTitle }, t('c')),
                      h('span', { className: CLASS.menuKeys }, formatBinding(shortcuts.region))),
                    h('span', { className: CLASS.menuDetail }, t('d')))),
                h('button', {
                  type: 'button',
                  className: CLASS.menuItem,
                  role: 'menuitem',
                  'aria-keyshortcuts': shortcutAria(shortcuts.fullscreen),
                  onClick: () => { launchCapture(MODE_FULLSCREEN); },
                },
                  h('span', { className: CLASS.menuIcon, 'aria-hidden': true }, h(FullscreenModeIcon)),
                  h('span', { className: CLASS.menuText },
                    h('span', { className: CLASS.menuTitleRow },
                      h('span', { className: CLASS.menuTitle }, t('e')),
                      h('span', { className: CLASS.menuKeys }, formatBinding(shortcuts.fullscreen))),
                    h('span', { className: CLASS.menuDetail }, t('f')))),
                h('div', { className: CLASS.menuDivider, role: 'separator' }),
                h('button', {
                  type: 'button',
                  className: CLASS.menuItem,
                  role: 'menuitem',
                  onClick: openShortcutDialog,
                },
                  h('span', { className: CLASS.menuIcon, 'aria-hidden': true }, h(KeyboardIcon)),
                  h('span', { className: CLASS.menuText },
                    h('span', { className: CLASS.menuTitle }, t('F')))))),
            shortcutsOpen && h(Portal, null,
              h('div', {
                className: CLASS.shortcutModal,
                onMouseDown: (event) => {
                  if (event.target === event.currentTarget && recordingShortcut === null) closeShortcutDialog();
                },
              },
                h('div', {
                  ref: shortcutDialogRef,
                  className: CLASS.shortcutDialog,
                  role: 'dialog',
                  'aria-modal': 'true',
                  'aria-label': t('G'),
                  onKeyDown: handleShortcutDialogKeyDown,
                },
                  h('div', { className: CLASS.shortcutTitle }, t('G')),
                  h('div', { className: CLASS.shortcutIntro }, t('H')),
                  renderShortcutRow(MODE_REGION, 'I', shortcuts.region, true),
                  renderShortcutRow(MODE_FULLSCREEN, 'J', shortcuts.fullscreen, false),
                  h('div', { className: CLASS.shortcutNote }, t('N')),
                  GLOBAL_SHORTCUTS_SUPPORTED && h(React.Fragment, null,
                    h('div', { className: CLASS.shortcutSection }, t('U')),
                    h('label', { className: CLASS.shortcutToggle },
                      h('input', {
                        type: 'checkbox',
                        checked: globalShortcuts.enabled,
                        onChange: (event) => {
                          const next = { ...globalShortcuts, enabled: event.target.checked };
                          setGlobalSyncFailed(false);
                          persistGlobalShortcuts(next);
                          setGlobalShortcuts(next);
                        },
                      }),
                      h('span', null, t('V'))),
                    renderShortcutRow(TARGET_GLOBAL_REGION, 'W', globalShortcuts.region, false, !globalShortcuts.enabled),
                    renderShortcutRow(TARGET_GLOBAL_FULLSCREEN, 'X', globalShortcuts.fullscreen, false, !globalShortcuts.enabled),
                    h('div', { className: CLASS.shortcutNote }, t('Y'))),
                  shortcutError !== null
                    ? h('div', { className: CLASS.shortcutError, role: 'alert' }, t(SHORTCUT_ERROR_KEYS[shortcutError]))
                    : globalSyncFailed && h('div', { className: CLASS.shortcutError, role: 'alert' }, t('T')),
                  h('div', { className: CLASS.shortcutActions },
                    h('button', {
                      type: 'button',
                      className: CLASS.shortcutSecondary,
                      disabled: sameBinding(shortcuts.region, DEFAULT_SHORTCUTS.region)
                        && sameBinding(shortcuts.fullscreen, DEFAULT_SHORTCUTS.fullscreen)
                        && (!GLOBAL_SHORTCUTS_SUPPORTED
                          || (sameBinding(globalShortcuts.region, DEFAULT_GLOBAL_SHORTCUTS.region)
                            && sameBinding(globalShortcuts.fullscreen, DEFAULT_GLOBAL_SHORTCUTS.fullscreen))),
                      onClick: resetShortcuts,
                    }, t('M')),
                    h('button', {
                      type: 'button',
                      className: CLASS.shortcutPrimary,
                      onClick: closeShortcutDialog,
                    }, t('L')))))),
            selection !== null && h(Portal, null,
              h('div', {
                ref: overlayRef,
                className: CLASS.regionOverlay,
                role: 'dialog',
                'aria-modal': 'true',
                'aria-label': t('s'),
                tabIndex: -1,
                onKeyDown: (event) => {
                  if (event.key !== 'Tab') return;
                  event.preventDefault();
                  regionCancelRef.current?.focus({ preventScroll: true });
                },
              },
                h('div', { className: CLASS.regionBar },
                  h('span', { className: CLASS.regionHint }, regionMessage !== '' ? regionMessage : t('t')),
                  h('button', {
                    ref: regionCancelRef,
                    type: 'button',
                    className: CLASS.regionCancel,
                    onClick: cancelByGesture,
                  }, t('u'))),
                h('div', {
                  className: CLASS.regionStage,
                  onPointerDown: beginRegionDrag,
                  onPointerMove: moveRegionDrag,
                  onPointerUp: finishRegionDrag,
                  onPointerCancel: abandonRegionDrag,
                },
                  h('img', {
                    ref: imageRef,
                    className: CLASS.regionImage,
                    src: selection.url,
                    alt: '',
                    draggable: false,
                    onDragStart: (event) => { event.preventDefault(); },
                  }),
                  drag === null
                    ? h('div', { className: CLASS.regionDimmer })
                    : h('div', {
                      className: CLASS.regionSelection,
                      style: {
                        left: `${drag.left}px`,
                        top: `${drag.top}px`,
                        width: `${drag.width}px`,
                        height: `${drag.height}px`,
                      },
                    })))),
            notice !== null && h(Portal, null,
              h('div', {
                key: notice.seq, className: CLASS.toast, 'data-kind': notice.kind,
                role: notice.kind === 'error' ? 'alert' : 'status',
              },
                h('span', { className: CLASS.toastIcon, 'aria-hidden': true },
                  notice.kind === 'error' ? h(WarningIcon) : h(InfoIcon)),
                h('span', { className: CLASS.toastText }, notice.text))));
        }

        function ScreenshotDragChip({ actions, file, previewUrl, t }) {
          const drag = useDraggableFile(actions, file, file.name);
          return h('div', {
            className: CLASS.dragChip,
            draggable: true,
            role: 'group',
            'aria-label': t('E', { name: file.name }),
            title: t('E', { name: file.name }),
            onPointerEnter: drag.onPointerEnter,
            onPointerDown: drag.onPointerDown,
            onPointerLeave: drag.onPointerLeave,
            onDragStart: drag.onDragStart,
            onDragEnd: drag.onDragEnd,
          },
            h('img', { className: CLASS.dragThumb, src: previewUrl, alt: '', draggable: false }),
            h('span', { className: CLASS.dragLabel }, t('D')));
        }

        ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
          name: 'conversation.input.left',
          id: 'screenshot-8475ee16',
          order: 20,
          locale: NS,
        }, ComposerScreenshotButton));
      },
    };
  },
});
