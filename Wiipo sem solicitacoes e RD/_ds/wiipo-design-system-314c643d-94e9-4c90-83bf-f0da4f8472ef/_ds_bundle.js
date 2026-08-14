/* @ds-bundle: {"format":4,"namespace":"WiipoDesignSystem_314c64","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Link","sourcePath":"components/actions/Link.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"BadgeInteractive","sourcePath":"components/feedback/BadgeInteractive.jsx"},{"name":"BadgeSymbol","sourcePath":"components/feedback/BadgeSymbol.jsx"},{"name":"Disclaimer","sourcePath":"components/feedback/Disclaimer.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"DatePicker","sourcePath":"components/forms/DatePicker.jsx"},{"name":"DropdownMenu","sourcePath":"components/forms/DropdownMenu.jsx"},{"name":"InputOTP","sourcePath":"components/forms/InputOTP.jsx"},{"name":"InputText","sourcePath":"components/forms/InputText.jsx"},{"name":"InputTextArea","sourcePath":"components/forms/InputTextArea.jsx"},{"name":"MonthPicker","sourcePath":"components/forms/MonthPicker.jsx"},{"name":"RadioButton","sourcePath":"components/forms/RadioButton.jsx"},{"name":"SegmentedControl","sourcePath":"components/forms/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"TimePicker","sourcePath":"components/forms/TimePicker.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"AppBar","sourcePath":"components/navigation/AppBar.jsx"},{"name":"BottomBar","sourcePath":"components/navigation/BottomBar.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"},{"name":"Separator","sourcePath":"components/navigation/Separator.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"a5d59ab3fbce","components/actions/IconButton.jsx":"6dccd0b97551","components/actions/Link.jsx":"6d86e30936e0","components/feedback/Alert.jsx":"5947b5055899","components/feedback/Badge.jsx":"7ad6f504ec2c","components/feedback/BadgeInteractive.jsx":"2cb95825c22a","components/feedback/BadgeSymbol.jsx":"6c08ad483e9b","components/feedback/Disclaimer.jsx":"47d9a00ee4e6","components/feedback/Tooltip.jsx":"13b98dabbe9a","components/forms/Checkbox.jsx":"d4bca34e8418","components/forms/DatePicker.jsx":"686cd7dcc086","components/forms/DropdownMenu.jsx":"61ce71d3e666","components/forms/InputOTP.jsx":"bc396eb53baa","components/forms/InputText.jsx":"88830db220e0","components/forms/InputTextArea.jsx":"bee6f1749700","components/forms/MonthPicker.jsx":"3a95e98119b8","components/forms/RadioButton.jsx":"f762f0320fff","components/forms/SegmentedControl.jsx":"98a4efe23a4e","components/forms/Select.jsx":"c3f209c73e47","components/forms/Switch.jsx":"aa3db202923b","components/forms/TimePicker.jsx":"03400dedf97a","components/icons/Icon.jsx":"673f8f0269b1","components/icons/icon-data.js":"ffb5ba243ba9","components/navigation/AppBar.jsx":"033009e26677","components/navigation/BottomBar.jsx":"6cb8fd18045c","components/navigation/Breadcrumb.jsx":"0f1cfa0769f9","components/navigation/NavBar.jsx":"686a1d3095ad","components/navigation/Pagination.jsx":"f4ee6e590b59","components/navigation/Separator.jsx":"44f89c2d7508","components/navigation/Tabs.jsx":"87b71508acc5","ui_kits/app/BenefitScreen.jsx":"edfcf063bc90","ui_kits/app/HomeScreen.jsx":"cfb98cb1ad57","ui_kits/app/LoginScreen.jsx":"0ba40362fb1a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WiipoDesignSystem_314c64 = window.WiipoDesignSystem_314c64 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/feedback/Tooltip.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Tooltip — a small floating bubble with a pointer, shown on hover/focus of
 * its child. `placement` = top|bottom|left|right; `tone` = dark|light.
 */
function Tooltip({
  label = 'Tooltip',
  placement = 'top',
  tone = 'dark',
  children,
  style,
  className
}) {
  const [show, setShow] = useState(false);
  const dark = tone === 'dark';
  const bg = dark ? 'var(--gray-gray-900)' : 'var(--surface-card)';
  const fg = dark ? 'var(--gray-gray-50)' : 'var(--text-strong)';
  const gap = 10;
  const pos = {
    top: {
      bottom: `calc(100% + ${gap}px)`,
      left: '50%',
      transform: 'translateX(-50%)'
    },
    bottom: {
      top: `calc(100% + ${gap}px)`,
      left: '50%',
      transform: 'translateX(-50%)'
    },
    left: {
      right: `calc(100% + ${gap}px)`,
      top: '50%',
      transform: 'translateY(-50%)'
    },
    right: {
      left: `calc(100% + ${gap}px)`,
      top: '50%',
      transform: 'translateY(-50%)'
    }
  }[placement];
  const arrow = {
    top: {
      top: '100%',
      left: '50%',
      transform: 'translateX(-50%) rotate(45deg)'
    },
    bottom: {
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%) rotate(45deg)'
    },
    left: {
      left: '100%',
      top: '50%',
      transform: 'translateY(-50%) rotate(45deg)'
    },
    right: {
      right: '100%',
      top: '50%',
      transform: 'translateY(-50%) rotate(45deg)'
    }
  }[placement];
  return /*#__PURE__*/React.createElement("span", {
    className: className,
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false),
    tabIndex: 0
  }, children, show && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      zIndex: 40,
      ...pos,
      padding: '6px 10px',
      borderRadius: 'var(--radius-md)',
      background: bg,
      color: fg,
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      lineHeight: 1.3,
      whiteSpace: 'nowrap',
      boxShadow: dark ? 'var(--shadow-md)' : 'inset 0 0 0 1px var(--border-subtle), var(--shadow-md)'
    }
  }, label, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      width: 8,
      height: 8,
      background: bg,
      ...arrow
    }
  })));
}
Object.assign(__ds_scope, { Tooltip, __ds_default_components_feedback_Tooltip_1lex2m1: Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputOTP.jsx
try { (() => {
const {
  useState,
  useRef
} = React;
/**
 * One-time-password entry — a row of single-character pill/box cells.
 * `length` cells (default 4/6), numeric or text. Reports the joined value.
 */
function InputOTP({
  length = 4,
  value,
  onChange,
  error = false,
  disabled = false,
  type = 'number',
  style,
  className
}) {
  const [inner, setInner] = useState(Array(length).fill(''));
  const chars = value !== undefined ? String(value).padEnd(length, ' ').slice(0, length).split('').map(c => c === ' ' ? '' : c) : inner;
  const [focusIdx, setFocusIdx] = useState(-1);
  const refs = useRef([]);
  const update = (i, c) => {
    const next = [...chars];
    next[i] = c.slice(-1);
    if (value === undefined) setInner(next);
    onChange && onChange(next.join(''));
    if (c && i < length - 1) refs.current[i + 1]?.focus();
  };
  const onKey = (i, e) => {
    if (e.key === 'Backspace' && !chars[i] && i > 0) refs.current[i - 1]?.focus();
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      gap: 8,
      ...style
    }
  }, Array.from({
    length
  }).map((_, i) => {
    const active = focusIdx === i;
    const border = error ? 'var(--red-red-500)' : active ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
    return /*#__PURE__*/React.createElement("input", {
      key: i,
      ref: el => refs.current[i] = el,
      inputMode: type === 'number' ? 'numeric' : 'text',
      value: chars[i] || '',
      disabled: disabled,
      maxLength: 1,
      onChange: e => update(i, e.target.value),
      onKeyDown: e => onKey(i, e),
      onFocus: () => setFocusIdx(i),
      onBlur: () => setFocusIdx(-1),
      style: {
        width: 48,
        height: 56,
        textAlign: 'center',
        borderRadius: 'var(--radius-md)',
        border: `1px solid ${border}`,
        boxShadow: active && !error ? '0 0 0 3px var(--violet-violet-100)' : 'none',
        background: disabled ? 'var(--gray-gray-200)' : 'var(--surface-card)',
        outline: 'none',
        fontFamily: 'var(--font-sans)',
        fontWeight: 600,
        fontSize: 24,
        color: 'var(--text-strong)',
        transition: 'border-color .15s, box-shadow .15s'
      }
    });
  }));
}
Object.assign(__ds_scope, { InputOTP, __ds_default_components_forms_InputOTP_1dru14j: InputOTP });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputOTP.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputTextArea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Multi-line text field. Same label / helper / error / counter chrome as
 * InputText, in a rounded (not pill) container that grows to `rows`.
 */
function InputTextArea({
  label,
  value,
  defaultValue,
  onChange,
  placeholder = '',
  helper,
  error,
  required = false,
  disabled = false,
  maxLength,
  rows = 4,
  style,
  className,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const [inner, setInner] = useState(defaultValue ?? '');
  const val = value !== undefined ? value : inner;
  const set = e => {
    if (value === undefined) setInner(e.target.value);
    onChange && onChange(e);
  };
  const borderColor = error ? 'var(--red-red-500)' : focus ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: '100%',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 4px'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, label), required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--red-red-500)',
      fontSize: 14
    }
  }, "*"), maxLength && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, String(val).length, "/", maxLength)), /*#__PURE__*/React.createElement("textarea", _extends({
    value: val,
    onChange: set,
    placeholder: placeholder,
    disabled: disabled,
    rows: rows,
    maxLength: maxLength,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      padding: '12px 16px',
      resize: 'vertical',
      borderRadius: 'var(--radius-lg)',
      background: disabled ? 'var(--gray-gray-200)' : 'var(--surface-card)',
      border: `1px solid ${borderColor}`,
      boxShadow: focus && !error ? '0 0 0 3px var(--violet-violet-100)' : 'none',
      outline: 'none',
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--text-strong)',
      transition: 'border-color .15s, box-shadow .15s',
      opacity: disabled ? 0.6 : 1
    }
  }, rest)), (error || helper) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 4px',
      fontSize: 12,
      color: error ? 'var(--red-red-500)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { InputTextArea, __ds_default_components_forms_InputTextArea_15ikcta: InputTextArea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputTextArea.jsx", error: String((e && e.message) || e) }); }

// components/forms/RadioButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Single radio control with optional label. Circle with a violet ring and
 * filled dot when selected. Group them by sharing `name` + `value`/`onChange`.
 */
function RadioButton({
  checked,
  defaultChecked = false,
  onChange,
  label,
  name,
  value,
  disabled = false,
  style,
  className,
  ...rest
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const select = () => {
    if (disabled) return;
    if (checked === undefined) setInner(true);
    onChange && onChange(value ?? true);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: select,
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      background: 'var(--surface-card)',
      border: `1px solid ${on ? 'var(--violet-violet-500)' : 'var(--border-strong)'}`,
      transition: 'all .15s'
    }
  }, on && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--violet-violet-500)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { RadioButton, __ds_default_components_forms_RadioButton_m2ggyj: RadioButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/RadioButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/SegmentedControl.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Segmented control — 2 or 3 mutually-exclusive segments in a sunken pill
 * track; the active segment is a white pill with shadow.
 */
function SegmentedControl({
  segments = ['Um', 'Dois'],
  value,
  defaultIndex = 0,
  onChange,
  style,
  className
}) {
  const [inner, setInner] = useState(defaultIndex);
  const active = value !== undefined ? value : inner;
  const pick = i => {
    if (value === undefined) setInner(i);
    onChange && onChange(i);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'inline-flex',
      gap: 4,
      padding: 4,
      borderRadius: 'var(--radius-full)',
      background: 'var(--gray-gray-200)',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, segments.map((seg, i) => {
    const on = active === i;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => pick(i),
      style: {
        border: 'none',
        cursor: 'pointer',
        padding: '8px 16px',
        borderRadius: 'var(--radius-full)',
        background: on ? 'var(--surface-card)' : 'transparent',
        boxShadow: on ? 'var(--shadow-sm)' : 'none',
        fontFamily: 'var(--font-sans)',
        fontWeight: 600,
        fontSize: 14,
        color: on ? 'var(--text-strong)' : 'var(--text-muted)',
        transition: 'all .15s',
        whiteSpace: 'nowrap'
      }
    }, seg);
  }));
}
Object.assign(__ds_scope, { SegmentedControl, __ds_default_components_forms_SegmentedControl_yntg6l: SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * On/off toggle. 44×24 pill track (violet when on), 20px white thumb with
 * shadow. Controlled via `checked` or uncontrolled via `defaultChecked`.
 */
function Switch({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style,
  className,
  ...rest
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": on,
    disabled: disabled,
    onClick: toggle,
    className: className,
    style: {
      width: 44,
      height: 24,
      borderRadius: 'var(--radius-full)',
      border: 'none',
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: on ? 'flex-end' : 'flex-start',
      background: on ? 'var(--violet-violet-500)' : 'var(--gray-gray-300)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background .18s',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-md)',
      transition: 'all .18s'
    }
  }));
}
Object.assign(__ds_scope, { Switch, __ds_default_components_forms_Switch_kgb19e: Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/icons/icon-data.js
try { (() => {
// Generated by fig_materialize (moduleFormat: 'icon-data') — 188 icon(s)
// as { viewBox, body } SVG-markup entries. Render via the sibling Icon.jsx
// (<Icon name="CircleUser" />), or consume the path data directly.
let __ds_default_components_icons_icon_data_12stud1;
try {
  __ds_default_components_icons_icon_data_12stud1 = {
    "CircleUser": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 13 9 C 13 7.895 12.105 7 11 7 C 9.895 7 9 7.895 9 9 C 9 10.105 9.895 11 11 11 C 12.105 11 13 10.105 13 9 Z M 15 9 C 15 11.209 13.209 13 11 13 C 8.791 13 7 11.209 7 9 C 7 6.791 8.791 5 11 5 C 13.209 5 15 6.791 15 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 15 19.662 L 15 18 C 15 17.735 14.895 17.481 14.707 17.293 C 14.519 17.105 14.265 17 14 17 L 8 17 C 7.735 17 7.481 17.105 7.293 17.293 C 7.105 17.481 7 17.735 7 18 L 7 19.662 C 7 20.214 6.552 20.662 6 20.662 C 5.448 20.662 5 20.214 5 19.662 L 5 18 C 5 17.204 5.316 16.442 5.879 15.879 C 6.442 15.316 7.204 15 8 15 L 14 15 C 14.796 15 15.558 15.316 16.121 15.879 C 16.684 16.442 17 17.204 17 18 L 17 19.662 C 17 20.214 16.552 20.662 16 20.662 C 15.448 20.662 15 20.214 15 19.662 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconAngry": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 7.798 15.603 L 7.799 15.602 C 7.799 15.602 7.8 15.6 7.799 15.6 C 7.467 16.041 6.842 16.131 6.4 15.8 C 5.959 15.468 5.869 14.842 6.2 14.4 L 6.679 14.759 C 6.212 14.408 6.2 14.401 6.2 14.4 L 6.202 14.397 C 6.203 14.396 6.204 14.395 6.205 14.394 C 6.207 14.391 6.209 14.387 6.212 14.384 C 6.217 14.377 6.225 14.367 6.233 14.356 C 6.251 14.335 6.274 14.306 6.304 14.271 C 6.362 14.202 6.445 14.106 6.552 13.995 C 6.764 13.774 7.074 13.483 7.475 13.191 C 8.273 12.611 9.475 12 11 12 C 12.525 12 13.727 12.611 14.525 13.191 C 14.926 13.483 15.236 13.774 15.448 13.995 C 15.555 14.106 15.638 14.202 15.696 14.271 C 15.726 14.306 15.749 14.335 15.767 14.356 C 15.775 14.367 15.783 14.377 15.788 14.384 C 15.791 14.387 15.793 14.391 15.795 14.394 C 15.796 14.395 15.797 14.396 15.798 14.397 L 15.8 14.399 C 15.8 14.4 15.788 14.408 15.321 14.759 L 15.8 14.399 C 16.131 14.841 16.041 15.468 15.6 15.8 C 15.158 16.131 14.532 16.041 14.2 15.6 L 14.201 15.603 L 14.198 15.599 C 14.192 15.591 14.182 15.576 14.165 15.557 C 14.132 15.517 14.078 15.456 14.005 15.38 C 13.858 15.226 13.636 15.017 13.35 14.809 C 12.773 14.389 11.974 14 11 14 C 10.026 14 9.227 14.389 8.65 14.809 C 8.364 15.017 8.142 15.226 7.995 15.38 C 7.922 15.456 7.868 15.517 7.835 15.557 C 7.818 15.576 7.808 15.591 7.802 15.599 C 7.8 15.6 7.799 15.602 7.798 15.603 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 5.571 6.629 C 5.776 6.116 6.358 5.866 6.871 6.071 L 9.371 7.071 C 9.884 7.276 10.134 7.858 9.929 8.371 C 9.724 8.884 9.142 9.134 8.629 8.929 L 6.129 7.929 C 5.616 7.724 5.366 7.142 5.571 6.629 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 15.129 6.071 C 15.642 5.866 16.224 6.116 16.429 6.629 C 16.634 7.142 16.384 7.724 15.871 7.929 L 13.371 8.929 C 12.858 9.134 12.276 8.884 12.071 8.371 C 11.866 7.858 12.116 7.276 12.629 7.071 L 15.129 6.071 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 8.01 8 C 8.562 8 9.01 8.448 9.01 9 C 9.01 9.552 8.562 10 8.01 10 L 8 10 C 7.448 10 7 9.552 7 9 C 7 8.448 7.448 8 8 8 L 8.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14.01 8 C 14.562 8 15.01 8.448 15.01 9 C 15.01 9.552 14.562 10 14.01 10 L 14 10 C 13.448 10 13 9.552 13 9 C 13 8.448 13.448 8 14 8 L 14.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconAward": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.302 10.906 C 10.846 10.809 11.365 11.171 11.461 11.715 L 12.977 20.241 L 12.978 20.249 C 13.029 20.551 12.986 20.861 12.857 21.137 C 12.727 21.413 12.516 21.643 12.252 21.796 C 11.988 21.95 11.683 22.019 11.378 21.994 C 11.088 21.971 10.811 21.863 10.581 21.685 L 7.003 18.999 L 3.418 21.685 C 3.189 21.862 2.913 21.97 2.623 21.994 C 2.319 22.018 2.014 21.949 1.75 21.796 C 1.486 21.643 1.276 21.414 1.146 21.138 C 1.016 20.862 0.973 20.552 1.023 20.251 L 1.025 20.242 L 2.538 11.715 C 2.635 11.172 3.154 10.809 3.698 10.906 C 4.241 11.002 4.605 11.521 4.508 12.065 L 3.215 19.338 L 5.806 17.399 L 5.807 17.398 C 6.152 17.14 6.572 17 7.003 17 C 7.435 17 7.855 17.14 8.2 17.398 L 8.202 17.399 L 10.783 19.336 L 9.492 12.065 C 9.396 11.521 9.758 11.002 10.302 10.906 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/><path d=\"M 12 7 C 12 4.239 9.761 2 7 2 C 4.239 2 2 4.239 2 7 C 2 9.761 4.239 12 7 12 C 9.761 12 12 9.761 12 7 Z M 14 7 C 14 10.866 10.866 14 7 14 C 3.134 14 0 10.866 0 7 C 0 3.134 3.134 0 7 0 C 10.866 0 14 3.134 14 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/>"
    },
    "IconBadgeDollarSign": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.006 10.995 C 20.006 10.492 19.879 9.996 19.638 9.555 C 19.396 9.113 19.046 8.739 18.622 8.468 C 18.268 8.241 18.093 7.817 18.186 7.406 C 18.296 6.913 18.28 6.399 18.14 5.913 C 17.999 5.427 17.737 4.985 17.38 4.627 C 17.022 4.269 16.58 4.007 16.094 3.866 C 15.608 3.725 15.094 3.71 14.601 3.821 C 14.19 3.914 13.765 3.738 13.538 3.384 C 13.267 2.96 12.894 2.61 12.452 2.368 C 12.01 2.126 11.514 2 11.011 2 C 10.507 2 10.012 2.126 9.57 2.368 C 9.129 2.61 8.755 2.96 8.483 3.384 C 8.257 3.738 7.832 3.913 7.422 3.821 C 6.929 3.711 6.417 3.727 5.932 3.867 C 5.446 4.008 5.004 4.268 4.646 4.625 C 4.289 4.982 4.027 5.423 3.886 5.908 C 3.744 6.393 3.728 6.906 3.837 7.398 C 3.928 7.81 3.752 8.235 3.396 8.46 C 2.968 8.73 2.616 9.105 2.372 9.548 C 2.128 9.991 2 10.489 2 10.995 C 2 11.501 2.128 11.999 2.372 12.442 C 2.616 12.885 2.968 13.26 3.396 13.53 C 3.752 13.756 3.928 14.18 3.837 14.592 C 3.727 15.085 3.744 15.598 3.886 16.083 C 4.027 16.568 4.289 17.009 4.646 17.365 C 5.004 17.722 5.446 17.984 5.932 18.124 C 6.417 18.264 6.929 18.28 7.422 18.17 L 7.576 18.147 C 7.936 18.124 8.286 18.297 8.484 18.608 C 8.755 19.034 9.13 19.385 9.572 19.628 C 10.015 19.871 10.511 19.998 11.016 19.998 C 11.52 19.998 12.017 19.871 12.46 19.628 C 12.902 19.385 13.276 19.034 13.547 18.608 C 13.773 18.253 14.197 18.078 14.607 18.169 C 15.101 18.278 15.614 18.262 16.099 18.12 C 16.583 17.979 17.025 17.717 17.382 17.359 C 17.738 17.002 17.999 16.56 18.14 16.075 C 18.28 15.59 18.296 15.077 18.186 14.584 C 18.094 14.174 18.268 13.749 18.622 13.522 C 19.046 13.251 19.396 12.877 19.638 12.436 C 19.879 11.994 20.006 11.499 20.006 10.995 Z M 22.006 10.995 C 22.006 11.834 21.795 12.66 21.392 13.396 C 21.096 13.936 20.704 14.413 20.237 14.809 C 20.29 15.42 20.232 16.038 20.061 16.631 C 19.826 17.439 19.392 18.177 18.797 18.772 C 18.202 19.368 17.467 19.804 16.659 20.04 C 16.066 20.213 15.448 20.272 14.837 20.221 C 14.442 20.69 13.963 21.084 13.422 21.381 C 12.684 21.786 11.857 21.998 11.016 21.998 C 10.174 21.998 9.347 21.786 8.609 21.381 C 8.069 21.084 7.591 20.69 7.195 20.222 C 6.585 20.274 5.967 20.217 5.375 20.045 C 4.566 19.811 3.83 19.376 3.234 18.781 C 2.639 18.187 2.202 17.452 1.966 16.644 C 1.793 16.051 1.733 15.433 1.784 14.822 C 1.314 14.427 0.918 13.948 0.62 13.406 C 0.214 12.668 0 11.838 0 10.995 C 0 10.152 0.213 9.323 0.62 8.584 C 0.918 8.042 1.314 7.562 1.784 7.167 C 1.733 6.556 1.793 5.94 1.966 5.348 C 2.202 4.54 2.638 3.804 3.234 3.209 C 3.83 2.614 4.566 2.179 5.375 1.945 C 5.968 1.774 6.586 1.715 7.197 1.768 C 7.592 1.301 8.07 0.91 8.609 0.614 C 9.346 0.211 10.171 0 11.011 0 C 11.85 0 12.676 0.211 13.412 0.614 C 13.951 0.91 14.429 1.302 14.824 1.768 C 15.437 1.714 16.056 1.773 16.65 1.945 C 17.46 2.18 18.198 2.616 18.794 3.212 C 19.39 3.808 19.826 4.546 20.061 5.355 C 20.233 5.95 20.291 6.569 20.237 7.182 C 20.704 7.577 21.096 8.054 21.392 8.594 C 21.795 9.33 22.006 10.156 22.006 10.995 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.989 1.005)\"/><path d=\"M 14.011 12.995 C 14.011 12.73 13.906 12.476 13.718 12.288 C 13.53 12.101 13.276 11.995 13.011 11.995 L 9.011 11.995 C 8.215 11.995 7.452 11.679 6.89 11.116 C 6.327 10.554 6.011 9.791 6.011 8.995 C 6.011 8.2 6.327 7.437 6.89 6.874 C 7.452 6.312 8.215 5.995 9.011 5.995 L 15.011 5.995 C 15.563 5.995 16.011 6.443 16.011 6.995 C 16.011 7.547 15.563 7.995 15.011 7.995 L 9.011 7.995 C 8.746 7.995 8.491 8.101 8.304 8.288 C 8.116 8.476 8.011 8.73 8.011 8.995 C 8.011 9.26 8.116 9.515 8.304 9.702 C 8.491 9.89 8.746 9.995 9.011 9.995 L 13.011 9.995 C 13.807 9.995 14.569 10.312 15.132 10.874 C 15.695 11.437 16.011 12.2 16.011 12.995 C 16.011 13.791 15.695 14.554 15.132 15.116 C 14.569 15.679 13.807 15.995 13.011 15.995 L 7.011 15.995 C 6.459 15.995 6.011 15.547 6.011 14.995 C 6.011 14.443 6.459 13.995 7.011 13.995 L 13.011 13.995 C 13.276 13.995 13.53 13.89 13.718 13.702 C 13.906 13.515 14.011 13.26 14.011 12.995 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.989 1.005)\"/><path d=\"M 10.011 16.995 L 10.011 4.995 C 10.011 4.443 10.459 3.995 11.011 3.995 C 11.563 3.995 12.011 4.443 12.011 4.995 L 12.011 16.995 C 12.011 17.548 11.563 17.995 11.011 17.995 C 10.459 17.995 10.011 17.548 10.011 16.995 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.989 1.005)\"/>"
    },
    "IconBanknote": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 3 C 20 2.448 19.552 2 19 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 11 C 2 11.552 2.448 12 3 12 L 19 12 C 19.552 12 20 11.552 20 11 L 20 3 Z M 22 11 C 22 12.657 20.657 14 19 14 L 3 14 C 1.343 14 0 12.657 0 11 L 0 3 C 0 1.343 1.343 0 3 0 L 19 0 C 20.657 0 22 1.343 22 3 L 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 12 7 C 12 6.448 11.552 6 11 6 C 10.448 6 10 6.448 10 7 C 10 7.552 10.448 8 11 8 C 11.552 8 12 7.552 12 7 Z M 14 7 C 14 8.657 12.657 10 11 10 C 9.343 10 8 8.657 8 7 C 8 5.343 9.343 4 11 4 C 12.657 4 14 5.343 14 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 5.01 6 C 5.562 6 6.01 6.448 6.01 7 C 6.01 7.552 5.562 8 5.01 8 L 5 8 C 4.448 8 4 7.552 4 7 C 4 6.448 4.448 6 5 6 L 5.01 6 Z M 17.01 6 C 17.562 6 18.01 6.448 18.01 7 C 18.01 7.552 17.562 8 17.01 8 L 17 8 C 16.448 8 16 7.552 16 7 C 16 6.448 16.448 6 17 6 L 17.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/>"
    },
    "IconBanknoteArrowDown": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 8 L 20 3 C 20 2.735 19.895 2.481 19.707 2.293 C 19.519 2.105 19.265 2 19 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 11 C 2 11.265 2.105 11.519 2.293 11.707 C 2.481 11.895 2.735 12 3 12 L 11 12 C 11.552 12 12 12.448 12 13 C 12 13.552 11.552 14 11 14 L 3 14 C 2.204 14 1.442 13.684 0.879 13.121 C 0.316 12.558 0 11.796 0 11 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 19 0 C 19.796 0 20.558 0.316 21.121 0.879 C 21.684 1.442 22 2.204 22 3 L 22 8 C 22 8.552 21.552 9 21 9 C 20.448 9 20 8.552 20 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 20.293 13.293 C 20.683 12.902 21.317 12.902 21.707 13.293 C 22.098 13.683 22.098 14.317 21.707 14.707 L 18.707 17.707 C 18.317 18.098 17.683 18.098 17.293 17.707 L 14.293 14.707 C 13.902 14.317 13.902 13.683 14.293 13.293 C 14.683 12.902 15.317 12.902 15.707 13.293 L 18 15.586 L 20.293 13.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 17.01 6 C 17.562 6 18.01 6.448 18.01 7 C 18.01 7.552 17.562 8 17.01 8 L 17 8 C 16.448 8 16 7.552 16 7 C 16 6.448 16.448 6 17 6 L 17.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 17 17 L 17 11 C 17 10.448 17.448 10 18 10 C 18.552 10 19 10.448 19 11 L 19 17 C 19 17.552 18.552 18 18 18 C 17.448 18 17 17.552 17 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 5.01 6 C 5.562 6 6.01 6.448 6.01 7 C 6.01 7.552 5.562 8 5.01 8 L 5 8 C 4.448 8 4 7.552 4 7 C 4 6.448 4.448 6 5 6 L 5.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 12 7 C 12 6.448 11.552 6 11 6 C 10.448 6 10 6.448 10 7 C 10 7.552 10.448 8 11 8 C 11.552 8 12 7.552 12 7 Z M 14 7 C 14 8.657 12.657 10 11 10 C 9.343 10 8 8.657 8 7 C 8 5.343 9.343 4 11 4 C 12.657 4 14 5.343 14 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/>"
    },
    "IconBanknoteArrowUp": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 8 L 20 3 C 20 2.735 19.895 2.481 19.707 2.293 C 19.519 2.105 19.265 2 19 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 11 C 2 11.265 2.105 11.519 2.293 11.707 C 2.481 11.895 2.735 12 3 12 L 11 12 C 11.552 12 12 12.448 12 13 C 12 13.552 11.552 14 11 14 L 3 14 C 2.204 14 1.442 13.684 0.879 13.121 C 0.316 12.558 0 11.796 0 11 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 19 0 C 19.796 0 20.558 0.316 21.121 0.879 C 21.684 1.442 22 2.204 22 3 L 22 8 C 22 8.552 21.552 9 21 9 C 20.448 9 20 8.552 20 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 17.01 6 C 17.562 6 18.01 6.448 18.01 7 C 18.01 7.552 17.562 8 17.01 8 L 17 8 C 16.448 8 16 7.552 16 7 C 16 6.448 16.448 6 17 6 L 17.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 17 17 L 17 11 C 17 10.448 17.448 10 18 10 C 18.552 10 19 10.448 19 11 L 19 17 C 19 17.552 18.552 18 18 18 C 17.448 18 17 17.552 17 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 17.369 10.225 C 17.762 9.904 18.341 9.927 18.707 10.293 L 21.707 13.293 C 22.098 13.683 22.098 14.317 21.707 14.707 C 21.317 15.098 20.683 15.098 20.293 14.707 L 18 12.414 L 15.707 14.707 C 15.317 15.098 14.683 15.098 14.293 14.707 C 13.902 14.317 13.902 13.683 14.293 13.293 L 17.293 10.293 L 17.369 10.225 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 5.01 6 C 5.562 6 6.01 6.448 6.01 7 C 6.01 7.552 5.562 8 5.01 8 L 5 8 C 4.448 8 4 7.552 4 7 C 4 6.448 4.448 6 5 6 L 5.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 12 7 C 12 6.448 11.552 6 11 6 C 10.448 6 10 6.448 10 7 C 10 7.552 10.448 8 11 8 C 11.552 8 12 7.552 12 7 Z M 14 7 C 14 8.657 12.657 10 11 10 C 9.343 10 8 8.657 8 7 C 8 5.343 9.343 4 11 4 C 12.657 4 14 5.343 14 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/>"
    },
    "IconBanknoteFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 3 C 20 2.448 19.552 2 19 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 11 C 2 11.552 2.448 12 3 12 L 19 12 C 19.552 12 20 11.552 20 11 L 20 3 Z M 22 11 C 22 12.657 20.657 14 19 14 L 3 14 C 1.343 14 0 12.657 0 11 L 0 3 C 0 1.343 1.343 0 3 0 L 19 0 C 20.657 0 22 1.343 22 3 L 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 11 6 C 11.552 6 12 6.448 12 7 C 12 7.552 11.552 8 11 8 C 10.448 8 10 7.552 10 7 C 10 6.448 10.448 6 11 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 19 2 C 19.552 2 20 2.448 20 3 L 20 11 C 20 11.552 19.552 12 19 12 L 3 12 C 2.448 12 2 11.552 2 11 L 2 3 C 2 2.448 2.448 2 3 2 L 19 2 Z M 11 4 C 9.343 4 8 5.343 8 7 C 8 8.657 9.343 10 11 10 C 12.657 10 14 8.657 14 7 C 14 5.343 12.657 4 11 4 Z M 5 6 C 4.448 6 4 6.448 4 7 C 4 7.552 4.448 8 5 8 L 5.01 8 C 5.562 8 6.01 7.552 6.01 7 C 6.01 6.448 5.562 6 5.01 6 L 5 6 Z M 17 6 C 16.448 6 16 6.448 16 7 C 16 7.552 16.448 8 17 8 L 17.01 8 C 17.562 8 18.01 7.552 18.01 7 C 18.01 6.448 17.562 6 17.01 6 L 17 6 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 1 5)\"/>"
    },
    "IconBanknoteX": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 8 L 20 3 C 20 2.735 19.895 2.481 19.707 2.293 C 19.519 2.105 19.265 2 19 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 11 C 2 11.265 2.105 11.519 2.293 11.707 C 2.481 11.895 2.735 12 3 12 L 12 12 C 12.552 12 13 12.448 13 13 C 13 13.552 12.552 14 12 14 L 3 14 C 2.204 14 1.442 13.684 0.879 13.121 C 0.316 12.558 0 11.796 0 11 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 19 0 C 19.796 0 20.558 0.316 21.121 0.879 C 21.684 1.442 22 2.204 22 3 L 22 8 C 22 8.552 21.552 9 21 9 C 20.448 9 20 8.552 20 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 15.293 11.293 C 15.683 10.902 16.317 10.902 16.707 11.293 L 21.707 16.293 C 22.098 16.683 22.098 17.317 21.707 17.707 C 21.317 18.098 20.683 18.098 20.293 17.707 L 15.293 12.707 C 14.902 12.317 14.902 11.683 15.293 11.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 17.01 6 C 17.562 6 18.01 6.448 18.01 7 C 18.01 7.552 17.562 8 17.01 8 L 17 8 C 16.448 8 16 7.552 16 7 C 16 6.448 16.448 6 17 6 L 17.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 20.293 11.293 C 20.683 10.902 21.317 10.902 21.707 11.293 C 22.098 11.683 22.098 12.317 21.707 12.707 L 16.707 17.707 C 16.317 18.098 15.683 18.098 15.293 17.707 C 14.902 17.317 14.902 16.683 15.293 16.293 L 20.293 11.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 5.01 6 C 5.562 6 6.01 6.448 6.01 7 C 6.01 7.552 5.562 8 5.01 8 L 5 8 C 4.448 8 4 7.552 4 7 C 4 6.448 4.448 6 5 6 L 5.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/><path d=\"M 12 7 C 12 6.448 11.552 6 11 6 C 10.448 6 10 6.448 10 7 C 10 7.552 10.448 8 11 8 C 11.552 8 12 7.552 12 7 Z M 14 7 C 14 8.657 12.657 10 11 10 C 9.343 10 8 8.657 8 7 C 8 5.343 9.343 4 11 4 C 12.657 4 14 5.343 14 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 5)\"/>"
    },
    "IconBarcode": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 15 L 0 1 C 0 0.448 0.448 0 1 0 C 1.552 0 2 0.448 2 1 L 2 15 C 2 15.552 1.552 16 1 16 C 0.448 16 0 15.552 0 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 5 15 L 5 1 C 5 0.448 5.448 0 6 0 C 6.552 0 7 0.448 7 1 L 7 15 C 7 15.552 6.552 16 6 16 C 5.448 16 5 15.552 5 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 9 15 L 9 1 C 9 0.448 9.448 0 10 0 C 10.552 0 11 0.448 11 1 L 11 15 C 11 15.552 10.552 16 10 16 C 9.448 16 9 15.552 9 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 14 15 L 14 1 C 14 0.448 14.448 0 15 0 C 15.552 0 16 0.448 16 1 L 16 15 C 16 15.552 15.552 16 15 16 C 14.448 16 14 15.552 14 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 18 15 L 18 1 C 18 0.448 18.448 0 19 0 C 19.552 0 20 0.448 20 1 L 20 15 C 20 15.552 19.552 16 19 16 C 18.448 16 18 15.552 18 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/>"
    },
    "IconBell": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.865 19.5 C 11.141 19.022 11.753 18.858 12.231 19.134 C 12.709 19.41 12.873 20.022 12.597 20.5 C 12.334 20.956 11.955 21.334 11.5 21.598 C 11.044 21.861 10.526 22 10 22 C 9.473 22 8.956 21.861 8.5 21.598 C 8.044 21.334 7.664 20.956 7.401 20.5 C 7.125 20.022 7.289 19.41 7.767 19.134 C 8.245 18.858 8.857 19.022 9.133 19.5 C 9.221 19.652 9.348 19.778 9.5 19.866 C 9.652 19.954 9.824 20 10 20 C 10.175 20 10.348 19.954 10.5 19.866 C 10.651 19.778 10.777 19.652 10.865 19.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.001 1)\"/><path d=\"M 14.999 7 C 14.999 5.674 14.473 4.402 13.535 3.465 C 12.597 2.527 11.325 2 9.999 2 C 8.673 2 7.401 2.527 6.464 3.465 C 5.526 4.403 4.999 5.674 4.999 7 C 4.999 9.354 4.63 10.998 4.032 12.264 C 3.442 13.514 2.658 14.321 2 15 L 17.999 15 C 17.339 14.32 16.557 13.513 15.967 12.264 C 15.369 10.998 14.999 9.354 14.999 7 Z M 16.999 7 C 16.999 9.145 17.335 10.479 17.774 11.409 C 18.105 12.109 18.512 12.622 18.975 13.125 L 19.457 13.631 L 19.478 13.654 C 19.739 13.941 19.911 14.297 19.974 14.68 C 20.036 15.062 19.986 15.454 19.829 15.809 C 19.672 16.163 19.415 16.464 19.091 16.676 C 18.806 16.861 18.48 16.971 18.143 16.995 L 17.999 17 L 1.999 17 C 1.611 17 1.232 16.887 0.907 16.675 C 0.582 16.463 0.326 16.161 0.17 15.807 C 0.013 15.452 -0.036 15.059 0.026 14.677 C 0.089 14.294 0.261 13.939 0.522 13.652 L 0.543 13.63 C 1.207 12.944 1.783 12.342 2.224 11.409 C 2.663 10.479 2.999 9.145 2.999 7 C 2.999 5.143 3.737 3.363 5.05 2.05 C 6.362 0.737 8.143 0 9.999 0 C 11.855 0 13.636 0.737 14.949 2.05 C 16.262 3.363 16.999 5.143 16.999 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.001 1)\"/>"
    },
    "IconBlocks": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 14 L 10 20 L 15 20 C 15.265 20 15.519 19.895 15.707 19.707 C 15.895 19.519 16 19.265 16 19 L 16 14 L 10 14 Z M 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 8 20 L 8 14 L 2 14 L 2 19 Z M 3 6 C 2.735 6 2.481 6.105 2.293 6.293 C 2.105 6.481 2 6.735 2 7 L 2 12 L 8 12 L 8 6 L 3 6 Z M 10 12 L 16 12 C 16.53 12 17.039 12.211 17.414 12.586 C 17.789 12.961 18 13.47 18 14 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 L 0 7 C 0 6.204 0.316 5.442 0.879 4.879 C 1.442 4.316 2.204 4 3 4 L 8 4 C 8.53 4 9.039 4.211 9.414 4.586 C 9.789 4.961 10 5.47 10 6 L 10 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14 2 L 14 8 L 20 8 L 20 2 L 14 2 Z M 22 8 C 22 9.105 21.105 10 20 10 L 14 10 C 12.895 10 12 9.105 12 8 L 12 2 C 12 0.895 12.895 0 14 0 L 20 0 C 21.105 0 22 0.895 22 2 L 22 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconBold": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13 13 C 13 12.204 12.684 11.442 12.121 10.879 C 11.558 10.316 10.796 10 10 10 L 2 10 L 2 16 L 10 16 C 10.796 16 11.558 15.684 12.121 15.121 C 12.684 14.558 13 13.796 13 13 Z M 15 13 C 15 14.326 14.473 15.597 13.535 16.535 C 12.597 17.473 11.326 18 10 18 L 2 18 C 1.47 18 0.961 17.789 0.586 17.414 C 0.211 17.039 0 16.53 0 16 L 0 2 C 0 1.47 0.211 0.961 0.586 0.586 C 0.961 0.211 1.47 0 2 0 L 9 0 C 10.326 0 11.597 0.527 12.535 1.465 C 13.473 2.403 14 3.674 14 5 C 14 6.326 13.473 7.597 12.535 8.535 C 12.502 8.569 12.466 8.6 12.432 8.633 C 12.833 8.856 13.205 9.135 13.535 9.465 C 14.473 10.403 15 11.674 15 13 Z M 2 8 L 9 8 C 9.796 8 10.558 7.684 11.121 7.121 C 11.684 6.558 12 5.796 12 5 C 12 4.204 11.684 3.442 11.121 2.879 C 10.558 2.316 9.796 2 9 2 L 2 2 L 2 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 3)\"/>"
    },
    "IconBookCheck": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 3.5 2 C 3.102 2 2.721 2.158 2.439 2.439 C 2.158 2.721 2 3.102 2 3.5 L 2 15.338 C 2.464 15.118 2.976 15 3.5 15 L 16 15 L 16 2 L 3.5 2 Z M 2 18.5 C 2 18.898 2.158 19.279 2.439 19.561 C 2.721 19.842 3.102 20 3.5 20 L 16 20 L 16 17 L 3.5 17 C 3.102 17 2.721 17.158 2.439 17.439 C 2.158 17.721 2 18.102 2 18.5 Z M 18 20 C 18 20.53 17.789 21.039 17.414 21.414 C 17.039 21.789 16.53 22 16 22 L 3.5 22 C 2.572 22 1.682 21.631 1.025 20.975 C 0.369 20.318 0 19.428 0 18.5 L 0 3.5 C 0 2.572 0.369 1.682 1.025 1.025 C 1.682 0.369 2.572 0 3.5 0 L 16 0 C 16.53 0 17.039 0.211 17.414 0.586 C 17.789 0.961 18 1.47 18 2 L 18 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 11.293 5.793 C 11.683 5.402 12.317 5.402 12.707 5.793 C 13.098 6.183 13.098 6.817 12.707 7.207 L 8.707 11.207 C 8.317 11.598 7.683 11.598 7.293 11.207 L 5.293 9.207 C 4.902 8.817 4.902 8.183 5.293 7.793 C 5.683 7.402 6.317 7.402 6.707 7.793 L 8 9.086 L 11.293 5.793 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconBuilding": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9.01 8 C 9.562 8 10.01 8.448 10.01 9 C 10.01 9.552 9.562 10 9.01 10 L 9 10 C 8.448 10 8 9.552 8 9 C 8 8.448 8.448 8 9 8 L 9.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 9.01 12 C 9.562 12 10.01 12.448 10.01 13 C 10.01 13.552 9.562 14 9.01 14 L 9 14 C 8.448 14 8 13.552 8 13 C 8 12.448 8.448 12 9 12 L 9.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 9.01 4 C 9.562 4 10.01 4.448 10.01 5 C 10.01 5.552 9.562 6 9.01 6 L 9 6 C 8.448 6 8 5.552 8 5 C 8 4.448 8.448 4 9 4 L 9.01 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 13.01 8 C 13.562 8 14.01 8.448 14.01 9 C 14.01 9.552 13.562 10 13.01 10 L 13 10 C 12.448 10 12 9.552 12 9 C 12 8.448 12.448 8 13 8 L 13.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 13.01 12 C 13.562 12 14.01 12.448 14.01 13 C 14.01 13.552 13.562 14 13.01 14 L 13 14 C 12.448 14 12 13.552 12 13 C 12 12.448 12.448 12 13 12 L 13.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 13.01 4 C 13.562 4 14.01 4.448 14.01 5 C 14.01 5.552 13.562 6 13.01 6 L 13 6 C 12.448 6 12 5.552 12 5 C 12 4.448 12.448 4 13 4 L 13.01 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 5.01 8 C 5.562 8 6.01 8.448 6.01 9 C 6.01 9.552 5.562 10 5.01 10 L 5 10 C 4.448 10 4 9.552 4 9 C 4 8.448 4.448 8 5 8 L 5.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 5.01 12 C 5.562 12 6.01 12.448 6.01 13 C 6.01 13.552 5.562 14 5.01 14 L 5 14 C 4.448 14 4 13.552 4 13 C 4 12.448 4.448 12 5 12 L 5.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 5.01 4 C 5.562 4 6.01 4.448 6.01 5 C 6.01 5.552 5.562 6 5.01 6 L 5 6 C 4.448 6 4 5.552 4 5 C 4 4.448 4.448 4 5 4 L 5.01 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 11 21 L 11 18 L 7 18 L 7 21 C 7 21.552 6.552 22 6 22 C 5.448 22 5 21.552 5 21 L 5 18 C 5 17.47 5.211 16.961 5.586 16.586 C 5.961 16.211 6.47 16 7 16 L 11 16 C 11.53 16 12.039 16.211 12.414 16.586 C 12.789 16.961 13 17.47 13 18 L 13 21 C 13 21.552 12.552 22 12 22 C 11.448 22 11 21.552 11 21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 16 3 C 16 2.448 15.552 2 15 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 19 C 2 19.552 2.448 20 3 20 L 15 20 C 15.552 20 16 19.552 16 19 L 16 3 Z M 18 19 C 18 20.657 16.657 22 15 22 L 3 22 C 1.343 22 0 20.657 0 19 L 0 3 C 0 1.343 1.343 0 3 0 L 15 0 C 16.657 0 18 1.343 18 3 L 18 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconCable": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 14 C 20 13.735 19.895 13.481 19.707 13.293 C 19.519 13.105 19.265 13 19 13 L 17 13 C 16.735 13 16.481 13.105 16.293 13.293 C 16.105 13.481 16 13.735 16 14 L 16 16 L 20 16 L 20 14 Z M 22 16 C 22 16.53 21.789 17.039 21.414 17.414 C 21.039 17.789 20.53 18 20 18 L 16 18 C 15.47 18 14.961 17.789 14.586 17.414 C 14.211 17.039 14 16.53 14 16 L 14 14 C 14 13.204 14.316 12.442 14.879 11.879 C 15.442 11.316 16.204 11 17 11 L 19 11 C 19.796 11 20.558 11.316 21.121 11.879 C 21.684 12.442 22 13.204 22 14 L 22 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 15 19 L 15 17 C 15 16.448 15.448 16 16 16 C 16.552 16 17 16.448 17 17 L 17 19 C 17 19.552 16.552 20 16 20 C 15.448 20 15 19.552 15 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 17 12 L 17 4.5 C 17 3.837 16.736 3.201 16.268 2.732 C 15.799 2.264 15.163 2 14.5 2 C 13.837 2 13.201 2.264 12.732 2.732 C 12.264 3.201 12 3.837 12 4.5 L 12 15.5 C 12 16.693 11.526 17.838 10.682 18.682 C 9.838 19.526 8.693 20 7.5 20 C 6.307 20 5.162 19.526 4.318 18.682 C 3.474 17.838 3 16.693 3 15.5 L 3 8 C 3 7.448 3.448 7 4 7 C 4.552 7 5 7.448 5 8 L 5 15.5 C 5 16.163 5.264 16.799 5.732 17.268 C 6.201 17.736 6.837 18 7.5 18 C 8.163 18 8.799 17.736 9.268 17.268 C 9.736 16.799 10 16.163 10 15.5 L 10 4.5 C 10 3.307 10.474 2.162 11.318 1.318 C 12.162 0.474 13.307 0 14.5 0 C 15.693 0 16.838 0.474 17.682 1.318 C 18.526 2.162 19 3.307 19 4.5 L 19 12 C 19 12.552 18.552 13 18 13 C 17.448 13 17 12.552 17 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 19 19 L 19 17 C 19 16.448 19.448 16 20 16 C 20.552 16 21 16.448 21 17 L 21 19 C 21 19.552 20.552 20 20 20 C 19.448 20 19 19.552 19 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 1 3 L 1 1 C 1 0.448 1.448 0 2 0 C 2.552 0 3 0.448 3 1 L 3 3 C 3 3.552 2.552 4 2 4 C 1.448 4 1 3.552 1 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 2 4 L 2 6 C 2 6.265 2.105 6.519 2.293 6.707 C 2.481 6.895 2.735 7 3 7 L 5 7 C 5.265 7 5.519 6.895 5.707 6.707 C 5.895 6.519 6 6.265 6 6 L 6 4 L 2 4 Z M 8 6 C 8 6.796 7.684 7.558 7.121 8.121 C 6.558 8.684 5.796 9 5 9 L 3 9 C 2.204 9 1.442 8.684 0.879 8.121 C 0.316 7.558 0 6.796 0 6 L 0 4 C 0 3.47 0.211 2.961 0.586 2.586 C 0.961 2.211 1.47 2 2 2 L 6 2 C 6.53 2 7.039 2.211 7.414 2.586 C 7.789 2.961 8 3.47 8 4 L 8 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 5 3 L 5 1 C 5 0.448 5.448 0 6 0 C 6.552 0 7 0.448 7 1 L 7 3 C 7 3.552 6.552 4 6 4 C 5.448 4 5 3.552 5 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconCake": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 18 L 18 10 C 18 9.735 17.895 9.481 17.707 9.293 C 17.519 9.105 17.265 9 17 9 L 5 9 C 4.735 9 4.481 9.105 4.293 9.293 C 4.105 9.481 4 9.735 4 10 L 4 18 C 4 18.552 3.552 19 3 19 C 2.448 19 2 18.552 2 18 L 2 10 C 2 9.204 2.316 8.442 2.879 7.879 C 3.442 7.316 4.204 7 5 7 L 17 7 C 17.796 7 18.558 7.316 19.121 7.879 C 19.684 8.442 20 9.204 20 10 L 20 18 C 20 18.552 19.552 19 19 19 C 18.448 19 18 18.552 18 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 3.888 13.458 L 3.844 13.536 C 3.572 13.964 3.016 14.126 2.553 13.895 C 2.059 13.648 1.858 13.047 2.105 12.553 L 2.873 12.937 C 2.159 12.579 2.11 12.554 2.106 12.552 L 2.107 12.549 C 2.108 12.547 2.11 12.546 2.11 12.544 C 2.112 12.541 2.114 12.537 2.116 12.533 C 2.12 12.526 2.125 12.516 2.13 12.507 C 2.14 12.488 2.154 12.465 2.17 12.438 C 2.202 12.386 2.245 12.319 2.302 12.244 C 2.414 12.094 2.58 11.904 2.813 11.719 C 3.29 11.337 4.007 11 5 11 C 6.166 11 7.074 11.778 7.625 12.219 C 8.324 12.778 8.666 13 9 13 C 9.334 13 9.676 12.778 10.375 12.219 C 10.926 11.778 11.834 11 13 11 C 14.166 11 15.074 11.778 15.625 12.219 C 16.324 12.778 16.666 13 17 13 C 17.507 13 17.79 12.837 17.938 12.719 C 18.018 12.655 18.07 12.594 18.099 12.557 L 18.118 12.529 C 18.117 12.532 18.115 12.535 18.113 12.539 L 18.111 12.541 C 18.362 12.056 18.957 11.86 19.447 12.105 C 19.941 12.352 20.142 12.953 19.895 13.447 L 19 13 C 19.835 13.418 19.89 13.446 19.894 13.448 L 19.893 13.451 C 19.892 13.453 19.89 13.454 19.89 13.456 C 19.888 13.459 19.886 13.463 19.884 13.467 C 19.88 13.474 19.875 13.484 19.87 13.493 C 19.86 13.512 19.846 13.535 19.83 13.562 C 19.798 13.614 19.755 13.681 19.698 13.756 C 19.586 13.906 19.42 14.096 19.188 14.281 C 18.71 14.663 17.993 15 17 15 C 15.834 15 14.926 14.222 14.375 13.781 C 13.676 13.222 13.334 13 13 13 C 12.666 13 12.324 13.222 11.625 13.781 C 11.074 14.222 10.166 15 9 15 C 7.834 15 6.926 14.222 6.375 13.781 C 5.676 13.222 5.334 13 5 13 C 4.493 13 4.21 13.163 4.063 13.281 C 3.982 13.345 3.93 13.406 3.901 13.443 C 3.888 13.461 3.88 13.473 3.879 13.476 C 3.879 13.475 3.88 13.473 3.882 13.471 C 3.883 13.468 3.885 13.465 3.887 13.461 C 3.887 13.46 3.887 13.459 3.888 13.458 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 21 17 C 21.552 17 22 17.448 22 18 C 22 18.552 21.552 19 21 19 L 1 19 C 0.448 19 0 18.552 0 18 C 0 17.448 0.448 17 1 17 L 21 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 5 8 L 5 5 C 5 4.448 5.448 4 6 4 C 6.552 4 7 4.448 7 5 L 7 8 C 7 8.552 6.552 9 6 9 C 5.448 9 5 8.552 5 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 10 8 L 10 5 C 10 4.448 10.448 4 11 4 C 11.552 4 12 4.448 12 5 L 12 8 C 12 8.552 11.552 9 11 9 C 10.448 9 10 8.552 10 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 15 8 L 15 5 C 15 4.448 15.448 4 16 4 C 16.552 4 17 4.448 17 5 L 17 8 C 17 8.552 16.552 9 16 9 C 15.448 9 15 8.552 15 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 6.01 0 C 6.562 0 7.01 0.448 7.01 1 C 7.01 1.552 6.562 2 6.01 2 L 6 2 C 5.448 2 5 1.552 5 1 C 5 0.448 5.448 0 6 0 L 6.01 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 11.01 0 C 11.562 0 12.01 0.448 12.01 1 C 12.01 1.552 11.562 2 11.01 2 L 11 2 C 10.448 2 10 1.552 10 1 C 10 0.448 10.448 0 11 0 L 11.01 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/><path d=\"M 16.01 0 C 16.562 0 17.01 0.448 17.01 1 C 17.01 1.552 16.562 2 16.01 2 L 16 2 C 15.448 2 15 1.552 15 1 C 15 0.448 15.448 0 16 0 L 16.01 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3)\"/>"
    },
    "IconCalendar": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 5 5 L 5 1 C 5 0.448 5.448 0 6 0 C 6.552 0 7 0.448 7 1 L 7 5 C 7 5.552 6.552 6 6 6 C 5.448 6 5 5.552 5 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 13 5 L 13 1 C 13 0.448 13.448 0 14 0 C 14.552 0 15 0.448 15 1 L 15 5 C 15 5.552 14.552 6 14 6 C 13.448 6 13 5.552 13 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 5 C 18 4.448 17.552 4 17 4 L 3 4 C 2.448 4 2 4.448 2 5 L 2 19 C 2 19.552 2.448 20 3 20 L 17 20 C 17.552 20 18 19.552 18 19 L 18 5 Z M 20 19 C 20 20.657 18.657 22 17 22 L 3 22 C 1.343 22 0 20.657 0 19 L 0 5 C 0 3.343 1.343 2 3 2 L 17 2 C 18.657 2 20 3.343 20 5 L 20 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 19 8 C 19.552 8 20 8.448 20 9 C 20 9.552 19.552 10 19 10 L 1 10 C 0.448 10 0 9.552 0 9 C 0 8.448 0.448 8 1 8 L 19 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconCalendarClock": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13 13 C 13 12.448 13.448 12 14 12 C 14.552 12 15 12.448 15 13 L 15 14.645 L 16.13 15.352 C 16.598 15.644 16.741 16.262 16.448 16.73 C 16.156 17.199 15.539 17.34 15.07 17.048 L 13.47 16.048 C 13.178 15.865 13 15.545 13 15.2 L 13 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 13 5 L 13 1 C 13 0.448 13.448 0 14 0 C 14.552 0 15 0.448 15 1 L 15 5 C 15 5.552 14.552 6 14 6 C 13.448 6 13 5.552 13 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 6.5 L 18 5 C 18 4.735 17.895 4.481 17.707 4.293 C 17.519 4.105 17.265 4 17 4 L 3 4 C 2.735 4 2.481 4.105 2.293 4.293 C 2.105 4.481 2 4.735 2 5 L 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 6.5 20 C 7.052 20 7.5 20.448 7.5 21 C 7.5 21.552 7.052 22 6.5 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 L 0 5 C 0 4.204 0.316 3.442 0.879 2.879 C 1.442 2.316 2.204 2 3 2 L 17 2 C 17.796 2 18.558 2.316 19.121 2.879 C 19.684 3.442 20 4.204 20 5 L 20 6.5 C 20 7.052 19.552 7.5 19 7.5 C 18.448 7.5 18 7.052 18 6.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 6 8 C 6.552 8 7 8.448 7 9 C 7 9.552 6.552 10 6 10 L 1 10 C 0.448 10 0 9.552 0 9 C 0 8.448 0.448 8 1 8 L 6 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 5 5 L 5 1 C 5 0.448 5.448 0 6 0 C 6.552 0 7 0.448 7 1 L 7 5 C 7 5.552 6.552 6 6 6 C 5.448 6 5 5.552 5 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 19 15 C 19 12.239 16.761 10 14 10 C 11.239 10 9 12.239 9 15 C 9 17.761 11.239 20 14 20 C 16.761 20 19 17.761 19 15 Z M 21 15 C 21 18.866 17.866 22 14 22 C 10.134 22 7 18.866 7 15 C 7 11.134 10.134 8 14 8 C 17.866 8 21 11.134 21 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconCalendarDays": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 5 5 L 5 1 C 5 0.448 5.448 0 6 0 C 6.552 0 7 0.448 7 1 L 7 5 C 7 5.552 6.552 6 6 6 C 5.448 6 5 5.552 5 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 13 5 L 13 1 C 13 0.448 13.448 0 14 0 C 14.552 0 15 0.448 15 1 L 15 5 C 15 5.552 14.552 6 14 6 C 13.448 6 13 5.552 13 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 5 C 18 4.448 17.552 4 17 4 L 3 4 C 2.448 4 2 4.448 2 5 L 2 19 C 2 19.552 2.448 20 3 20 L 17 20 C 17.552 20 18 19.552 18 19 L 18 5 Z M 20 19 C 20 20.657 18.657 22 17 22 L 3 22 C 1.343 22 0 20.657 0 19 L 0 5 C 0 3.343 1.343 2 3 2 L 17 2 C 18.657 2 20 3.343 20 5 L 20 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 19 8 C 19.552 8 20 8.448 20 9 C 20 9.552 19.552 10 19 10 L 1 10 C 0.448 10 0 9.552 0 9 C 0 8.448 0.448 8 1 8 L 19 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 6.01 12 C 6.562 12 7.01 12.448 7.01 13 C 7.01 13.552 6.562 14 6.01 14 L 6 14 C 5.448 14 5 13.552 5 13 C 5 12.448 5.448 12 6 12 L 6.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 10.01 12 C 10.562 12 11.01 12.448 11.01 13 C 11.01 13.552 10.562 14 10.01 14 L 10 14 C 9.448 14 9 13.552 9 13 C 9 12.448 9.448 12 10 12 L 10.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 14.01 12 C 14.562 12 15.01 12.448 15.01 13 C 15.01 13.552 14.562 14 14.01 14 L 14 14 C 13.448 14 13 13.552 13 13 C 13 12.448 13.448 12 14 12 L 14.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 6.01 16 C 6.562 16 7.01 16.448 7.01 17 C 7.01 17.552 6.562 18 6.01 18 L 6 18 C 5.448 18 5 17.552 5 17 C 5 16.448 5.448 16 6 16 L 6.01 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 10.01 16 C 10.562 16 11.01 16.448 11.01 17 C 11.01 17.552 10.562 18 10.01 18 L 10 18 C 9.448 18 9 17.552 9 17 C 9 16.448 9.448 16 10 16 L 10.01 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 14.01 16 C 14.562 16 15.01 16.448 15.01 17 C 15.01 17.552 14.562 18 14.01 18 L 14 18 C 13.448 18 13 17.552 13 17 C 13 16.448 13.448 16 14 16 L 14.01 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconCar": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 6 C 0 5.481 0.086 4.966 0.254 4.476 L 0.3 4.365 L 1.699 1.465 C 1.712 1.438 1.727 1.411 1.742 1.386 C 2.151 0.704 2.929 0 4 0 L 11 0 C 11.876 0 12.609 0.331 13.187 0.74 L 13.425 0.919 L 13.507 0.993 C 13.967 1.453 14.525 2.036 14.964 2.5 C 15.184 2.733 15.376 2.938 15.513 3.084 C 15.515 3.086 15.517 3.089 15.52 3.092 C 15.566 3.102 15.617 3.114 15.672 3.127 C 15.955 3.191 16.352 3.283 16.805 3.39 C 17.708 3.603 18.848 3.881 19.768 4.137 C 20.968 4.449 22 5.616 22 7 L 22 10 C 22 10.527 21.819 11.044 21.432 11.432 C 21.044 11.819 20.527 12 20 12 L 18 12 C 17.448 12 17 11.552 17 11 C 17 10.448 17.448 10 18 10 L 20 10 L 20 7 C 20 6.594 19.647 6.168 19.258 6.07 C 19.249 6.068 19.241 6.066 19.232 6.063 C 18.352 5.819 17.242 5.548 16.345 5.336 C 15.898 5.23 15.507 5.14 15.228 5.076 C 15.088 5.044 14.977 5.019 14.9 5.002 C 14.862 4.993 14.832 4.987 14.813 4.982 C 14.803 4.98 14.795 4.979 14.79 4.978 C 14.788 4.977 14.786 4.977 14.785 4.977 L 14.783 4.977 C 14.585 4.933 14.406 4.829 14.268 4.681 L 14.267 4.68 C 14.266 4.679 14.265 4.678 14.264 4.677 C 14.261 4.674 14.258 4.67 14.253 4.665 C 14.243 4.655 14.229 4.64 14.211 4.62 C 14.174 4.581 14.12 4.522 14.053 4.45 C 13.918 4.306 13.728 4.105 13.511 3.875 C 13.088 3.428 12.565 2.881 12.133 2.447 C 11.756 2.156 11.384 2 11 2 L 4 2 C 3.876 2 3.663 2.09 3.477 2.384 L 2.132 5.169 C 2.045 5.437 2 5.718 2 6 L 2 10 L 4 10 C 4.552 10 5 10.448 5 11 C 5 11.552 4.552 12 4 12 L 2 12 C 1.473 12 0.956 11.819 0.568 11.432 C 0.181 11.044 0 10.527 0 10 L 0 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 6)\"/><path d=\"M 7 11 C 7 10.448 6.552 10 6 10 C 5.448 10 5 10.448 5 11 C 5 11.552 5.448 12 6 12 C 6.552 12 7 11.552 7 11 Z M 9 11 C 9 12.657 7.657 14 6 14 C 4.343 14 3 12.657 3 11 C 3 9.343 4.343 8 6 8 C 7.657 8 9 9.343 9 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 6)\"/><path d=\"M 14 10 C 14.552 10 15 10.448 15 11 C 15 11.552 14.552 12 14 12 L 8 12 C 7.448 12 7 11.552 7 11 C 7 10.448 7.448 10 8 10 L 14 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 6)\"/><path d=\"M 17 11 C 17 10.448 16.552 10 16 10 C 15.448 10 15 10.448 15 11 C 15 11.552 15.448 12 16 12 C 16.552 12 17 11.552 17 11 Z M 19 11 C 19 12.657 17.657 14 16 14 C 14.343 14 13 12.657 13 11 C 13 9.343 14.343 8 16 8 C 17.657 8 19 9.343 19 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 6)\"/>"
    },
    "IconCarTaxiFront": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12 0 C 12.552 0 13 0.448 13 1 C 13 1.552 12.552 2 12 2 L 8 2 C 7.448 2 7 1.552 7 1 C 7 0.448 7.448 0 8 0 L 12 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 13.656 3 C 14.262 3.006 14.852 3.195 15.349 3.543 C 15.837 3.886 16.212 4.367 16.426 4.924 L 17.359 7.225 L 18.293 6.292 C 18.683 5.902 19.317 5.902 19.707 6.292 C 20.098 6.683 20.098 7.317 19.707 7.707 L 17.707 9.707 C 17.47 9.944 17.129 10.047 16.801 9.98 C 16.472 9.913 16.199 9.686 16.073 9.375 L 14.573 5.675 C 14.57 5.667 14.567 5.658 14.563 5.65 C 14.493 5.461 14.366 5.297 14.2 5.181 C 14.038 5.067 13.845 5.003 13.646 4.999 L 6.4 5 C 6.393 5 6.385 5 6.377 4.999 C 6.173 4.995 5.973 5.053 5.803 5.165 C 5.633 5.278 5.501 5.439 5.426 5.628 L 3.929 9.372 C 3.804 9.684 3.53 9.912 3.201 9.98 C 2.872 10.048 2.531 9.945 2.293 9.707 L 0.293 7.707 C -0.098 7.317 -0.098 6.683 0.293 6.292 C 0.683 5.902 1.317 5.902 1.707 6.292 L 2.634 7.219 L 3.568 4.885 C 3.795 4.318 4.19 3.833 4.7 3.497 C 5.204 3.164 5.797 2.992 6.4 3.001 L 13.656 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 5.01 12 C 5.562 12 6.01 12.448 6.01 13 C 6.01 13.552 5.562 14 5.01 14 L 5 14 C 4.448 14 4 13.552 4 13 C 4 12.448 4.448 12 5 12 L 5.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 15.01 12 C 15.562 12 16.01 12.448 16.01 13 C 16.01 13.552 15.562 14 15.01 14 L 15 14 C 14.448 14 14 13.552 14 13 C 14 12.448 14.448 12 15 12 L 15.01 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 11 C 18 10.448 17.552 10 17 10 L 3 10 C 2.448 10 2 10.448 2 11 L 2 15 C 2 15.552 2.448 16 3 16 L 17 16 C 17.552 16 18 15.552 18 15 L 18 11 Z M 20 15 C 20 16.657 18.657 18 17 18 L 3 18 C 1.343 18 0 16.657 0 15 L 0 11 C 0 9.343 1.343 8 3 8 L 17 8 C 18.657 8 20 9.343 20 11 L 20 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 2 19 L 2 17 C 2 16.448 2.448 16 3 16 C 3.552 16 4 16.448 4 17 L 4 19 C 4 19.552 3.552 20 3 20 C 2.448 20 2 19.552 2 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 16 19 L 16 17 C 16 16.448 16.448 16 17 16 C 17.552 16 18 16.448 18 17 L 18 19 C 18 19.552 17.552 20 17 20 C 16.448 20 16 19.552 16 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconChartColumn": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 17 L 0 1 C 0 0.448 0.448 0 1 0 C 1.552 0 2 0.448 2 1 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 19 18 C 19.552 18 20 18.448 20 19 C 20 19.552 19.552 20 19 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 15 15 L 15 7 C 15 6.448 15.448 6 16 6 C 16.552 6 17 6.448 17 7 L 17 15 C 17 15.552 16.552 16 16 16 C 15.448 16 15 15.552 15 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 10 15 L 10 3 C 10 2.448 10.448 2 11 2 C 11.552 2 12 2.448 12 3 L 12 15 C 12 15.552 11.552 16 11 16 C 10.448 16 10 15.552 10 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 5 15 L 5 12 C 5 11.448 5.448 11 6 11 C 6.552 11 7 11.448 7 12 L 7 15 C 7 15.552 6.552 16 6 16 C 5.448 16 5 15.552 5 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconCheck": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.293 0.293 C 16.683 -0.098 17.316 -0.098 17.707 0.293 C 18.097 0.683 18.097 1.316 17.707 1.707 L 6.707 12.707 C 6.316 13.097 5.683 13.097 5.293 12.707 L 0.293 7.707 C -0.098 7.316 -0.098 6.683 0.293 6.293 C 0.683 5.902 1.316 5.902 1.707 6.293 L 6 10.586 L 16.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 5)\"/>"
    },
    "IconChefHat": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 3.002 18.004 L 3.002 12.653 C 3.002 12.664 3.007 12.656 2.986 12.626 C 2.961 12.592 2.913 12.549 2.844 12.515 L 2.648 12.415 C 1.677 11.897 0.901 11.072 0.446 10.066 C -0.041 8.994 -0.132 7.783 0.187 6.649 C 0.506 5.516 1.215 4.53 2.189 3.868 C 2.966 3.34 3.872 3.044 4.802 3.007 C 5.268 2.198 5.917 1.505 6.702 0.988 C 7.682 0.343 8.829 0 10.002 0 C 11.175 0 12.322 0.343 13.302 0.988 C 14.087 1.505 14.737 2.198 15.202 3.007 C 16.132 3.043 17.039 3.339 17.817 3.867 C 18.791 4.53 19.501 5.515 19.821 6.649 C 20.14 7.784 20.048 8.995 19.561 10.068 C 19.074 11.141 18.223 12.006 17.16 12.514 L 17.161 12.515 C 17.092 12.548 17.043 12.592 17.019 12.626 C 16.997 12.655 17.002 12.664 17.002 12.654 L 17.002 18.004 C 17.002 18.534 16.791 19.043 16.416 19.418 C 16.041 19.793 15.533 20.004 15.002 20.004 L 5.002 20.004 C 4.472 20.004 3.963 19.793 3.588 19.418 C 3.213 19.043 3.002 18.534 3.002 18.004 Z M 5.002 18.004 L 15.002 18.004 L 15.002 12.654 C 15.002 11.71 15.642 11.025 16.297 10.711 L 16.299 10.711 C 16.937 10.406 17.447 9.886 17.739 9.242 C 18.032 8.598 18.086 7.871 17.895 7.19 C 17.703 6.51 17.277 5.919 16.693 5.521 C 16.108 5.124 15.402 4.946 14.698 5.019 C 14.263 5.064 13.85 4.821 13.677 4.419 C 13.368 3.701 12.855 3.089 12.202 2.659 C 11.549 2.229 10.784 2 10.002 2 C 9.22 2 8.456 2.229 7.803 2.659 C 7.15 3.089 6.637 3.701 6.328 4.419 C 6.156 4.82 5.742 5.063 5.307 5.019 C 4.604 4.946 3.898 5.125 3.314 5.522 C 2.729 5.92 2.304 6.51 2.113 7.19 C 1.921 7.871 1.976 8.597 2.268 9.241 C 2.523 9.805 2.945 10.273 3.474 10.586 L 3.706 10.71 L 3.709 10.711 C 4.362 11.025 5.002 11.709 5.002 12.653 L 5.002 18.004 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.998 1.996)\"/><path d=\"M 16.002 14.004 C 16.555 14.004 17.002 14.452 17.002 15.004 C 17.002 15.556 16.555 16.004 16.002 16.004 L 4.002 16.004 C 3.45 16.004 3.002 15.556 3.002 15.004 C 3.002 14.452 3.45 14.004 4.002 14.004 L 16.002 14.004 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.998 1.996)\"/>"
    },
    "IconChevronDown": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12.293 0.293 C 12.683 -0.098 13.316 -0.098 13.707 0.293 C 14.097 0.683 14.097 1.316 13.707 1.707 L 7.707 7.707 C 7.316 8.097 6.683 8.097 6.293 7.707 L 0.293 1.707 C -0.098 1.316 -0.098 0.683 0.293 0.293 C 0.683 -0.098 1.316 -0.098 1.707 0.293 L 7 5.586 L 12.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 8)\"/>"
    },
    "IconChevronLeft": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6.293 0.293 C 6.683 -0.098 7.316 -0.098 7.707 0.293 C 8.097 0.683 8.097 1.316 7.707 1.707 L 2.414 7 L 7.707 12.293 C 8.097 12.683 8.097 13.316 7.707 13.707 C 7.316 14.097 6.683 14.097 6.293 13.707 L 0.293 7.707 C -0.098 7.316 -0.098 6.683 0.293 6.293 L 6.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 8 5)\"/>"
    },
    "IconChevronRight": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0.293 0.293 C 0.683 -0.098 1.316 -0.098 1.707 0.293 L 7.707 6.293 C 8.097 6.683 8.097 7.316 7.707 7.707 L 1.707 13.707 C 1.316 14.097 0.683 14.097 0.293 13.707 C -0.098 13.316 -0.098 12.683 0.293 12.293 L 5.586 7 L 0.293 1.707 C -0.098 1.316 -0.098 0.683 0.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 8 5)\"/>"
    },
    "IconChevronUp": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6.369 0.224 C 6.762 -0.096 7.341 -0.073 7.707 0.293 L 13.707 6.293 C 14.097 6.683 14.097 7.316 13.707 7.707 C 13.316 8.097 12.683 8.097 12.293 7.707 L 7 2.414 L 1.707 7.707 C 1.316 8.097 0.683 8.097 0.293 7.707 C -0.098 7.316 -0.098 6.683 0.293 6.293 L 6.293 0.293 L 6.369 0.224 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 8.000)\"/>"
    },
    "IconCircleAlert": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 10 11 L 10 7 C 10 6.448 10.448 6 11 6 C 11.552 6 12 6.448 12 7 L 12 11 C 12 11.552 11.552 12 11 12 C 10.448 12 10 11.552 10 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 11.01 14 C 11.562 14 12.01 14.448 12.01 15 C 12.01 15.552 11.562 16 11.01 16 L 11 16 C 10.448 16 10 15.552 10 15 C 10 14.448 10.448 14 11 14 L 11.01 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCircleCheck": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 13.293 8.293 C 13.683 7.902 14.317 7.902 14.707 8.293 C 15.098 8.683 15.098 9.317 14.707 9.707 L 10.707 13.707 C 10.317 14.098 9.683 14.098 9.293 13.707 L 7.293 11.707 C 6.902 11.317 6.902 10.683 7.293 10.293 C 7.683 9.902 8.317 9.902 8.707 10.293 L 10 11.586 L 13.293 8.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCircleDashed": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8.91 0.2 C 10.29 -0.067 11.71 -0.067 13.091 0.2 C 13.633 0.305 13.987 0.83 13.883 1.372 C 13.778 1.914 13.253 2.269 12.711 2.164 C 11.581 1.946 10.42 1.946 9.291 2.164 C 8.749 2.269 8.224 1.914 8.119 1.372 C 8.014 0.83 8.368 0.305 8.91 0.2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 12.711 19.837 C 13.253 19.732 13.778 20.086 13.883 20.628 C 13.987 21.17 13.633 21.695 13.091 21.8 C 11.71 22.067 10.29 22.067 8.91 21.8 C 8.368 21.695 8.014 21.17 8.119 20.628 C 8.224 20.086 8.749 19.732 9.291 19.837 C 10.42 20.055 11.581 20.055 12.711 19.837 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 15.781 2.161 C 16.091 1.704 16.713 1.584 17.17 1.893 C 18.338 2.684 19.342 3.693 20.129 4.864 C 20.437 5.322 20.316 5.944 19.857 6.252 C 19.399 6.56 18.778 6.437 18.47 5.979 C 17.826 5.022 17.004 4.197 16.049 3.549 C 15.592 3.24 15.472 2.618 15.781 2.161 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 0.2 8.91 C 0.305 8.368 0.83 8.014 1.372 8.119 C 1.914 8.224 2.269 8.749 2.164 9.291 C 1.946 10.42 1.946 11.581 2.164 12.711 C 2.269 13.253 1.914 13.778 1.372 13.883 C 0.83 13.987 0.305 13.633 0.2 13.091 C -0.067 11.71 -0.067 10.29 0.2 8.91 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 18.451 16.049 C 18.761 15.592 19.383 15.472 19.84 15.781 C 20.297 16.091 20.417 16.713 20.108 17.17 C 19.317 18.337 18.307 19.342 17.137 20.129 C 16.679 20.437 16.057 20.316 15.749 19.857 C 15.441 19.399 15.563 18.778 16.022 18.47 C 16.979 17.826 17.804 17.004 18.451 16.049 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 20.628 8.119 C 21.17 8.014 21.695 8.368 21.8 8.91 C 22.067 10.29 22.067 11.71 21.8 13.091 C 21.695 13.633 21.17 13.987 20.628 13.883 C 20.086 13.778 19.732 13.253 19.837 12.711 C 20.055 11.581 20.055 10.42 19.837 9.291 C 19.732 8.749 20.086 8.224 20.628 8.119 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 4.864 1.871 C 5.322 1.563 5.944 1.685 6.252 2.144 C 6.559 2.602 6.437 3.223 5.979 3.531 C 5.022 4.175 4.197 4.997 3.549 5.952 C 3.24 6.409 2.618 6.529 2.161 6.219 C 1.704 5.909 1.583 5.287 1.893 4.83 C 2.684 3.663 3.693 2.658 4.864 1.871 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/><path d=\"M 2.144 15.749 C 2.602 15.441 3.223 15.563 3.531 16.022 C 4.175 16.979 4.997 17.804 5.952 18.451 C 6.41 18.761 6.529 19.383 6.219 19.84 C 5.909 20.297 5.287 20.417 4.83 20.108 C 3.663 19.317 2.658 18.308 1.871 17.137 C 1.563 16.679 1.685 16.057 2.144 15.749 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.000)\"/>"
    },
    "IconCircleDollarSign": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14 13 C 14 12.735 13.895 12.481 13.707 12.293 C 13.519 12.105 13.265 12 13 12 L 9 12 C 8.204 12 7.442 11.684 6.879 11.121 C 6.316 10.558 6 9.796 6 9 C 6 8.204 6.316 7.442 6.879 6.879 C 7.442 6.316 8.204 6 9 6 L 15 6 C 15.552 6 16 6.448 16 7 C 16 7.552 15.552 8 15 8 L 9 8 C 8.735 8 8.481 8.105 8.293 8.293 C 8.105 8.481 8 8.735 8 9 C 8 9.265 8.105 9.519 8.293 9.707 C 8.481 9.895 8.735 10 9 10 L 13 10 C 13.796 10 14.558 10.316 15.121 10.879 C 15.684 11.442 16 12.204 16 13 C 16 13.796 15.684 14.558 15.121 15.121 C 14.558 15.684 13.796 16 13 16 L 7 16 C 6.448 16 6 15.552 6 15 C 6 14.448 6.448 14 7 14 L 13 14 C 13.265 14 13.519 13.895 13.707 13.707 C 13.895 13.519 14 13.265 14 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 10 17 L 10 5 C 10 4.448 10.448 4 11 4 C 11.552 4 12 4.448 12 5 L 12 17 C 12 17.552 11.552 18 11 18 C 10.448 18 10 17.552 10 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCircleDollarSignFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13 12 C 13.265 12 13.519 12.105 13.707 12.293 C 13.895 12.481 14 12.735 14 13 C 14 13.265 13.895 13.519 13.707 13.707 C 13.519 13.895 13.265 14 13 14 L 12 14 L 12 12 L 13 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 10 8 L 10 10 L 9 10 C 8.735 10 8.481 9.895 8.293 9.707 C 8.105 9.519 8 9.265 8 9 C 8 8.735 8.105 8.481 8.293 8.293 C 8.481 8.105 8.735 8 9 8 L 10 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 11 0 C 17.075 0 22 4.925 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 Z M 11 4 C 10.448 4 10 4.448 10 5 L 10 6 L 9 6 C 8.204 6 7.442 6.316 6.879 6.879 C 6.316 7.442 6 8.204 6 9 C 6 9.796 6.316 10.558 6.879 11.121 C 7.442 11.684 8.204 12 9 12 L 10 12 L 10 14 L 7 14 C 6.448 14 6 14.448 6 15 C 6 15.552 6.448 16 7 16 L 10 16 L 10 17 C 10 17.552 10.448 18 11 18 C 11.552 18 12 17.552 12 17 L 12 16 L 13 16 C 13.796 16 14.558 15.684 15.121 15.121 C 15.684 14.558 16 13.796 16 13 C 16 12.204 15.684 11.442 15.121 10.879 C 14.558 10.316 13.796 10 13 10 L 12 10 L 12 8 L 15 8 C 15.552 8 16 7.552 16 7 C 16 6.448 15.552 6 15 6 L 12 6 L 12 5 C 12 4.448 11.552 4 11 4 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCircleQuestionMark": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 8.894 5.547 C 9.708 5.069 10.665 4.894 11.596 5.053 C 12.527 5.213 13.371 5.697 13.98 6.419 C 14.588 7.142 14.921 8.056 14.92 9 L 14.907 9.281 C 14.78 10.655 13.735 11.576 12.975 12.082 C 12.539 12.373 12.111 12.586 11.795 12.726 C 11.636 12.797 11.501 12.85 11.404 12.887 C 11.356 12.906 11.317 12.92 11.288 12.93 C 11.274 12.935 11.263 12.94 11.254 12.943 C 11.25 12.944 11.246 12.946 11.243 12.947 C 11.242 12.947 11.24 12.947 11.239 12.948 L 11.237 12.949 C 10.714 13.123 10.146 12.84 9.971 12.316 C 9.797 11.793 10.079 11.226 10.602 11.051 L 10.604 11.051 C 10.606 11.05 10.611 11.049 10.618 11.046 C 10.634 11.041 10.659 11.032 10.693 11.019 C 10.76 10.993 10.861 10.953 10.983 10.899 C 11.229 10.789 11.551 10.628 11.865 10.418 C 12.555 9.959 12.92 9.469 12.92 9 L 12.92 8.998 C 12.921 8.526 12.754 8.069 12.45 7.707 C 12.146 7.346 11.723 7.104 11.258 7.024 C 10.793 6.944 10.314 7.032 9.906 7.271 C 9.499 7.51 9.19 7.886 9.033 8.331 C 8.85 8.852 8.279 9.127 7.758 8.944 C 7.237 8.761 6.964 8.189 7.147 7.668 C 7.46 6.777 8.079 6.026 8.894 5.547 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 11.01 15 C 11.562 15 12.01 15.448 12.01 16 C 12.01 16.552 11.562 17 11.01 17 L 11 17 C 10.448 17 10 16.552 10 16 C 10 15.448 10.448 15 11 15 L 11.01 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCircleX": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 13.293 7.293 C 13.683 6.902 14.317 6.902 14.707 7.293 C 15.098 7.683 15.098 8.317 14.707 8.707 L 8.707 14.707 C 8.317 15.098 7.683 15.098 7.293 14.707 C 6.902 14.317 6.902 13.683 7.293 13.293 L 13.293 7.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 7.293 7.293 C 7.683 6.902 8.317 6.902 8.707 7.293 L 14.707 13.293 C 15.098 13.683 15.098 14.317 14.707 14.707 C 14.317 15.098 13.683 15.098 13.293 14.707 L 7.293 8.707 C 6.902 8.317 6.902 7.683 7.293 7.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconClipboad": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6 2 L 6 4 L 12 4 L 12 2 L 6 2 Z M 14 4 C 14 5.105 13.105 6 12 6 L 6 6 C 4.895 6 4 5.105 4 4 L 4 2 C 4 0.895 4.895 0 6 0 L 12 0 C 13.105 0 14 0.895 14 2 L 14 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 0 19 L 0 5 C 0 4.204 0.316 3.442 0.879 2.879 C 1.442 2.316 2.204 2 3 2 L 5 2 C 5.552 2 6 2.448 6 3 C 6 3.552 5.552 4 5 4 L 3 4 C 2.735 4 2.481 4.105 2.293 4.293 C 2.105 4.481 2 4.735 2 5 L 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 15 20 C 15.265 20 15.519 19.895 15.707 19.707 C 15.895 19.519 16 19.265 16 19 L 16 5 C 16 4.735 15.895 4.481 15.707 4.293 C 15.519 4.105 15.265 4 15 4 L 13 4 C 12.448 4 12 3.552 12 3 C 12 2.448 12.448 2 13 2 L 15 2 C 15.796 2 16.558 2.316 17.121 2.879 C 17.684 3.442 18 4.204 18 5 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconClock3": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 10 5 C 10 4.448 10.448 4 11 4 C 11.552 4 12 4.448 12 5 L 12 10 L 15 10 C 15.552 10 16 10.448 16 11 C 16 11.552 15.552 12 15 12 L 11 12 C 10.448 12 10 11.552 10 11 L 10 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconClockFadding": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11 0 C 13.134 0 15.222 0.621 17.01 1.786 C 18.797 2.952 20.208 4.612 21.068 6.564 C 21.929 8.517 22.203 10.679 21.857 12.785 C 21.51 14.891 20.559 16.85 19.118 18.425 C 18.746 18.832 18.113 18.861 17.705 18.488 C 17.298 18.115 17.27 17.483 17.643 17.075 C 18.821 15.787 19.6 14.183 19.883 12.46 C 20.166 10.737 19.942 8.969 19.238 7.371 C 18.534 5.773 17.381 4.415 15.918 3.461 C 14.455 2.507 12.746 2 11 2 C 10.448 2 10 1.552 10 1 C 10 0.448 10.448 0 11 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 10 5 C 10 4.448 10.448 4 11 4 C 11.552 4 12 4.448 12 5 L 12 10.382 L 15.447 12.105 C 15.941 12.352 16.142 12.953 15.895 13.447 C 15.648 13.941 15.047 14.142 14.553 13.895 L 10.553 11.895 C 10.214 11.725 10 11.379 10 11 L 10 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 0.55 7.563 C 0.722 7.038 1.288 6.752 1.813 6.925 C 2.337 7.097 2.623 7.663 2.45 8.188 C 2.163 9.059 2.012 9.97 2 10.888 C 1.993 11.44 1.54 11.882 0.987 11.875 C 0.435 11.868 -0.007 11.414 0 10.862 C 0.014 9.741 0.199 8.628 0.55 7.563 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 1.432 14.083 C 1.938 13.863 2.527 14.095 2.747 14.602 C 3.252 15.764 3.998 16.807 4.935 17.661 C 5.342 18.033 5.371 18.666 4.999 19.074 C 4.627 19.482 3.994 19.511 3.586 19.139 C 2.441 18.094 1.531 16.819 0.913 15.398 C 0.693 14.892 0.925 14.303 1.432 14.083 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 3.88 2.616 C 4.301 2.259 4.932 2.31 5.289 2.731 C 5.647 3.151 5.595 3.782 5.174 4.14 C 4.891 4.38 4.624 4.638 4.372 4.911 C 3.999 5.318 3.366 5.345 2.959 4.972 C 2.553 4.598 2.526 3.965 2.9 3.559 C 3.207 3.225 3.534 2.91 3.88 2.616 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14.847 19.136 C 15.346 18.9 15.943 19.113 16.179 19.612 C 16.415 20.112 16.202 20.708 15.703 20.944 C 13.07 22.189 10.051 22.339 7.308 21.362 C 6.788 21.177 6.516 20.604 6.702 20.084 C 6.887 19.564 7.46 19.293 7.98 19.478 C 10.224 20.278 12.694 20.154 14.847 19.136 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCloudCog": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8.926 17.382 C 9.137 16.872 9.723 16.63 10.233 16.841 C 10.743 17.053 10.985 17.638 10.774 18.148 L 10.391 19.072 C 10.179 19.582 9.594 19.824 9.084 19.613 C 8.574 19.401 8.332 18.816 8.543 18.306 L 8.926 17.382 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 11.605 10.915 C 11.817 10.405 12.402 10.163 12.913 10.374 C 13.422 10.586 13.664 11.171 13.453 11.681 L 13.07 12.605 C 12.858 13.115 12.273 13.356 11.763 13.145 C 11.253 12.933 11.011 12.348 11.222 11.838 L 11.605 10.915 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 12.998 14.993 C 12.998 14.731 12.946 14.471 12.846 14.228 C 12.745 13.985 12.598 13.764 12.412 13.578 C 12.227 13.393 12.006 13.245 11.763 13.145 C 11.521 13.044 11.261 12.993 10.998 12.993 C 10.736 12.992 10.475 13.044 10.233 13.145 C 9.723 13.356 9.138 13.115 8.926 12.605 L 8.543 11.681 C 8.332 11.171 8.574 10.586 9.084 10.374 C 9.594 10.163 10.179 10.405 10.391 10.915 L 10.439 11.034 C 10.624 11.007 10.811 10.993 10.998 10.993 C 11.524 10.993 12.044 11.096 12.53 11.297 C 13.015 11.498 13.455 11.793 13.826 12.164 C 14.198 12.536 14.493 12.977 14.694 13.462 C 14.895 13.948 14.998 14.468 14.998 14.993 C 14.998 15.519 14.895 16.039 14.694 16.525 C 14.493 17.01 14.198 17.45 13.826 17.822 C 13.455 18.193 13.014 18.488 12.529 18.689 C 12.018 18.9 11.433 18.658 11.222 18.148 C 11.011 17.638 11.253 17.053 11.763 16.841 C 12.006 16.741 12.227 16.593 12.412 16.408 C 12.598 16.222 12.745 16.002 12.846 15.759 C 12.946 15.516 12.998 15.256 12.998 14.993 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 9.467 11.297 C 9.978 11.086 10.563 11.328 10.774 11.838 C 10.985 12.348 10.743 12.933 10.233 13.145 C 9.742 13.348 9.353 13.738 9.15 14.228 C 8.947 14.718 8.947 15.268 9.15 15.758 C 9.353 16.248 9.743 16.638 10.233 16.841 C 10.723 17.044 11.273 17.044 11.763 16.841 L 11.857 16.808 C 12.077 16.742 12.315 16.752 12.529 16.841 C 12.774 16.943 12.969 17.138 13.07 17.383 L 13.452 18.307 C 13.663 18.818 13.42 19.403 12.91 19.614 C 12.4 19.824 11.815 19.581 11.604 19.071 L 11.555 18.954 C 10.854 19.052 10.132 18.965 9.466 18.689 C 8.487 18.283 7.708 17.504 7.302 16.524 C 6.896 15.544 6.896 14.442 7.302 13.462 C 7.708 12.482 8.487 11.703 9.467 11.297 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 14.31 12.538 C 14.82 12.327 15.405 12.569 15.617 13.079 C 15.828 13.589 15.586 14.174 15.077 14.386 L 14.153 14.769 C 13.643 14.98 13.058 14.738 12.846 14.228 C 12.634 13.718 12.877 13.133 13.387 12.921 L 14.31 12.538 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 12.846 15.759 C 13.058 15.249 13.643 15.006 14.153 15.217 L 15.077 15.6 C 15.587 15.812 15.828 16.398 15.617 16.908 C 15.405 17.418 14.82 17.659 14.31 17.448 L 13.387 17.065 C 12.877 16.853 12.635 16.269 12.846 15.759 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 8.161 0.002 C 9.233 0.023 10.291 0.26 11.27 0.699 C 12.249 1.138 13.131 1.768 13.861 2.554 C 14.524 3.267 15.046 4.095 15.411 4.993 L 16.511 4.993 C 17.677 5.009 18.808 5.395 19.74 6.095 C 20.672 6.795 21.358 7.773 21.698 8.888 C 22.038 10.003 22.015 11.198 21.633 12.299 C 21.249 13.401 20.526 14.352 19.567 15.015 C 19.113 15.33 18.49 15.217 18.175 14.762 C 17.861 14.308 17.975 13.685 18.429 13.371 C 19.039 12.949 19.499 12.343 19.743 11.642 C 19.987 10.942 20.001 10.182 19.785 9.472 C 19.568 8.763 19.132 8.14 18.539 7.694 C 17.946 7.249 17.226 7.003 16.484 6.993 L 14.708 6.993 C 14.266 6.993 13.876 6.703 13.75 6.28 C 13.486 5.399 13.023 4.59 12.396 3.917 L 12.395 3.916 C 11.848 3.326 11.187 2.853 10.453 2.524 C 9.718 2.195 8.925 2.017 8.121 2.001 C 7.316 1.984 6.517 2.13 5.77 2.429 C 5.023 2.728 4.343 3.175 3.772 3.742 C 3.201 4.309 2.75 4.985 2.446 5.729 C 2.142 6.474 1.99 7.272 2.001 8.077 C 2.011 8.881 2.183 9.676 2.507 10.413 C 2.83 11.149 3.298 11.814 3.883 12.366 C 4.285 12.745 4.304 13.377 3.925 13.779 C 3.547 14.181 2.914 14.2 2.512 13.821 C 1.732 13.085 1.107 12.2 0.675 11.217 C 0.244 10.235 0.015 9.176 0.001 8.103 C -0.013 7.03 0.188 5.965 0.594 4.972 C 1 3.979 1.602 3.078 2.363 2.322 C 3.124 1.566 4.03 0.972 5.026 0.573 C 6.022 0.174 7.088 -0.02 8.161 0.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 6.379 13.079 C 6.591 12.569 7.176 12.327 7.686 12.538 L 8.61 12.921 C 9.12 13.133 9.362 13.718 9.15 14.228 C 8.938 14.738 8.353 14.98 7.843 14.769 L 6.92 14.386 C 6.41 14.174 6.168 13.589 6.379 13.079 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/><path d=\"M 7.843 15.217 C 8.353 15.006 8.938 15.248 9.15 15.758 C 9.361 16.268 9.119 16.853 8.61 17.065 L 7.686 17.448 C 7.176 17.659 6.591 17.418 6.379 16.908 C 6.168 16.398 6.41 15.812 6.92 15.6 L 7.843 15.217 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.002 2.007)\"/>"
    },
    "IconCoins": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.973 8.299 C 5.502 8.139 6.061 8.438 6.221 8.967 C 6.38 9.495 6.081 10.053 5.553 10.213 C 4.725 10.463 3.977 10.923 3.381 11.549 C 2.784 12.174 2.361 12.944 2.15 13.782 C 1.94 14.62 1.95 15.498 2.181 16.331 C 2.411 17.164 2.854 17.923 3.465 18.534 C 4.076 19.145 4.834 19.588 5.667 19.819 C 6.5 20.049 7.378 20.059 8.217 19.849 C 9.055 19.638 9.825 19.215 10.45 18.618 C 11.076 18.022 11.536 17.274 11.786 16.446 C 11.946 15.918 12.504 15.619 13.032 15.778 C 13.561 15.938 13.86 16.497 13.7 17.026 C 13.35 18.183 12.706 19.231 11.83 20.066 C 10.954 20.9 9.877 21.494 8.704 21.788 C 7.531 22.083 6.301 22.069 5.135 21.746 C 3.969 21.424 2.905 20.804 2.05 19.948 C 1.194 19.093 0.575 18.03 0.253 16.864 C -0.07 15.698 -0.084 14.468 0.211 13.295 C 0.505 12.122 1.099 11.045 1.933 10.169 C 2.768 9.293 3.816 8.649 4.973 8.299 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 1)\"/><path d=\"M 13.999 9 L 13.999 6 C 13.447 6 12.999 5.552 12.999 5 C 12.999 4.448 13.447 4 13.999 4 L 14.999 4 C 15.551 4 15.999 4.448 15.999 5 L 15.999 9 C 15.999 9.552 15.551 10 14.999 10 C 14.447 10 13.999 9.552 13.999 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 1)\"/><path d=\"M 5.59 12.355 C 6.052 12.147 6.606 12.32 6.865 12.768 L 8.865 16.232 C 9.141 16.71 8.977 17.322 8.499 17.598 C 8.021 17.874 7.409 17.71 7.133 17.232 L 5.633 14.634 C 5.155 14.91 4.543 14.746 4.267 14.268 C 3.991 13.79 4.155 13.178 4.633 12.902 L 5.499 12.402 L 5.59 12.355 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 1)\"/><path d=\"M 19.999 7 C 19.999 4.239 17.76 2 14.999 2 C 12.238 2 9.999 4.239 9.999 7 C 9.999 9.761 12.238 12 14.999 12 C 17.76 12 19.999 9.761 19.999 7 Z M 21.999 7 C 21.999 10.866 18.865 14 14.999 14 C 11.133 14 7.999 10.866 7.999 7 C 7.999 3.134 11.133 0 14.999 0 C 18.865 0 21.999 3.134 21.999 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 1)\"/>"
    },
    "IconCopy": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 9 C 20 8.448 19.552 8 19 8 L 9 8 C 8.448 8 8 8.448 8 9 L 8 19 C 8 19.552 8.448 20 9 20 L 19 20 C 19.552 20 20 19.552 20 19 L 20 9 Z M 22 19 C 22 20.657 20.657 22 19 22 L 9 22 C 7.343 22 6 20.657 6 19 L 6 9 C 6 7.343 7.343 6 9 6 L 19 6 C 20.657 6 22 7.343 22 9 L 22 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14 3 C 14 2.452 13.548 2 13 2 L 3 2 C 2.452 2 2 2.452 2 3 L 2 13 C 2 13.548 2.452 14 3 14 C 3.552 14 4 14.448 4 15 C 4 15.552 3.552 16 3 16 C 1.348 16 0 14.652 0 13 L 0 3 C 0 1.348 1.348 0 3 0 L 13 0 C 14.652 0 16 1.348 16 3 C 16 3.552 15.552 4 15 4 C 14.448 4 14 3.552 14 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconCreditCard": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 3 C 20 2.448 19.552 2 19 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 13 C 2 13.552 2.448 14 3 14 L 19 14 C 19.552 14 20 13.552 20 13 L 20 3 Z M 22 13 C 22 14.657 20.657 16 19 16 L 3 16 C 1.343 16 0 14.657 0 13 L 0 3 C 0 1.343 1.343 0 3 0 L 19 0 C 20.657 0 22 1.343 22 3 L 22 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/><path d=\"M 21 5 C 21.552 5 22 5.448 22 6 C 22 6.552 21.552 7 21 7 L 1 7 C 0.448 7 0 6.552 0 6 C 0 5.448 0.448 5 1 5 L 21 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/>"
    },
    "IconCreditCardFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 19 0 C 20.657 0 22 1.343 22 3 L 22 13 C 22 14.657 20.657 16 19 16 L 3 16 C 1.343 16 0 14.657 0 13 L 0 3 C 0 1.343 1.343 0 3 0 L 19 0 Z M 2 5 L 2 7 L 20 7 L 20 5 L 2 5 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 1 4)\"/>"
    },
    "IconDentistryMaterial": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 0 C 15.1 0 16.042 0.392 16.825 1.175 C 17.608 1.958 18 2.9 18 4 C 18 4.183 17.988 4.429 17.962 4.738 C 17.938 5.046 17.9 5.4 17.85 5.8 L 16.475 15.875 C 16.392 16.508 16.104 17.025 15.613 17.425 C 15.121 17.825 14.558 18.025 13.925 18.025 C 13.542 18.025 13.188 17.942 12.863 17.775 C 12.538 17.608 12.267 17.375 12.05 17.075 L 9.375 13.175 C 9.342 13.108 9.288 13.063 9.213 13.038 C 9.137 13.012 9.058 13 8.975 13 C 8.908 13 8.775 13.075 8.575 13.225 L 5.975 17 C 5.742 17.333 5.454 17.587 5.113 17.763 C 4.771 17.938 4.408 18.025 4.025 18.025 C 3.392 18.025 2.833 17.821 2.35 17.413 C 1.867 17.004 1.583 16.483 1.5 15.85 L 0.15 5.8 C 0.1 5.4 0.063 5.046 0.038 4.738 C 0.013 4.429 0 4.183 0 4 C 0 2.9 0.392 1.958 1.175 1.175 C 1.958 0.392 2.9 0 4 0 C 4.6 0 5.079 0.079 5.438 0.237 C 5.796 0.396 6.142 0.567 6.475 0.75 C 6.808 0.933 7.162 1.104 7.537 1.263 C 7.912 1.421 8.4 1.5 9 1.5 C 9.6 1.5 10.088 1.421 10.463 1.263 C 10.838 1.104 11.192 0.933 11.525 0.75 C 11.858 0.567 12.208 0.396 12.575 0.237 C 12.942 0.079 13.417 0 14 0 Z M 14 2 C 13.617 2 13.279 2.079 12.988 2.237 C 12.696 2.396 12.375 2.567 12.025 2.75 C 11.675 2.933 11.267 3.104 10.8 3.263 C 10.333 3.421 9.733 3.5 9 3.5 C 8.267 3.5 7.667 3.421 7.2 3.263 C 6.733 3.104 6.325 2.933 5.975 2.75 C 5.625 2.567 5.304 2.396 5.013 2.237 C 4.721 2.079 4.383 2 4 2 C 3.45 2 2.979 2.196 2.588 2.588 C 2.196 2.979 2 3.45 2 4 C 2 4.133 2.008 4.325 2.025 4.575 C 2.042 4.825 2.075 5.117 2.125 5.45 L 3.5 15.575 C 3.517 15.708 3.575 15.813 3.675 15.887 C 3.775 15.963 3.892 16 4.025 16 C 4.108 16 4.183 15.983 4.25 15.95 C 4.317 15.917 4.367 15.867 4.4 15.8 L 6.925 12.1 C 7.158 11.767 7.458 11.5 7.825 11.3 C 8.192 11.1 8.583 11 9 11 C 9.417 11 9.808 11.1 10.175 11.3 C 10.542 11.5 10.842 11.767 11.075 12.1 L 13.65 15.875 C 13.683 15.925 13.725 15.963 13.775 15.988 C 13.825 16.013 13.883 16.025 13.95 16.025 C 14.083 16.025 14.204 15.988 14.313 15.913 C 14.421 15.838 14.483 15.733 14.5 15.6 L 15.875 5.45 C 15.925 5.117 15.958 4.825 15.975 4.575 C 15.992 4.325 16 4.133 16 4 C 16 3.45 15.804 2.979 15.413 2.588 C 15.021 2.196 14.55 2 14 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 2.125)\"/>"
    },
    "IconDollarSign": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6 21 L 6 1 C 6 0.448 6.448 0 7 0 C 7.552 0 8 0.448 8 1 L 8 21 C 8 21.552 7.552 22 7 22 C 6.448 22 6 21.552 6 21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/><path d=\"M 12 14.5 C 12 13.837 11.736 13.201 11.268 12.732 C 10.799 12.264 10.163 12 9.5 12 L 4.5 12 C 3.307 12 2.162 11.526 1.318 10.682 C 0.474 9.838 0 8.693 0 7.5 C 0 6.307 0.474 5.162 1.318 4.318 C 2.162 3.474 3.307 3 4.5 3 L 12 3 C 12.552 3 13 3.448 13 4 C 13 4.552 12.552 5 12 5 L 4.5 5 C 3.837 5 3.201 5.264 2.732 5.732 C 2.264 6.201 2 6.837 2 7.5 C 2 8.163 2.264 8.799 2.732 9.268 C 3.201 9.736 3.837 10 4.5 10 L 9.5 10 C 10.693 10 11.838 10.474 12.682 11.318 C 13.526 12.162 14 13.307 14 14.5 C 14 15.693 13.526 16.838 12.682 17.682 C 11.838 18.526 10.693 19 9.5 19 L 1 19 C 0.448 19 0 18.552 0 18 C 0 17.448 0.448 17 1 17 L 9.5 17 C 10.163 17 10.799 16.736 11.268 16.268 C 11.736 15.799 12 15.163 12 14.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/>"
    },
    "IconDownload": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 13 L 9 1 C 9 0.448 9.448 0 10 0 C 10.552 0 11 0.448 11 1 L 11 13 C 11 13.552 10.552 14 10 14 C 9.448 14 9 13.552 9 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0 17 L 0 13 C 0 12.448 0.448 12 1 12 C 1.552 12 2 12.448 2 13 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 17 18 C 17.265 18 17.519 17.895 17.707 17.707 C 17.895 17.519 18 17.265 18 17 L 18 13 C 18 12.448 18.448 12 19 12 C 19.552 12 20 12.448 20 13 L 20 17 C 20 17.796 19.684 18.558 19.121 19.121 C 18.558 19.684 17.796 20 17 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 14.293 7.293 C 14.683 6.902 15.317 6.902 15.707 7.293 C 16.098 7.683 16.098 8.317 15.707 8.707 L 10.707 13.707 C 10.317 14.098 9.683 14.098 9.293 13.707 L 4.293 8.707 C 3.902 8.317 3.902 7.683 4.293 7.293 C 4.683 6.902 5.317 6.902 5.707 7.293 L 10 11.586 L 14.293 7.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconDumbbell": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8.717 4.061 C 8.717 3.667 8.795 3.276 8.946 2.912 C 9.096 2.548 9.318 2.217 9.596 1.938 C 9.875 1.66 10.206 1.439 10.57 1.288 C 10.933 1.137 11.323 1.061 11.717 1.061 C 12.111 1.061 12.502 1.137 12.866 1.288 C 13.131 1.398 13.378 1.547 13.601 1.727 C 13.747 1.415 13.945 1.126 14.193 0.878 C 14.755 0.316 15.518 0 16.314 0 C 17.109 0 17.872 0.316 18.435 0.879 L 21.263 3.707 L 21.461 3.925 C 21.648 4.152 21.8 4.407 21.913 4.68 C 22.064 5.044 22.142 5.434 22.142 5.828 C 22.142 6.222 22.065 6.613 21.914 6.977 C 21.764 7.34 21.542 7.671 21.264 7.949 C 21.018 8.195 20.729 8.392 20.414 8.54 C 20.844 9.071 21.082 9.735 21.082 10.425 C 21.082 11.22 20.766 11.983 20.203 12.546 C 19.641 13.109 18.877 13.425 18.081 13.425 C 17.286 13.425 16.523 13.109 15.96 12.546 L 9.596 6.183 C 9.318 5.904 9.096 5.573 8.946 5.209 C 8.795 4.845 8.717 4.455 8.717 4.061 Z M 10.717 4.061 C 10.717 4.192 10.743 4.322 10.793 4.443 C 10.844 4.565 10.917 4.675 11.01 4.768 L 17.374 11.132 C 17.562 11.319 17.816 11.425 18.081 11.425 C 18.347 11.425 18.602 11.319 18.789 11.132 C 18.977 10.944 19.082 10.69 19.082 10.425 C 19.082 10.16 18.977 9.904 18.789 9.717 L 17.021 7.95 C 16.63 7.56 16.63 6.927 17.021 6.536 C 17.387 6.17 17.966 6.147 18.359 6.467 L 18.435 6.536 L 18.508 6.603 C 18.686 6.748 18.91 6.828 19.142 6.828 C 19.273 6.828 19.403 6.802 19.525 6.752 C 19.646 6.702 19.756 6.628 19.849 6.535 C 19.942 6.442 20.016 6.332 20.066 6.211 C 20.116 6.09 20.142 5.959 20.142 5.828 C 20.142 5.697 20.116 5.567 20.066 5.445 C 20.028 5.355 19.977 5.27 19.915 5.194 L 19.849 5.121 L 17.021 2.293 C 16.833 2.105 16.579 2 16.314 2 C 16.049 2 15.794 2.105 15.607 2.293 C 15.419 2.48 15.314 2.735 15.314 3 C 15.314 3.265 15.419 3.519 15.607 3.707 C 15.997 4.098 15.996 4.731 15.606 5.121 C 15.24 5.487 14.661 5.51 14.268 5.189 L 14.192 5.121 L 12.425 3.353 C 12.332 3.26 12.221 3.187 12.1 3.137 C 11.979 3.087 11.848 3.061 11.717 3.061 C 11.586 3.061 11.456 3.086 11.334 3.137 C 11.213 3.187 11.103 3.261 11.01 3.354 C 10.917 3.446 10.844 3.556 10.793 3.678 C 10.743 3.799 10.717 3.929 10.717 4.061 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.929 0.929)\"/><path d=\"M 2.264 18.464 C 2.655 18.074 3.288 18.074 3.678 18.464 C 4.069 18.854 4.069 19.488 3.678 19.878 L 2.278 21.278 C 1.888 21.669 1.254 21.669 0.864 21.278 C 0.474 20.888 0.474 20.255 0.864 19.864 L 2.264 18.464 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.929 0.929)\"/><path d=\"M 19.864 0.864 C 20.255 0.474 20.888 0.474 21.278 0.864 C 21.669 1.254 21.669 1.888 21.278 2.278 L 19.878 3.678 C 19.488 4.069 18.854 4.069 18.464 3.678 C 18.074 3.288 18.074 2.655 18.464 2.264 L 19.864 0.864 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.929 0.929)\"/><path d=\"M 0 16.314 C 0 15.518 0.316 14.755 0.878 14.193 C 1.126 13.945 1.415 13.747 1.727 13.601 C 1.547 13.378 1.398 13.131 1.288 12.866 C 1.137 12.502 1.061 12.111 1.061 11.717 C 1.061 11.323 1.137 10.933 1.288 10.57 C 1.439 10.206 1.66 9.875 1.938 9.596 C 2.217 9.318 2.548 9.096 2.912 8.946 C 3.276 8.795 3.667 8.717 4.061 8.717 C 4.455 8.717 4.845 8.795 5.209 8.946 C 5.573 9.096 5.904 9.318 6.183 9.596 L 12.546 15.96 C 13.109 16.523 13.425 17.286 13.425 18.081 C 13.425 18.877 13.109 19.641 12.546 20.203 C 11.983 20.766 11.22 21.082 10.425 21.082 C 9.735 21.082 9.071 20.844 8.54 20.414 C 8.392 20.729 8.195 21.018 7.949 21.264 C 7.671 21.542 7.34 21.764 6.977 21.914 C 6.613 22.065 6.222 22.142 5.828 22.142 C 5.132 22.142 4.461 21.9 3.927 21.462 L 3.707 21.263 L 0.879 18.435 C 0.316 17.872 0 17.109 0 16.314 Z M 3.061 11.717 C 3.061 11.848 3.087 11.979 3.137 12.1 C 3.187 12.221 3.261 12.332 3.354 12.425 L 5.121 14.192 L 5.189 14.268 C 5.51 14.661 5.487 15.24 5.121 15.606 C 4.731 15.996 4.098 15.997 3.707 15.607 L 3.696 15.596 C 3.51 15.415 3.26 15.314 3 15.314 C 2.735 15.314 2.48 15.419 2.293 15.607 C 2.105 15.794 2 16.049 2 16.314 C 2 16.579 2.105 16.833 2.293 17.021 L 5.121 19.849 L 5.194 19.915 C 5.372 20.061 5.596 20.142 5.828 20.142 C 5.959 20.142 6.09 20.116 6.211 20.066 C 6.332 20.016 6.442 19.942 6.535 19.849 C 6.628 19.756 6.702 19.646 6.752 19.525 C 6.802 19.403 6.828 19.273 6.828 19.142 C 6.828 19.011 6.803 18.88 6.753 18.759 C 6.703 18.638 6.629 18.528 6.536 18.435 C 6.146 18.044 6.146 17.411 6.536 17.021 C 6.927 16.63 7.56 16.63 7.95 17.021 L 9.718 18.789 C 9.905 18.977 10.16 19.082 10.425 19.082 C 10.69 19.082 10.944 18.977 11.132 18.789 C 11.319 18.602 11.425 18.347 11.425 18.081 C 11.425 17.816 11.319 17.562 11.132 17.374 L 4.768 11.01 C 4.675 10.917 4.565 10.844 4.443 10.793 C 4.322 10.743 4.192 10.717 4.061 10.717 C 3.929 10.717 3.799 10.743 3.678 10.793 C 3.556 10.844 3.446 10.917 3.354 11.01 C 3.261 11.103 3.187 11.213 3.137 11.334 C 3.086 11.456 3.061 11.586 3.061 11.717 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.929 0.929)\"/><path d=\"M 12.764 7.964 C 13.154 7.574 13.787 7.574 14.178 7.964 C 14.568 8.355 14.568 8.988 14.178 9.378 L 9.378 14.178 C 8.988 14.568 8.355 14.568 7.964 14.178 C 7.574 13.787 7.574 13.154 7.964 12.764 L 12.764 7.964 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.929 0.929)\"/>"
    },
    "IconEllipsis": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 7 2 C 7 0.895 7.895 0 9 0 C 10.105 0 11 0.895 11 2 C 11 3.105 10.105 4 9 4 C 7.895 4 7 3.105 7 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 10)\"/><path d=\"M 14 2 C 14 0.895 14.895 0 16 0 C 17.105 0 18 0.895 18 2 C 18 3.105 17.105 4 16 4 C 14.895 4 14 3.105 14 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 10)\"/><path d=\"M 0 2 C 0 0.895 0.895 0 2 0 C 3.105 0 4 0.895 4 2 C 4 3.105 3.105 4 2 4 C 0.895 4 0 3.105 0 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 10)\"/>"
    },
    "IconEllipsisVertical": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 9 C 0 7.895 0.895 7 2 7 C 3.105 7 4 7.895 4 9 C 4 10.105 3.105 11 2 11 C 0.895 11 0 10.105 0 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 10 3)\"/><path d=\"M 0 2 C 0 0.895 0.895 0 2 0 C 3.105 0 4 0.895 4 2 C 4 3.105 3.105 4 2 4 C 0.895 4 0 3.105 0 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 10 3)\"/><path d=\"M 0 16 C 0 14.895 0.895 14 2 14 C 3.105 14 4 14.895 4 16 C 4 17.105 3.105 18 2 18 C 0.895 18 0 17.105 0 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 10 3)\"/>"
    },
    "IconExternalLink": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 7 L 18 2 L 13 2 C 12.448 2 12 1.552 12 1 C 12 0.448 12.448 0 13 0 L 19 0 C 19.552 0 20 0.448 20 1 L 20 7 C 20 7.552 19.552 8 19 8 C 18.448 8 18 7.552 18 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18.293 0.293 C 18.683 -0.098 19.317 -0.098 19.707 0.293 C 20.098 0.683 20.098 1.317 19.707 1.707 L 8.707 12.707 C 8.317 13.098 7.683 13.098 7.293 12.707 C 6.902 12.317 6.902 11.683 7.293 11.293 L 18.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0 17 L 0 6 C 0 5.204 0.316 4.442 0.879 3.879 C 1.442 3.316 2.204 3 3 3 L 9 3 C 9.552 3 10 3.448 10 4 C 10 4.552 9.552 5 9 5 L 3 5 C 2.735 5 2.481 5.105 2.293 5.293 C 2.105 5.481 2 5.735 2 6 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 14 18 C 14.265 18 14.519 17.895 14.707 17.707 C 14.895 17.519 15 17.265 15 17 L 15 11 C 15 10.448 15.448 10 16 10 C 16.552 10 17 10.448 17 11 L 17 17 C 17 17.796 16.684 18.558 16.121 19.121 C 15.558 19.684 14.796 20 14 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconEye": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.001 0 C 13.328 0 15.602 0.691 17.536 1.985 C 19.349 3.199 20.786 4.891 21.689 6.87 L 21.863 7.271 L 21.876 7.304 C 22.042 7.753 22.043 8.246 21.876 8.695 C 21.872 8.706 21.868 8.718 21.863 8.729 C 20.976 10.88 19.47 12.719 17.536 14.014 C 15.602 15.308 13.328 15.999 11.001 15.999 C 8.674 15.999 6.399 15.308 4.465 14.014 C 2.531 12.719 1.025 10.88 0.138 8.729 C 0.133 8.718 0.129 8.706 0.125 8.695 C -0.042 8.246 -0.042 7.753 0.125 7.304 L 0.138 7.271 C 1.025 5.119 2.531 3.28 4.465 1.985 C 6.399 0.691 8.674 0 11.001 0 Z M 11.001 2 C 9.07 2 7.182 2.573 5.577 3.647 C 3.983 4.715 2.739 6.229 2.001 7.999 C 2.739 9.77 3.982 11.284 5.577 12.352 C 7.182 13.426 9.07 13.999 11.001 13.999 C 12.932 13.999 14.819 13.425 16.424 12.352 C 18.018 11.284 19.261 9.77 19.999 7.999 C 19.261 6.229 18.018 4.715 16.424 3.647 C 14.819 2.574 12.932 2 11.001 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 4.001)\"/><path d=\"M 13 7.999 C 13 6.895 12.105 5.999 11 5.999 C 9.896 5.999 9 6.895 9 7.999 C 9 9.104 9.896 9.999 11 9.999 C 12.105 9.999 13 9.104 13 7.999 Z M 15 7.999 C 15 10.209 13.21 11.999 11 11.999 C 8.791 11.999 7 10.209 7 7.999 C 7 5.79 8.791 3.999 11 3.999 C 13.21 3.999 15 5.79 15 7.999 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 4.001)\"/>"
    },
    "IconEyeClosed": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13.061 6.774 C 13.601 6.654 14.135 6.994 14.255 7.533 L 14.977 10.783 C 15.096 11.323 14.756 11.857 14.217 11.977 C 13.678 12.096 13.144 11.756 13.024 11.217 L 12.302 7.967 C 12.182 7.428 12.522 6.893 13.061 6.774 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 7.000)\"/><path d=\"M 0.658 0.061 C 1.176 -0.128 1.75 0.139 1.94 0.658 C 2.618 2.516 3.85 4.12 5.471 5.254 C 7.092 6.388 9.022 6.996 11 6.996 C 12.978 6.996 14.909 6.388 16.53 5.254 C 18.15 4.12 19.383 2.516 20.061 0.658 C 20.25 0.139 20.824 -0.128 21.343 0.061 C 21.862 0.25 22.129 0.824 21.94 1.343 C 21.121 3.586 19.633 5.524 17.676 6.893 C 15.719 8.262 13.388 8.996 11 8.996 C 8.612 8.996 6.281 8.262 4.325 6.893 C 2.368 5.524 0.879 3.586 0.061 1.343 C -0.128 0.824 0.139 0.25 0.658 0.061 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 7.000)\"/><path d=\"M 16.63 5.186 C 17.052 4.83 17.683 4.884 18.039 5.306 L 19.766 7.357 C 20.121 7.779 20.067 8.41 19.644 8.766 C 19.222 9.121 18.591 9.067 18.235 8.645 L 16.51 6.595 C 16.154 6.172 16.208 5.541 16.63 5.186 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 7.000)\"/><path d=\"M 3.961 5.306 C 4.317 4.883 4.948 4.83 5.37 5.186 C 5.793 5.541 5.847 6.172 5.492 6.595 L 3.765 8.645 C 3.409 9.067 2.778 9.121 2.356 8.766 C 1.933 8.41 1.88 7.779 2.236 7.357 L 3.961 5.306 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 7.000)\"/><path d=\"M 7.746 7.533 C 7.866 6.995 8.4 6.654 8.939 6.774 C 9.478 6.893 9.818 7.428 9.699 7.967 L 8.977 11.217 C 8.857 11.756 8.323 12.097 7.783 11.977 C 7.244 11.857 6.904 11.323 7.024 10.783 L 7.746 7.533 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 7.000)\"/>"
    },
    "IconEyeOff": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9.615 3.083 C 12.161 2.78 14.737 3.318 16.948 4.616 C 19.021 5.832 20.668 7.653 21.671 9.83 L 21.863 10.27 L 21.876 10.303 C 22.043 10.752 22.043 11.246 21.876 11.695 C 21.872 11.706 21.868 11.717 21.863 11.728 C 21.462 12.702 20.93 13.617 20.284 14.45 C 19.946 14.886 19.318 14.966 18.882 14.627 C 18.446 14.289 18.366 13.66 18.704 13.224 C 19.233 12.543 19.667 11.794 19.999 10.998 C 19.186 9.046 17.761 7.411 15.937 6.34 C 14.102 5.264 11.964 4.817 9.852 5.069 C 9.303 5.134 8.806 4.742 8.74 4.194 C 8.675 3.646 9.067 3.149 9.615 3.083 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1)\"/><path d=\"M 8.123 8.222 C 8.507 7.824 9.14 7.813 9.537 8.196 C 9.935 8.58 9.945 9.213 9.562 9.61 C 9.198 9.987 8.996 10.493 9 11.017 C 9.005 11.542 9.215 12.043 9.586 12.414 C 9.957 12.785 10.458 12.995 10.983 13 C 11.507 13.004 12.013 12.803 12.39 12.438 C 12.787 12.055 13.42 12.066 13.804 12.463 C 14.188 12.86 14.176 13.493 13.78 13.877 C 13.025 14.605 12.014 15.009 10.965 15 C 9.917 14.991 8.914 14.57 8.172 13.828 C 7.431 13.086 7.009 12.084 7 11.035 C 6.991 9.986 7.395 8.976 8.123 8.222 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1)\"/><path d=\"M 4.998 4.65 C 5.473 4.368 6.086 4.523 6.368 4.998 C 6.65 5.473 6.494 6.086 6.019 6.368 C 4.217 7.44 2.807 9.064 2.001 10.999 C 2.534 12.279 3.333 13.431 4.347 14.377 C 5.369 15.331 6.585 16.054 7.911 16.497 C 9.237 16.94 10.644 17.093 12.034 16.944 C 13.424 16.796 14.767 16.351 15.97 15.639 C 16.445 15.357 17.058 15.514 17.34 15.989 C 17.621 16.465 17.464 17.078 16.989 17.36 C 15.539 18.218 13.922 18.755 12.246 18.934 C 10.57 19.112 8.876 18.929 7.277 18.395 C 5.679 17.861 4.214 16.989 2.982 15.839 C 1.751 14.689 0.78 13.287 0.138 11.73 C 0.133 11.719 0.129 11.707 0.125 11.695 C -0.042 11.247 -0.042 10.753 0.125 10.304 L 0.138 10.271 C 1.107 7.92 2.813 5.948 4.998 4.65 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1)\"/><path d=\"M 0.293 0.293 C 0.684 -0.098 1.317 -0.098 1.707 0.293 L 21.707 20.293 C 22.098 20.683 22.098 21.316 21.707 21.707 C 21.317 22.097 20.684 22.097 20.293 21.707 L 0.293 1.707 C -0.097 1.316 -0.097 0.683 0.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1)\"/>"
    },
    "IconFileBadge": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 1 6.3 L 1 3 C 1 2.204 1.316 1.442 1.879 0.879 C 2.442 0.316 3.204 0 4 0 L 12 0 C 12.448 -0.001 12.892 0.087 13.306 0.259 C 13.72 0.43 14.096 0.682 14.413 0.999 L 18 4.586 L 18.116 4.707 C 18.38 4.997 18.591 5.331 18.741 5.694 C 18.913 6.108 19.001 6.552 19 7 L 19 19 C 19 19.796 18.684 20.558 18.121 21.121 C 17.558 21.684 16.796 22 16 22 L 11 22 C 10.448 22 10 21.552 10 21 C 10 20.448 10.448 20 11 20 L 16 20 C 16.265 20 16.519 19.895 16.707 19.707 C 16.895 19.52 17 19.265 17 19 L 17 6.997 C 17 6.812 16.964 6.63 16.894 6.459 C 16.823 6.288 16.719 6.132 16.588 6.002 L 12.998 2.412 C 12.868 2.281 12.712 2.177 12.541 2.106 C 12.37 2.036 12.188 2 12.003 2 L 4 2 C 3.735 2 3.481 2.105 3.293 2.293 C 3.105 2.481 3 2.735 3 3 L 3 6.3 C 3 6.852 2.552 7.3 2 7.3 C 1.448 7.3 1 6.852 1 6.3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 11 6 L 11 1 C 11 0.448 11.448 0 12 0 C 12.552 0 13 0.448 13 1 L 13 6 L 18 6 C 18.552 6 19 6.448 19 7 C 19 7.552 18.552 8 18 8 L 13 8 C 12.47 8 11.961 7.789 11.586 7.414 C 11.211 7.039 11 6.53 11 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 1.346 15.223 C 1.487 14.69 2.034 14.371 2.567 14.512 C 3.101 14.653 3.419 15.201 3.278 15.735 L 2.257 19.6 L 3.142 19.194 C 3.409 19.066 3.701 19 3.998 19 C 4.295 18.999 4.588 19.066 4.856 19.193 L 5.745 19.602 L 4.724 15.735 C 4.582 15.201 4.901 14.653 5.435 14.512 C 5.968 14.371 6.516 14.689 6.657 15.223 L 7.947 20.103 L 7.945 20.103 C 8.02 20.374 8.018 20.661 7.937 20.93 C 7.854 21.209 7.692 21.457 7.47 21.645 C 7.248 21.833 6.976 21.952 6.687 21.989 C 6.399 22.025 6.107 21.977 5.846 21.85 L 4.02 21.009 C 4.014 21.006 4.008 21.003 4.001 21 C 3.994 21.003 3.986 21.007 3.979 21.01 L 2.137 21.857 L 2.138 21.858 C 1.877 21.98 1.586 22.025 1.3 21.986 C 1.014 21.947 0.745 21.826 0.526 21.638 C 0.307 21.45 0.147 21.203 0.064 20.926 C -0.015 20.657 -0.018 20.372 0.057 20.102 L 1.346 15.223 Z M 6.498 20.486 L 6.499 20.5 L 6.98 20.359 L 6.508 20.483 L 6.498 20.486 Z M 6.499 20.5 L 6.498 20.486 L 6.508 20.483 L 6.499 20.5 Z M 6.499 20.5 L 6.508 20.483 L 6.98 20.359 L 6.499 20.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 6 13 C 6 11.895 5.105 11 4 11 C 2.895 11 2 11.895 2 13 C 2 14.105 2.895 15 4 15 C 5.105 15 6 14.105 6 13 Z M 8 13 C 8 15.209 6.209 17 4 17 C 1.791 17 0 15.209 0 13 C 0 10.791 1.791 9 4 9 C 6.209 9 8 10.791 8 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconFileCheck": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 19 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 11 0 C 11.448 -0.001 11.892 0.087 12.306 0.259 C 12.719 0.43 13.095 0.682 13.411 0.999 L 16.997 4.585 L 17.113 4.706 C 17.377 4.996 17.59 5.33 17.74 5.692 C 17.912 6.107 18.001 6.551 18 7 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 Z M 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 15 20 C 15.265 20 15.519 19.895 15.707 19.707 C 15.895 19.519 16 19.265 16 19 L 16 6.998 C 16 6.813 15.964 6.631 15.894 6.46 C 15.823 6.289 15.718 6.133 15.587 6.003 L 11.996 2.412 C 11.866 2.281 11.711 2.177 11.54 2.106 C 11.37 2.036 11.186 2 11.002 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 10 6 L 10 1 C 10 0.448 10.448 0 11 0 C 11.552 0 12 0.448 12 1 L 12 6 L 17 6 C 17.552 6 18 6.448 18 7 C 18 7.552 17.552 8 17 8 L 12 8 C 11.47 8 10.961 7.789 10.586 7.414 C 10.211 7.039 10 6.53 10 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 11.293 11.293 C 11.683 10.902 12.317 10.902 12.707 11.293 C 13.098 11.683 13.098 12.317 12.707 12.707 L 8.707 16.707 C 8.317 17.098 7.683 17.098 7.293 16.707 L 5.293 14.707 C 4.902 14.317 4.902 13.683 5.293 13.293 C 5.683 12.902 6.317 12.902 6.707 13.293 L 8 14.586 L 11.293 11.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconFileCheckCorner": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 19 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 11 0 C 11.448 -0.001 11.892 0.087 12.306 0.259 C 12.72 0.43 13.096 0.682 13.413 0.999 L 17 4.586 L 17.116 4.707 C 17.38 4.997 17.591 5.331 17.741 5.694 C 17.913 6.108 18.001 6.552 18 7 L 18 13 C 18 13.552 17.552 14 17 14 C 16.448 14 16 13.552 16 13 L 16 6.997 C 16 6.812 15.964 6.63 15.894 6.459 C 15.823 6.288 15.719 6.132 15.588 6.002 L 11.998 2.412 C 11.868 2.281 11.712 2.177 11.541 2.106 C 11.37 2.036 11.188 2 11.003 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 19 C 2 19.265 2.105 19.52 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 7.5 20 C 8.052 20 8.5 20.448 8.5 21 C 8.5 21.552 8.052 22 7.5 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 10 6 L 10 1 C 10 0.448 10.448 0 11 0 C 11.552 0 12 0.448 12 1 L 12 6 L 17 6 C 17.552 6 18 6.448 18 7 C 18 7.552 17.552 8 17 8 L 12 8 C 11.47 8 10.961 7.789 10.586 7.414 C 10.211 7.039 10 6.53 10 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 16.293 16.293 C 16.683 15.902 17.317 15.902 17.707 16.293 C 18.098 16.684 18.098 17.317 17.707 17.707 L 13.707 21.707 C 13.317 22.098 12.683 22.098 12.293 21.707 L 10.293 19.707 C 9.902 19.317 9.902 18.684 10.293 18.293 C 10.683 17.902 11.317 17.902 11.707 18.293 L 13 19.586 L 16.293 16.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconFileText": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 19 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 11 0 C 11.448 -0.001 11.892 0.087 12.306 0.259 C 12.719 0.43 13.095 0.682 13.411 0.999 L 16.997 4.585 L 17.113 4.706 C 17.377 4.996 17.59 5.33 17.74 5.692 C 17.912 6.107 18.001 6.551 18 7 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 Z M 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 15 20 C 15.265 20 15.519 19.895 15.707 19.707 C 15.895 19.519 16 19.265 16 19 L 16 6.998 C 16 6.813 15.964 6.631 15.894 6.46 C 15.823 6.289 15.718 6.133 15.587 6.003 L 11.996 2.412 C 11.866 2.281 11.711 2.177 11.54 2.106 C 11.37 2.036 11.186 2 11.002 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 10 6 L 10 1 C 10 0.448 10.448 0 11 0 C 11.552 0 12 0.448 12 1 L 12 6 L 17 6 C 17.552 6 18 6.448 18 7 C 18 7.552 17.552 8 17 8 L 12 8 C 11.47 8 10.961 7.789 10.586 7.414 C 10.211 7.039 10 6.53 10 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 7 7 C 7.552 7 8 7.448 8 8 C 8 8.552 7.552 9 7 9 L 5 9 C 4.448 9 4 8.552 4 8 C 4 7.448 4.448 7 5 7 L 7 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 13 11 C 13.552 11 14 11.448 14 12 C 14 12.552 13.552 13 13 13 L 5 13 C 4.448 13 4 12.552 4 12 C 4 11.448 4.448 11 5 11 L 13 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 13 15 C 13.552 15 14 15.448 14 16 C 14 16.552 13.552 17 13 17 L 5 17 C 4.448 17 4 16.552 4 16 C 4 15.448 4.448 15 5 15 L 13 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconFileTextFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 6 C 10 6.53 10.211 7.039 10.586 7.414 C 10.961 7.789 11.47 8 12 8 L 18 8 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 10 0 L 10 6 Z M 5 15 C 4.448 15 4 15.448 4 16 C 4 16.552 4.448 17 5 17 L 13 17 C 13.552 17 14 16.552 14 16 C 14 15.448 13.552 15 13 15 L 5 15 Z M 5 11 C 4.448 11 4 11.448 4 12 C 4 12.552 4.448 13 5 13 L 13 13 C 13.552 13 14 12.552 14 12 C 14 11.448 13.552 11 13 11 L 5 11 Z M 5 7 C 4.448 7 4 7.448 4 8 C 4 8.552 4.448 9 5 9 L 7 9 C 7.552 9 8 8.552 8 8 C 8 7.448 7.552 7 7 7 L 5 7 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 12 0.149 C 12.103 0.181 12.205 0.217 12.306 0.259 C 12.719 0.43 13.095 0.682 13.411 0.999 L 16.997 4.585 L 17.113 4.706 C 17.377 4.996 17.59 5.33 17.74 5.692 C 17.782 5.793 17.819 5.896 17.851 6 L 12 6 L 12 0.149 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconFileUser": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 19 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 11 0 C 11.448 -0.001 11.892 0.087 12.306 0.259 C 12.719 0.43 13.095 0.682 13.411 0.999 L 16.997 4.585 L 17.113 4.706 C 17.377 4.996 17.59 5.33 17.74 5.692 C 17.912 6.107 18.001 6.551 18 7 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 Z M 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 15 20 C 15.265 20 15.519 19.895 15.707 19.707 C 15.895 19.519 16 19.265 16 19 L 16 6.998 C 16 6.813 15.964 6.631 15.894 6.46 C 15.823 6.289 15.718 6.133 15.587 6.003 L 11.996 2.412 C 11.866 2.281 11.711 2.177 11.54 2.106 C 11.37 2.036 11.186 2 11.002 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 10 6 L 10 1 C 10 0.448 10.448 0 11 0 C 11.552 0 12 0.448 12 1 L 12 6 L 17 6 C 17.552 6 18 6.448 18 7 C 18 7.552 17.552 8 17 8 L 12 8 C 11.47 8 10.961 7.789 10.586 7.414 C 10.211 7.039 10 6.53 10 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 12 21 C 12 20.204 11.684 19.442 11.121 18.879 C 10.558 18.316 9.796 18 9 18 C 8.204 18 7.442 18.316 6.879 18.879 C 6.316 19.442 6 20.204 6 21 C 6 21.552 5.552 22 5 22 C 4.448 22 4 21.552 4 21 C 4 19.674 4.527 18.403 5.465 17.465 C 6.403 16.527 7.674 16 9 16 C 10.326 16 11.597 16.527 12.535 17.465 C 13.473 18.403 14 19.674 14 21 C 14 21.552 13.552 22 13 22 C 12.448 22 12 21.552 12 21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 11 14 C 11 12.895 10.105 12 9 12 C 7.895 12 7 12.895 7 14 C 7 15.105 7.895 16 9 16 C 10.105 16 11 15.105 11 14 Z M 13 14 C 13 16.209 11.209 18 9 18 C 6.791 18 5 16.209 5 14 C 5 11.791 6.791 10 9 10 C 11.209 10 13 11.791 13 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconFingerprintPattern": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 11 C 8 10.205 8.316 9.442 8.879 8.879 C 9.441 8.317 10.204 8 11 8 C 11.552 8 12 8.448 12 9 C 12 9.552 11.552 10 11 10 C 10.735 10 10.48 10.106 10.293 10.293 C 10.105 10.481 10 10.735 10 11 C 10 12.07 9.896 13.599 9.734 15.107 C 9.675 15.656 9.183 16.053 8.634 15.994 C 8.085 15.935 7.687 15.443 7.746 14.894 C 7.904 13.422 8 11.97 8 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 12 12.12 C 12 11.568 12.448 11.12 13 11.12 C 13.552 11.12 14 11.568 14 12.12 C 14 13.307 14 14.939 13.872 16.593 C 13.745 18.231 13.486 19.978 12.929 21.371 C 12.724 21.884 12.142 22.134 11.629 21.929 C 11.116 21.724 10.866 21.142 11.071 20.629 C 11.514 19.523 11.755 18.019 11.878 16.438 C 11.999 14.872 12 13.314 12 12.12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 16.887 16.005 C 17.436 16.059 17.839 16.547 17.785 17.097 C 17.71 17.874 17.39 19.62 17.27 20.216 C 17.162 20.758 16.635 21.109 16.094 21.001 C 15.552 20.893 15.201 20.366 15.31 19.824 C 15.43 19.221 15.73 17.567 15.795 16.904 C 15.848 16.354 16.337 15.952 16.887 16.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 0 11 C 0 8.692 0.726 6.441 2.076 4.569 C 3.426 2.696 5.331 1.295 7.521 0.565 C 9.712 -0.165 12.077 -0.188 14.28 0.5 C 16.484 1.189 18.415 2.554 19.8 4.401 C 20.131 4.842 20.041 5.469 19.6 5.8 C 19.158 6.131 18.532 6.042 18.2 5.6 C 17.067 4.089 15.487 2.973 13.684 2.409 C 11.881 1.846 9.946 1.865 8.154 2.462 C 6.362 3.059 4.804 4.205 3.699 5.738 C 2.595 7.27 2 9.111 2 11 C 2 11.552 1.552 12 1 12 C 0.448 12 0 11.552 0 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 1.01 14 C 1.562 14 2.01 14.448 2.01 15 C 2.01 15.552 1.562 16 1.01 16 L 1 16 C 0.448 16 0 15.552 0 15 C 0 14.448 0.448 14 1 14 L 1.01 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 20.601 8.02 C 21.142 7.91 21.671 8.26 21.78 8.801 C 21.83 9.047 21.861 9.452 21.882 9.879 C 21.905 10.333 21.92 10.89 21.924 11.486 C 21.933 12.67 21.9 14.048 21.795 15.1 C 21.74 15.649 21.25 16.05 20.7 15.995 C 20.151 15.94 19.75 15.45 19.805 14.901 C 19.9 13.952 19.933 12.654 19.924 11.5 C 19.92 10.926 19.906 10.398 19.885 9.979 C 19.863 9.533 19.835 9.276 19.82 9.199 C 19.71 8.658 20.06 8.13 20.601 8.02 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 4.396 8.668 C 4.58 8.147 5.151 7.874 5.672 8.057 C 6.193 8.24 6.466 8.811 6.283 9.332 C 6.095 9.867 5.999 10.431 6 10.998 L 6 11 C 6 14.081 5.49 17.192 4.948 18.817 C 4.773 19.34 4.207 19.623 3.684 19.448 C 3.16 19.274 2.877 18.708 3.052 18.184 C 3.51 16.809 4 13.92 4 11 C 3.999 10.206 4.133 9.417 4.396 8.668 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 7.235 18.826 C 7.331 18.282 7.85 17.92 8.394 18.016 C 8.938 18.112 9.301 18.63 9.205 19.174 C 9.07 19.94 8.796 20.698 8.603 21.303 C 8.436 21.829 7.873 22.12 7.347 21.953 C 6.821 21.786 6.53 21.224 6.697 20.697 C 6.924 19.983 7.13 19.42 7.235 18.826 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 16 13 L 16 10.999 C 16.001 10.121 15.77 9.259 15.331 8.498 C 14.892 7.738 14.261 7.106 13.501 6.667 C 12.741 6.228 11.879 5.997 11.001 5.996 C 10.123 5.996 9.26 6.227 8.5 6.666 C 8.022 6.942 7.41 6.778 7.134 6.3 C 6.858 5.822 7.022 5.21 7.5 4.934 C 8.564 4.319 9.772 3.996 11.001 3.996 C 12.23 3.997 13.438 4.32 14.502 4.935 C 15.566 5.55 16.449 6.435 17.063 7.499 C 17.677 8.564 18.001 9.771 18 11 L 18 13 C 18 13.553 17.552 14 17 14 C 16.448 14 16 13.553 16 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/>"
    },
    "IconFlag": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15.817 3.129 C 14.889 3.748 13.689 4 12.333 4 C 10.916 4 9.621 3.39 8.522 2.919 C 7.361 2.421 6.277 2 5 2 C 3.918 2 2.865 2.351 2 3 L 2 12.677 C 2.93 12.235 3.954 12 5 12 C 6.719 12 8.139 12.579 9.371 13.071 C 10.639 13.579 11.719 14 13 14 C 14.082 14 15.135 13.649 16 13 L 16 3 L 15.817 3.129 Z M 18 13 C 18 13.31 17.928 13.617 17.789 13.895 C 17.65 14.172 17.448 14.413 17.2 14.6 C 15.989 15.508 14.515 16 13 16 C 11.281 16 9.861 15.421 8.629 14.929 C 7.361 14.421 6.281 14 5 14 C 3.914 14 2.862 14.353 2 15 L 2 21 C 2 21.552 1.552 22 1 22 C 0.448 22 0 21.552 0 21 L 0 3 C 0 2.69 0.072 2.383 0.211 2.105 C 0.35 1.828 0.552 1.587 0.8 1.4 C 2.011 0.492 3.485 0 5 0 C 6.723 0 8.139 0.579 9.311 1.081 C 10.545 1.61 11.417 2 12.333 2 C 13.552 2 14.329 1.753 14.8 1.4 C 15.097 1.178 15.45 1.041 15.82 1.008 C 16.19 0.974 16.562 1.045 16.895 1.211 C 17.227 1.377 17.506 1.632 17.701 1.948 C 17.896 2.264 18 2.629 18 3 L 18 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconFolderCog": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 16 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 6.98 0 C 7.479 -0.003 7.97 0.118 8.41 0.353 C 8.797 0.559 9.135 0.847 9.397 1.196 L 9.505 1.351 L 9.546 1.418 L 10.178 2.566 C 10.268 2.697 10.387 2.806 10.526 2.881 C 10.672 2.959 10.835 3 11 3 L 19 3 C 19.796 3 20.558 3.316 21.121 3.879 C 21.684 4.442 22 5.204 22 6 L 22 9.3 C 22 9.852 21.552 10.3 21 10.3 C 20.448 10.3 20 9.852 20 9.3 L 20 6 C 20 5.735 19.895 5.481 19.707 5.293 C 19.519 5.106 19.265 5 19 5 L 11 5 C 10.503 5 10.014 4.876 9.577 4.641 C 9.14 4.405 8.768 4.065 8.495 3.65 C 8.481 3.628 8.467 3.605 8.454 3.582 L 7.822 2.433 C 7.731 2.301 7.611 2.192 7.47 2.117 C 7.322 2.039 7.157 1.998 6.99 2 L 3 2 C 2.735 2 2.481 2.106 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 16 C 2 16.265 2.105 16.52 2.293 16.707 C 2.481 16.895 2.735 17 3 17 L 9.3 17 C 9.852 17 10.3 17.448 10.3 18 C 10.3 18.552 9.852 19 9.3 19 L 3 19 C 2.204 19 1.442 18.684 0.879 18.121 C 0.316 17.559 0 16.796 0 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 13.846 16.224 C 14.356 16.013 14.94 16.255 15.152 16.765 C 15.363 17.276 15.121 17.861 14.611 18.072 L 13.688 18.454 C 13.178 18.665 12.592 18.423 12.381 17.913 C 12.17 17.403 12.412 16.817 12.922 16.606 L 13.846 16.224 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 12.381 14.086 C 12.593 13.576 13.178 13.334 13.688 13.545 L 14.612 13.928 C 15.122 14.14 15.363 14.726 15.152 15.236 C 14.94 15.746 14.355 15.987 13.845 15.776 L 12.922 15.393 C 12.412 15.181 12.17 14.596 12.381 14.086 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 15.086 11.381 C 15.596 11.17 16.181 11.412 16.393 11.922 L 16.776 12.845 C 16.987 13.355 16.745 13.94 16.236 14.152 C 15.726 14.363 15.14 14.122 14.928 13.612 L 14.545 12.688 C 14.334 12.178 14.576 11.593 15.086 11.381 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 14.928 18.389 C 15.139 17.879 15.724 17.637 16.235 17.848 C 16.745 18.06 16.987 18.645 16.776 19.155 L 16.393 20.079 C 16.181 20.589 15.596 20.831 15.086 20.62 C 14.576 20.408 14.334 19.823 14.545 19.313 L 14.928 18.389 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 17.607 11.922 C 17.819 11.412 18.404 11.17 18.915 11.381 C 19.424 11.593 19.666 12.178 19.455 12.688 L 19.072 13.612 C 18.86 14.122 18.275 14.363 17.765 14.152 C 17.255 13.94 17.013 13.355 17.224 12.845 L 17.607 11.922 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 17.766 17.848 C 18.277 17.637 18.861 17.88 19.072 18.39 L 19.454 19.314 C 19.665 19.825 19.422 20.409 18.912 20.62 C 18.401 20.831 17.817 20.588 17.606 20.078 L 17.224 19.154 C 17.013 18.644 17.256 18.059 17.766 17.848 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 20.313 13.545 C 20.823 13.334 21.408 13.576 21.62 14.086 C 21.831 14.597 21.589 15.182 21.079 15.393 L 20.155 15.776 C 19.645 15.987 19.06 15.745 18.848 15.235 C 18.637 14.725 18.879 14.14 19.389 13.928 L 20.313 13.545 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 18.848 16.765 C 19.06 16.255 19.645 16.013 20.155 16.224 L 21.079 16.607 C 21.589 16.819 21.831 17.404 21.62 17.914 C 21.408 18.424 20.823 18.666 20.313 18.455 L 19.389 18.072 C 18.879 17.861 18.637 17.276 18.848 16.765 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 19 16 C 19 14.896 18.105 14 17 14 C 15.895 14 15 14.896 15 16 C 15 17.105 15.895 18 17 18 C 18.105 18 19 17.105 19 16 Z M 21 16 C 21 18.209 19.209 20 17 20 C 14.791 20 13 18.209 13 16 C 13 13.791 14.791 12 17 12 C 19.209 12 21 13.791 21 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconFrown": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 7.798 15.603 L 7.799 15.602 C 7.799 15.602 7.8 15.6 7.799 15.6 C 7.467 16.041 6.842 16.131 6.4 15.8 C 5.959 15.468 5.869 14.842 6.2 14.4 L 6.679 14.759 C 6.212 14.408 6.2 14.401 6.2 14.4 L 6.202 14.397 C 6.203 14.396 6.204 14.395 6.205 14.394 C 6.207 14.391 6.209 14.387 6.212 14.384 C 6.217 14.377 6.225 14.367 6.233 14.356 C 6.251 14.335 6.274 14.306 6.304 14.271 C 6.362 14.202 6.445 14.106 6.552 13.995 C 6.764 13.774 7.074 13.483 7.475 13.191 C 8.273 12.611 9.475 12 11 12 C 12.525 12 13.727 12.611 14.525 13.191 C 14.926 13.483 15.236 13.774 15.448 13.995 C 15.555 14.106 15.638 14.202 15.696 14.271 C 15.726 14.306 15.749 14.335 15.767 14.356 C 15.775 14.367 15.783 14.377 15.788 14.384 C 15.791 14.387 15.793 14.391 15.795 14.394 C 15.796 14.395 15.797 14.396 15.798 14.397 L 15.8 14.399 C 15.8 14.4 15.788 14.408 15.321 14.759 L 15.8 14.399 C 16.131 14.841 16.041 15.468 15.6 15.8 C 15.158 16.131 14.532 16.041 14.2 15.6 L 14.201 15.603 L 14.198 15.599 C 14.192 15.591 14.182 15.576 14.165 15.557 C 14.132 15.517 14.078 15.456 14.005 15.38 C 13.858 15.226 13.636 15.017 13.35 14.809 C 12.773 14.389 11.974 14 11 14 C 10.026 14 9.227 14.389 8.65 14.809 C 8.364 15.017 8.142 15.226 7.995 15.38 C 7.922 15.456 7.868 15.517 7.835 15.557 C 7.818 15.576 7.808 15.591 7.802 15.599 C 7.8 15.6 7.799 15.602 7.798 15.603 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 8.01 7 C 8.562 7 9.01 7.448 9.01 8 C 9.01 8.552 8.562 9 8.01 9 L 8 9 C 7.448 9 7 8.552 7 8 C 7 7.448 7.448 7 8 7 L 8.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14.01 7 C 14.562 7 15.01 7.448 15.01 8 C 15.01 8.552 14.562 9 14.01 9 L 14 9 C 13.448 9 13 8.552 13 8 C 13 7.448 13.448 7 14 7 L 14.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconGift": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 20 L 9 6 C 9 5.448 9.448 5 10 5 C 10.552 5 11 5.448 11 6 L 11 20 C 11 20.553 10.552 21 10 21 C 9.448 21 9 20.553 9 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.000)\"/><path d=\"M 1 18 L 1 10 C 1 9.448 1.448 9 2 9 C 2.552 9 3 9.448 3 10 L 3 18 C 3 18.266 3.105 18.52 3.293 18.707 C 3.481 18.895 3.735 19 4 19 L 16 19 C 16.265 19 16.519 18.895 16.707 18.707 C 16.895 18.52 17 18.266 17 18 L 17 10 C 17 9.448 17.448 9 18 9 C 18.552 9 19 9.448 19 10 L 19 18 C 19 18.796 18.684 19.559 18.121 20.122 C 17.558 20.684 16.796 21 16 21 L 4 21 C 3.204 21 2.442 20.684 1.879 20.122 C 1.316 19.559 1 18.796 1 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.000)\"/><path d=\"M 16 3.5 C 16 3.102 15.842 2.721 15.561 2.439 C 15.279 2.158 14.898 2 14.5 2 C 14.494 2 14.488 2 14.482 2 C 13.876 1.989 13.19 2.279 12.53 3.013 C 11.865 3.752 11.305 4.863 10.972 6.236 C 10.863 6.685 10.461 7 10 7 C 9.539 7 9.137 6.685 9.028 6.236 C 8.695 4.863 8.135 3.752 7.47 3.013 C 6.81 2.279 6.124 1.989 5.518 2 C 5.512 2 5.506 2 5.5 2 C 5.102 2 4.721 2.158 4.439 2.439 C 4.158 2.721 4 3.102 4 3.5 C 4 3.898 4.158 4.28 4.439 4.562 C 4.721 4.843 5.102 5 5.5 5 C 6.052 5 6.5 5.448 6.5 6 C 6.5 6.552 6.052 7 5.5 7 C 4.572 7 3.682 6.632 3.025 5.976 C 2.369 5.319 2 4.428 2 3.5 C 2 2.572 2.369 1.682 3.025 1.025 C 3.682 0.369 4.572 0 5.5 0 L 5.5 0.002 C 6.816 -0.015 8.015 0.629 8.956 1.675 C 9.35 2.113 9.699 2.619 10 3.179 C 10.301 2.619 10.65 2.113 11.044 1.675 C 11.985 0.629 13.184 -0.015 14.5 0.002 L 14.5 0 C 15.428 0 16.318 0.369 16.975 1.025 C 17.631 1.682 18 2.572 18 3.5 C 18 4.428 17.631 5.319 16.975 5.976 C 16.318 6.632 15.428 7 14.5 7 C 13.948 7 13.5 6.552 13.5 6 C 13.5 5.448 13.948 5 14.5 5 C 14.898 5 15.279 4.843 15.561 4.562 C 15.842 4.28 16 3.898 16 3.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.000)\"/><path d=\"M 2 7 L 2 9 L 18 9 L 18 7 L 2 7 Z M 20 9 C 20 10.105 19.105 11 18 11 L 2 11 C 0.895 11 0 10.105 0 9 L 0 7 C 0 5.896 0.895 5 2 5 L 18 5 C 19.105 5 20 5.896 20 7 L 20 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.000)\"/>"
    },
    "IconGiftFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14.5 0 C 15.428 0 16.318 0.369 16.975 1.025 C 17.631 1.682 18 2.572 18 3.5 C 18 4.024 17.882 4.535 17.662 5 L 18 5 C 19.105 5 20 5.895 20 7 L 20 9 C 20 9.74 19.597 10.384 19 10.729 L 19 18 C 19 18.796 18.684 19.558 18.121 20.121 C 17.558 20.684 16.796 21 16 21 L 4 21 C 3.204 21 2.442 20.684 1.879 20.121 C 1.316 19.558 1 18.796 1 18 L 1 10.729 C 0.403 10.384 0 9.74 0 9 L 0 7 C 0 5.895 0.895 5 2 5 L 2.338 5 C 2.118 4.535 2 4.024 2 3.5 C 2 2.572 2.369 1.682 3.025 1.025 C 3.682 0.369 4.572 0 5.5 0 L 5.5 0.002 C 6.816 -0.015 8.015 0.629 8.956 1.675 C 9.35 2.112 9.699 2.62 10 3.179 C 10.301 2.62 10.65 2.112 11.044 1.675 C 11.985 0.629 13.184 -0.015 14.5 0.002 L 14.5 0 Z M 2 9 L 9 9 L 9 7 L 2 7 L 2 9 Z M 11 9 L 18 9 L 18 7 L 11 7 L 11 9 Z M 5.5 2 C 5.102 2 4.721 2.158 4.439 2.439 C 4.158 2.721 4 3.102 4 3.5 C 4 3.898 4.158 4.28 4.439 4.562 C 4.721 4.843 5.102 5 5.5 5 L 8.639 5 C 8.322 4.189 7.921 3.515 7.47 3.013 C 6.81 2.279 6.124 1.989 5.518 2 C 5.512 2 5.506 2 5.5 2 Z M 14.482 2 C 13.876 1.989 13.19 2.279 12.53 3.013 C 12.079 3.515 11.678 4.189 11.361 5 L 14.5 5 C 14.898 5 15.279 4.843 15.561 4.562 C 15.842 4.28 16 3.898 16 3.5 C 16 3.102 15.842 2.721 15.561 2.439 C 15.279 2.158 14.898 2 14.5 2 C 14.494 2 14.488 2 14.482 2 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconGitFork": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12 16 C 12 14.895 11.105 14 10 14 C 8.895 14 8 14.895 8 16 C 8 17.105 8.895 18 10 18 C 11.105 18 12 17.105 12 16 Z M 14 16 C 14 18.209 12.209 20 10 20 C 7.791 20 6 18.209 6 16 C 6 13.791 7.791 12 10 12 C 12.209 12 14 13.791 14 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 6 4 C 6 2.895 5.105 2 4 2 C 2.895 2 2 2.895 2 4 C 2 5.105 2.895 6 4 6 C 5.105 6 6 5.105 6 4 Z M 8 4 C 8 6.209 6.209 8 4 8 C 1.791 8 0 6.209 0 4 C 0 1.791 1.791 0 4 0 C 6.209 0 8 1.791 8 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 4 C 18 2.895 17.105 2 16 2 C 14.895 2 14 2.895 14 4 C 14 5.105 14.895 6 16 6 C 17.105 6 18 5.105 18 4 Z M 20 4 C 20 6.209 18.209 8 16 8 C 13.791 8 12 6.209 12 4 C 12 1.791 13.791 0 16 0 C 18.209 0 20 1.791 20 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 3 7 C 3 6.448 3.448 6 4 6 C 4.552 6 5 6.448 5 7 L 5 9 L 15 9 L 15 7 C 15 6.448 15.448 6 16 6 C 16.552 6 17 6.448 17 7 L 17 9 C 17 9.527 16.819 10.044 16.432 10.432 C 16.044 10.819 15.527 11 15 11 L 5 11 C 4.473 11 3.956 10.819 3.568 10.432 C 3.181 10.044 3 9.527 3 9 L 3 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 9 13 L 9 10 C 9 9.448 9.448 9 10 9 C 10.552 9 11 9.448 11 10 L 11 13 C 11 13.552 10.552 14 10 14 C 9.448 14 9 13.552 9 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconGlobe": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14 11 C 14 7.901 12.934 4.909 11 2.516 C 9.066 4.909 8 7.901 8 11 C 8 14.099 9.066 17.09 11 19.483 C 12.934 17.09 14 14.099 14 11 Z M 16 11 C 16 14.98 14.469 18.807 11.725 21.689 C 11.536 21.888 11.274 22 11 22 C 10.726 22 10.464 21.888 10.275 21.689 C 7.531 18.807 6 14.98 6 11 C 6 7.02 7.531 3.193 10.275 0.311 C 10.464 0.112 10.726 0 11 0 C 11.274 0 11.536 0.112 11.725 0.311 C 14.469 3.193 16 7.02 16 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 21 10 C 21.552 10 22 10.448 22 11 C 22 11.552 21.552 12 21 12 L 1 12 C 0.448 12 0 11.552 0 11 C 0 10.448 0.448 10 1 10 L 21 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconGraduationCap": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.999 0 C 11.429 0 11.853 0.092 12.244 0.271 L 12.243 0.271 L 20.814 4.174 L 20.813 4.175 C 21.162 4.327 21.461 4.574 21.674 4.89 C 21.892 5.214 22.011 5.595 22.015 5.986 C 22.019 6.378 21.908 6.762 21.696 7.091 C 21.486 7.417 21.185 7.674 20.831 7.832 L 20.832 7.833 L 12.242 11.731 C 11.852 11.909 11.428 12.001 10.999 12.001 C 10.623 12.001 10.251 11.93 9.902 11.793 L 9.754 11.73 L 1.184 7.822 C 0.834 7.666 0.536 7.412 0.326 7.091 C 0.113 6.765 0 6.385 0 5.996 C 0 5.608 0.114 5.228 0.326 4.902 C 0.536 4.581 0.834 4.326 1.185 4.17 L 9.754 0.271 C 10.145 0.093 10.569 0 10.999 0 Z M 2.014 6.003 L 10.584 9.91 C 10.714 9.97 10.856 10.001 10.999 10.001 C 11.142 10.001 11.284 9.97 11.414 9.91 L 11.416 9.91 L 20.006 6.012 L 20.016 6.008 C 20.006 6.004 19.995 5.999 19.985 5.994 L 11.414 2.091 C 11.284 2.031 11.142 2 10.999 2 C 10.856 2 10.714 2.03 10.584 2.09 L 10.583 2.091 L 2.013 5.99 L 2 5.996 L 2.014 6.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 4.000)\"/><path d=\"M 19.999 12 L 19.999 6 C 19.999 5.448 20.447 5 20.999 5 C 21.551 5 21.999 5.448 21.999 6 L 21.999 12 C 21.999 12.553 21.551 13 20.999 13 C 20.447 13 19.999 12.553 19.999 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 4.000)\"/><path d=\"M 3.999 12 L 3.999 8.5 C 3.999 7.948 4.447 7.5 4.999 7.5 C 5.551 7.5 5.999 7.948 5.999 8.5 L 5.999 12 C 5.999 12.225 6.202 12.726 7.203 13.227 C 8.157 13.704 9.523 14 10.999 14 C 12.475 14 13.84 13.704 14.795 13.227 C 15.796 12.726 15.999 12.225 15.999 12 L 15.999 8.5 C 15.999 7.948 16.447 7.5 16.999 7.5 C 17.551 7.5 17.999 7.948 17.999 8.5 L 17.999 12 C 17.999 13.367 16.937 14.391 15.688 15.016 C 14.392 15.664 12.705 16 10.999 16 C 9.292 16 7.605 15.664 6.309 15.016 C 5.06 14.391 3.999 13.367 3.999 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 4.000)\"/>"
    },
    "IconGrid2x2": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 19 L 9 1 C 9 0.448 9.448 0 10 0 C 10.552 0 11 0.448 11 1 L 11 19 C 11 19.552 10.552 20 10 20 C 9.448 20 9 19.552 9 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 19 9 C 19.552 9 20 9.448 20 10 C 20 10.552 19.552 11 19 11 L 1 11 C 0.448 11 0 10.552 0 10 C 0 9.448 0.448 9 1 9 L 19 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconHandCoins": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13 12 C 13 11.735 12.894 11.481 12.707 11.293 C 12.519 11.105 12.265 11 12 11 L 9 11 C 8.611 11 8.457 11.125 8.4 11.2 C 8.368 11.243 8.332 11.283 8.294 11.32 L 2.694 16.72 C 2.297 17.103 1.664 17.092 1.28 16.694 C 0.897 16.297 0.908 15.664 1.306 15.28 L 6.862 9.922 C 7.406 9.256 8.219 9 9 9 L 12 9 C 12.796 9 13.558 9.316 14.121 9.879 C 14.684 10.442 15 11.204 15 12 C 15 12.796 14.684 13.558 14.121 14.121 C 13.558 14.684 12.796 15 12 15 L 10 15 C 9.448 15 9 14.552 9 14 C 9 13.448 9.448 13 10 13 L 12 13 C 12.265 13 12.519 12.895 12.707 12.707 C 12.894 12.519 13 12.265 13 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 19.109 7.944 C 19.905 7.967 20.66 8.305 21.207 8.884 C 21.754 9.462 22.048 10.234 22.025 11.03 C 22.003 11.824 21.666 12.575 21.09 13.122 L 21.091 13.123 L 16.514 17.5 C 15.601 18.517 14.329 19 13 19 L 9 19 C 8.612 19 8.457 19.124 8.4 19.2 C 8.359 19.255 8.311 19.307 8.259 19.352 L 6.658 20.753 C 6.243 21.116 5.611 21.074 5.247 20.659 C 4.883 20.243 4.926 19.611 5.342 19.248 L 6.879 17.901 C 7.423 17.251 8.227 17 9 17 L 13 17 C 13.853 17 14.563 16.695 15.048 16.141 L 15.108 16.077 L 19.709 11.677 L 19.713 11.674 C 19.906 11.491 20.019 11.239 20.026 10.973 C 20.034 10.708 19.935 10.45 19.753 10.257 C 19.57 10.064 19.319 9.951 19.054 9.943 C 18.821 9.937 18.594 10.011 18.412 10.152 L 18.33 10.222 L 14.131 14.123 C 13.726 14.499 13.093 14.475 12.717 14.07 C 12.341 13.665 12.365 13.033 12.769 12.657 L 16.963 8.764 C 17.541 8.218 18.314 7.922 19.109 7.944 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 0.293 14.293 C 0.683 13.902 1.316 13.902 1.707 14.293 L 7.707 20.293 C 8.097 20.683 8.097 21.317 7.707 21.707 C 7.316 22.098 6.683 22.098 6.293 21.707 L 0.293 15.707 C -0.098 15.317 -0.098 14.683 0.293 14.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 16.9 8 C 16.9 6.951 16.049 6.1 15 6.1 C 13.951 6.1 13.1 6.951 13.1 8 C 13.1 9.05 13.951 9.9 15 9.9 C 16.049 9.9 16.9 9.049 16.9 8 Z M 18.9 8 C 18.9 10.154 17.154 11.9 15 11.9 C 12.847 11.9 11.1 10.154 11.1 8 C 11.1 5.846 12.846 4.1 15 4.1 C 17.154 4.1 18.9 5.847 18.9 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 7 4 C 7 2.895 6.104 2 5 2 C 3.895 2 3 2.895 3 4 C 3 5.105 3.895 6 5 6 C 6.104 6 7 5.105 7 4 Z M 9 4 C 9 6.209 7.209 8 5 8 C 2.791 8 1 6.209 1 4 C 1 1.791 2.791 0 5 0 C 7.209 0 9 1.791 9 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconHandshake": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9.293 14.294 C 9.684 13.903 10.317 13.903 10.707 14.294 L 12.707 16.294 C 12.811 16.398 12.935 16.48 13.071 16.537 C 13.207 16.593 13.353 16.622 13.5 16.622 C 13.647 16.622 13.793 16.593 13.929 16.537 C 14.065 16.48 14.189 16.398 14.293 16.294 C 14.397 16.19 14.48 16.065 14.536 15.929 C 14.593 15.793 14.621 15.648 14.621 15.501 C 14.621 15.354 14.593 15.208 14.536 15.072 C 14.48 14.936 14.397 14.812 14.293 14.708 C 13.903 14.317 13.903 13.684 14.293 13.294 C 14.684 12.903 15.317 12.903 15.707 13.294 C 15.997 13.584 16.227 13.928 16.384 14.306 C 16.541 14.685 16.621 15.091 16.621 15.501 C 16.621 15.911 16.541 16.316 16.384 16.695 C 16.227 17.074 15.997 17.418 15.707 17.708 C 15.417 17.998 15.073 18.228 14.695 18.385 C 14.316 18.541 13.91 18.622 13.5 18.622 C 13.09 18.622 12.685 18.541 12.306 18.385 C 11.927 18.228 11.583 17.998 11.293 17.708 L 9.293 15.708 C 8.903 15.317 8.903 14.684 9.293 14.294 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.999)\"/><path d=\"M 12.293 11.293 C 12.683 10.903 13.316 10.903 13.707 11.293 L 16.207 13.793 C 16.417 14.003 16.703 14.122 17 14.122 C 17.297 14.122 17.583 14.003 17.793 13.793 C 18.003 13.583 18.121 13.298 18.121 13.001 C 18.121 12.704 18.003 12.418 17.793 12.208 L 13.913 8.327 C 13.538 7.953 13.03 7.743 12.5 7.743 C 11.97 7.743 11.462 7.954 11.087 8.328 L 11.086 8.327 L 10.207 9.208 C 9.622 9.793 8.828 10.122 8 10.122 C 7.172 10.122 6.378 9.793 5.793 9.208 C 5.208 8.623 4.879 7.829 4.879 7.001 C 4.879 6.173 5.208 5.379 5.793 4.793 L 8.604 1.983 C 9.674 0.916 11.069 0.236 12.568 0.051 C 14.067 -0.134 15.585 0.187 16.882 0.961 L 17.352 1.241 L 17.357 1.244 C 17.544 1.357 17.761 1.405 17.976 1.383 L 18.067 1.369 L 19.803 1.021 C 20.344 0.912 20.872 1.262 20.98 1.804 C 21.089 2.345 20.739 2.872 20.197 2.981 L 18.457 3.331 L 18.453 3.332 C 17.723 3.476 16.966 3.343 16.328 2.959 L 15.858 2.68 L 15.857 2.679 C 14.943 2.132 13.871 1.906 12.813 2.036 C 11.756 2.167 10.771 2.646 10.017 3.399 L 7.207 6.208 C 6.997 6.418 6.879 6.704 6.879 7.001 C 6.879 7.298 6.997 7.583 7.207 7.793 C 7.417 8.003 7.703 8.122 8 8.122 C 8.297 8.122 8.583 8.003 8.793 7.793 L 9.673 6.913 C 10.423 6.164 11.44 5.743 12.5 5.743 C 13.494 5.743 14.45 6.113 15.184 6.777 L 15.327 6.913 L 19.207 10.793 C 19.792 11.379 20.121 12.173 20.121 13.001 C 20.121 13.829 19.792 14.623 19.207 15.208 C 18.622 15.793 17.828 16.122 17 16.122 C 16.172 16.122 15.378 15.793 14.793 15.208 L 12.293 12.708 C 11.902 12.318 11.902 11.684 12.293 11.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.999)\"/><path d=\"M 19.909 0.005 C 20.459 -0.045 20.946 0.36 20.996 0.91 L 21.996 11.91 C 22.022 12.19 21.928 12.468 21.738 12.676 C 21.549 12.883 21.281 13.001 21 13.001 L 19 13.001 C 18.448 13.001 18 12.553 18 12.001 C 18 11.448 18.448 11.001 19 11.001 L 19.904 11.001 L 19.004 1.092 C 18.954 0.542 19.359 0.055 19.909 0.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.999)\"/><path d=\"M 2.091 0.005 C 2.641 0.055 3.046 0.542 2.996 1.092 L 2.038 11.625 L 8.207 17.794 C 8.418 18.004 8.703 18.122 9 18.122 C 9.298 18.122 9.583 18.004 9.793 17.794 C 10.003 17.583 10.121 17.298 10.121 17.001 C 10.121 16.703 10.003 16.418 9.793 16.208 C 9.403 15.817 9.403 15.184 9.793 14.794 C 10.184 14.403 10.817 14.403 11.207 14.794 C 11.793 15.379 12.121 16.173 12.121 17.001 C 12.121 17.829 11.793 18.622 11.207 19.208 C 10.622 19.793 9.828 20.122 9 20.122 C 8.172 20.122 7.379 19.793 6.793 19.208 L 0.293 12.708 C 0.083 12.498 -0.023 12.205 0.004 11.91 L 1.004 0.91 C 1.054 0.36 1.541 -0.045 2.091 0.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.999)\"/><path d=\"M 10 1.001 C 10.552 1.001 11 1.448 11 2.001 C 11 2.553 10.552 3.001 10 3.001 L 2 3.001 C 1.448 3.001 1 2.553 1 2.001 C 1 1.448 1.448 1.001 2 1.001 L 10 1.001 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.999)\"/>"
    },
    "IconHeadset": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 5 12 C 5 11.735 4.895 11.481 4.707 11.293 C 4.519 11.105 4.265 11 4 11 L 2 11 L 2 15 C 2 15.265 2.105 15.519 2.293 15.707 C 2.481 15.895 2.735 16 3 16 L 4 16 C 4.265 16 4.519 15.895 4.707 15.707 C 4.895 15.519 5 15.265 5 15 L 5 12 Z M 7 15 C 7 15.796 6.684 16.558 6.121 17.121 C 5.558 17.684 4.796 18 4 18 L 3 18 C 2.204 18 1.442 17.684 0.879 17.121 C 0.316 16.558 0 15.796 0 15 L 0 10 C 0 8.687 0.258 7.386 0.761 6.173 C 1.263 4.96 2 3.857 2.929 2.929 C 3.857 2 4.96 1.263 6.173 0.761 C 7.386 0.258 8.687 0 10 0 C 11.313 0 12.614 0.258 13.827 0.761 C 15.04 1.263 16.143 2 17.071 2.929 C 18 3.857 18.737 4.96 19.239 6.173 C 19.742 7.386 20 8.687 20 10 L 20 15 C 20 15.796 19.684 16.558 19.121 17.121 C 18.558 17.684 17.796 18 17 18 L 16 18 C 15.204 18 14.442 17.684 13.879 17.121 C 13.316 16.558 13 15.796 13 15 L 13 12 C 13 11.204 13.316 10.442 13.879 9.879 C 14.442 9.316 15.204 9 16 9 L 17.935 9 C 17.845 8.293 17.664 7.599 17.391 6.938 C 16.989 5.968 16.4 5.086 15.657 4.343 C 14.914 3.6 14.032 3.011 13.062 2.609 C 12.091 2.207 11.051 2 10 2 C 8.949 2 7.909 2.207 6.938 2.609 C 5.968 3.011 5.086 3.6 4.343 4.343 C 3.6 5.086 3.011 5.968 2.609 6.938 C 2.336 7.599 2.155 8.293 2.065 9 L 4 9 C 4.796 9 5.558 9.316 6.121 9.879 C 6.684 10.442 7 11.204 7 12 L 7 15 Z M 15 15 C 15 15.265 15.105 15.519 15.293 15.707 C 15.481 15.895 15.735 16 16 16 L 17 16 C 17.265 16 17.519 15.895 17.707 15.707 C 17.895 15.519 18 15.265 18 15 L 18 11 L 16 11 C 15.735 11 15.481 11.105 15.293 11.293 C 15.105 11.481 15 11.735 15 12 L 15 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 17 L 18 15 C 18 14.448 18.448 14 19 14 C 19.552 14 20 14.448 20 15 L 20 17 C 20 18.326 19.473 19.597 18.535 20.535 C 17.597 21.473 16.326 22 15 22 L 10 22 C 9.448 22 9 21.552 9 21 C 9 20.448 9.448 20 10 20 L 15 20 C 15.796 20 16.558 19.684 17.121 19.121 C 17.684 18.558 18 17.796 18 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconHeart": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13.976 0.184 C 15.256 -0.127 16.602 -0.042 17.833 0.429 C 19.064 0.901 20.122 1.737 20.866 2.825 C 21.61 3.912 22.005 5.199 22 6.516 L 21.995 6.771 C 21.888 9.384 20.147 11.284 18.707 12.723 C 18.703 12.727 18.699 12.731 18.695 12.735 L 13.218 18.033 C 12.946 18.331 12.618 18.573 12.251 18.742 C 11.864 18.919 11.444 19.013 11.019 19.015 C 10.593 19.018 10.171 18.93 9.782 18.758 C 9.407 18.591 9.07 18.348 8.792 18.046 L 3.305 12.734 C 3.301 12.73 3.297 12.727 3.293 12.723 C 1.808 11.238 0 9.272 0 6.516 C 0 5.201 0.399 3.916 1.145 2.833 C 1.89 1.749 2.946 0.918 4.174 0.447 C 5.402 -0.024 6.744 -0.111 8.022 0.197 C 9.144 0.467 10.17 1.03 10.998 1.824 C 11.825 1.024 12.852 0.458 13.976 0.184 Z M 2 6.516 C 2 8.36 3.192 9.794 4.707 11.308 L 10.203 16.63 L 10.254 16.681 C 10.348 16.787 10.464 16.872 10.594 16.929 C 10.723 16.987 10.864 17.016 11.006 17.015 C 11.148 17.014 11.288 16.984 11.417 16.925 C 11.546 16.865 11.661 16.779 11.754 16.673 L 11.813 16.61 L 17.293 11.308 L 17.844 10.744 C 19.086 9.428 20 8.122 20 6.516 L 20 6.511 C 20.004 5.599 19.731 4.708 19.216 3.955 C 18.701 3.202 17.969 2.624 17.117 2.298 C 16.266 1.971 15.334 1.911 14.448 2.127 C 13.562 2.342 12.763 2.823 12.156 3.505 C 12.151 3.511 12.145 3.517 12.14 3.523 C 11.994 3.679 11.817 3.803 11.621 3.888 C 11.425 3.973 11.214 4.017 11 4.017 C 10.786 4.017 10.575 3.973 10.379 3.888 C 10.183 3.803 10.006 3.679 9.86 3.523 C 9.856 3.518 9.852 3.513 9.848 3.509 C 9.239 2.831 8.439 2.355 7.554 2.141 C 6.669 1.928 5.74 1.988 4.89 2.314 C 4.039 2.64 3.308 3.216 2.792 3.967 C 2.276 4.717 2 5.606 2 6.516 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.984)\"/>"
    },
    "IconHighlighter": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 6.293 7.293 C 6.683 6.902 7.317 6.902 7.707 7.293 C 8.098 7.683 8.098 8.316 7.707 8.707 L 2 14.414 L 2 16 L 9.586 16 L 12.293 13.293 C 12.683 12.902 13.317 12.902 13.707 13.293 C 14.098 13.683 14.098 14.316 13.707 14.707 L 10.707 17.707 C 10.519 17.894 10.265 18 10 18 L 1 18 C 0.448 18 0 17.552 0 17 L 0 14 C 0 13.735 0.105 13.48 0.293 13.293 L 6.293 7.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 3.000)\"/><path d=\"M 5.828 7 C 5.828 6.215 6.136 5.461 6.686 4.9 L 6.693 4.892 L 11.293 0.293 C 11.684 -0.098 12.317 -0.098 12.707 0.293 C 13.098 0.683 13.098 1.316 12.707 1.707 L 8.114 6.3 L 8.049 6.373 C 7.907 6.55 7.828 6.771 7.828 7 C 7.828 7.262 7.931 7.513 8.114 7.7 L 13.3 12.886 C 13.487 13.069 13.738 13.172 14 13.172 C 14.259 13.172 14.506 13.071 14.693 12.892 L 19.293 8.293 C 19.684 7.902 20.317 7.902 20.707 8.293 C 21.098 8.683 21.098 9.316 20.707 9.707 L 16.1 14.314 C 15.539 14.864 14.785 15.172 14 15.172 C 13.215 15.172 12.46 14.864 11.9 14.314 L 6.693 9.107 L 6.686 9.099 C 6.136 8.539 5.828 7.785 5.828 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 3.000)\"/>"
    },
    "IconHourglass": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15 20 C 15.552 20 16 20.448 16 21 C 16 21.552 15.552 22 15 22 L 1 22 C 0.448 22 0 21.552 0 21 C 0 20.448 0.448 20 1 20 L 15 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/><path d=\"M 15 0 C 15.552 0 16 0.448 16 1 C 16 1.552 15.552 2 15 2 L 1 2 C 0.448 2 0 1.552 0 1 C 0 0.448 0.448 0 1 0 L 15 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/><path d=\"M 12 21 L 12 16.828 C 12 16.563 11.895 16.309 11.707 16.121 L 8 12.414 L 4.293 16.121 C 4.105 16.309 4 16.563 4 16.828 L 4 21 C 4 21.552 3.552 22 3 22 C 2.448 22 2 21.552 2 21 L 2 16.828 C 2 16.033 2.316 15.269 2.879 14.707 L 7.293 10.293 L 7.369 10.225 C 7.762 9.904 8.341 9.927 8.707 10.293 L 13.121 14.707 L 13.32 14.927 C 13.758 15.46 14 16.132 14 16.828 L 14 21 C 14 21.552 13.552 22 13 22 C 12.448 22 12 21.552 12 21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/><path d=\"M 2 5.172 L 2 1 C 2 0.448 2.448 0 3 0 C 3.552 0 4 0.448 4 1 L 4 5.172 L 4.005 5.271 C 4.028 5.499 4.129 5.715 4.293 5.879 L 8 9.586 L 11.707 5.879 C 11.871 5.715 11.972 5.499 11.995 5.271 L 12 5.172 L 12 1 C 12 0.448 12.448 0 13 0 C 13.552 0 14 0.448 14 1 L 14 5.172 C 14 5.868 13.758 6.54 13.32 7.073 L 13.121 7.293 L 8.707 11.707 C 8.519 11.895 8.265 12 8 12 C 7.735 12 7.481 11.895 7.293 11.707 L 2.879 7.293 C 2.316 6.731 2 5.967 2 5.172 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/>"
    },
    "IconHouse": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12 20 L 12 12 L 8 12 L 8 20 C 8 20.553 7.552 21 7 21 C 6.448 21 6 20.553 6 20 L 6 12 C 6 11.47 6.211 10.961 6.586 10.586 C 6.961 10.211 7.47 10 8 10 L 12 10 C 12.53 10 13.039 10.211 13.414 10.586 C 13.789 10.961 14 11.47 14 12 L 14 20 C 14 20.553 13.552 21 13 21 C 12.448 21 12 20.553 12 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.461)\"/><path d=\"M 18 9 C 18 8.855 17.968 8.711 17.907 8.579 C 17.846 8.447 17.757 8.33 17.646 8.236 L 17.641 8.231 L 10.646 2.235 C 10.465 2.083 10.236 2 10 2 C 9.764 2 9.535 2.084 9.354 2.236 L 9.354 2.235 L 2.359 8.231 L 2.354 8.236 C 2.243 8.33 2.154 8.447 2.093 8.579 C 2.032 8.711 2 8.855 2 9 L 2 18 C 2 18.265 2.105 18.52 2.293 18.708 C 2.48 18.895 2.735 19 3 19 L 17 19 C 17.265 19 17.52 18.895 17.707 18.708 C 17.895 18.52 18 18.265 18 18 L 18 9 Z M 20 18 C 20 18.796 19.684 19.559 19.121 20.122 C 18.559 20.685 17.796 21 17 21 L 3 21 C 2.204 21 1.441 20.685 0.879 20.122 C 0.316 19.559 0 18.796 0 18 L 0 9 C 0 8.564 0.095 8.133 0.278 7.737 C 0.462 7.342 0.73 6.991 1.063 6.709 L 8.059 0.713 L 8.063 0.709 C 8.605 0.251 9.291 0 10 0 C 10.62 0 11.223 0.192 11.727 0.547 L 11.937 0.709 L 11.941 0.713 L 18.937 6.709 L 19.059 6.817 C 19.336 7.079 19.561 7.391 19.722 7.737 C 19.905 8.133 20 8.564 20 9 L 20 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.461)\"/>"
    },
    "IconHouseFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 0 C 10.62 0 11.223 0.193 11.727 0.548 L 11.937 0.71 L 11.941 0.714 L 18.937 6.71 L 19.059 6.818 C 19.336 7.08 19.561 7.392 19.722 7.738 C 19.905 8.134 20 8.565 20 9.001 L 20 18.001 C 20 18.796 19.684 19.561 19.121 20.123 C 18.559 20.685 17.795 21.001 17 21.001 L 3 21.001 C 2.205 21.001 1.441 20.685 0.879 20.123 C 0.316 19.561 0 18.796 0 18.001 L 0 9.001 C 0 8.565 0.095 8.134 0.278 7.738 C 0.462 7.343 0.73 6.992 1.063 6.71 L 8.059 0.714 L 8.063 0.71 C 8.605 0.252 9.291 0 10 0 Z M 8 19.001 L 12 19.001 L 12 12.001 L 8 12.001 L 8 19.001 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.461)\"/>"
    },
    "IconImage": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 8 7 C 8 6.448 7.552 6 7 6 C 6.448 6 6 6.448 6 7 C 6 7.552 6.448 8 7 8 C 7.552 8 8 7.552 8 7 Z M 10 7 C 10 8.657 8.657 10 7 10 C 5.343 10 4 8.657 4 7 C 4 5.343 5.343 4 7 4 C 8.657 4 10 5.343 10 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 14.5 8.328 C 15.295 8.328 16.059 8.644 16.621 9.206 L 19.707 12.293 C 20.097 12.684 20.098 13.317 19.707 13.707 C 19.317 14.098 18.683 14.098 18.293 13.707 L 15.207 10.621 C 15.02 10.434 14.765 10.328 14.5 10.328 C 14.235 10.328 13.98 10.434 13.793 10.621 L 4.707 19.707 C 4.317 20.098 3.683 20.098 3.293 19.707 C 2.902 19.317 2.903 18.684 3.293 18.293 L 12.379 9.207 C 12.941 8.645 13.705 8.328 14.5 8.328 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconInfo": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 10 15 L 10 11 C 10 10.448 10.448 10 11 10 C 11.552 10 12 10.448 12 11 L 12 15 C 12 15.552 11.552 16 11 16 C 10.448 16 10 15.552 10 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 11.01 6 C 11.562 6 12.01 6.448 12.01 7 C 12.01 7.552 11.562 8 11.01 8 L 11 8 C 10.448 8 10 7.552 10 7 C 10 6.448 10.448 6 11 6 L 11.01 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconItalic": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15 0 C 15.552 0 16 0.448 16 1 C 16 1.553 15.552 2 15 2 L 6 2 C 5.448 2 5 1.553 5 1 C 5 0.448 5.448 0 6 0 L 15 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 3.000)\"/><path d=\"M 10 16 C 10.552 16 11 16.448 11 17 C 11 17.553 10.552 18 10 18 L 1 18 C 0.448 18 0 17.553 0 17 C 0 16.448 0.448 16 1 16 L 10 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 3.000)\"/><path d=\"M 10.063 0.649 C 10.258 0.132 10.835 -0.13 11.352 0.064 C 11.868 0.258 12.13 0.835 11.937 1.352 L 5.937 17.352 C 5.742 17.869 5.165 18.131 4.648 17.937 C 4.132 17.743 3.87 17.166 4.063 16.649 L 10.063 0.649 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 3.000)\"/>"
    },
    "IconKeyRound": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 16.038 C 8 15.507 8.211 14.999 8.586 14.624 C 8.961 14.249 9.47 14.038 10 14.038 L 10.172 14.038 L 10.271 14.033 C 10.499 14.01 10.715 13.909 10.879 13.745 L 11.693 12.93 L 11.801 12.838 C 12.064 12.64 12.412 12.584 12.729 12.694 C 13.905 13.104 15.185 13.102 16.36 12.689 C 17.535 12.277 18.535 11.477 19.197 10.422 C 19.859 9.368 20.144 8.119 20.004 6.881 C 19.864 5.644 19.308 4.491 18.428 3.611 C 17.547 2.73 16.394 2.175 15.156 2.035 C 13.919 1.895 12.67 2.179 11.615 2.84 C 10.56 3.502 9.761 4.502 9.349 5.677 C 8.936 6.852 8.935 8.133 9.345 9.309 C 9.471 9.671 9.379 10.074 9.107 10.345 L 2.293 17.159 C 2.105 17.346 2 17.601 2 17.866 L 2 20.038 L 5 20.038 L 5 19.038 C 5 18.507 5.211 17.999 5.586 17.624 C 5.961 17.249 6.47 17.038 7 17.038 L 8 17.038 L 8 16.038 Z M 10 17.038 C 10 17.568 9.789 18.077 9.414 18.452 C 9.039 18.827 8.53 19.038 8 19.038 L 7 19.038 L 7 20.038 C 7 20.568 6.789 21.077 6.414 21.452 C 6.039 21.827 5.53 22.038 5 22.038 L 2 22.038 C 1.47 22.038 0.961 21.827 0.586 21.452 C 0.211 21.077 0 20.568 0 20.038 L 0 17.866 C 0 17.07 0.316 16.307 0.879 15.745 L 7.271 9.352 C 6.906 7.924 6.971 6.415 7.462 5.015 C 8.024 3.413 9.114 2.049 10.553 1.146 C 11.991 0.244 13.694 -0.143 15.381 0.047 C 17.068 0.238 18.641 0.995 19.842 2.196 C 21.042 3.397 21.8 4.97 21.991 6.657 C 22.182 8.344 21.794 10.047 20.892 11.485 C 19.989 12.924 18.625 14.013 17.022 14.576 C 15.622 15.067 14.113 15.131 12.685 14.766 L 12.293 15.159 C 11.73 15.721 10.967 16.038 10.172 16.038 L 10 16.038 L 10 17.038 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 0.962)\"/><path d=\"M 15.5 7.038 C 15.776 7.038 16 6.814 16 6.538 C 16 6.262 15.776 6.038 15.5 6.038 C 15.224 6.038 15 6.262 15 6.538 C 15 6.814 15.224 7.038 15.5 7.038 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 0.962)\"/><path d=\"M 15.5 6.038 C 15.224 6.038 15 6.262 15 6.538 C 15 6.814 15.224 7.038 15.5 7.038 C 15.776 7.038 16 6.814 16 6.538 C 16 6.262 15.776 6.038 15.5 6.038 Z M 17 6.538 C 17 7.366 16.328 8.038 15.5 8.038 C 14.672 8.038 14 7.366 14 6.538 C 14 5.709 14.672 5.038 15.5 5.038 C 16.328 5.038 17 5.709 17 6.538 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 0.962)\"/>"
    },
    "IconLandmark": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 7.027 17.003 L 7.027 10.003 C 7.027 9.451 7.475 9.003 8.027 9.003 C 8.579 9.003 9.027 9.451 9.027 10.003 L 9.027 17.003 C 9.027 17.555 8.579 18.003 8.027 18.003 C 7.475 18.003 7.027 17.555 7.027 17.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.973 0.997)\"/><path d=\"M 10.031 0 C 10.487 0.002 10.937 0.107 11.346 0.309 L 19.212 4.155 C 20.641 4.855 20.142 7.003 18.553 7.003 L 1.501 7.003 C -0.093 7.003 -0.58 4.854 0.841 4.156 L 8.708 0.303 L 8.711 0.302 C 9.122 0.102 9.573 -0.001 10.031 0 Z M 10.024 2 C 9.872 2 9.721 2.034 9.584 2.101 L 9.583 2.1 L 3.659 5.003 L 16.392 5.003 L 10.467 2.105 L 10.464 2.104 C 10.328 2.036 10.177 2.001 10.024 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.973 0.997)\"/><path d=\"M 11.027 17.003 L 11.027 10.003 C 11.027 9.451 11.475 9.003 12.027 9.003 C 12.579 9.003 13.027 9.451 13.027 10.003 L 13.027 17.003 C 13.027 17.555 12.579 18.003 12.027 18.003 C 11.475 18.003 11.027 17.555 11.027 17.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.973 0.997)\"/><path d=\"M 15.027 17.003 L 15.027 10.003 C 15.027 9.451 15.475 9.003 16.027 9.003 C 16.579 9.003 17.027 9.451 17.027 10.003 L 17.027 17.003 C 17.027 17.555 16.579 18.003 16.027 18.003 C 15.475 18.003 15.027 17.555 15.027 17.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.973 0.997)\"/><path d=\"M 19.027 20.003 C 19.579 20.003 20.027 20.451 20.027 21.003 C 20.027 21.555 19.579 22.003 19.027 22.003 L 1.027 22.003 C 0.475 22.003 0.027 21.555 0.027 21.003 C 0.027 20.451 0.475 20.003 1.027 20.003 L 19.027 20.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.973 0.997)\"/><path d=\"M 3.027 17.003 L 3.027 10.003 C 3.027 9.451 3.475 9.003 4.027 9.003 C 4.579 9.003 5.027 9.451 5.027 10.003 L 5.027 17.003 C 5.027 17.555 4.579 18.003 4.027 18.003 C 3.475 18.003 3.027 17.555 3.027 17.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.973 0.997)\"/>"
    },
    "IconLaugh": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 17 11 C 17.294 11 17.574 11.13 17.764 11.354 C 17.954 11.579 18.035 11.877 17.986 12.167 C 17.708 13.815 16.849 15.308 15.565 16.378 C 14.288 17.442 12.674 18.016 11.013 17.999 L 11.014 18 C 11.009 18 11.005 17.999 11 17.999 C 10.995 17.999 10.991 18 10.986 18 C 9.325 18.017 7.711 17.442 6.435 16.378 C 5.151 15.308 4.292 13.815 4.014 12.167 C 3.965 11.877 4.046 11.579 4.236 11.354 C 4.426 11.13 4.706 11 5 11 L 17 11 Z M 6.335 13 C 6.644 13.708 7.113 14.34 7.715 14.842 C 8.632 15.606 9.793 16.017 10.986 16 C 10.995 16 11.005 16 11.014 16 C 12.207 16.017 13.368 15.606 14.285 14.842 C 14.887 14.34 15.356 13.708 15.665 13 L 6.335 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 8.01 7 C 8.562 7 9.01 7.448 9.01 8 C 9.01 8.552 8.562 9 8.01 9 L 8 9 C 7.448 9 7 8.552 7 8 C 7 7.448 7.448 7 8 7 L 8.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 14.01 7 C 14.562 7 15.01 7.448 15.01 8 C 15.01 8.552 14.562 9 14.01 9 L 14 9 C 13.448 9 13 8.552 13 8 C 13 7.448 13.448 7 14 7 L 14.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/>"
    },
    "IconLayoutGrid": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 2 2 L 2 7 L 7 7 L 7 2 L 2 2 Z M 9 7 C 9 8.105 8.105 9 7 9 L 2 9 C 0.895 9 0 8.105 0 7 L 0 2 C 0 0.895 0.895 0 2 0 L 7 0 C 8.105 0 9 0.895 9 2 L 9 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 13 2 L 13 7 L 18 7 L 18 2 L 13 2 Z M 20 7 C 20 8.105 19.105 9 18 9 L 13 9 C 11.895 9 11 8.105 11 7 L 11 2 C 11 0.895 11.895 0 13 0 L 18 0 C 19.105 0 20 0.895 20 2 L 20 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 13 13 L 13 18 L 18 18 L 18 13 L 13 13 Z M 20 18 C 20 19.105 19.105 20 18 20 L 13 20 C 11.895 20 11 19.105 11 18 L 11 13 C 11 11.895 11.895 11 13 11 L 18 11 C 19.105 11 20 11.895 20 13 L 20 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 2 13 L 2 18 L 7 18 L 7 13 L 2 13 Z M 9 18 C 9 19.105 8.105 20 7 20 L 2 20 C 0.895 20 0 19.105 0 18 L 0 13 C 0 11.895 0.895 11 2 11 L 7 11 C 8.105 11 9 11.895 9 13 L 9 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconLightbulb": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12 7 C 12 5.674 11.473 4.403 10.535 3.465 C 9.597 2.527 8.326 2 7 2 C 5.674 2 4.403 2.527 3.465 3.465 C 2.527 4.403 2 5.674 2 7 C 2 7.804 2.139 8.724 3.207 9.793 C 3.963 10.549 4.724 11.52 4.98 12.804 C 5.089 13.345 4.738 13.872 4.196 13.98 C 3.655 14.089 3.128 13.738 3.02 13.196 C 2.876 12.48 2.437 11.851 1.793 11.207 C 0.261 9.676 0 8.196 0 7 C 0 5.143 0.737 3.363 2.05 2.05 C 3.363 0.737 5.143 0 7 0 C 8.857 0 10.637 0.737 11.95 2.05 C 13.263 3.363 14 5.143 14 7 C 14 8.531 13.416 10.095 12.206 11.206 L 12.207 11.207 C 11.473 11.941 11.125 12.471 10.98 13.196 C 10.872 13.738 10.345 14.089 9.804 13.98 C 9.262 13.872 8.911 13.345 9.02 12.804 C 9.275 11.529 9.927 10.659 10.793 9.793 L 10.831 9.757 C 11.595 9.069 12 8.053 12 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/><path d=\"M 10 16 C 10.552 16 11 16.448 11 17 C 11 17.552 10.552 18 10 18 L 4 18 C 3.448 18 3 17.552 3 17 C 3 16.448 3.448 16 4 16 L 10 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/><path d=\"M 9 20 C 9.552 20 10 20.448 10 21 C 10 21.552 9.552 22 9 22 L 5 22 C 4.448 22 4 21.552 4 21 C 4 20.448 4.448 20 5 20 L 9 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 1)\"/>"
    },
    "IconLightbulbOff": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.688 0.018 C 11.95 -0.038 13.203 0.248 14.315 0.846 C 15.427 1.444 16.357 2.331 17.006 3.414 C 17.654 4.497 17.997 5.736 18 6.998 L 18 7 C 18 8.435 17.517 9.774 16.548 10.864 C 16.181 11.277 15.548 11.314 15.135 10.947 C 14.723 10.581 14.686 9.948 15.052 9.535 C 15.683 8.826 15.999 7.966 16 7.002 L 15.988 6.664 C 15.934 5.88 15.695 5.118 15.29 4.442 C 14.826 3.668 14.162 3.034 13.368 2.607 C 12.574 2.18 11.678 1.976 10.777 2.016 C 9.876 2.056 9.003 2.339 8.25 2.835 C 7.789 3.139 7.169 3.011 6.865 2.55 C 6.561 2.089 6.689 1.469 7.15 1.165 C 8.205 0.471 9.427 0.074 10.688 0.018 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 0.293 0.293 C 0.683 -0.098 1.316 -0.098 1.707 0.293 L 21.707 20.293 C 22.097 20.683 22.097 21.316 21.707 21.707 C 21.316 22.097 20.683 22.097 20.293 21.707 L 0.293 1.707 C -0.098 1.316 -0.098 0.683 0.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 4.372 4.928 C 4.577 4.415 5.16 4.167 5.672 4.372 C 6.185 4.578 6.433 5.16 6.228 5.672 C 5.949 6.368 5.89 7.133 6.058 7.863 C 6.206 8.503 6.521 9.089 6.97 9.563 L 7.171 9.759 L 7.207 9.793 C 7.963 10.549 8.724 11.52 8.981 12.804 C 9.089 13.345 8.737 13.872 8.196 13.981 C 7.654 14.089 7.128 13.738 7.019 13.196 C 6.876 12.48 6.436 11.851 5.793 11.207 C 4.954 10.434 4.367 9.425 4.11 8.313 C 3.85 7.184 3.941 6.003 4.372 4.928 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 14 16 C 14.552 16 15 16.448 15 17 C 15 17.552 14.552 18 14 18 L 8 18 C 7.448 18 7 17.552 7 17 C 7 16.448 7.448 16 8 16 L 14 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 13 20 C 13.552 20 14 20.448 14 21 C 14 21.552 13.552 22 13 22 L 9 22 C 8.448 22 8 21.552 8 21 C 8 20.448 8.448 20 9 20 L 13 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/>"
    },
    "IconLink": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15.94 0 C 17.513 0.014 19.018 0.646 20.13 1.758 C 21.243 2.87 21.873 4.375 21.887 5.948 C 21.901 7.521 21.296 9.037 20.204 10.168 L 17.191 13.181 C 16.583 13.789 15.85 14.26 15.044 14.561 C 14.238 14.861 13.377 14.985 12.519 14.923 C 11.661 14.862 10.826 14.617 10.071 14.204 C 9.316 13.792 8.658 13.221 8.143 12.532 C 7.812 12.09 7.903 11.464 8.345 11.133 C 8.787 10.802 9.414 10.893 9.745 11.335 C 10.088 11.794 10.526 12.174 11.03 12.449 C 11.533 12.724 12.09 12.888 12.662 12.929 C 13.234 12.97 13.808 12.887 14.345 12.687 C 14.883 12.486 15.371 12.172 15.777 11.767 L 18.764 8.78 C 19.493 8.025 19.896 7.014 19.887 5.965 C 19.878 4.917 19.458 3.914 18.716 3.172 C 17.975 2.431 16.971 2.009 15.922 2 C 14.874 1.991 13.863 2.395 13.109 3.123 L 13.108 3.122 L 11.399 4.822 C 11.007 5.212 10.374 5.21 9.985 4.819 C 9.595 4.427 9.597 3.794 9.989 3.405 L 11.708 1.695 C 11.712 1.691 11.716 1.688 11.719 1.685 C 12.851 0.592 14.367 -0.013 15.94 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.056 1.066)\"/><path d=\"M 9.368 6.944 C 10.227 7.006 11.062 7.251 11.817 7.663 C 12.572 8.076 13.229 8.646 13.744 9.335 C 14.075 9.777 13.985 10.403 13.543 10.734 C 13.101 11.065 12.474 10.975 12.143 10.533 C 11.799 10.074 11.361 9.693 10.858 9.418 C 10.354 9.143 9.798 8.979 9.226 8.938 C 8.654 8.897 8.08 8.98 7.542 9.181 C 7.005 9.381 6.516 9.695 6.111 10.101 L 3.122 13.088 C 2.394 13.842 1.991 14.854 2 15.902 C 2.009 16.951 2.431 17.955 3.172 18.696 C 3.914 19.438 4.917 19.858 5.965 19.867 C 7.014 19.876 8.025 19.473 8.78 18.744 L 10.477 17.047 C 10.867 16.656 11.5 16.656 11.891 17.047 C 12.281 17.437 12.281 18.07 11.891 18.461 L 10.168 20.184 C 9.037 21.276 7.521 21.881 5.948 21.867 C 4.375 21.853 2.87 21.223 1.758 20.11 C 0.646 18.998 0.014 17.493 0 15.92 C -0.013 14.347 0.592 12.831 1.685 11.699 L 1.697 11.686 L 4.697 8.686 C 5.305 8.078 6.037 7.607 6.843 7.307 C 7.649 7.006 8.51 6.883 9.368 6.944 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.056 1.066)\"/>"
    },
    "IconList": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 1.01 0 C 1.562 0 2.01 0.448 2.01 1 C 2.01 1.552 1.562 2 1.01 2 L 1 2 C 0.448 2 0 1.552 0 1 C 0 0.448 0.448 0 1 0 L 1.01 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 1.01 7 C 1.562 7 2.01 7.448 2.01 8 C 2.01 8.552 1.562 9 1.01 9 L 1 9 C 0.448 9 0 8.552 0 8 C 0 7.448 0.448 7 1 7 L 1.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 1.01 14 C 1.562 14 2.01 14.448 2.01 15 C 2.01 15.552 1.562 16 1.01 16 L 1 16 C 0.448 16 0 15.552 0 15 C 0 14.448 0.448 14 1 14 L 1.01 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 19 0 C 19.552 0 20 0.448 20 1 C 20 1.552 19.552 2 19 2 L 6 2 C 5.448 2 5 1.552 5 1 C 5 0.448 5.448 0 6 0 L 19 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 19 7 C 19.552 7 20 7.448 20 8 C 20 8.552 19.552 9 19 9 L 6 9 C 5.448 9 5 8.552 5 8 C 5 7.448 5.448 7 6 7 L 19 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/><path d=\"M 19 14 C 19.552 14 20 14.448 20 15 C 20 15.552 19.552 16 19 16 L 6 16 C 5.448 16 5 15.552 5 15 C 5 14.448 5.448 14 6 14 L 19 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 4)\"/>"
    },
    "IconListOrdered": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18.6 1 C 19.152 1 19.6 1.448 19.6 2 C 19.6 2.552 19.152 3 18.6 3 L 8.6 3 C 8.048 3 7.6 2.552 7.6 2 C 7.6 1.448 8.048 1 8.6 1 L 18.6 1 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.400 3)\"/><path d=\"M 18.6 8 C 19.152 8 19.6 8.448 19.6 9 C 19.6 9.552 19.152 10 18.6 10 L 8.6 10 C 8.048 10 7.6 9.552 7.6 9 C 7.6 8.448 8.048 8 8.6 8 L 18.6 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.400 3)\"/><path d=\"M 18.6 15 C 19.152 15 19.6 15.448 19.6 16 C 19.6 16.552 19.152 17 18.6 17 L 8.6 17 C 8.048 17 7.6 16.552 7.6 16 C 7.6 15.448 8.048 15 8.6 15 L 18.6 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.400 3)\"/><path d=\"M 1.6 6 L 1.6 2 C 1.048 2 0.6 1.552 0.6 1 C 0.6 0.448 1.048 0 1.6 0 L 2.6 0 C 3.152 0 3.6 0.448 3.6 1 L 3.6 6 C 3.6 6.552 3.152 7 2.6 7 C 2.048 7 1.6 6.552 1.6 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.400 3)\"/><path d=\"M 3.6 5 C 4.152 5 4.6 5.448 4.6 6 C 4.6 6.552 4.152 7 3.6 7 L 1.6 7 C 1.048 7 0.6 6.552 0.6 6 C 0.6 5.448 1.048 5 1.6 5 L 3.6 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.400 3)\"/><path d=\"M 2.6 13.5 C 2.6 13.399 2.569 13.302 2.513 13.219 C 2.456 13.136 2.376 13.071 2.282 13.034 C 2.189 12.997 2.086 12.99 1.988 13.012 C 1.89 13.035 1.802 13.086 1.733 13.16 C 1.358 13.565 0.725 13.589 0.32 13.214 C -0.085 12.838 -0.109 12.206 0.267 11.801 C 0.608 11.432 1.053 11.174 1.543 11.062 C 2.033 10.95 2.545 10.989 3.013 11.173 C 3.481 11.356 3.883 11.676 4.166 12.092 C 4.449 12.507 4.6 12.997 4.6 13.5 C 4.6 14.184 4.315 14.745 3.993 15.172 C 3.757 15.485 3.474 15.762 3.209 16 L 4.1 16 C 4.652 16 5.1 16.448 5.1 17 C 5.1 17.552 4.652 18 4.1 18 L 1 18 C 0.448 18 0 17.552 0 17 C 0 16.328 0.422 15.832 0.688 15.557 C 0.976 15.259 1.368 14.945 1.652 14.704 C 1.972 14.432 2.223 14.198 2.395 13.97 C 2.56 13.749 2.6 13.603 2.6 13.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.400 3)\"/>"
    },
    "IconLoaderCircle": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 19 9 C 19.552 9 20 9.449 20 10.001 C 20 12.113 19.331 14.17 18.09 15.878 C 16.849 17.586 15.098 18.858 13.09 19.511 C 11.081 20.163 8.918 20.163 6.909 19.511 C 4.901 18.858 3.151 17.586 1.91 15.878 C 0.669 14.17 0 12.112 0 10 C 0 7.888 0.669 5.831 1.91 4.122 C 3.151 2.414 4.902 1.142 6.91 0.489 C 8.918 -0.163 11.082 -0.163 13.09 0.489 C 13.615 0.66 13.903 1.224 13.732 1.749 C 13.562 2.274 12.997 2.562 12.472 2.392 C 10.865 1.87 9.134 1.87 7.527 2.392 C 5.921 2.914 4.521 3.931 3.528 5.298 C 2.535 6.665 2 8.311 2 10 C 2 11.689 2.534 13.335 3.527 14.702 C 4.52 16.069 5.921 17.086 7.527 17.608 C 9.134 18.131 10.865 18.13 12.472 17.608 C 14.078 17.086 15.479 16.069 16.472 14.702 C 17.465 13.336 18 11.689 18 10 C 18 9.448 18.448 9 19 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2.000)\"/>"
    },
    "IconLock": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 12 C 18 11.448 17.552 11 17 11 L 3 11 C 2.448 11 2 11.448 2 12 L 2 19 C 2 19.552 2.448 20 3 20 L 17 20 C 17.552 20 18 19.552 18 19 L 18 12 Z M 20 19 C 20 20.657 18.657 22 17 22 L 3 22 C 1.343 22 0 20.657 0 19 L 0 12 C 0 10.343 1.343 9 3 9 L 17 9 C 18.657 9 20 10.343 20 12 L 20 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 14 10 L 14 6 C 14 4.939 13.578 3.922 12.828 3.172 C 12.078 2.422 11.061 2 10 2 C 8.939 2 7.922 2.422 7.172 3.172 C 6.422 3.922 6 4.939 6 6 L 6 10 C 6 10.552 5.552 11 5 11 C 4.448 11 4 10.552 4 10 L 4 6 C 4 4.409 4.633 2.883 5.758 1.758 C 6.883 0.633 8.409 0 10 0 C 11.591 0 13.117 0.633 14.242 1.758 C 15.367 2.883 16 4.409 16 6 L 16 10 C 16 10.552 15.552 11 15 11 C 14.448 11 14 10.552 14 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconMail": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.463 3.156 C 20.929 2.86 21.547 2.997 21.844 3.463 C 22.14 3.929 22.003 4.547 21.537 4.844 L 12.546 10.57 C 12.535 10.578 12.524 10.585 12.512 10.592 C 12.054 10.858 11.534 10.997 11.005 10.997 C 10.476 10.997 9.956 10.858 9.498 10.592 C 9.487 10.585 9.474 10.578 9.463 10.57 L 0.463 4.844 C -0.003 4.547 -0.14 3.929 0.156 3.463 C 0.453 2.997 1.071 2.86 1.537 3.156 L 10.508 8.865 C 10.659 8.952 10.831 8.997 11.005 8.997 C 11.179 8.997 11.349 8.951 11.5 8.865 L 20.463 3.156 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 3)\"/><path d=\"M 20 3 C 20 2.448 19.552 2 19 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 15 C 2 15.552 2.448 16 3 16 L 19 16 C 19.552 16 20 15.552 20 15 L 20 3 Z M 22 15 C 22 16.657 20.657 18 19 18 L 3 18 C 1.343 18 0 16.657 0 15 L 0 3 C 0 1.343 1.343 0 3 0 L 19 0 C 20.657 0 22 1.343 22 3 L 22 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 3)\"/>"
    },
    "IconMapPin": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 9 C 16 7.143 15.263 5.363 13.95 4.05 C 12.637 2.737 10.857 2 9 2 C 7.143 2 5.363 2.737 4.05 4.05 C 2.737 5.363 2 7.143 2 9 C 2 11.159 3.217 13.487 4.798 15.564 C 6.326 17.572 8.08 19.196 9 19.995 C 9.92 19.196 11.674 17.572 13.202 15.564 C 14.783 13.487 16 11.159 16 9 Z M 18 9 C 18 11.834 16.447 14.603 14.794 16.775 C 13.118 18.978 11.21 20.731 10.255 21.556 C 10.238 21.57 10.22 21.585 10.202 21.599 C 9.856 21.859 9.434 22 9 22 C 8.566 22 8.144 21.859 7.798 21.599 C 7.78 21.585 7.762 21.57 7.745 21.556 C 6.79 20.731 4.882 18.978 3.206 16.775 C 1.553 14.603 0 11.834 0 9 C 0 6.613 0.948 4.324 2.636 2.636 C 4.324 0.948 6.613 0 9 0 C 11.387 0 13.676 0.948 15.364 2.636 C 17.052 4.324 18 6.613 18 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/><path d=\"M 11 9 C 11 7.895 10.105 7 9 7 C 7.895 7 7 7.895 7 9 C 7 10.105 7.895 11 9 11 C 10.105 11 11 10.105 11 9 Z M 13 9 C 13 11.209 11.209 13 9 13 C 6.791 13 5 11.209 5 9 C 5 6.791 6.791 5 9 5 C 11.209 5 13 6.791 13 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1)\"/>"
    },
    "IconMedal": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.609 0 C 17.074 0 17.534 0.108 17.951 0.316 C 18.315 0.499 18.638 0.753 18.901 1.063 L 19.009 1.2 L 19.01 1.201 L 20.608 3.339 C 20.961 3.807 21.17 4.369 21.207 4.955 C 21.245 5.542 21.109 6.127 20.817 6.637 L 20.815 6.641 L 16.265 14.501 C 15.988 14.979 15.376 15.142 14.898 14.865 C 14.42 14.588 14.257 13.977 14.534 13.499 L 19.083 5.639 C 19.179 5.47 19.224 5.276 19.211 5.082 C 19.199 4.887 19.129 4.699 19.011 4.543 L 19.008 4.539 L 17.409 2.4 L 17.334 2.312 C 17.254 2.227 17.16 2.158 17.056 2.105 C 16.917 2.036 16.764 2 16.609 2 L 4.609 2 C 4.454 2 4.301 2.036 4.162 2.105 C 4.024 2.175 3.902 2.276 3.809 2.4 L 3.808 2.401 L 2.199 4.541 C 2.082 4.697 2.014 4.884 2.002 5.079 C 1.991 5.275 2.037 5.469 2.135 5.639 L 6.685 13.499 C 6.961 13.977 6.798 14.588 6.321 14.865 C 5.843 15.142 5.23 14.979 4.953 14.501 L 0.404 6.641 C 0.109 6.132 -0.029 5.548 0.005 4.962 C 0.04 4.375 0.247 3.811 0.599 3.341 L 0.6 3.339 L 2.21 1.199 C 2.49 0.827 2.852 0.524 3.268 0.316 C 3.684 0.108 4.143 0 4.609 0 L 16.609 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.391 1)\"/><path d=\"M 3.214 0.343 C 3.688 0.058 4.302 0.212 4.587 0.685 L 10.466 10.485 C 10.751 10.959 10.597 11.573 10.124 11.857 C 9.65 12.141 9.036 11.988 8.752 11.514 L 2.872 1.715 C 2.588 1.241 2.741 0.627 3.214 0.343 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.391 1)\"/><path d=\"M 16.632 0.685 C 16.916 0.212 17.53 0.058 18.004 0.343 C 18.477 0.627 18.631 1.241 18.346 1.715 L 12.467 11.514 C 12.182 11.988 11.568 12.141 11.094 11.857 C 10.621 11.573 10.468 10.959 10.752 10.485 L 16.632 0.685 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.391 1)\"/><path d=\"M 14.609 5 C 15.161 5 15.609 5.448 15.609 6 C 15.609 6.552 15.161 7 14.609 7 L 6.609 7 C 6.057 7 5.609 6.552 5.609 6 C 5.609 5.448 6.057 5 6.609 5 L 14.609 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.391 1)\"/><path d=\"M 14.609 16 C 14.609 13.791 12.818 12 10.609 12 C 8.4 12 6.609 13.791 6.609 16 C 6.609 18.209 8.4 20 10.609 20 C 12.818 20 14.609 18.209 14.609 16 Z M 16.609 16 C 16.609 19.314 13.923 22 10.609 22 C 7.295 22 4.609 19.314 4.609 16 C 4.609 12.686 7.295 10 10.609 10 C 13.923 10 16.609 12.686 16.609 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.391 1)\"/><path d=\"M 9.609 17 L 9.609 15.864 C 9.311 15.691 9.109 15.37 9.109 15 C 9.109 14.448 9.557 14 10.109 14 L 10.609 14 C 11.161 14 11.609 14.448 11.609 15 L 11.609 17 C 11.609 17.552 11.161 18 10.609 18 C 10.057 18 9.609 17.552 9.609 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.391 1)\"/>"
    },
    "IconMegaphone": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 2 C 15.594 3.896 12.638 4.947 9.587 5.002 L 8.975 5 L 3 5 C 2.735 5 2.481 5.106 2.293 5.293 C 2.105 5.481 2 5.735 2 6 L 2 10 C 2 10.265 2.105 10.52 2.293 10.707 C 2.481 10.895 2.735 11 3 11 L 8.975 11 C 12.241 10.916 15.434 11.978 18 14 L 18 2 Z M 20 14 C 20 14.372 19.896 14.736 19.701 15.052 C 19.506 15.368 19.227 15.623 18.895 15.789 C 18.562 15.955 18.19 16.026 17.82 15.992 C 17.45 15.959 17.097 15.823 16.8 15.6 C 16.793 15.595 16.786 15.589 16.779 15.584 C 14.577 13.842 11.833 12.928 9.025 13 L 3 13 C 2.204 13 1.442 12.684 0.879 12.121 C 0.316 11.559 0 10.796 0 10 L 0 6 C 0 5.205 0.316 4.442 0.879 3.879 C 1.442 3.317 2.204 3 3 3 L 9.025 3 C 11.833 3.073 14.577 2.158 16.779 0.416 C 16.786 0.411 16.793 0.406 16.8 0.401 C 17.097 0.178 17.45 0.041 17.82 0.008 C 18.19 -0.025 18.562 0.045 18.895 0.211 C 19.227 0.377 19.506 0.633 19.701 0.949 C 19.896 1.264 20 1.629 20 2 L 20 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2.000)\"/><path d=\"M 3 12 C 3 11.448 3.448 11 4 11 C 4.552 11 5 11.448 5 12 C 5 14.38 5.772 16.696 7.2 18.6 C 7.359 18.812 7.596 18.953 7.858 18.99 C 8.121 19.028 8.387 18.959 8.6 18.8 C 8.812 18.641 8.953 18.404 8.99 18.142 C 9.028 17.879 8.959 17.613 8.8 17.401 C 7.631 15.843 7 13.948 7 12 C 7 11.448 7.448 11 8 11 C 8.552 11 9 11.448 9 12 C 9 13.515 9.492 14.989 10.4 16.2 C 10.878 16.837 11.082 17.637 10.97 18.424 C 10.857 19.212 10.436 19.923 9.8 20.401 C 9.163 20.878 8.364 21.082 7.576 20.97 C 6.789 20.857 6.077 20.437 5.6 19.8 C 3.912 17.55 3 14.813 3 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2.000)\"/><path d=\"M 5 12 L 5 4 C 5 3.448 5.448 3 6 3 C 6.552 3 7 3.448 7 4 L 7 12 C 7 12.553 6.552 13 6 13 C 5.448 13 5 12.553 5 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2.000)\"/>"
    },
    "IconMegaphoneFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 17.82 0.008 C 18.19 -0.025 18.562 0.045 18.895 0.211 C 19.227 0.377 19.506 0.633 19.701 0.949 C 19.896 1.264 20 1.629 20 2 L 20 14 C 20 14.372 19.896 14.736 19.701 15.052 C 19.506 15.368 19.227 15.623 18.895 15.789 C 18.562 15.955 18.19 16.026 17.82 15.992 C 17.45 15.959 17.097 15.823 16.8 15.6 C 16.793 15.595 16.786 15.589 16.779 15.584 C 14.589 13.852 11.864 12.939 9.073 12.999 C 9.24 14.155 9.693 15.257 10.4 16.2 C 10.877 16.837 11.082 17.637 10.97 18.424 C 10.857 19.212 10.436 19.923 9.8 20.401 C 9.163 20.878 8.364 21.082 7.576 20.97 C 6.789 20.857 6.077 20.437 5.6 19.8 C 4.113 17.818 3.23 15.457 3.04 13 L 3 13 C 2.204 13 1.442 12.684 0.879 12.121 C 0.316 11.559 0 10.796 0 10 L 0 6 C 0 5.205 0.316 4.442 0.879 3.879 C 1.442 3.317 2.204 3 3 3 L 9.025 3 C 11.833 3.073 14.577 2.158 16.779 0.416 C 16.786 0.411 16.793 0.406 16.8 0.401 C 17.097 0.178 17.45 0.041 17.82 0.008 Z M 5.048 13 C 5.233 15.024 5.973 16.964 7.2 18.6 C 7.359 18.812 7.596 18.953 7.858 18.99 C 8.121 19.028 8.387 18.959 8.6 18.8 C 8.812 18.641 8.953 18.404 8.99 18.142 C 9.028 17.879 8.959 17.613 8.8 17.401 C 7.833 16.111 7.235 14.59 7.058 13 L 5.048 13 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconMeh": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 15 13 C 15.552 13 16 13.448 16 14 C 16 14.552 15.552 15 15 15 L 7 15 C 6.448 15 6 14.552 6 14 C 6 13.448 6.448 13 7 13 L 15 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 8.01 7 C 8.562 7 9.01 7.448 9.01 8 C 9.01 8.552 8.562 9 8.01 9 L 8 9 C 7.448 9 7 8.552 7 8 C 7 7.448 7.448 7 8 7 L 8.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14.01 7 C 14.562 7 15.01 7.448 15.01 8 C 15.01 8.552 14.562 9 14.01 9 L 14 9 C 13.448 9 13 8.552 13 8 C 13 7.448 13.448 7 14 7 L 14.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconMenu": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 17 0 C 17.552 0 18 0.448 18 1 C 18 1.552 17.552 2 17 2 L 1 2 C 0.448 2 0 1.552 0 1 C 0 0.448 0.448 0 1 0 L 17 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 4)\"/><path d=\"M 17 7 C 17.552 7 18 7.448 18 8 C 18 8.552 17.552 9 17 9 L 1 9 C 0.448 9 0 8.552 0 8 C 0 7.448 0.448 7 1 7 L 17 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 4)\"/><path d=\"M 17 14 C 17.552 14 18 14.448 18 15 C 18 15.552 17.552 16 17 16 L 1 16 C 0.448 16 0 15.552 0 15 C 0 14.448 0.448 14 1 14 L 17 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 4)\"/>"
    },
    "IconMessageCircleCheck": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.605 2.049 C 6.715 0.542 9.289 -0.171 11.873 0.035 C 14.457 0.241 16.886 1.352 18.73 3.174 C 20.574 4.996 21.716 7.41 21.954 9.992 C 22.191 12.573 21.509 15.156 20.028 17.284 C 18.547 19.411 16.362 20.948 13.858 21.622 C 11.374 22.29 8.736 22.066 6.4 20.991 C 6.237 20.932 6.062 20.916 5.891 20.945 L 2.537 21.926 C 2.529 21.929 2.521 21.931 2.514 21.933 C 2.184 22.021 1.838 22.022 1.508 21.938 C 1.178 21.854 0.874 21.687 0.627 21.454 C 0.379 21.22 0.195 20.926 0.093 20.601 C -0.01 20.276 -0.028 19.931 0.041 19.597 L 0.069 19.49 L 1.112 16.268 C 1.148 16.084 1.133 15.894 1.065 15.719 C -0.038 13.397 -0.294 10.762 0.344 8.271 C 0.987 5.76 2.496 3.556 4.605 2.049 Z M 11.715 2.028 C 9.6 1.859 7.494 2.443 5.768 3.676 C 4.042 4.909 2.807 6.712 2.281 8.767 C 1.788 10.693 1.948 12.725 2.728 14.545 L 2.892 14.907 L 2.921 14.973 C 3.141 15.529 3.191 16.139 3.062 16.723 C 3.055 16.754 3.047 16.785 3.037 16.816 L 2.007 19.997 L 5.389 19.008 C 5.417 19 5.446 18.994 5.475 18.988 C 5.958 18.892 6.456 18.916 6.925 19.057 L 7.124 19.126 L 7.191 19.154 C 9.113 20.051 11.291 20.241 13.339 19.69 C 15.387 19.139 17.175 17.882 18.387 16.141 C 19.598 14.4 20.156 12.287 19.962 10.175 C 19.768 8.063 18.834 6.088 17.325 4.597 C 15.816 3.107 13.829 2.196 11.715 2.028 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 13.293 8.292 C 13.683 7.902 14.316 7.902 14.707 8.292 C 15.097 8.683 15.097 9.316 14.707 9.706 L 10.707 13.706 C 10.316 14.097 9.683 14.097 9.293 13.706 L 7.293 11.706 C 6.902 11.316 6.902 10.683 7.293 10.292 C 7.683 9.902 8.316 9.902 8.707 10.292 L 10 11.585 L 13.293 8.292 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/>"
    },
    "IconMessageCircleHeart": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.605 2.049 C 6.715 0.542 9.289 -0.171 11.873 0.035 C 14.457 0.241 16.886 1.352 18.73 3.174 C 20.574 4.996 21.716 7.41 21.954 9.992 C 22.191 12.573 21.509 15.156 20.028 17.284 C 18.547 19.411 16.362 20.948 13.858 21.622 C 11.374 22.29 8.736 22.066 6.4 20.991 C 6.237 20.932 6.062 20.916 5.891 20.945 L 2.537 21.926 C 2.529 21.929 2.521 21.931 2.514 21.933 C 2.184 22.021 1.838 22.022 1.508 21.938 C 1.178 21.854 0.874 21.687 0.627 21.454 C 0.379 21.22 0.195 20.926 0.093 20.601 C -0.01 20.276 -0.028 19.931 0.041 19.597 L 0.069 19.49 L 1.112 16.268 C 1.148 16.084 1.133 15.894 1.065 15.719 C -0.038 13.397 -0.294 10.762 0.344 8.271 C 0.987 5.76 2.496 3.556 4.605 2.049 Z M 11.715 2.028 C 9.6 1.859 7.494 2.443 5.768 3.676 C 4.042 4.909 2.807 6.712 2.281 8.767 C 1.788 10.693 1.948 12.725 2.728 14.545 L 2.892 14.907 L 2.921 14.973 C 3.141 15.529 3.191 16.139 3.062 16.723 C 3.055 16.754 3.047 16.785 3.037 16.816 L 2.007 19.997 L 5.389 19.008 C 5.417 19 5.446 18.994 5.475 18.988 C 5.958 18.892 6.456 18.916 6.925 19.057 L 7.124 19.126 L 7.191 19.154 C 9.113 20.051 11.291 20.241 13.339 19.69 C 15.387 19.139 17.175 17.882 18.387 16.141 C 19.598 14.4 20.156 12.287 19.962 10.175 C 19.768 8.063 18.834 6.088 17.325 4.597 C 15.816 3.107 13.829 2.196 11.715 2.028 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 12.38 6.045 C 13.142 5.924 13.923 6.027 14.628 6.34 C 15.333 6.654 15.933 7.165 16.354 7.811 C 16.776 8.458 17.002 9.212 17.004 9.984 C 17.007 11.018 16.609 12.014 15.894 12.761 L 15.894 12.76 L 12.449 16.38 C 12.262 16.576 12.037 16.733 11.788 16.839 C 11.539 16.946 11.27 17.001 10.999 17.001 C 10.728 17 10.459 16.946 10.21 16.838 C 9.961 16.731 9.735 16.574 9.549 16.378 L 6.104 12.759 C 5.39 12.012 4.993 11.017 4.996 9.983 C 5 8.949 5.403 7.955 6.123 7.213 C 6.843 6.47 7.823 6.035 8.856 5.999 C 9.612 5.972 10.354 6.162 10.999 6.536 C 11.423 6.29 11.891 6.122 12.38 6.045 Z M 13.815 8.169 C 13.463 8.012 13.072 7.96 12.691 8.02 C 12.31 8.08 11.955 8.25 11.668 8.507 C 11.288 8.848 10.712 8.848 10.332 8.507 C 9.947 8.162 9.443 7.98 8.926 7.998 C 8.409 8.016 7.919 8.233 7.56 8.604 C 7.2 8.976 6.998 9.473 6.996 9.99 C 6.995 10.442 7.147 10.879 7.424 11.232 L 7.551 11.379 L 7.552 11.38 L 10.999 15 L 11 15.001 L 14.447 11.38 L 14.449 11.38 C 14.807 11.006 15.005 10.508 15.004 9.991 C 15.003 9.605 14.889 9.227 14.679 8.904 C 14.468 8.581 14.168 8.325 13.815 8.169 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/>"
    },
    "IconMessageCircleMore": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.605 2.049 C 6.715 0.542 9.289 -0.171 11.873 0.035 C 14.457 0.241 16.886 1.352 18.73 3.174 C 20.574 4.996 21.716 7.41 21.954 9.992 C 22.191 12.573 21.509 15.156 20.028 17.284 C 18.547 19.411 16.362 20.948 13.858 21.622 C 11.374 22.29 8.736 22.066 6.4 20.991 C 6.237 20.932 6.062 20.916 5.891 20.945 L 2.537 21.926 C 2.529 21.929 2.521 21.931 2.514 21.933 C 2.184 22.021 1.838 22.022 1.508 21.938 C 1.178 21.854 0.874 21.687 0.627 21.454 C 0.379 21.22 0.195 20.926 0.093 20.601 C -0.01 20.276 -0.028 19.931 0.041 19.597 L 0.069 19.49 L 1.112 16.268 C 1.148 16.084 1.133 15.894 1.065 15.719 C -0.038 13.397 -0.294 10.762 0.344 8.271 C 0.987 5.76 2.496 3.556 4.605 2.049 Z M 11.715 2.028 C 9.6 1.859 7.494 2.443 5.768 3.676 C 4.042 4.909 2.807 6.712 2.281 8.767 C 1.788 10.693 1.948 12.725 2.728 14.545 L 2.892 14.907 L 2.921 14.973 C 3.141 15.529 3.191 16.139 3.062 16.723 C 3.055 16.754 3.047 16.785 3.037 16.816 L 2.007 19.997 L 5.389 19.008 C 5.417 19 5.446 18.994 5.475 18.988 C 5.958 18.892 6.456 18.916 6.925 19.057 L 7.124 19.126 L 7.191 19.154 C 9.113 20.051 11.291 20.241 13.339 19.69 C 15.387 19.139 17.175 17.882 18.387 16.141 C 19.598 14.4 20.156 12.287 19.962 10.175 C 19.768 8.063 18.834 6.088 17.325 4.597 C 15.816 3.107 13.829 2.196 11.715 2.028 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 7.009 9.999 C 7.562 9.999 8.009 10.447 8.009 10.999 C 8.009 11.552 7.562 11.999 7.009 11.999 L 7 11.999 C 6.447 11.999 6 11.552 6 10.999 C 6 10.447 6.447 9.999 7 9.999 L 7.009 9.999 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 11.009 9.999 C 11.562 9.999 12.009 10.447 12.009 10.999 C 12.009 11.552 11.562 11.999 11.009 11.999 L 11 11.999 C 10.447 11.999 10 11.552 10 10.999 C 10 10.447 10.447 9.999 11 9.999 L 11.009 9.999 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 15.009 9.999 C 15.562 9.999 16.009 10.447 16.009 10.999 C 16.009 11.552 15.562 11.999 15.009 11.999 L 15 11.999 C 14.447 11.999 14 11.552 14 10.999 C 14 10.447 14.447 9.999 15 9.999 L 15.009 9.999 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/>"
    },
    "IconMessageCircleMoreFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.605 2.049 C 6.715 0.543 9.289 -0.171 11.873 0.035 C 14.457 0.241 16.886 1.352 18.73 3.174 C 20.574 4.996 21.716 7.41 21.954 9.992 C 22.191 12.573 21.509 15.156 20.028 17.284 C 18.547 19.411 16.362 20.948 13.858 21.622 C 11.374 22.29 8.736 22.066 6.4 20.991 C 6.237 20.932 6.062 20.916 5.891 20.945 L 2.537 21.926 C 2.529 21.929 2.521 21.931 2.514 21.933 C 2.184 22.02 1.838 22.022 1.508 21.938 C 1.178 21.854 0.874 21.687 0.627 21.454 C 0.379 21.22 0.195 20.926 0.093 20.601 C -0.01 20.276 -0.028 19.931 0.041 19.597 L 0.069 19.49 L 1.112 16.268 C 1.148 16.084 1.133 15.894 1.065 15.719 C -0.038 13.398 -0.294 10.762 0.344 8.271 C 0.987 5.76 2.496 3.556 4.605 2.049 Z M 7 10 C 6.448 10 6 10.447 6 11 C 6 11.552 6.448 12 7 12 L 7.01 12 C 7.562 11.999 8.009 11.552 8.01 11 C 8.01 10.447 7.562 10 7.01 10 L 7 10 Z M 11 10 C 10.448 10 10 10.447 10 11 C 10 11.552 10.448 12 11 12 L 11.01 12 C 11.562 11.999 12.009 11.552 12.01 11 C 12.01 10.447 11.562 10 11.01 10 L 11 10 Z M 15 10 C 14.448 10 14 10.447 14 11 C 14 11.552 14.448 12 15 12 L 15.01 12 C 15.562 11.999 16.009 11.552 16.01 11 C 16.01 10.447 15.562 10 15.01 10 L 15 10 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/>"
    },
    "IconMessageCircleQuestionMark": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.605 2.049 C 6.715 0.542 9.289 -0.171 11.873 0.035 C 14.457 0.241 16.886 1.352 18.73 3.174 C 20.574 4.996 21.716 7.41 21.954 9.992 C 22.191 12.573 21.509 15.156 20.028 17.284 C 18.547 19.411 16.362 20.948 13.858 21.622 C 11.374 22.29 8.736 22.066 6.4 20.991 C 6.237 20.932 6.062 20.916 5.891 20.945 L 2.537 21.926 C 2.529 21.929 2.521 21.931 2.514 21.933 C 2.184 22.021 1.838 22.022 1.508 21.938 C 1.178 21.854 0.874 21.687 0.627 21.454 C 0.379 21.22 0.195 20.926 0.093 20.601 C -0.01 20.276 -0.028 19.931 0.041 19.597 L 0.069 19.49 L 1.112 16.268 C 1.148 16.084 1.133 15.894 1.065 15.719 C -0.038 13.397 -0.294 10.762 0.344 8.271 C 0.987 5.76 2.496 3.556 4.605 2.049 Z M 11.715 2.028 C 9.6 1.859 7.494 2.443 5.768 3.676 C 4.042 4.909 2.807 6.712 2.281 8.767 C 1.788 10.693 1.948 12.725 2.728 14.545 L 2.892 14.907 L 2.921 14.973 C 3.141 15.529 3.191 16.139 3.062 16.723 C 3.055 16.754 3.047 16.785 3.037 16.816 L 2.007 19.997 L 5.389 19.008 C 5.417 19 5.446 18.994 5.475 18.988 C 5.958 18.892 6.456 18.916 6.925 19.057 L 7.124 19.126 L 7.191 19.154 C 9.113 20.051 11.291 20.241 13.339 19.69 C 15.387 19.139 17.175 17.882 18.387 16.141 C 19.598 14.4 20.156 12.287 19.962 10.175 C 19.768 8.063 18.834 6.088 17.325 4.597 C 15.816 3.107 13.829 2.196 11.715 2.028 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 8.893 5.547 C 9.708 5.068 10.665 4.893 11.595 5.052 C 12.526 5.212 13.371 5.696 13.979 6.419 C 14.587 7.141 14.921 8.055 14.92 9 L 14.907 9.28 C 14.779 10.655 13.734 11.575 12.974 12.082 C 12.539 12.372 12.11 12.585 11.795 12.725 C 11.635 12.796 11.501 12.85 11.404 12.886 C 11.356 12.905 11.316 12.919 11.288 12.929 C 11.274 12.934 11.262 12.939 11.254 12.942 C 11.249 12.944 11.246 12.945 11.243 12.946 C 11.242 12.946 11.24 12.947 11.239 12.947 L 11.237 12.948 C 10.713 13.123 10.145 12.839 9.97 12.315 C 9.796 11.792 10.079 11.226 10.601 11.05 L 10.603 11.05 C 10.606 11.05 10.611 11.048 10.618 11.046 C 10.633 11.04 10.659 11.031 10.692 11.018 C 10.76 10.993 10.86 10.952 10.982 10.898 C 11.229 10.788 11.551 10.627 11.865 10.418 C 12.554 9.958 12.919 9.469 12.92 9 L 12.92 8.998 C 12.92 8.525 12.754 8.068 12.45 7.707 C 12.146 7.345 11.723 7.103 11.258 7.023 C 10.792 6.943 10.313 7.031 9.906 7.27 C 9.499 7.509 9.19 7.885 9.033 8.331 C 8.85 8.852 8.279 9.126 7.758 8.943 C 7.237 8.76 6.963 8.189 7.146 7.668 C 7.46 6.777 8.079 6.025 8.893 5.547 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 11.009 14.999 C 11.562 14.999 12.009 15.447 12.009 15.999 C 12.009 16.552 11.562 16.999 11.009 16.999 L 11 16.999 C 10.447 16.999 10 16.552 10 15.999 C 10 15.447 10.447 14.999 11 14.999 L 11.009 14.999 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/>"
    },
    "IconMessageCircleX": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.605 2.049 C 6.715 0.542 9.289 -0.171 11.873 0.035 C 14.457 0.241 16.886 1.352 18.73 3.174 C 20.574 4.996 21.716 7.41 21.954 9.992 C 22.191 12.573 21.509 15.156 20.028 17.284 C 18.547 19.411 16.362 20.948 13.858 21.622 C 11.374 22.29 8.736 22.066 6.4 20.991 C 6.237 20.932 6.062 20.916 5.891 20.945 L 2.537 21.926 C 2.529 21.929 2.521 21.931 2.514 21.933 C 2.184 22.021 1.838 22.022 1.508 21.938 C 1.178 21.854 0.874 21.687 0.627 21.454 C 0.379 21.22 0.195 20.926 0.093 20.601 C -0.01 20.276 -0.028 19.931 0.041 19.597 L 0.069 19.49 L 1.112 16.268 C 1.148 16.084 1.133 15.894 1.065 15.719 C -0.038 13.397 -0.294 10.762 0.344 8.271 C 0.987 5.76 2.496 3.556 4.605 2.049 Z M 11.715 2.028 C 9.6 1.859 7.494 2.443 5.768 3.676 C 4.042 4.909 2.807 6.712 2.281 8.767 C 1.788 10.693 1.948 12.725 2.728 14.545 L 2.892 14.907 L 2.921 14.973 C 3.141 15.529 3.191 16.139 3.062 16.723 C 3.055 16.754 3.047 16.785 3.037 16.816 L 2.007 19.997 L 5.389 19.008 C 5.417 19 5.446 18.994 5.475 18.988 C 5.958 18.892 6.456 18.916 6.925 19.057 L 7.124 19.126 L 7.191 19.154 C 9.113 20.051 11.291 20.241 13.339 19.69 C 15.387 19.139 17.175 17.882 18.387 16.141 C 19.598 14.4 20.156 12.287 19.962 10.175 C 19.768 8.063 18.834 6.088 17.325 4.597 C 15.816 3.107 13.829 2.196 11.715 2.028 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 13.293 7.292 C 13.683 6.902 14.316 6.902 14.707 7.292 C 15.097 7.683 15.097 8.316 14.707 8.706 L 8.707 14.706 C 8.316 15.097 7.683 15.097 7.293 14.706 C 6.902 14.316 6.902 13.683 7.293 13.292 L 13.293 7.292 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/><path d=\"M 7.293 7.292 C 7.683 6.902 8.316 6.902 8.707 7.292 L 14.707 13.292 C 15.097 13.683 15.097 14.316 14.707 14.706 C 14.316 15.097 13.683 15.097 13.293 14.706 L 7.293 8.706 C 6.902 8.316 6.902 7.683 7.293 7.292 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 1.001)\"/>"
    },
    "IconMessageSquareMore": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 3 C 20 2.735 19.895 2.481 19.707 2.293 C 19.519 2.105 19.265 2 19 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 18.586 L 3.707 16.879 L 3.927 16.68 C 4.46 16.242 5.132 16 5.828 16 L 19 16 C 19.265 16 19.519 15.895 19.707 15.707 C 19.895 15.519 20 15.265 20 15 L 20 3 Z M 22 15 C 22 15.796 21.684 16.558 21.121 17.121 C 20.558 17.684 19.796 18 19 18 L 5.828 18 C 5.563 18 5.309 18.105 5.121 18.293 L 2.919 20.495 C 2.68 20.734 2.375 20.897 2.044 20.963 C 1.712 21.029 1.368 20.996 1.056 20.866 C 0.743 20.737 0.476 20.517 0.288 20.236 C 0.1 19.955 0 19.624 0 19.286 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 19 0 C 19.796 0 20.558 0.316 21.121 0.879 C 21.684 1.442 22 2.204 22 3 L 22 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 11.01 8 C 11.562 8 12.01 8.448 12.01 9 C 12.01 9.552 11.562 10 11.01 10 L 11 10 C 10.448 10 10 9.552 10 9 C 10 8.448 10.448 8 11 8 L 11.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 15.01 8 C 15.562 8 16.01 8.448 16.01 9 C 16.01 9.552 15.562 10 15.01 10 L 15 10 C 14.448 10 14 9.552 14 9 C 14 8.448 14.448 8 15 8 L 15.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 7.01 8 C 7.562 8 8.01 8.448 8.01 9 C 8.01 9.552 7.562 10 7.01 10 L 7 10 C 6.448 10 6 9.552 6 9 C 6 8.448 6.448 8 7 8 L 7.01 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconMic": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 7 21 L 7 18 C 7 17.448 7.448 17 8 17 C 8.552 17 9 17.448 9 18 L 9 21 C 9 21.552 8.552 22 8 22 C 7.448 22 7 21.552 7 21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/><path d=\"M 0 11 L 0 9 C 0 8.448 0.448 8 1 8 C 1.552 8 2 8.448 2 9 L 2 11 C 2 12.591 2.633 14.117 3.758 15.242 C 4.883 16.367 6.409 17 8 17 C 9.591 17 11.117 16.367 12.242 15.242 C 13.367 14.117 14 12.591 14 11 L 14 9 C 14 8.448 14.448 8 15 8 C 15.552 8 16 8.448 16 9 L 16 11 C 16 13.122 15.158 15.157 13.657 16.657 C 12.157 18.158 10.122 19 8 19 C 5.878 19 3.843 18.158 2.343 16.657 C 0.842 15.157 0 13.122 0 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/><path d=\"M 10 4 C 10 2.895 9.105 2 8 2 C 6.895 2 6 2.895 6 4 L 6 11 C 6 12.105 6.895 13 8 13 C 9.105 13 10 12.105 10 11 L 10 4 Z M 12 11 C 12 13.209 10.209 15 8 15 C 5.791 15 4 13.209 4 11 L 4 4 C 4 1.791 5.791 0 8 0 C 10.209 0 12 1.791 12 4 L 12 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/>"
    },
    "IconMinus": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15 0 C 15.552 0 16 0.448 16 1 C 16 1.552 15.552 2 15 2 L 1 2 C 0.448 2 0 1.552 0 1 C 0 0.448 0.448 0 1 0 L 15 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 11)\"/>"
    },
    "IconMonitor": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 3 C 20 2.448 19.552 2 19 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 13 C 2 13.552 2.448 14 3 14 L 19 14 C 19.552 14 20 13.552 20 13 L 20 3 Z M 22 13 C 22 14.657 20.657 16 19 16 L 3 16 C 1.343 16 0 14.657 0 13 L 0 3 C 0 1.343 1.343 0 3 0 L 19 0 C 20.657 0 22 1.343 22 3 L 22 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 15 18 C 15.552 18 16 18.448 16 19 C 16 19.552 15.552 20 15 20 L 7 20 C 6.448 20 6 19.552 6 19 C 6 18.448 6.448 18 7 18 L 15 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 10 19 L 10 15 C 10 14.448 10.448 14 11 14 C 11.552 14 12 14.448 12 15 L 12 19 C 12 19.552 11.552 20 11 20 C 10.448 20 10 19.552 10 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconMonitorCog": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 19.696 L 10 15.696 C 10 15.144 10.448 14.696 11 14.696 C 11.552 14.696 12 15.144 12 15.696 L 12 19.696 C 12 20.249 11.552 20.696 11 20.696 C 10.448 20.696 10 20.249 10 19.696 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 13.846 4.92 C 14.356 4.71 14.94 4.952 15.152 5.461 C 15.363 5.972 15.121 6.557 14.611 6.768 L 13.688 7.15 C 13.178 7.361 12.592 7.119 12.381 6.609 C 12.17 6.099 12.412 5.514 12.922 5.302 L 13.846 4.92 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 12.381 2.782 C 12.593 2.272 13.178 2.03 13.688 2.241 L 14.612 2.624 C 15.122 2.836 15.363 3.422 15.152 3.932 C 14.94 4.442 14.355 4.683 13.845 4.472 L 12.922 4.089 C 12.412 3.877 12.17 3.292 12.381 2.782 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 15.086 0.076 C 15.596 -0.135 16.181 0.107 16.393 0.617 L 16.776 1.541 C 16.987 2.051 16.745 2.636 16.235 2.848 C 15.724 3.059 15.139 2.817 14.928 2.307 L 14.545 1.383 C 14.334 0.873 14.576 0.288 15.086 0.076 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 14.928 7.085 C 15.14 6.575 15.725 6.333 16.236 6.544 C 16.745 6.756 16.987 7.341 16.776 7.851 L 16.393 8.775 C 16.181 9.285 15.596 9.526 15.086 9.315 C 14.576 9.103 14.334 8.518 14.545 8.008 L 14.928 7.085 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 17.607 0.617 C 17.818 0.107 18.403 -0.135 18.914 0.076 C 19.424 0.288 19.666 0.873 19.455 1.383 L 19.072 2.307 C 18.86 2.817 18.275 3.059 17.765 2.848 C 17.255 2.636 17.013 2.051 17.224 1.541 L 17.607 0.617 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 17.766 6.544 C 18.277 6.333 18.861 6.576 19.072 7.086 L 19.454 8.01 C 19.665 8.521 19.422 9.105 18.912 9.316 C 18.401 9.527 17.817 9.284 17.606 8.774 L 17.224 7.85 C 17.013 7.34 17.256 6.755 17.766 6.544 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 20.313 2.241 C 20.823 2.03 21.408 2.272 21.62 2.782 C 21.831 3.293 21.589 3.878 21.079 4.089 L 20.155 4.472 C 19.645 4.683 19.06 4.441 18.848 3.931 C 18.637 3.421 18.879 2.836 19.389 2.624 L 20.313 2.241 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 18.848 5.461 C 19.06 4.951 19.645 4.709 20.155 4.92 L 21.079 5.303 C 21.589 5.515 21.831 6.1 21.62 6.61 C 21.408 7.12 20.823 7.362 20.313 7.151 L 19.389 6.768 C 18.879 6.557 18.637 5.972 18.848 5.461 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 0 13.696 L 0 3.696 C 0 2.901 0.316 2.138 0.879 1.575 C 1.442 1.013 2.204 0.696 3 0.696 L 10 0.696 C 10.552 0.696 11 1.144 11 1.696 C 11 2.249 10.552 2.696 10 2.696 L 3 2.696 C 2.735 2.696 2.481 2.802 2.293 2.989 C 2.105 3.177 2 3.431 2 3.696 L 2 13.696 C 2 13.961 2.105 14.216 2.293 14.403 C 2.481 14.591 2.735 14.696 3 14.696 L 19 14.696 C 19.265 14.696 19.519 14.591 19.707 14.403 C 19.895 14.216 20 13.961 20 13.696 L 20 11.696 C 20 11.144 20.448 10.696 21 10.696 C 21.552 10.696 22 11.144 22 11.696 L 22 13.696 C 22 14.492 21.684 15.255 21.121 15.817 C 20.558 16.38 19.796 16.696 19 16.696 L 3 16.696 C 2.204 16.696 1.442 16.38 0.879 15.817 C 0.316 15.255 0 14.492 0 13.696 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 15 18.696 C 15.552 18.696 16 19.144 16 19.696 C 16 20.249 15.552 20.696 15 20.696 L 7 20.696 C 6.448 20.696 6 20.249 6 19.696 C 6 19.144 6.448 18.696 7 18.696 L 15 18.696 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/><path d=\"M 19 4.696 C 19 3.592 18.105 2.696 17 2.696 C 15.895 2.696 15 3.592 15 4.696 C 15 5.801 15.895 6.696 17 6.696 C 18.105 6.696 19 5.801 19 4.696 Z M 21 4.696 C 21 6.905 19.209 8.696 17 8.696 C 14.791 8.696 13 6.905 13 4.696 C 13 2.487 14.791 0.696 17 0.696 C 19.209 0.696 21 2.487 21 4.696 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.304)\"/>"
    },
    "IconMotorbike": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15.684 6.052 C 16.207 5.877 16.773 6.16 16.948 6.684 L 17.948 9.684 C 18.123 10.207 17.84 10.773 17.316 10.948 C 16.793 11.123 16.227 10.84 16.052 10.316 L 15.052 7.316 C 14.877 6.792 15.16 6.226 15.684 6.052 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/><path d=\"M 12 4 L 12.278 4.013 C 12.923 4.073 13.535 4.341 14.018 4.78 C 14.569 5.282 14.914 5.972 14.985 6.715 C 15.038 7.265 14.635 7.753 14.085 7.806 C 13.535 7.858 13.047 7.455 12.994 6.905 C 12.971 6.658 12.856 6.427 12.672 6.26 C 12.511 6.113 12.307 6.024 12.092 6.004 L 12 6 L 10 6 C 9.735 6 9.481 6.105 9.293 6.293 C 9.105 6.48 9 6.735 9 7 C 9 7.321 8.846 7.624 8.585 7.811 C 8.324 7.999 7.989 8.05 7.684 7.948 L 1.684 5.948 C 1.16 5.773 0.877 5.207 1.052 4.684 C 1.227 4.16 1.793 3.877 2.316 4.052 L 7.294 5.711 C 7.44 5.405 7.635 5.123 7.879 4.879 C 8.442 4.316 9.204 4 10 4 L 12 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/><path d=\"M 10 12 C 10 10.143 10.737 8.362 12.05 7.05 C 13.363 5.737 15.143 5 17 5 L 17 4.341 C 16.818 3.325 16.25 2.417 15.413 1.81 C 14.966 1.485 14.866 0.86 15.19 0.413 C 15.515 -0.034 16.14 -0.134 16.587 0.19 C 17.871 1.122 18.734 2.525 18.987 4.091 C 18.996 4.143 19 4.197 19 4.25 L 19 5 C 19 5.53 18.789 6.039 18.414 6.414 C 18.039 6.789 17.53 7 17 7 C 15.674 7 14.403 7.527 13.465 8.465 C 12.527 9.402 12 10.674 12 12 C 12 12.53 11.789 13.039 11.414 13.414 C 11.039 13.789 10.53 14 10 14 L 7 14 C 6.448 14 6 13.552 6 13 C 6 12.448 6.448 12 7 12 L 10 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/><path d=\"M 20 13 C 20 11.895 19.105 11 18 11 C 16.895 11 16 11.895 16 13 C 16 14.105 16.895 15 18 15 C 19.105 15 20 14.105 20 13 Z M 22 13 C 22 15.209 20.209 17 18 17 C 15.791 17 14 15.209 14 13 C 14 10.791 15.791 9 18 9 C 20.209 9 22 10.791 22 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/><path d=\"M 6 13 C 6 11.895 5.105 11 4 11 C 2.895 11 2 11.895 2 13 C 2 14.105 2.895 15 4 15 C 5.105 15 6 14.105 6 13 Z M 8 13 C 8 15.209 6.209 17 4 17 C 1.791 17 0 15.209 0 13 C 0 10.791 1.791 9 4 9 C 6.209 9 8 10.791 8 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 4)\"/>"
    },
    "IconMoveHorizontal": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.293 0.293 C 16.683 -0.098 17.316 -0.098 17.707 0.293 L 21.707 4.293 C 22.097 4.683 22.097 5.316 21.707 5.707 L 17.707 9.707 C 17.316 10.097 16.683 10.097 16.293 9.707 C 15.902 9.316 15.902 8.683 16.293 8.293 L 18.586 6 L 3.414 6 L 5.707 8.293 C 6.097 8.683 6.097 9.316 5.707 9.707 C 5.316 10.097 4.683 10.097 4.293 9.707 L 0.293 5.707 C -0.098 5.316 -0.098 4.683 0.293 4.293 L 4.293 0.293 C 4.683 -0.098 5.316 -0.098 5.707 0.293 C 6.097 0.683 6.097 1.316 5.707 1.707 L 3.414 4 L 18.586 4 L 16.293 1.707 C 15.902 1.316 15.902 0.683 16.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 7.000)\"/>"
    },
    "IconMoveRight": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.293 0.293 C 16.683 -0.098 17.317 -0.098 17.707 0.293 L 21.707 4.293 C 22.098 4.683 22.098 5.316 21.707 5.707 L 17.707 9.707 C 17.317 10.097 16.683 10.097 16.293 9.707 C 15.902 9.316 15.902 8.683 16.293 8.293 L 19.586 5 L 16.293 1.707 C 15.902 1.316 15.902 0.683 16.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 7.000)\"/><path d=\"M 21 4 C 21.552 4 22 4.448 22 5 C 22 5.552 21.552 6 21 6 L 1 6 C 0.448 6 0 5.552 0 5 C 0 4.448 0.448 4 1 4 L 21 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 7.000)\"/>"
    },
    "IconNfc": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0.976 11 C 0.976 9.883 0.684 8.785 0.131 7.815 C -0.142 7.335 0.026 6.724 0.505 6.451 C 0.985 6.178 1.596 6.345 1.87 6.825 C 2.595 8.097 2.976 9.536 2.976 11 C 2.976 12.464 2.595 13.903 1.87 15.176 C 1.596 15.655 0.985 15.822 0.505 15.549 C 0.026 15.275 -0.142 14.664 0.131 14.184 C 0.684 13.214 0.976 12.117 0.976 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.000 1)\"/><path d=\"M 4.985 11 C 4.985 9.143 4.504 7.318 3.59 5.702 C 3.318 5.222 3.488 4.612 3.968 4.34 C 4.449 4.068 5.059 4.237 5.331 4.718 C 6.415 6.634 6.985 8.798 6.985 11 C 6.985 13.202 6.415 15.366 5.331 17.282 C 5.059 17.763 4.449 17.932 3.968 17.66 C 3.488 17.388 3.318 16.779 3.59 16.298 C 4.504 14.682 4.985 12.857 4.985 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.000 1)\"/><path d=\"M 7.413 2.232 C 7.893 1.958 8.504 2.124 8.779 2.603 C 10.243 5.159 11.013 8.053 11.015 10.998 C 11.017 13.944 10.249 16.838 8.788 19.396 C 8.514 19.875 7.904 20.042 7.424 19.768 C 6.945 19.494 6.778 18.883 7.052 18.404 C 8.34 16.149 9.017 13.596 9.015 10.999 C 9.013 8.402 8.333 5.851 7.042 3.597 C 6.768 3.118 6.934 2.506 7.413 2.232 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.000 1)\"/><path d=\"M 13.026 11 C 13.026 7.667 12.156 4.391 10.502 1.496 C 10.228 1.017 10.395 0.406 10.874 0.132 C 11.354 -0.142 11.965 0.024 12.239 0.504 C 14.065 3.701 15.026 7.319 15.026 11 C 15.026 14.682 14.065 18.299 12.239 21.496 C 11.965 21.976 11.354 22.142 10.874 21.868 C 10.395 21.594 10.228 20.983 10.502 20.504 C 12.156 17.609 13.026 14.334 13.026 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5.000 1)\"/>"
    },
    "IconPanelLeftClose": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 6 19 L 6 1 C 6 0.448 6.448 0 7 0 C 7.552 0 8 0.448 8 1 L 8 19 C 8 19.552 7.552 20 7 20 C 6.448 20 6 19.552 6 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 13.293 6.293 C 13.683 5.902 14.317 5.902 14.707 6.293 C 15.098 6.683 15.098 7.317 14.707 7.707 L 12.414 10 L 14.707 12.293 C 15.098 12.683 15.098 13.317 14.707 13.707 C 14.317 14.098 13.683 14.098 13.293 13.707 L 10.293 10.707 C 9.902 10.317 9.902 9.683 10.293 9.293 L 13.293 6.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconPanelRightClose": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 12 19 L 12 1 C 12 0.448 12.448 0 13 0 C 13.552 0 14 0.448 14 1 L 14 19 C 14 19.552 13.552 20 13 20 C 12.448 20 12 19.552 12 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 5.293 6.293 C 5.683 5.902 6.317 5.902 6.707 6.293 L 9.707 9.293 C 10.098 9.683 10.098 10.317 9.707 10.707 L 6.707 13.707 C 6.317 14.098 5.683 14.098 5.293 13.707 C 4.902 13.317 4.902 12.683 5.293 12.293 L 7.586 10 L 5.293 7.707 C 4.902 7.317 4.902 6.683 5.293 6.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconPaperclip": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 17 5 C 17 4.204 16.684 3.441 16.121 2.879 C 15.559 2.316 14.796 2 14 2 C 13.204 2 12.441 2.316 11.878 2.879 L 3.506 11.423 C 3.502 11.427 3.497 11.431 3.493 11.436 C 3.023 11.898 2.649 12.45 2.393 13.058 C 2.136 13.666 2.003 14.319 2 14.979 C 1.997 15.639 2.126 16.293 2.377 16.903 C 2.628 17.514 2.998 18.068 3.465 18.535 C 3.932 19.002 4.486 19.372 5.096 19.623 C 5.706 19.874 6.361 20.003 7.021 20 C 7.68 19.997 8.333 19.864 8.941 19.607 C 9.55 19.351 10.102 18.976 10.565 18.506 L 18.941 9.957 C 19.328 9.563 19.961 9.556 20.356 9.942 C 20.75 10.329 20.757 10.962 20.37 11.356 L 11.991 19.907 L 11.99 19.909 C 11.342 20.568 10.569 21.091 9.718 21.45 C 8.866 21.809 7.952 21.996 7.028 22 C 6.104 22.004 5.188 21.825 4.334 21.473 C 3.48 21.121 2.703 20.603 2.05 19.949 C 1.397 19.296 0.879 18.519 0.527 17.665 C 0.176 16.811 -0.004 15.895 0 14.971 C 0.004 14.047 0.191 13.133 0.55 12.281 C 0.909 11.43 1.432 10.658 2.091 10.01 L 10.457 1.472 L 10.464 1.465 C 11.402 0.527 12.674 0 14 0 C 15.326 0 16.598 0.527 17.535 1.465 C 18.473 2.403 19 3.674 19 5 C 19 6.326 18.473 7.598 17.535 8.536 L 17.534 8.535 L 9.128 17.114 L 9.121 17.122 C 8.559 17.685 7.796 18.001 7 18.001 C 6.204 18.001 5.441 17.685 4.878 17.122 C 4.315 16.559 3.999 15.796 3.999 15 C 3.999 14.208 4.313 13.448 4.871 12.886 L 13.285 4.3 C 13.672 3.905 14.305 3.899 14.699 4.285 C 15.094 4.672 15.099 5.305 14.713 5.699 L 6.299 14.285 L 6.292 14.293 C 6.105 14.481 5.999 14.735 5.999 15 C 5.999 15.265 6.105 15.519 6.292 15.707 C 6.48 15.895 6.735 16.001 7 16.001 C 7.232 16.001 7.456 15.92 7.634 15.774 L 7.707 15.707 L 16.114 7.129 L 16.121 7.121 C 16.684 6.558 17 5.796 17 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.001 1.000)\"/>"
    },
    "IconParasol": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.004 9.275 C 10.482 8.999 11.094 9.163 11.37 9.641 L 17.067 19.508 C 17.342 19.986 17.178 20.598 16.7 20.874 C 16.222 21.15 15.61 20.986 15.334 20.508 L 9.638 10.641 C 9.362 10.163 9.526 9.551 10.004 9.275 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.996 0.993)\"/><path d=\"M 5.5 1.474 C 7.682 0.214 10.23 -0.259 12.719 0.135 C 15.207 0.529 17.485 1.765 19.172 3.636 C 19.181 3.647 19.189 3.659 19.198 3.67 C 19.213 3.688 19.228 3.705 19.241 3.724 C 20.019 4.69 19.628 6.027 18.665 6.584 L 3.344 15.43 C 2.349 16.005 0.94 15.636 0.537 14.396 C -0.24 11.999 -0.172 9.408 0.731 7.056 C 1.635 4.704 3.318 2.734 5.5 1.474 Z M 12.406 2.111 C 10.37 1.789 8.285 2.176 6.5 3.206 C 4.715 4.237 3.338 5.849 2.599 7.773 C 1.874 9.659 1.807 11.734 2.404 13.662 L 17.603 4.887 C 16.232 3.406 14.402 2.426 12.406 2.111 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.996 0.993)\"/><path d=\"M 19.004 19.007 C 19.556 19.007 20.004 19.455 20.004 20.007 C 20.004 20.56 19.556 21.007 19.004 21.007 L 1.004 21.007 C 0.452 21.007 0.004 20.56 0.004 20.007 C 0.004 19.455 0.452 19.007 1.004 19.007 L 19.004 19.007 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.996 0.993)\"/>"
    },
    "IconPawPrint": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.994 3 C 10.994 2.448 10.547 2 9.994 2 C 9.442 2 8.994 2.448 8.994 3 C 8.994 3.552 9.442 4 9.994 4 C 10.547 4 10.994 3.552 10.994 3 Z M 12.994 3 C 12.994 4.657 11.651 6 9.994 6 C 8.337 6 6.994 4.657 6.994 3 C 6.994 1.343 8.337 0 9.994 0 C 11.651 0 12.994 1.343 12.994 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.006 1)\"/><path d=\"M 17.994 7 C 17.994 6.448 17.547 6 16.994 6 C 16.442 6 15.994 6.448 15.994 7 C 15.994 7.552 16.442 8 16.994 8 C 17.547 8 17.994 7.552 17.994 7 Z M 19.994 7 C 19.994 8.657 18.651 10 16.994 10 C 15.337 10 13.994 8.657 13.994 7 C 13.994 5.343 15.337 4 16.994 4 C 18.651 4 19.994 5.343 19.994 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.006 1)\"/><path d=\"M 19.994 15 C 19.994 14.448 19.547 14 18.994 14 C 18.442 14 17.994 14.448 17.994 15 C 17.994 15.552 18.442 16 18.994 16 C 19.547 16 19.994 15.552 19.994 15 Z M 21.994 15 C 21.994 16.657 20.651 18 18.994 18 C 17.337 18 15.994 16.657 15.994 15 C 15.994 13.343 17.337 12 18.994 12 C 20.651 12 21.994 13.343 21.994 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.006 1)\"/><path d=\"M 11.995 14 C 11.995 13.475 11.891 12.955 11.69 12.47 C 11.489 11.984 11.194 11.543 10.823 11.172 C 10.451 10.8 10.01 10.506 9.525 10.305 C 9.04 10.104 8.52 10 7.995 10 L 4.496 10 L 4.273 10.011 C 3.756 10.058 3.265 10.265 2.87 10.605 C 2.417 10.995 2.118 11.534 2.029 12.124 C 1.939 12.714 2.064 13.318 2.38 13.824 C 2.696 14.33 3.182 14.706 3.75 14.885 C 5.438 15.409 6.584 16.557 7.109 18.246 L 7.185 18.456 C 7.384 18.936 7.728 19.343 8.171 19.62 C 8.678 19.936 9.281 20.06 9.871 19.97 C 10.462 19.879 11.002 19.581 11.391 19.128 C 11.732 18.731 11.937 18.24 11.984 17.723 L 11.995 17.5 L 11.995 14 Z M 13.995 17.5 C 13.994 18.575 13.608 19.616 12.908 20.432 C 12.207 21.247 11.237 21.785 10.174 21.947 C 9.111 22.11 8.025 21.886 7.113 21.316 C 6.2 20.747 5.521 19.87 5.2 18.844 L 5.199 18.841 C 4.869 17.778 4.215 17.124 3.158 16.795 L 3.156 16.794 C 2.13 16.473 1.252 15.795 0.683 14.884 C 0.114 13.972 -0.11 12.886 0.051 11.823 C 0.213 10.761 0.749 9.791 1.564 9.09 C 2.378 8.389 3.418 8.002 4.493 8 L 7.995 8 C 8.782 8 9.563 8.156 10.29 8.457 C 11.018 8.759 11.68 9.201 12.237 9.758 C 12.794 10.315 13.236 10.976 13.537 11.704 C 13.839 12.432 13.995 13.212 13.995 14 L 13.995 17.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.006 1)\"/>"
    },
    "IconPencil": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 3.819 C 20 3.337 19.808 2.874 19.467 2.533 C 19.126 2.192 18.664 2 18.182 2 C 17.699 2 17.237 2.191 16.896 2.532 L 3.548 15.883 C 3.432 15.999 3.346 16.141 3.298 16.298 L 2.249 19.749 L 5.706 18.701 L 5.82 18.659 C 5.932 18.61 6.034 18.54 6.121 18.453 L 19.467 5.105 L 19.588 4.972 C 19.853 4.648 20 4.241 20 3.819 Z M 22 3.819 C 22 4.769 21.646 5.682 21.012 6.383 L 20.881 6.52 L 7.533 19.869 C 7.186 20.216 6.758 20.472 6.288 20.615 L 1.935 21.936 L 1.932 21.937 C 1.673 22.014 1.397 22.02 1.135 21.954 C 0.872 21.888 0.632 21.753 0.44 21.562 C 0.249 21.37 0.112 21.13 0.046 20.867 C -0.02 20.605 -0.015 20.33 0.063 20.07 L 0.064 20.066 L 1.385 15.714 L 1.386 15.711 C 1.53 15.241 1.788 14.813 2.136 14.466 L 15.48 1.118 C 16.197 0.402 17.169 0 18.182 0 C 19.194 0 20.166 0.403 20.882 1.119 C 21.598 1.835 22 2.807 22 3.819 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 13.293 3.293 C 13.683 2.903 14.316 2.903 14.707 3.293 L 18.707 7.293 C 19.098 7.684 19.098 8.317 18.707 8.707 C 18.316 9.098 17.683 9.098 17.293 8.707 L 13.293 4.707 C 12.902 4.317 12.902 3.684 13.293 3.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/>"
    },
    "IconPencilLine": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 19 C 20.552 19 21 19.448 21 20 C 21 20.553 20.552 21 20 21 L 12 21 C 11.448 21 11 20.553 11 20 C 11 19.448 11.448 19 12 19 L 20 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 13.293 3.293 C 13.683 2.903 14.316 2.903 14.707 3.293 L 18.707 7.293 C 19.098 7.684 19.098 8.317 18.707 8.707 C 18.316 9.098 17.683 9.098 17.293 8.707 L 13.293 4.707 C 12.902 4.317 12.902 3.684 13.293 3.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 20 3.819 C 20 3.337 19.808 2.874 19.467 2.533 C 19.126 2.192 18.664 2 18.182 2 C 17.699 2 17.237 2.191 16.896 2.532 L 3.548 15.883 C 3.432 15.999 3.346 16.141 3.298 16.298 L 2.249 19.749 L 5.706 18.701 L 5.82 18.659 C 5.932 18.61 6.034 18.54 6.121 18.453 L 19.467 5.105 L 19.588 4.972 C 19.853 4.648 20 4.241 20 3.819 Z M 22 3.819 C 22 4.769 21.646 5.682 21.012 6.383 L 20.881 6.52 L 7.533 19.869 C 7.186 20.216 6.758 20.472 6.288 20.615 L 1.935 21.936 L 1.932 21.937 C 1.673 22.014 1.397 22.02 1.135 21.954 C 0.872 21.888 0.632 21.753 0.44 21.562 C 0.249 21.37 0.112 21.13 0.046 20.867 C -0.02 20.605 -0.015 20.33 0.063 20.07 L 0.064 20.066 L 1.385 15.714 L 1.386 15.711 C 1.53 15.241 1.788 14.813 2.136 14.466 L 15.48 1.118 C 16.197 0.402 17.169 0 18.182 0 C 19.194 0 20.166 0.403 20.882 1.119 C 21.598 1.835 22 2.807 22 3.819 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/>"
    },
    "IconPencilSparkles": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 1 C 9.552 1 10 1.448 10 2 C 10 2.552 9.552 3 9 3 L 7 3 C 6.448 3 6 2.552 6 2 C 6 1.448 6.448 1 7 1 L 9 1 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 13.3 3.301 C 13.69 2.91 14.324 2.911 14.714 3.301 L 18.701 7.286 C 19.092 7.677 19.092 8.311 18.701 8.701 C 18.311 9.092 17.678 9.092 17.287 8.701 L 13.3 4.715 C 12.91 4.325 12.91 3.692 13.3 3.301 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 18 18 L 18 14 C 18 13.448 18.448 13 19 13 C 19.552 13 20 13.448 20 14 L 20 18 C 20 18.552 19.552 19 19 19 C 18.448 19 18 18.552 18 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 18.179 0.056 C 19.173 0.07 20.123 0.472 20.826 1.175 C 21.529 1.878 21.931 2.828 21.944 3.822 C 21.958 4.817 21.584 5.777 20.9 6.5 C 20.894 6.507 20.888 6.514 20.881 6.521 L 7.533 19.87 C 7.186 20.217 6.758 20.473 6.288 20.616 L 1.935 21.936 L 1.932 21.937 C 1.673 22.014 1.397 22.021 1.135 21.955 C 0.872 21.889 0.632 21.753 0.441 21.562 C 0.249 21.37 0.112 21.131 0.046 20.868 C -0.02 20.606 -0.015 20.33 0.063 20.07 L 0.065 20.066 L 1.385 15.715 L 1.386 15.712 C 1.53 15.242 1.788 14.814 2.136 14.467 L 15.481 1.119 L 15.501 1.1 C 16.224 0.417 17.185 0.042 18.179 0.056 Z M 18.15 2.056 C 17.68 2.049 17.225 2.225 16.882 2.546 L 3.548 15.883 C 3.433 15.998 3.346 16.139 3.298 16.295 L 2.249 19.75 L 5.706 18.702 L 5.82 18.659 C 5.932 18.61 6.034 18.541 6.121 18.454 L 19.453 5.118 C 19.774 4.775 19.951 4.321 19.944 3.851 C 19.938 3.377 19.747 2.924 19.412 2.589 C 19.077 2.254 18.624 2.062 18.15 2.056 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 21 15 C 21.552 15 22 15.448 22 16 C 22 16.552 21.552 17 21 17 L 17 17 C 16.448 17 16 16.552 16 16 C 16 15.448 16.448 15 17 15 L 21 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 2 8 L 2 4 C 2 3.448 2.448 3 3 3 C 3.552 3 4 3.448 4 4 L 4 8 C 4 8.552 3.552 9 3 9 C 2.448 9 2 8.552 2 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 5 5 C 5.552 5 6 5.448 6 6 C 6 6.552 5.552 7 5 7 L 1 7 C 0.448 7 0 6.552 0 6 C 0 5.448 0.448 5 1 5 L 5 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 7 3 L 7 1 C 7 0.448 7.448 0 8 0 C 8.552 0 9 0.448 9 1 L 9 3 C 9 3.552 8.552 4 8 4 C 7.448 4 7 3.552 7 3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconPiggyBank": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 19 9 C 18.448 9 18 8.552 18 8 C 18 7.379 17.856 6.766 17.578 6.211 C 17.3 5.656 16.897 5.172 16.4 4.8 C 16.149 4.611 16 4.315 16 4 L 16 2.172 C 15.884 2.213 15.769 2.261 15.658 2.316 C 15.242 2.525 14.879 2.828 14.6 3.2 L 14.3 3.6 C 14.111 3.851 13.815 4 13.5 4 L 10 4 C 8.674 4 7.403 4.527 6.465 5.465 C 5.527 6.403 5 7.674 5 9 L 5 10 C 5 10.621 5.144 11.234 5.422 11.789 C 5.7 12.344 6.103 12.828 6.6 13.2 C 6.851 13.389 7 13.685 7 14 L 7 17 L 9 17 L 9 15 C 9 14.448 9.448 14 10 14 L 13 14 C 13.552 14 14 14.448 14 15 L 14 17 L 16 17 L 16 14 C 16 13.569 16.276 13.187 16.685 13.051 C 17.003 12.945 17.292 12.766 17.529 12.529 C 17.766 12.292 17.945 12.003 18.051 11.685 L 18.113 11.537 C 18.283 11.211 18.623 11 19 11 L 20 11 L 20 9 L 19 9 Z M 22 11 C 22 11.53 21.789 12.039 21.414 12.414 C 21.039 12.789 20.53 13 20 13 L 19.649 13 C 19.46 13.345 19.223 13.663 18.943 13.943 C 18.663 14.223 18.345 14.459 18 14.648 L 18 17 C 18 17.53 17.789 18.039 17.414 18.414 C 17.039 18.789 16.53 19 16 19 L 14 19 C 13.47 19 12.961 18.789 12.586 18.414 C 12.211 18.039 12 17.53 12 17 L 12 16 L 11 16 L 11 17 C 11 17.53 10.789 18.039 10.414 18.414 C 10.039 18.789 9.53 19 9 19 L 7 19 C 6.47 19 5.961 18.789 5.586 18.414 C 5.211 18.039 5 17.53 5 17 L 5 14.469 C 4.438 13.965 3.973 13.361 3.634 12.684 C 3.217 11.85 3 10.931 3 10 L 3 9 C 3 7.143 3.737 5.363 5.05 4.05 C 6.363 2.737 8.143 2 10 2 L 13 2 C 13.466 1.379 14.07 0.875 14.764 0.528 C 15.458 0.181 16.224 0 17 0 C 17.552 0 18 0.448 18 1 L 18 3.53 C 18.562 4.034 19.027 4.639 19.366 5.316 C 19.632 5.849 19.816 6.417 19.915 7 L 20 7 C 20.53 7 21.039 7.211 21.414 7.586 C 21.789 7.961 22 8.47 22 9 L 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 15.01 7 C 15.562 7 16.01 7.448 16.01 8 C 16.01 8.552 15.562 9 15.01 9 L 15 9 C 14.448 9 14 8.552 14 8 C 14 7.448 14.448 7 15 7 L 15.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 0 7 L 0 6 C 0 5.448 0.448 5 1 5 C 1.552 5 2 5.448 2 6 L 2 7 C 2 7.265 2.105 7.519 2.293 7.707 C 2.481 7.895 2.735 8 3 8 L 4 8 C 4.552 8 5 8.448 5 9 C 5 9.552 4.552 10 4 10 L 3 10 C 2.204 10 1.442 9.684 0.879 9.121 C 0.316 8.558 0 7.796 0 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconPill": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15.99 0 C 16.777 -0.004 17.557 0.148 18.284 0.447 C 19.011 0.746 19.672 1.187 20.228 1.743 C 20.784 2.299 21.224 2.959 21.524 3.687 C 21.823 4.414 21.975 5.194 21.971 5.981 C 21.967 6.767 21.806 7.545 21.5 8.269 C 21.195 8.99 20.75 9.643 20.191 10.191 L 20.192 10.192 L 10.192 20.192 C 9.644 20.751 8.99 21.195 8.269 21.5 C 7.545 21.806 6.767 21.967 5.981 21.971 C 5.194 21.975 4.414 21.823 3.687 21.524 C 2.959 21.224 2.299 20.784 1.743 20.228 C 1.187 19.672 0.746 19.011 0.447 18.284 C 0.148 17.557 -0.004 16.777 0 15.99 C 0.004 15.204 0.164 14.426 0.471 13.702 C 0.777 12.978 1.224 12.322 1.785 11.772 L 11.778 1.778 C 12.327 1.22 12.981 0.776 13.702 0.471 C 14.426 0.164 15.204 0.004 15.99 0 Z M 16.001 2 C 15.479 2.003 14.962 2.109 14.482 2.313 C 14.001 2.516 13.565 2.813 13.199 3.186 L 3.186 13.199 C 2.813 13.565 2.516 14.001 2.313 14.482 C 2.109 14.962 2.003 15.479 2 16.001 C 1.997 16.523 2.098 17.041 2.297 17.524 C 2.496 18.006 2.788 18.444 3.157 18.814 C 3.526 19.183 3.965 19.475 4.447 19.674 C 4.93 19.872 5.448 19.973 5.97 19.971 C 6.492 19.968 7.009 19.862 7.489 19.658 C 7.97 19.455 8.406 19.158 8.772 18.785 L 18.785 8.772 C 19.158 8.406 19.455 7.97 19.658 7.489 C 19.862 7.009 19.968 6.492 19.971 5.97 C 19.973 5.448 19.872 4.93 19.674 4.447 C 19.475 3.965 19.183 3.526 18.814 3.157 C 18.444 2.788 18.006 2.496 17.524 2.297 C 17.041 2.098 16.523 1.997 16.001 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.015 1.015)\"/><path d=\"M 6.778 6.778 C 7.169 6.388 7.802 6.388 8.192 6.778 L 15.192 13.778 C 15.583 14.169 15.583 14.802 15.192 15.192 C 14.802 15.583 14.169 15.583 13.778 15.192 L 6.778 8.192 C 6.388 7.802 6.388 7.169 6.778 6.778 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.015 1.015)\"/>"
    },
    "IconPix": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.138 12.411 C 11.299 12.411 11.454 12.472 11.571 12.583 L 14.871 15.883 C 15.17 16.184 15.527 16.422 15.919 16.585 C 16.311 16.747 16.732 16.83 17.156 16.829 C 17.303 16.829 17.376 17.006 17.273 17.11 L 13.362 21.022 L 13.238 21.14 C 11.969 22.287 10.03 22.286 8.761 21.14 L 8.636 21.022 L 4.916 17.302 C 4.746 17.132 4.866 16.842 5.107 16.842 C 5.531 16.843 5.951 16.759 6.344 16.597 C 6.736 16.435 7.093 16.196 7.392 15.895 L 10.704 12.583 C 10.821 12.472 10.977 12.411 11.138 12.411 Z M 8.652 17.155 L 8.651 17.154 C 8.422 17.384 8.171 17.589 7.903 17.77 L 9.896 19.762 C 10.505 20.371 11.494 20.371 12.103 19.762 L 14.211 17.653 C 13.998 17.498 13.796 17.328 13.609 17.14 L 11.137 14.668 L 8.652 17.155 Z M 3.521 6.091 C 3.575 6.113 3.634 6.125 3.693 6.125 L 5.107 6.125 C 5.706 6.127 6.282 6.365 6.707 6.788 L 10.02 10.102 C 10.166 10.249 10.341 10.367 10.533 10.446 C 10.725 10.526 10.931 10.567 11.139 10.567 C 11.347 10.567 11.554 10.526 11.746 10.446 C 11.938 10.367 12.113 10.249 12.259 10.102 L 15.559 6.802 C 15.979 6.381 16.562 6.138 17.157 6.138 L 18.309 6.138 C 18.371 6.138 18.432 6.126 18.488 6.103 L 21.022 8.636 C 22.326 9.94 22.326 12.057 21.022 13.361 L 18.488 15.894 C 18.433 15.872 18.372 15.856 18.309 15.856 L 17.157 15.856 C 16.562 15.856 15.979 15.616 15.559 15.194 L 12.259 11.895 C 11.957 11.607 11.555 11.447 11.138 11.447 C 10.721 11.447 10.32 11.608 10.018 11.895 L 6.707 15.209 C 6.286 15.63 5.704 15.871 5.107 15.871 L 3.691 15.871 C 3.632 15.872 3.575 15.884 3.521 15.905 L 0.978 13.362 C -0.326 12.056 -0.326 9.94 0.978 8.636 L 3.521 6.091 Z M 2.238 9.895 C 1.63 10.503 1.628 11.492 2.238 12.103 L 4.224 14.09 L 5.107 14.09 C 5.233 14.09 5.361 14.036 5.447 13.949 L 8.396 10.997 L 5.449 8.048 C 5.38 7.98 5.293 7.934 5.199 7.915 L 5.102 7.905 L 4.227 7.905 L 2.238 9.895 Z M 17.157 7.919 C 17.035 7.92 16.905 7.973 16.821 8.059 L 13.88 10.998 L 16.819 13.935 L 16.821 13.938 C 16.903 14.021 17.031 14.075 17.157 14.075 L 17.789 14.075 L 19.762 12.102 C 20.371 11.493 20.371 10.504 19.762 9.895 L 17.786 7.919 L 17.157 7.919 Z M 10.999 0 C 11.885 0 12.736 0.352 13.362 0.978 L 17.273 4.889 C 17.376 4.992 17.303 5.17 17.156 5.17 C 16.732 5.169 16.311 5.252 15.919 5.414 C 15.528 5.576 15.172 5.814 14.873 6.115 L 11.572 9.415 C 11.515 9.472 11.448 9.517 11.373 9.548 C 11.299 9.579 11.219 9.595 11.138 9.595 C 11.058 9.595 10.978 9.579 10.904 9.548 C 10.829 9.517 10.761 9.472 10.704 9.415 L 7.392 6.103 C 6.783 5.493 5.971 5.156 5.107 5.156 C 4.867 5.157 4.747 4.867 4.916 4.698 L 8.636 0.978 C 9.263 0.352 10.113 0 10.999 0 Z M 10.999 1.781 C 10.637 1.781 10.288 1.907 10.011 2.134 L 9.896 2.237 L 7.905 4.227 C 8.17 4.406 8.421 4.612 8.652 4.843 L 11.138 7.329 L 13.613 4.855 C 13.799 4.669 13.998 4.499 14.21 4.345 L 12.103 2.237 C 11.81 1.945 11.413 1.781 10.999 1.781 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconPixFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.375 16.064 C 15.97 16.065 15.568 15.986 15.194 15.831 C 14.82 15.676 14.48 15.448 14.194 15.161 L 11.044 12.011 C 10.932 11.905 10.784 11.846 10.63 11.846 C 10.477 11.846 10.329 11.905 10.217 12.011 L 7.055 15.173 C 6.769 15.46 6.429 15.688 6.055 15.843 C 5.681 15.998 5.279 16.077 4.874 16.076 L 4.253 16.076 L 8.243 20.066 C 9.488 21.311 11.509 21.311 12.754 20.066 L 16.754 16.064 L 16.375 16.064 Z M 4.874 4.922 C 5.699 4.922 6.473 5.243 7.055 5.825 L 10.217 8.987 C 10.272 9.042 10.336 9.085 10.407 9.114 C 10.478 9.144 10.554 9.159 10.631 9.159 C 10.708 9.159 10.784 9.144 10.855 9.114 C 10.926 9.085 10.991 9.042 11.045 8.987 L 14.195 5.837 C 14.481 5.55 14.821 5.323 15.195 5.168 C 15.569 5.013 15.97 4.933 16.375 4.934 L 16.754 4.934 L 12.754 0.934 C 12.155 0.336 11.344 0 10.498 0 C 9.653 0 8.842 0.336 8.243 0.934 L 4.253 4.924 L 4.874 4.922 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.501 1.501)\"/><path d=\"M 20.065 8.243 L 17.647 5.825 C 17.592 5.847 17.534 5.859 17.476 5.86 L 16.376 5.86 C 15.808 5.86 15.251 6.091 14.851 6.493 L 11.701 9.643 C 11.561 9.784 11.394 9.895 11.211 9.972 C 11.027 10.048 10.831 10.087 10.632 10.087 C 10.433 10.087 10.237 10.048 10.053 9.972 C 9.87 9.895 9.703 9.784 9.563 9.643 L 6.401 6.479 C 5.996 6.075 5.447 5.848 4.874 5.846 L 3.524 5.846 C 3.468 5.846 3.413 5.835 3.361 5.815 L 0.934 8.243 C -0.311 9.488 -0.311 11.509 0.934 12.755 L 3.361 15.182 C 3.412 15.161 3.467 15.15 3.523 15.149 L 4.874 15.149 C 5.444 15.149 5.999 14.92 6.401 14.518 L 9.562 11.354 C 9.85 11.08 10.233 10.926 10.631 10.926 C 11.029 10.926 11.412 11.08 11.701 11.354 L 14.851 14.504 C 15.251 14.906 15.808 15.136 16.376 15.136 L 17.476 15.136 C 17.536 15.136 17.594 15.151 17.647 15.172 L 20.065 12.754 C 21.31 11.509 21.31 9.488 20.065 8.243 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.501 1.501)\"/>"
    },
    "IconPlane": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16.644 0.231 C 17.519 -0.038 18.492 -0.11 19.29 0.222 L 19.447 0.293 L 19.585 0.377 C 19.715 0.471 19.822 0.595 19.895 0.74 C 20.307 1.565 20.243 2.611 19.956 3.544 C 19.658 4.514 19.071 5.53 18.207 6.394 L 15.094 9.507 L 16.776 17.173 C 16.778 17.179 16.779 17.185 16.78 17.191 C 16.97 18.139 16.546 18.903 15.9 19.388 C 15.83 19.44 15.753 19.483 15.672 19.516 L 15.172 19.716 C 14.341 20.048 13.325 19.92 12.7 19.088 C 12.688 19.072 12.677 19.055 12.666 19.038 L 9.719 14.576 L 8 15.723 L 8 18.187 C 8 18.453 7.895 18.707 7.707 18.894 L 6.707 19.894 C 6.495 20.106 6.199 20.212 5.901 20.183 C 5.603 20.153 5.334 19.991 5.168 19.742 L 3.278 16.908 L 0.445 15.019 C 0.196 14.853 0.034 14.584 0.005 14.286 C -0.025 13.988 0.081 13.692 0.293 13.48 L 1.293 12.48 L 1.366 12.414 C 1.544 12.268 1.768 12.187 2 12.187 L 4.465 12.187 L 5.61 10.468 L 1.149 7.521 C 1.133 7.51 1.116 7.499 1.1 7.487 C 0.267 6.863 0.139 5.847 0.472 5.016 C 0.491 4.966 0.516 4.919 0.543 4.873 L 0.843 4.373 C 1.243 3.64 2.003 3.277 2.826 3.379 L 2.996 3.407 L 3.015 3.411 L 10.68 5.093 L 13.793 1.98 C 14.657 1.116 15.674 0.53 16.644 0.231 Z M 18.183 2.004 C 17.95 1.991 17.63 2.021 17.231 2.143 C 16.577 2.345 15.843 2.759 15.207 3.394 L 11.707 6.894 C 11.466 7.136 11.118 7.237 10.785 7.164 L 2.604 5.368 L 2.577 5.365 C 2.57 5.377 2.565 5.39 2.558 5.402 L 2.315 5.806 C 2.304 5.846 2.3 5.872 2.301 5.886 L 7.551 9.353 C 7.773 9.5 7.928 9.728 7.98 9.989 C 8.033 10.25 7.98 10.521 7.832 10.742 L 5.832 13.742 C 5.647 14.02 5.334 14.187 5 14.187 L 2.803 14.187 L 4.555 15.355 L 4.634 15.414 C 4.71 15.477 4.777 15.55 4.832 15.633 L 6 17.385 L 6 15.187 C 6 14.853 6.167 14.541 6.445 14.355 L 9.445 12.355 L 9.53 12.305 C 9.734 12.196 9.97 12.161 10.198 12.207 C 10.459 12.26 10.687 12.415 10.834 12.637 L 14.301 17.887 C 14.318 17.888 14.36 17.887 14.429 17.859 L 14.771 17.722 C 14.805 17.687 14.819 17.668 14.821 17.662 C 14.823 17.658 14.825 17.654 14.825 17.647 C 14.826 17.64 14.826 17.62 14.819 17.584 L 13.023 9.402 C 12.95 9.069 13.052 8.721 13.293 8.48 L 16.793 4.98 C 17.429 4.345 17.842 3.611 18.044 2.956 C 18.167 2.557 18.195 2.237 18.183 2.004 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.813)\"/>"
    },
    "IconPlus": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15 7 C 15.552 7 16 7.448 16 8 C 16 8.552 15.552 9 15 9 L 1 9 C 0.448 9 0 8.552 0 8 C 0 7.448 0.448 7 1 7 L 15 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 4)\"/><path d=\"M 7 15 L 7 1 C 7 0.448 7.448 0 8 0 C 8.552 0 9 0.448 9 1 L 9 15 C 9 15.552 8.552 16 8 16 C 7.448 16 7 15.552 7 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 4)\"/>"
    },
    "IconPower": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8.965 11 L 8.965 1 C 8.965 0.448 9.413 0 9.965 0 C 10.517 0 10.965 0.448 10.965 1 L 10.965 11 C 10.965 11.552 10.517 12 9.965 12 C 9.413 12 8.965 11.552 8.965 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.035 1)\"/><path d=\"M 15.658 4.893 C 16.049 4.503 16.682 4.502 17.072 4.893 C 18.468 6.29 19.42 8.069 19.806 10.005 C 20.193 11.942 19.997 13.95 19.244 15.776 C 18.491 17.602 17.215 19.164 15.575 20.265 C 13.935 21.366 12.006 21.956 10.031 21.962 C 8.056 21.968 6.124 21.39 4.477 20.299 C 2.831 19.208 1.544 17.654 0.779 15.833 C 0.015 14.013 -0.193 12.006 0.181 10.067 C 0.556 8.128 1.496 6.343 2.884 4.938 C 3.272 4.545 3.905 4.54 4.298 4.928 C 4.691 5.316 4.694 5.949 4.306 6.342 C 3.197 7.466 2.445 8.895 2.145 10.446 C 1.846 11.997 2.012 13.603 2.624 15.06 C 3.235 16.517 4.265 17.76 5.582 18.632 C 6.899 19.505 8.445 19.967 10.025 19.962 C 11.605 19.957 13.148 19.485 14.46 18.604 C 15.771 17.723 16.793 16.474 17.395 15.013 C 17.998 13.553 18.155 11.946 17.846 10.397 C 17.536 8.848 16.775 7.424 15.658 6.307 C 15.268 5.916 15.267 5.283 15.658 4.893 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.035 1)\"/>"
    },
    "IconReceipt": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 16.005 L 8 6.005 C 8 5.452 8.448 5.005 9 5.005 C 9.552 5.005 10 5.452 10 6.005 L 10 16.005 C 10 16.557 9.552 17.005 9 17.005 C 8.448 17.005 8 16.557 8 16.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.996)\"/><path d=\"M 12 13.005 C 12 12.739 11.895 12.485 11.707 12.298 C 11.519 12.11 11.265 12.005 11 12.005 L 7 12.005 C 6.204 12.005 5.442 11.688 4.879 11.126 C 4.316 10.563 4 9.8 4 9.005 C 4 8.209 4.316 7.446 4.879 6.883 C 5.442 6.321 6.204 6.005 7 6.005 L 13 6.005 C 13.552 6.005 14 6.452 14 7.005 C 14 7.557 13.552 8.005 13 8.005 L 7 8.005 C 6.735 8.005 6.481 8.11 6.293 8.298 C 6.105 8.485 6 8.739 6 9.005 C 6 9.27 6.105 9.524 6.293 9.712 C 6.481 9.899 6.735 10.005 7 10.005 L 11 10.005 C 11.796 10.005 12.558 10.321 13.121 10.883 C 13.684 11.446 14 12.209 14 13.005 C 14 13.8 13.684 14.563 13.121 15.126 C 12.558 15.688 11.796 16.005 11 16.005 L 5 16.005 C 4.448 16.005 4 15.557 4 15.005 C 4 14.452 4.448 14.005 5 14.005 L 11 14.005 C 11.265 14.005 11.519 13.899 11.707 13.712 C 11.895 13.524 12 13.27 12 13.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.996)\"/><path d=\"M 13.667 19 C 14.051 19 14.428 19.096 14.764 19.278 L 14.905 19.362 L 14.908 19.363 L 15.832 19.958 C 15.88 19.988 15.937 20.005 15.994 20.005 L 16 20.005 L 16 2.005 L 15.994 2.005 C 15.937 2.005 15.881 2.02 15.833 2.051 L 14.908 2.646 L 14.905 2.647 C 14.535 2.884 14.106 3.009 13.667 3.009 C 13.228 3.009 12.798 2.884 12.429 2.647 L 12.427 2.646 L 11.494 2.047 C 11.446 2.016 11.39 2 11.333 2 C 11.276 2 11.22 2.016 11.172 2.047 L 10.241 2.646 L 10.238 2.647 C 9.869 2.884 9.439 3.009 9 3.009 C 8.561 3.009 8.131 2.884 7.762 2.647 L 7.759 2.646 L 6.828 2.047 C 6.78 2.016 6.724 2 6.667 2 C 6.61 2 6.554 2.016 6.506 2.047 L 5.573 2.646 L 5.571 2.647 C 5.202 2.884 4.772 3.009 4.333 3.009 C 3.894 3.009 3.465 2.884 3.095 2.647 L 3.092 2.646 L 2.167 2.051 L 2.09 2.016 C 2.063 2.008 2.034 2.005 2.006 2.005 L 2 2.005 L 2 20.005 L 2.006 20.005 C 2.063 20.005 2.119 19.988 2.167 19.958 L 3.092 19.363 L 3.095 19.362 C 3.465 19.126 3.894 19 4.333 19 C 4.717 19 5.094 19.096 5.43 19.278 L 5.571 19.362 L 5.573 19.363 L 6.506 19.962 L 6.583 19.997 C 6.61 20.005 6.638 20.009 6.667 20.009 C 6.696 20.009 6.724 20.005 6.751 19.997 L 6.828 19.962 L 7.759 19.363 L 7.762 19.362 C 8.132 19.126 8.561 19 9 19 C 9.384 19 9.761 19.096 10.097 19.278 L 10.238 19.362 L 10.241 19.363 L 11.171 19.962 C 11.219 19.993 11.276 20.009 11.333 20.009 C 11.39 20.009 11.446 19.993 11.494 19.962 L 12.427 19.363 L 12.429 19.362 C 12.799 19.126 13.228 19 13.667 19 Z M 18 20.005 C 18 20.535 17.789 21.044 17.414 21.419 C 17.04 21.793 16.533 22.003 16.005 22.004 L 16.002 22.004 L 16 22.005 C 15.564 22.006 15.136 21.883 14.767 21.65 L 14.759 21.646 L 13.828 21.047 C 13.78 21.016 13.724 21 13.667 21 C 13.61 21 13.554 21.016 13.506 21.047 L 12.573 21.646 L 12.571 21.647 C 12.202 21.884 11.772 22.009 11.333 22.009 C 10.894 22.009 10.465 21.884 10.095 21.647 L 10.092 21.646 L 9.161 21.047 C 9.113 21.016 9.057 21 9 21 C 8.943 21 8.887 21.016 8.839 21.047 L 7.908 21.646 L 7.905 21.647 C 7.535 21.884 7.106 22.009 6.667 22.009 C 6.228 22.009 5.798 21.884 5.429 21.647 L 5.427 21.646 L 4.494 21.047 C 4.446 21.016 4.39 21 4.333 21 C 4.276 21 4.22 21.016 4.172 21.047 L 3.241 21.646 L 3.233 21.65 C 2.864 21.883 2.436 22.005 2 22.004 L 1.997 22.004 L 1.994 22.005 C 1.466 22.003 0.96 21.793 0.586 21.419 C 0.211 21.044 0 20.535 0 20.005 L 0 2.005 C 0 1.475 0.211 0.966 0.586 0.591 C 0.96 0.217 1.466 0.007 1.994 0.006 L 1.997 0.006 L 2 0.005 C 2.381 0.004 2.756 0.097 3.091 0.276 L 3.233 0.358 L 3.241 0.363 L 4.171 0.963 L 4.172 0.962 C 4.22 0.993 4.276 1.009 4.333 1.009 C 4.39 1.009 4.446 0.993 4.494 0.962 L 5.427 0.363 L 5.429 0.362 C 5.799 0.126 6.228 0 6.667 0 C 7.106 0 7.535 0.126 7.905 0.362 L 7.908 0.363 L 8.838 0.963 L 8.839 0.962 C 8.887 0.993 8.943 1.009 9 1.009 C 9.057 1.009 9.113 0.993 9.161 0.962 L 10.092 0.363 L 10.095 0.362 C 10.465 0.126 10.894 0 11.333 0 C 11.772 0 12.201 0.126 12.571 0.362 L 12.573 0.363 L 13.506 0.962 L 13.583 0.997 C 13.61 1.005 13.638 1.009 13.667 1.009 C 13.724 1.009 13.78 0.993 13.828 0.962 L 14.759 0.363 L 14.767 0.358 L 14.909 0.276 C 15.244 0.097 15.619 0.005 16 0.006 L 16.002 0.006 C 16.003 0.006 16.005 0.005 16.006 0.005 L 16.005 0.006 C 16.534 0.007 17.04 0.217 17.414 0.591 C 17.789 0.966 18 1.475 18 2.005 L 18 20.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.996)\"/>"
    },
    "IconReceiptFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11 12.005 C 11.265 12.005 11.519 12.11 11.707 12.298 C 11.895 12.485 12 12.74 12 13.005 C 12 13.27 11.895 13.524 11.707 13.712 C 11.519 13.899 11.265 14.005 11 14.005 L 10 14.005 L 10 12.005 L 11 12.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.995)\"/><path d=\"M 8 8.005 L 8 10.005 L 7 10.005 C 6.735 10.005 6.481 9.899 6.293 9.712 C 6.105 9.524 6 9.27 6 9.005 C 6 8.74 6.105 8.485 6.293 8.298 C 6.481 8.11 6.735 8.005 7 8.005 L 8 8.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.995)\"/><path d=\"M 11.333 0 C 11.772 0 12.201 0.126 12.571 0.362 L 12.573 0.363 L 13.506 0.962 L 13.583 0.997 C 13.61 1.005 13.638 1.009 13.667 1.009 C 13.724 1.009 13.78 0.993 13.828 0.962 L 14.759 0.363 L 14.767 0.358 L 14.909 0.276 C 15.244 0.097 15.619 0.005 16 0.006 L 16.002 0.006 L 16.006 0.005 L 16.005 0.006 C 16.533 0.007 17.04 0.217 17.414 0.591 C 17.789 0.966 18 1.475 18 2.005 L 18 20.005 C 18 20.535 17.789 21.044 17.414 21.419 C 17.04 21.793 16.533 22.003 16.005 22.004 L 16.002 22.004 L 16 22.005 C 15.564 22.006 15.136 21.883 14.767 21.65 L 14.759 21.646 L 13.828 21.047 C 13.78 21.016 13.724 21 13.667 21 C 13.61 21 13.554 21.016 13.506 21.047 L 12.573 21.646 L 12.571 21.647 C 12.202 21.884 11.772 22.009 11.333 22.009 C 10.894 22.009 10.465 21.884 10.095 21.647 L 10.092 21.646 L 9.161 21.047 C 9.113 21.016 9.057 21 9 21 C 8.943 21 8.887 21.016 8.839 21.047 L 7.908 21.646 L 7.905 21.647 C 7.535 21.884 7.106 22.009 6.667 22.009 C 6.228 22.009 5.798 21.884 5.429 21.647 L 5.427 21.646 L 4.494 21.047 C 4.446 21.016 4.39 21 4.333 21 C 4.276 21 4.22 21.016 4.172 21.047 L 3.241 21.646 L 3.233 21.65 C 2.864 21.883 2.436 22.005 2 22.004 L 1.997 22.004 L 1.994 22.005 C 1.466 22.003 0.96 21.793 0.586 21.419 C 0.211 21.044 0 20.535 0 20.005 L 0 2.005 C 0 1.475 0.211 0.966 0.586 0.591 C 0.96 0.217 1.466 0.007 1.994 0.006 L 1.997 0.006 L 2 0.005 C 2.381 0.004 2.756 0.097 3.091 0.276 L 3.233 0.358 L 3.241 0.363 L 4.171 0.963 L 4.172 0.962 C 4.22 0.993 4.276 1.009 4.333 1.009 C 4.39 1.009 4.446 0.993 4.494 0.962 L 5.427 0.363 L 5.429 0.362 C 5.799 0.126 6.228 0 6.667 0 C 7.106 0 7.535 0.126 7.905 0.362 L 7.908 0.363 L 8.838 0.963 L 8.839 0.962 C 8.887 0.993 8.943 1.009 9 1.009 C 9.057 1.009 9.113 0.993 9.161 0.962 L 10.092 0.363 L 10.095 0.362 C 10.465 0.126 10.894 0 11.333 0 Z M 9 5.005 C 8.448 5.005 8 5.453 8 6.005 L 7 6.005 C 6.204 6.005 5.442 6.321 4.879 6.884 C 4.316 7.446 4 8.209 4 9.005 C 4 9.801 4.316 10.563 4.879 11.126 C 5.442 11.689 6.204 12.005 7 12.005 L 8 12.005 L 8 14.005 L 5 14.005 C 4.448 14.005 4 14.453 4 15.005 C 4 15.557 4.448 16.005 5 16.005 L 8 16.005 C 8 16.557 8.448 17.005 9 17.005 C 9.552 17.005 10 16.557 10 16.005 L 11 16.005 C 11.796 16.005 12.558 15.689 13.121 15.126 C 13.684 14.563 14 13.801 14 13.005 C 14 12.209 13.684 11.446 13.121 10.884 C 12.558 10.321 11.796 10.005 11 10.005 L 10 10.005 L 10 8.005 L 13 8.005 C 13.552 8.005 14 7.557 14 7.005 C 14 6.453 13.552 6.005 13 6.005 L 10 6.005 C 10 5.453 9.552 5.005 9 5.005 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 3 0.995)\"/>"
    },
    "IconReceiptText": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 14.005 C 10.552 14.005 11 14.452 11 15.005 C 11 15.557 10.552 16.005 10 16.005 L 5 16.005 C 4.448 16.005 4 15.557 4 15.005 C 4 14.452 4.448 14.005 5 14.005 L 10 14.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.995)\"/><path d=\"M 11 6.005 C 11.552 6.005 12 6.452 12 7.005 C 12 7.557 11.552 8.005 11 8.005 L 5 8.005 C 4.448 8.005 4 7.557 4 7.005 C 4 6.452 4.448 6.005 5 6.005 L 11 6.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.995)\"/><path d=\"M 13 10.005 C 13.552 10.005 14 10.452 14 11.005 C 14 11.557 13.552 12.005 13 12.005 L 5 12.005 C 4.448 12.005 4 11.557 4 11.005 C 4 10.452 4.448 10.005 5 10.005 L 13 10.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.995)\"/><path d=\"M 13.667 19 C 14.051 19 14.428 19.096 14.764 19.278 L 14.905 19.362 L 14.908 19.363 L 15.832 19.958 C 15.88 19.988 15.937 20.005 15.994 20.005 L 16 20.005 L 16 2.005 L 15.994 2.005 C 15.937 2.005 15.881 2.02 15.833 2.051 L 14.908 2.646 L 14.905 2.647 C 14.535 2.884 14.106 3.009 13.667 3.009 C 13.228 3.009 12.798 2.884 12.429 2.647 L 12.427 2.646 L 11.494 2.047 C 11.446 2.016 11.39 2 11.333 2 C 11.276 2 11.22 2.016 11.172 2.047 L 10.241 2.646 L 10.238 2.647 C 9.869 2.884 9.439 3.009 9 3.009 C 8.561 3.009 8.131 2.884 7.762 2.647 L 7.759 2.646 L 6.828 2.047 C 6.78 2.016 6.724 2 6.667 2 C 6.61 2 6.554 2.016 6.506 2.047 L 5.573 2.646 L 5.571 2.647 C 5.202 2.884 4.772 3.009 4.333 3.009 C 3.894 3.009 3.465 2.884 3.095 2.647 L 3.092 2.646 L 2.167 2.051 L 2.09 2.016 C 2.063 2.008 2.034 2.005 2.006 2.005 L 2 2.005 L 2 20.005 L 2.006 20.005 C 2.063 20.005 2.119 19.988 2.167 19.958 L 3.092 19.363 L 3.095 19.362 C 3.465 19.126 3.894 19 4.333 19 C 4.717 19 5.094 19.096 5.43 19.278 L 5.571 19.362 L 5.573 19.363 L 6.506 19.962 L 6.583 19.997 C 6.61 20.005 6.638 20.009 6.667 20.009 C 6.696 20.009 6.724 20.005 6.751 19.997 L 6.828 19.962 L 7.759 19.363 L 7.762 19.362 C 8.132 19.126 8.561 19 9 19 C 9.384 19 9.761 19.096 10.097 19.278 L 10.238 19.362 L 10.241 19.363 L 11.171 19.962 C 11.219 19.993 11.276 20.009 11.333 20.009 C 11.39 20.009 11.446 19.993 11.494 19.962 L 12.427 19.363 L 12.429 19.362 C 12.799 19.126 13.228 19 13.667 19 Z M 18 20.005 C 18 20.535 17.789 21.044 17.414 21.419 C 17.04 21.793 16.533 22.003 16.005 22.004 L 16.002 22.004 L 16 22.005 C 15.564 22.006 15.136 21.883 14.767 21.65 L 14.759 21.646 L 13.828 21.047 C 13.78 21.016 13.724 21 13.667 21 C 13.61 21 13.554 21.016 13.506 21.047 L 12.573 21.646 L 12.571 21.647 C 12.202 21.884 11.772 22.009 11.333 22.009 C 10.894 22.009 10.465 21.884 10.095 21.647 L 10.092 21.646 L 9.161 21.047 C 9.113 21.016 9.057 21 9 21 C 8.943 21 8.887 21.016 8.839 21.047 L 7.908 21.646 L 7.905 21.647 C 7.535 21.884 7.106 22.009 6.667 22.009 C 6.228 22.009 5.798 21.884 5.429 21.647 L 5.427 21.646 L 4.494 21.047 C 4.446 21.016 4.39 21 4.333 21 C 4.276 21 4.22 21.016 4.172 21.047 L 3.241 21.646 L 3.233 21.65 C 2.864 21.883 2.436 22.005 2 22.004 L 1.997 22.004 L 1.994 22.005 C 1.466 22.003 0.96 21.793 0.586 21.419 C 0.211 21.044 0 20.535 0 20.005 L 0 2.005 C 0 1.475 0.211 0.966 0.586 0.591 C 0.96 0.217 1.466 0.007 1.994 0.006 L 1.997 0.006 L 2 0.005 C 2.381 0.004 2.756 0.097 3.091 0.276 L 3.233 0.358 L 3.241 0.363 L 4.171 0.963 L 4.172 0.962 C 4.22 0.993 4.276 1.009 4.333 1.009 C 4.39 1.009 4.446 0.993 4.494 0.962 L 5.427 0.363 L 5.429 0.362 C 5.799 0.126 6.228 0 6.667 0 C 7.106 0 7.535 0.126 7.905 0.362 L 7.908 0.363 L 8.838 0.963 L 8.839 0.962 C 8.887 0.993 8.943 1.009 9 1.009 C 9.057 1.009 9.113 0.993 9.161 0.962 L 10.092 0.363 L 10.095 0.362 C 10.465 0.126 10.894 0 11.333 0 C 11.772 0 12.201 0.126 12.571 0.362 L 12.573 0.363 L 13.506 0.962 L 13.583 0.997 C 13.61 1.005 13.638 1.009 13.667 1.009 C 13.724 1.009 13.78 0.993 13.828 0.962 L 14.759 0.363 L 14.767 0.358 L 14.909 0.276 C 15.244 0.097 15.619 0.005 16 0.006 L 16.002 0.006 C 16.003 0.006 16.005 0.005 16.006 0.005 L 16.005 0.006 C 16.534 0.007 17.04 0.217 17.414 0.591 C 17.789 0.966 18 1.475 18 2.005 L 18 20.005 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 0.995)\"/>"
    },
    "IconRefreshCw": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 10 C 0 7.348 1.053 4.804 2.929 2.929 C 4.804 1.053 7.348 0 10 0 L 10.004 0 L 10.522 0.015 C 12.936 0.14 15.237 1.076 17.054 2.67 L 17.447 3.033 L 19.707 5.293 C 20.098 5.683 20.098 6.317 19.707 6.707 C 19.317 7.098 18.683 7.098 18.293 6.707 L 16.045 4.459 L 15.734 4.173 C 14.151 2.783 12.114 2.008 9.997 2 C 7.876 2.001 5.842 2.843 4.343 4.343 C 2.842 5.843 2 7.878 2 10 C 2 10.552 1.552 11 1 11 C 0.448 11 0 10.552 0 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 1 C 18 0.448 18.448 0 19 0 C 19.552 0 20 0.448 20 1 L 20 6 C 20 6.552 19.552 7 19 7 L 14 7 C 13.448 7 13 6.552 13 6 C 13 5.448 13.448 5 14 5 L 18 5 L 18 1 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 10 C 18 9.448 18.448 9 19 9 C 19.552 9 20 9.448 20 10 C 20 12.652 18.947 15.196 17.071 17.071 C 15.196 18.947 12.652 20 10 20 L 9.996 20 C 7.395 19.99 4.892 19.038 2.946 17.33 L 2.553 16.967 L 0.293 14.707 C -0.098 14.317 -0.098 13.683 0.293 13.293 C 0.683 12.902 1.317 12.902 1.707 13.293 L 3.955 15.541 L 4.266 15.827 C 5.849 17.217 7.886 17.991 10.002 17.999 C 12.123 17.999 14.157 17.157 15.657 15.657 C 17.158 14.157 18 12.122 18 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0 19 L 0 14 C 0 13.448 0.448 13 1 13 L 6 13 C 6.552 13 7 13.448 7 14 C 7 14.552 6.552 15 6 15 L 2 15 L 2 19 C 2 19.552 1.552 20 1 20 C 0.448 20 0 19.552 0 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconRocket": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14.195 11.048 C 14.721 10.88 15.284 11.17 15.452 11.696 L 14.5 12.001 L 15.453 11.697 L 15.453 11.699 C 15.453 11.7 15.454 11.701 15.454 11.702 C 15.455 11.704 15.457 11.708 15.458 11.712 C 15.461 11.721 15.464 11.733 15.469 11.748 C 15.478 11.777 15.491 11.82 15.506 11.874 C 15.536 11.98 15.578 12.131 15.623 12.315 C 15.714 12.683 15.823 13.194 15.896 13.765 C 15.97 14.333 16.011 14.986 15.951 15.628 C 15.892 16.262 15.729 16.96 15.332 17.555 L 15.331 17.556 C 14.652 18.571 13.372 19.159 12.478 19.484 C 11.997 19.658 11.553 19.783 11.229 19.863 C 11.067 19.903 10.934 19.933 10.839 19.953 C 10.791 19.963 10.753 19.97 10.726 19.975 C 10.712 19.978 10.701 19.98 10.693 19.982 C 10.69 19.983 10.686 19.983 10.684 19.984 L 10.679 19.984 C 10.387 20.037 10.087 19.958 9.859 19.768 C 9.632 19.578 9.5 19.297 9.5 19.001 L 9.5 14.001 C 9.5 13.448 9.948 13.001 10.5 13.001 C 11.052 13.001 11.5 13.448 11.5 14.001 L 11.5 17.705 C 11.596 17.673 11.695 17.64 11.795 17.604 C 12.658 17.291 13.378 16.88 13.669 16.445 C 13.812 16.23 13.918 15.897 13.96 15.443 C 14.001 14.996 13.975 14.501 13.913 14.021 C 13.852 13.545 13.759 13.11 13.681 12.793 C 13.642 12.636 13.607 12.509 13.583 12.424 C 13.571 12.382 13.561 12.35 13.555 12.33 C 13.552 12.32 13.55 12.312 13.549 12.308 L 13.547 12.304 C 13.379 11.778 13.67 11.217 14.195 11.048 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 1.250)\"/><path d=\"M 4.503 13.989 C 5.188 14.011 5.846 14.252 6.38 14.675 L 6.601 14.867 L 6.612 14.879 C 7.8 16.052 7.785 17.934 6.765 19.143 L 6.766 19.144 C 6.323 19.671 5.713 20.057 5.126 20.344 C 4.528 20.636 3.883 20.859 3.303 21.025 C 2.72 21.191 2.182 21.307 1.791 21.381 C 1.595 21.418 1.433 21.446 1.319 21.464 C 1.263 21.473 1.218 21.48 1.187 21.485 C 1.171 21.487 1.157 21.488 1.148 21.489 C 1.144 21.49 1.14 21.491 1.138 21.491 L 1.133 21.491 C 0.824 21.533 0.513 21.428 0.293 21.207 C 0.073 20.987 -0.032 20.677 0.009 20.368 L 0.009 20.366 C 0.009 20.365 0.01 20.364 0.01 20.362 C 0.01 20.36 0.01 20.356 0.011 20.352 C 0.012 20.343 0.014 20.33 0.017 20.315 C 0.021 20.283 0.028 20.238 0.037 20.181 C 0.055 20.067 0.082 19.906 0.119 19.71 C 0.193 19.319 0.309 18.781 0.476 18.198 C 0.641 17.619 0.864 16.972 1.156 16.374 C 1.443 15.788 1.829 15.177 2.356 14.735 C 2.956 14.23 3.72 13.965 4.503 13.989 Z M 4.441 15.988 C 4.151 15.979 3.867 16.078 3.645 16.265 L 3.644 16.266 C 3.421 16.453 3.182 16.783 2.953 17.252 C 2.73 17.71 2.546 18.236 2.399 18.748 C 2.352 18.913 2.31 19.074 2.271 19.229 C 2.426 19.19 2.588 19.149 2.753 19.102 C 3.265 18.955 3.791 18.77 4.248 18.547 C 4.717 18.318 5.047 18.08 5.234 17.858 L 5.236 17.855 C 5.633 17.385 5.599 16.692 5.21 16.305 C 5.001 16.11 4.728 15.997 4.441 15.988 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 1.250)\"/><path d=\"M 20.506 0 C 21.056 0.004 21.5 0.451 21.5 1 C 21.5 3.916 20.651 9.08 15.057 12.831 C 15.049 12.836 15.042 12.841 15.034 12.846 C 13.715 13.68 12.314 14.38 10.855 14.935 C 10.487 15.075 10.071 14.986 9.793 14.707 L 6.793 11.707 C 6.513 11.428 6.425 11.01 6.567 10.641 C 7.124 9.198 7.824 7.814 8.658 6.511 C 9.913 4.508 11.66 2.857 13.731 1.718 C 15.806 0.577 18.138 -0.014 20.506 0 Z M 19.458 2.04 C 17.791 2.176 16.168 2.661 14.695 3.471 C 12.919 4.448 11.422 5.862 10.348 7.58 L 10.342 7.59 C 9.697 8.598 9.139 9.659 8.675 10.761 L 10.741 12.827 C 11.857 12.364 12.931 11.807 13.953 11.162 C 18.178 8.325 19.253 4.614 19.458 2.04 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 1.250)\"/><path d=\"M 5.881 5.557 C 6.525 5.502 7.179 5.55 7.747 5.63 C 8.319 5.71 8.831 5.827 9.198 5.923 C 9.383 5.971 9.533 6.015 9.64 6.047 C 9.693 6.063 9.736 6.075 9.766 6.085 C 9.78 6.09 9.792 6.094 9.801 6.097 C 9.805 6.098 9.809 6.1 9.812 6.101 C 9.813 6.101 9.814 6.101 9.814 6.102 L 9.816 6.102 L 9.817 6.102 C 10.341 6.278 10.623 6.844 10.448 7.367 C 10.273 7.891 9.706 8.173 9.183 7.998 C 9.182 7.998 9.181 7.998 9.18 7.998 C 9.175 7.997 9.168 7.994 9.158 7.991 C 9.138 7.985 9.106 7.975 9.063 7.962 C 8.978 7.936 8.852 7.899 8.694 7.858 C 8.378 7.776 7.943 7.677 7.468 7.61 C 6.988 7.543 6.494 7.511 6.049 7.549 C 5.595 7.587 5.266 7.692 5.055 7.833 C 4.62 8.125 4.209 8.843 3.896 9.705 C 3.86 9.805 3.826 9.905 3.795 10.001 L 7.5 10.001 C 8.052 10.001 8.5 10.449 8.5 11.001 C 8.5 11.553 8.052 12.001 7.5 12.001 L 2.5 12.001 C 2.204 12.001 1.922 11.869 1.732 11.642 C 1.542 11.414 1.463 11.114 1.516 10.822 L 2.5 11.001 L 1.517 10.821 L 1.517 10.816 C 1.517 10.814 1.518 10.81 1.519 10.807 C 1.52 10.799 1.523 10.788 1.525 10.774 C 1.531 10.747 1.538 10.709 1.548 10.662 C 1.568 10.567 1.597 10.434 1.638 10.271 C 1.718 9.948 1.842 9.504 2.017 9.023 C 2.341 8.129 2.929 6.848 3.944 6.169 C 4.543 5.77 5.245 5.61 5.881 5.557 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.500 1.250)\"/>"
    },
    "IconRotateCw": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 0 C 12.612 0 15.109 0.972 17.052 2.67 L 17.433 3.02 L 17.447 3.033 L 19.707 5.293 C 20.098 5.683 20.098 6.317 19.707 6.707 C 19.316 7.098 18.683 7.098 18.293 6.707 L 16.047 4.461 L 15.735 4.175 C 14.147 2.786 12.113 2 10 2 C 8.418 2 6.871 2.47 5.556 3.349 C 4.24 4.228 3.215 5.477 2.609 6.938 C 2.004 8.4 1.845 10.009 2.153 11.561 C 2.462 13.112 3.224 14.538 4.343 15.657 C 5.462 16.776 6.888 17.538 8.439 17.847 C 9.991 18.155 11.6 17.996 13.061 17.391 C 14.523 16.785 15.772 15.76 16.651 14.444 C 17.53 13.129 18 11.582 18 10 C 18 9.448 18.448 9 19 9 C 19.552 9 20 9.448 20 10 C 20 11.978 19.413 13.911 18.314 15.556 C 17.216 17.2 15.654 18.482 13.827 19.239 C 12 19.996 9.989 20.193 8.049 19.808 C 6.109 19.422 4.327 18.47 2.929 17.071 C 1.53 15.673 0.578 13.891 0.192 11.951 C -0.194 10.011 0.004 8 0.761 6.173 C 1.518 4.346 2.8 2.784 4.444 1.686 C 6.089 0.587 8.022 0 10 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 1 C 18 0.448 18.448 0 19 0 C 19.552 0 20 0.448 20 1 L 20 6 C 20 6.552 19.552 7 19 7 L 14 7 C 13.448 7 13 6.552 13 6 C 13 5.448 13.448 5 14 5 L 18 5 L 18 1 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconRss": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 17 C 9 14.878 8.158 12.843 6.657 11.343 C 5.157 9.842 3.122 9 1 9 C 0.448 9 0 8.552 0 8 C 0 7.448 0.448 7 1 7 C 3.652 7 6.196 8.053 8.071 9.929 C 9.947 11.804 11 14.348 11 17 C 11 17.552 10.552 18 10 18 C 9.448 18 9 17.552 9 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/><path d=\"M 16 17 C 16 13.022 14.419 9.207 11.606 6.394 C 8.793 3.581 4.978 2 1 2 C 0.448 2 0 1.552 0 1 C 0 0.448 0.448 0 1 0 C 5.509 0 9.832 1.791 13.021 4.979 C 16.209 8.168 18 12.491 18 17 C 18 17.552 17.552 18 17 18 C 16.448 18 16 17.552 16 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/><path d=\"M 0 16 C 0 14.895 0.895 14 2 14 C 3.105 14 4 14.895 4 16 C 4 17.105 3.105 18 2 18 C 0.895 18 0 17.105 0 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/>"
    },
    "IconScale": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10 19 L 10 1 C 10 0.448 10.448 0 11 0 C 11.552 0 12 0.448 12 1 L 12 19 C 12 19.552 11.552 20 11 20 C 10.448 20 10 19.552 10 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 2)\"/><path d=\"M 17 5 C 17 4.448 17.448 4 18 4 C 18.552 4 19 4.448 19 5 L 19 5.817 L 21.937 13.648 C 22.093 14.064 21.955 14.533 21.6 14.8 C 20.561 15.579 19.298 16 18 16 C 16.702 16 15.439 15.579 14.401 14.8 C 14.045 14.533 13.908 14.064 14.064 13.648 L 17 5.817 L 17 5 Z M 16.225 13.581 C 16.774 13.853 17.38 14 18 14 C 18.62 14 19.225 13.853 19.775 13.581 L 18 8.849 L 16.225 13.581 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 2)\"/><path d=\"M 10.643 2.066 C 10.911 1.964 11.214 1.98 11.471 2.117 C 13.788 3.353 16.374 4 19 4 L 20 4 C 20.552 4 21 4.448 21 5 C 21 5.552 20.552 6 20 6 L 19 6 C 16.222 6 13.484 5.357 11 4.124 C 8.516 5.357 5.778 6 3 6 L 2 6 C 1.448 6 1 5.552 1 5 C 1 4.448 1.448 4 2 4 L 3 4 C 5.626 4 8.212 3.353 10.529 2.117 L 10.643 2.066 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 2)\"/><path d=\"M 3 5 C 3 4.448 3.448 4 4 4 C 4.552 4 5 4.448 5 5 L 5 5.817 L 7.937 13.648 C 8.093 14.064 7.955 14.533 7.6 14.8 C 6.561 15.579 5.298 16 4 16 C 2.702 16 1.439 15.579 0.401 14.8 C 0.045 14.533 -0.092 14.064 0.064 13.648 L 3 5.817 L 3 5 Z M 2.225 13.581 C 2.774 13.853 3.38 14 4 14 C 4.62 14 5.225 13.853 5.775 13.581 L 4 8.849 L 2.225 13.581 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 2)\"/><path d=\"M 16 18 C 16.552 18 17 18.448 17 19 C 17 19.552 16.552 20 16 20 L 6 20 C 5.448 20 5 19.552 5 19 C 5 18.448 5.448 18 6 18 L 16 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.000 2)\"/>"
    },
    "IconScanBarcode": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 5 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 5 0 C 5.552 0 6 0.448 6 1 C 6 1.552 5.552 2 5 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 5 C 2 5.552 1.552 6 1 6 C 0.448 6 0 5.552 0 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 5 L 18 3 C 18 2.735 17.895 2.481 17.707 2.293 C 17.519 2.105 17.265 2 17 2 L 15 2 C 14.448 2 14 1.552 14 1 C 14 0.448 14.448 0 15 0 L 17 0 C 17.796 0 18.558 0.316 19.121 0.879 C 19.684 1.442 20 2.204 20 3 L 20 5 C 20 5.552 19.552 6 19 6 C 18.448 6 18 5.552 18 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 17 L 18 15 C 18 14.448 18.448 14 19 14 C 19.552 14 20 14.448 20 15 L 20 17 C 20 17.796 19.684 18.558 19.121 19.121 C 18.558 19.684 17.796 20 17 20 L 15 20 C 14.448 20 14 19.552 14 19 C 14 18.448 14.448 18 15 18 L 17 18 C 17.265 18 17.519 17.895 17.707 17.707 C 17.895 17.519 18 17.265 18 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0 17 L 0 15 C 0 14.448 0.448 14 1 14 C 1.552 14 2 14.448 2 15 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 5 18 C 5.552 18 6 18.448 6 19 C 6 19.552 5.552 20 5 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 5 15 L 5 5 C 5 4.448 5.448 4 6 4 C 6.552 4 7 4.448 7 5 L 7 15 C 7 15.552 6.552 16 6 16 C 5.448 16 5 15.552 5 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 9 15 L 9 5 C 9 4.448 9.448 4 10 4 C 10.552 4 11 4.448 11 5 L 11 15 C 11 15.552 10.552 16 10 16 C 9.448 16 9 15.552 9 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 14 15 L 14 5 C 14 4.448 14.448 4 15 4 C 15.552 4 16 4.448 16 5 L 16 15 C 16 15.552 15.552 16 15 16 C 14.448 16 14 15.552 14 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconScrollText": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 9 C 14.552 9 15 9.448 15 10 C 15 10.552 14.552 11 14 11 L 9 11 C 8.448 11 8 10.552 8 10 C 8 9.448 8.448 9 9 9 L 14 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 14 5 C 14.552 5 15 5.448 15 6 C 15 6.552 14.552 7 14 7 L 9 7 C 8.448 7 8 6.552 8 6 C 8 5.448 8.448 5 9 5 L 14 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 17 15 L 17 3 C 17 2.735 16.895 2.481 16.707 2.293 C 16.519 2.105 16.265 2 16 2 L 3 2 C 2.448 2 2 1.552 2 1 C 2 0.448 2.448 0 3 0 L 16 0 C 16.796 0 17.558 0.316 18.121 0.879 C 18.684 1.442 19 2.204 19 3 L 19 15 C 19 15.552 18.552 16 18 16 C 17.448 16 17 15.552 17 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 10 16 L 10 17 C 10 17.344 9.937 17.681 9.824 18 L 19 18 C 19.265 18 19.519 17.895 19.707 17.707 C 19.895 17.519 20 17.265 20 17 L 20 16 L 10 16 Z M 4 3 C 4 2.735 3.895 2.481 3.707 2.293 C 3.519 2.105 3.265 2 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 5 L 4 5 L 4 3 Z M 6 17 C 6 17.265 6.105 17.519 6.293 17.707 C 6.481 17.895 6.735 18 7 18 C 7.265 18 7.519 17.895 7.707 17.707 C 7.895 17.519 8 17.265 8 17 L 8 16 C 8 15.47 8.211 14.961 8.586 14.586 C 8.961 14.211 9.47 14 10 14 L 20 14 C 20.53 14 21.039 14.211 21.414 14.586 C 21.789 14.961 22 15.47 22 16 L 22 17 C 22 17.796 21.684 18.558 21.121 19.121 C 20.558 19.684 19.796 20 19 20 L 7 20 C 6.204 20 5.442 19.684 4.879 19.121 C 4.316 18.558 4 17.796 4 17 L 4 7 L 2 7 C 1.47 7 0.961 6.789 0.586 6.414 C 0.211 6.039 0 5.53 0 5 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 C 3.796 0 4.558 0.316 5.121 0.879 C 5.684 1.442 6 2.204 6 3 L 6 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconSearch": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13.953 13.953 C 14.343 13.562 14.977 13.562 15.367 13.953 L 19.707 18.293 C 20.097 18.683 20.097 19.316 19.707 19.707 C 19.316 20.097 18.683 20.097 18.293 19.707 L 13.953 15.367 C 13.562 14.977 13.562 14.343 13.953 13.953 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 16 9 C 16 5.134 12.866 2 9 2 C 5.134 2 2 5.134 2 9 C 2 12.866 5.134 16 9 16 C 12.866 16 16 12.866 16 9 Z M 18 9 C 18 13.971 13.971 18 9 18 C 4.029 18 0 13.971 0 9 C 0 4.029 4.029 0 9 0 C 13.971 0 18 4.029 18 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconSend": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.013 0.084 C 20.243 0.004 20.488 -0.019 20.727 0.016 L 20.832 0.036 L 20.934 0.062 C 21.138 0.123 21.325 0.227 21.486 0.366 L 21.564 0.438 L 21.636 0.515 C 21.775 0.676 21.878 0.864 21.939 1.067 L 21.966 1.171 L 21.986 1.275 C 22.021 1.514 21.997 1.758 21.917 1.987 L 21.918 1.988 L 15.418 20.988 C 15.319 21.277 15.134 21.531 14.887 21.712 C 14.64 21.893 14.344 21.994 14.038 22.002 C 13.732 22.01 13.431 21.924 13.175 21.756 C 12.92 21.587 12.721 21.344 12.607 21.06 L 9.427 13.13 L 9.385 13.038 C 9.338 12.949 9.278 12.867 9.207 12.796 C 9.111 12.7 8.997 12.625 8.872 12.575 L 0.941 9.394 C 0.657 9.28 0.415 9.082 0.247 8.827 C 0.078 8.571 -0.007 8.27 0 7.964 C 0.008 7.658 0.11 7.362 0.291 7.115 L 0.361 7.025 C 0.534 6.823 0.76 6.671 1.013 6.584 L 20.013 0.084 Z M 2.935 8.039 L 9.614 10.718 C 9.99 10.868 10.333 11.094 10.62 11.38 C 10.906 11.666 11.132 12.007 11.283 12.383 L 11.284 12.385 L 13.961 19.065 L 19.696 2.305 L 2.935 8.039 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 0.998)\"/><path d=\"M 20.147 0.442 C 20.537 0.052 21.17 0.052 21.561 0.442 C 21.951 0.833 21.951 1.466 21.561 1.856 L 10.62 12.796 C 10.23 13.186 9.597 13.186 9.207 12.796 C 8.816 12.405 8.816 11.771 9.206 11.381 L 20.147 0.442 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.001 0.998)\"/>"
    },
    "IconSendHorizontal": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.813 8.955 C 5.065 9.63 5.065 10.374 4.813 11.05 L 2.4 17.524 L 18.33 10.002 L 2.399 2.48 L 4.813 8.955 Z M 21.003 10.003 C 21.003 10.287 20.921 10.565 20.77 10.805 C 20.637 11.015 20.454 11.188 20.238 11.31 L 20.144 11.358 L 2.151 19.854 L 2.152 19.855 C 1.882 19.985 1.578 20.032 1.281 19.988 C 0.984 19.945 0.707 19.813 0.485 19.609 C 0.264 19.406 0.11 19.14 0.041 18.848 C -0.027 18.555 -0.006 18.249 0.102 17.969 L 2.939 10.352 C 3.023 10.126 3.023 9.878 2.939 9.653 L 0.101 2.038 L 0.064 1.932 C -0.011 1.681 -0.021 1.414 0.039 1.157 L 0.069 1.048 C 0.148 0.798 0.291 0.573 0.485 0.395 C 0.707 0.191 0.985 0.059 1.282 0.016 C 1.58 -0.028 1.885 0.019 2.155 0.151 L 2.154 0.152 L 20.144 8.646 L 20.238 8.695 C 20.423 8.799 20.584 8.942 20.71 9.112 L 20.77 9.2 L 20.823 9.292 C 20.941 9.51 21.003 9.754 21.003 10.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.998 1.998)\"/><path d=\"M 20.002 9.002 C 20.555 9.002 21.003 9.451 21.003 10.003 C 21.003 10.555 20.555 11.002 20.002 11.002 L 4.002 11.002 C 3.45 11.002 3.002 10.555 3.002 10.002 C 3.002 9.45 3.45 9.002 4.002 9.002 L 20.002 9.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.998 1.998)\"/>"
    },
    "IconSenior": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 5.921 3.276 L 3.013 6.171 C 2.079 7.101 2.093 8.594 3.041 9.51 L 5.993 12.363 C 6.919 13.265 6.934 14.73 6.022 15.646 L 1.447 11.222 C -0.463 9.376 -0.485 6.361 1.397 4.487 L 5.907 0 C 6.833 0.902 6.847 2.367 5.935 3.276 M 6.072 18.724 C 5.153 19.64 5.167 21.105 6.093 22 L 10.603 17.513 C 12.485 15.639 12.463 12.624 10.553 10.778 L 5.978 6.354 C 5.059 7.27 5.074 8.735 6.007 9.637 L 8.959 12.49 C 9.907 13.406 9.914 14.899 8.987 15.829 L 6.079 18.724\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 1)\"/>"
    },
    "IconSettings": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 15.939 10.982 C 15.939 10.446 16.069 9.917 16.316 9.441 C 16.564 8.966 16.922 8.556 17.361 8.248 C 17.627 8.054 17.813 7.769 17.883 7.447 C 17.953 7.122 17.9 6.782 17.733 6.494 C 17.567 6.206 17.299 5.99 16.982 5.889 C 16.666 5.787 16.322 5.807 16.019 5.944 C 15.535 6.168 15.004 6.272 14.472 6.249 C 13.936 6.226 13.413 6.074 12.948 5.806 C 12.484 5.538 12.09 5.161 11.802 4.709 C 11.513 4.257 11.337 3.741 11.29 3.207 C 11.257 2.878 11.103 2.571 10.858 2.349 C 10.612 2.124 10.29 2 9.957 2 C 9.624 2 9.302 2.124 9.056 2.349 C 8.809 2.573 8.655 2.881 8.623 3.213 C 8.62 3.246 8.615 3.279 8.608 3.312 C 8.549 3.808 8.38 4.286 8.11 4.709 C 7.822 5.161 7.429 5.538 6.964 5.806 C 6.499 6.074 5.976 6.226 5.44 6.249 C 4.904 6.272 4.37 6.167 3.884 5.94 C 3.583 5.808 3.244 5.789 2.932 5.89 C 2.615 5.991 2.348 6.207 2.182 6.495 C 2.015 6.783 1.962 7.123 2.032 7.448 C 2.102 7.773 2.291 8.06 2.561 8.254 C 2.996 8.561 3.351 8.968 3.597 9.441 C 3.844 9.917 3.974 10.446 3.974 10.982 C 3.974 11.519 3.844 12.047 3.597 12.522 C 3.351 12.996 2.994 13.402 2.559 13.71 L 2.56 13.711 C 2.289 13.905 2.101 14.192 2.03 14.517 C 1.96 14.842 2.013 15.183 2.18 15.471 C 2.346 15.759 2.614 15.975 2.931 16.076 C 3.247 16.178 3.591 16.158 3.894 16.021 C 4.378 15.796 4.908 15.692 5.441 15.715 C 5.978 15.738 6.5 15.89 6.965 16.158 C 7.43 16.426 7.824 16.802 8.112 17.255 C 8.4 17.705 8.574 18.219 8.622 18.751 C 8.654 19.083 8.809 19.391 9.056 19.615 C 9.302 19.84 9.624 19.964 9.957 19.964 C 10.29 19.964 10.612 19.84 10.858 19.615 C 11.105 19.391 11.259 19.083 11.291 18.751 C 11.339 18.219 11.514 17.706 11.802 17.256 C 12.09 16.804 12.484 16.427 12.948 16.159 C 13.413 15.891 13.936 15.738 14.472 15.715 C 15.004 15.692 15.535 15.797 16.019 16.021 L 16.134 16.066 C 16.407 16.161 16.705 16.165 16.982 16.076 C 17.299 15.975 17.567 15.759 17.733 15.471 C 17.9 15.183 17.953 14.842 17.883 14.517 C 17.813 14.192 17.624 13.905 17.354 13.711 C 16.918 13.403 16.562 12.996 16.316 12.522 C 16.069 12.047 15.939 11.519 15.939 10.982 Z M 17.939 10.982 C 17.939 11.197 17.992 11.41 18.091 11.601 C 18.165 11.744 18.265 11.871 18.384 11.979 L 18.51 12.079 L 18.518 12.085 C 19.192 12.568 19.663 13.284 19.838 14.095 C 20.013 14.905 19.88 15.753 19.465 16.471 C 19.05 17.189 18.383 17.727 17.593 17.98 C 16.803 18.234 15.948 18.184 15.192 17.841 L 15.183 17.837 C 14.988 17.746 14.773 17.703 14.559 17.713 C 14.344 17.722 14.134 17.783 13.947 17.891 C 13.761 17.998 13.603 18.15 13.487 18.331 C 13.372 18.512 13.301 18.719 13.282 18.934 L 13.282 18.94 C 13.204 19.768 12.819 20.536 12.204 21.095 C 11.589 21.654 10.788 21.964 9.957 21.964 C 9.126 21.964 8.325 21.654 7.71 21.095 C 7.095 20.536 6.711 19.768 6.632 18.94 L 6.631 18.934 C 6.612 18.719 6.542 18.513 6.426 18.331 C 6.31 18.15 6.152 17.998 5.966 17.891 C 5.779 17.783 5.57 17.722 5.354 17.713 C 5.139 17.704 4.926 17.746 4.73 17.837 L 4.721 17.841 C 3.966 18.184 3.11 18.234 2.32 17.98 C 1.531 17.727 0.863 17.189 0.448 16.471 C 0.033 15.753 -0.1 14.905 0.075 14.095 C 0.25 13.284 0.721 12.568 1.395 12.085 L 1.403 12.079 C 1.579 11.956 1.723 11.791 1.822 11.601 C 1.921 11.41 1.974 11.198 1.974 10.982 C 1.974 10.767 1.921 10.555 1.822 10.364 C 1.723 10.173 1.579 10.008 1.403 9.885 L 1.395 9.879 C 0.721 9.396 0.252 8.679 0.077 7.869 C -0.097 7.059 0.035 6.213 0.449 5.495 C 0.864 4.777 1.53 4.239 2.319 3.985 C 3.01 3.763 3.75 3.773 4.431 4.008 L 4.719 4.122 L 4.729 4.127 C 4.924 4.218 5.138 4.26 5.353 4.251 C 5.567 4.242 5.777 4.181 5.964 4.073 C 6.15 3.966 6.308 3.814 6.424 3.633 C 6.54 3.451 6.61 3.245 6.629 3.03 C 6.633 2.989 6.639 2.948 6.647 2.908 C 6.75 2.125 7.124 1.402 7.71 0.869 C 8.325 0.31 9.126 0 9.957 0 C 10.788 0 11.589 0.31 12.204 0.869 C 12.742 1.358 13.104 2.008 13.238 2.717 L 13.282 3.024 L 13.282 3.03 C 13.301 3.245 13.372 3.451 13.487 3.633 C 13.603 3.814 13.761 3.966 13.947 4.073 C 14.134 4.181 14.344 4.242 14.559 4.251 C 14.774 4.26 14.988 4.218 15.183 4.127 L 15.192 4.123 C 15.947 3.78 16.803 3.73 17.593 3.983 C 18.382 4.237 19.05 4.775 19.465 5.493 C 19.88 6.211 20.013 7.058 19.838 7.869 C 19.663 8.68 19.192 9.397 18.518 9.88 L 18.51 9.885 C 18.334 10.008 18.19 10.173 18.091 10.364 C 17.992 10.555 17.939 10.767 17.939 10.982 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.044 1.017)\"/><path d=\"M 11.956 10.983 C 11.956 9.878 11.061 8.983 9.956 8.983 C 8.852 8.983 7.956 9.878 7.956 10.983 C 7.956 12.087 8.852 12.983 9.956 12.983 C 11.061 12.983 11.956 12.087 11.956 10.983 Z M 13.956 10.983 C 13.956 13.192 12.165 14.983 9.956 14.983 C 7.747 14.983 5.956 13.192 5.956 10.983 C 5.956 8.773 7.747 6.983 9.956 6.983 C 12.165 6.983 13.956 8.773 13.956 10.983 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2.044 1.017)\"/>"
    },
    "IconShare2": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 4 C 18 2.895 17.105 2 16 2 C 14.895 2 14 2.895 14 4 C 14 5.105 14.895 6 16 6 C 17.105 6 18 5.105 18 4 Z M 20 4 C 20 6.209 18.209 8 16 8 C 13.791 8 12 6.209 12 4 C 12 1.791 13.791 0 16 0 C 18.209 0 20 1.791 20 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 6 11 C 6 9.895 5.105 9 4 9 C 2.895 9 2 9.895 2 11 C 2 12.105 2.895 13 4 13 C 5.105 13 6 12.105 6 11 Z M 8 11 C 8 13.209 6.209 15 4 15 C 1.791 15 0 13.209 0 11 C 0 8.791 1.791 7 4 7 C 6.209 7 8 8.791 8 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 18 C 18 16.895 17.105 16 16 16 C 14.895 16 14 16.895 14 18 C 14 19.105 14.895 20 16 20 C 17.105 20 18 19.105 18 18 Z M 20 18 C 20 20.209 18.209 22 16 22 C 13.791 22 12 20.209 12 18 C 12 15.791 13.791 14 16 14 C 18.209 14 20 15.791 20 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 5.726 12.006 C 6.004 11.529 6.617 11.368 7.094 11.646 L 13.923 15.626 C 14.4 15.904 14.562 16.516 14.284 16.993 C 14.006 17.471 13.393 17.632 12.916 17.354 L 6.086 13.374 C 5.609 13.096 5.448 12.483 5.726 12.006 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 12.906 4.647 C 13.383 4.368 13.995 4.529 14.274 5.006 C 14.552 5.483 14.391 6.095 13.914 6.373 L 7.094 10.354 C 6.617 10.632 6.005 10.471 5.727 9.994 C 5.448 9.517 5.609 8.905 6.086 8.626 L 12.906 4.647 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconShield": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShieldAlert": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 8 11 L 8 7 C 8 6.448 8.448 6 9 6 C 9.552 6 10 6.448 10 7 L 10 11 C 10 11.553 9.552 12 9 12 C 8.448 12 8 11.553 8 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 9.01 14 C 9.562 14 10.01 14.448 10.01 15 C 10.01 15.553 9.562 16 9.01 16 L 9 16 C 8.448 16 8 15.553 8 15 C 8 14.448 8.448 14 9 14 L 9.01 14 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShieldBan": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 0.487 3.555 C 0.849 3.138 1.481 3.093 1.898 3.455 L 16.288 15.927 C 16.705 16.289 16.75 16.92 16.389 17.337 C 16.027 17.755 15.396 17.8 14.978 17.438 L 0.588 4.966 C 0.17 4.605 0.125 3.972 0.487 3.555 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShieldCheck": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 11.293 8.293 C 11.683 7.903 12.317 7.903 12.707 8.293 C 13.098 8.684 13.098 9.317 12.707 9.707 L 8.707 13.707 C 8.317 14.098 7.683 14.098 7.293 13.707 L 5.293 11.707 C 4.902 11.317 4.902 10.684 5.293 10.293 C 5.683 9.903 6.317 9.903 6.707 10.293 L 8 11.586 L 11.293 8.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShieldQuestionMark": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 6.911 5.565 C 7.722 5.094 8.673 4.923 9.597 5.081 C 10.521 5.24 11.361 5.719 11.968 6.434 C 12.575 7.149 12.913 8.054 12.92 8.992 L 12.92 9 C 12.92 10.531 11.785 11.542 10.975 12.082 C 10.54 12.373 10.111 12.587 9.795 12.727 C 9.636 12.798 9.501 12.851 9.405 12.888 C 9.356 12.906 9.317 12.921 9.288 12.931 C 9.275 12.936 9.263 12.94 9.254 12.943 C 9.25 12.944 9.246 12.946 9.243 12.947 C 9.241 12.947 9.24 12.948 9.239 12.949 L 9.237 12.949 C 9.235 12.944 9.213 12.878 8.92 12 L 9.236 12.949 C 8.712 13.124 8.146 12.84 7.971 12.317 C 7.797 11.793 8.08 11.227 8.603 11.052 C 8.605 11.051 8.611 11.049 8.619 11.046 C 8.634 11.041 8.659 11.032 8.693 11.019 C 8.76 10.993 8.861 10.953 8.983 10.899 C 9.23 10.789 9.551 10.628 9.866 10.418 C 10.551 9.961 10.916 9.475 10.92 9.008 L 10.911 8.833 C 10.872 8.428 10.71 8.042 10.445 7.729 C 10.141 7.371 9.721 7.133 9.259 7.053 C 8.797 6.974 8.321 7.059 7.915 7.294 C 7.51 7.53 7.2 7.9 7.04 8.341 C 6.852 8.86 6.278 9.129 5.759 8.941 C 5.24 8.752 4.971 8.179 5.16 7.659 C 5.48 6.778 6.099 6.036 6.911 5.565 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 9.01 15 C 9.562 15 10.01 15.448 10.01 16 C 10.01 16.553 9.562 17 9.01 17 L 9 17 C 8.448 17 8 16.553 8 16 C 8 15.448 8.448 15 9 15 L 9.01 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShieldUser": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 9.002 13.001 C 10.431 13.002 11.825 13.439 12.998 14.255 C 14.171 15.071 15.065 16.226 15.563 17.566 C 15.755 18.083 15.49 18.659 14.973 18.851 C 14.455 19.043 13.88 18.779 13.688 18.261 C 13.332 17.304 12.693 16.479 11.855 15.897 C 11.018 15.314 10.021 15.001 9.001 15.001 C 7.981 15.001 6.984 15.313 6.147 15.896 C 5.309 16.478 4.669 17.303 4.313 18.259 C 4.121 18.777 3.545 19.04 3.027 18.848 C 2.51 18.655 2.246 18.079 2.438 17.562 C 2.936 16.223 3.832 15.068 5.005 14.253 C 6.178 13.438 7.573 13.001 9.002 13.001 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 12 10 C 12 8.344 10.657 7 9 7 C 7.343 7 6 8.344 6 10 C 6 11.657 7.343 13 9 13 C 10.657 13 12 11.657 12 10 Z M 14 10 C 14 12.762 11.761 15 9 15 C 6.239 15 4 12.762 4 10 C 4 7.239 6.239 5 9 5 C 11.761 5 14 7.239 14 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShieldX": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 5 C 13.681 5 10.971 3.663 9.11 2.04 C 9.08 2.014 9.04 2 9 2 C 8.96 2 8.92 2.015 8.89 2.041 L 8.889 2.04 C 7.039 3.652 4.32 5 2 5 L 2 12 C 2 14.236 2.771 15.861 3.986 17.106 C 5.229 18.38 6.984 19.3 8.996 19.995 C 9.003 19.998 9.011 19.999 9.019 20.002 C 11.024 19.302 12.773 18.381 14.014 17.108 C 15.229 15.861 16 14.236 16 12 L 16 5 Z M 18 12 C 18 14.764 17.021 16.889 15.446 18.505 C 13.899 20.093 11.82 21.145 9.669 21.895 L 9.661 21.897 C 9.233 22.043 8.769 22.037 8.344 21.885 C 8.338 21.883 8.332 21.881 8.326 21.879 C 8.325 21.878 8.323 21.879 8.321 21.878 C 6.172 21.133 4.1 20.085 2.556 18.504 C 0.979 16.889 0 14.764 0 12 L 0 5 C 0 4.47 0.211 3.961 0.586 3.586 C 0.961 3.211 1.47 3 2 3 C 3.676 3 5.952 1.952 7.582 0.527 L 7.591 0.521 C 7.984 0.185 8.483 0 9 0 C 9.517 0 10.016 0.185 10.409 0.521 L 10.418 0.527 C 12.057 1.961 14.323 3 16 3 C 16.53 3 17.039 3.211 17.414 3.586 C 17.789 3.961 18 4.47 18 5 L 18 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 10.793 7.793 C 11.183 7.403 11.817 7.403 12.207 7.793 C 12.598 8.184 12.598 8.817 12.207 9.207 L 7.207 14.207 C 6.817 14.598 6.183 14.598 5.793 14.207 C 5.402 13.817 5.402 13.184 5.793 12.793 L 10.793 7.793 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/><path d=\"M 5.793 7.793 C 6.183 7.403 6.817 7.403 7.207 7.793 L 12.207 12.793 C 12.598 13.184 12.598 13.817 12.207 14.207 C 11.817 14.598 11.183 14.598 10.793 14.207 L 5.793 9.207 C 5.402 8.817 5.402 8.184 5.793 7.793 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 1.000)\"/>"
    },
    "IconShoppingBag": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 5 9 C 5 8.448 5.448 8 6 8 C 6.552 8 7 8.448 7 9 C 7 9.796 7.316 10.558 7.879 11.121 C 8.442 11.684 9.204 12 10 12 C 10.796 12 11.558 11.684 12.121 11.121 C 12.684 10.558 13 9.796 13 9 C 13 8.448 13.448 8 14 8 C 14.552 8 15 8.448 15 9 C 15 10.326 14.473 11.597 13.535 12.535 C 12.597 13.473 11.326 14 10 14 C 8.674 14 7.403 13.473 6.465 12.535 C 5.527 11.597 5 10.326 5 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18.897 4.034 C 19.449 4.034 19.897 4.482 19.897 5.034 C 19.897 5.586 19.449 6.034 18.897 6.034 L 1.103 6.034 C 0.551 6.034 0.103 5.586 0.103 5.034 C 0.103 4.482 0.551 4.034 1.103 4.034 L 18.897 4.034 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 5.667 C 18 5.451 17.93 5.24 17.8 5.067 L 15.8 2.4 C 15.707 2.276 15.586 2.175 15.447 2.105 C 15.308 2.036 15.155 2 15 2 L 5 2 C 4.845 2 4.692 2.036 4.553 2.105 C 4.414 2.175 4.293 2.276 4.2 2.4 L 2.2 5.067 C 2.07 5.24 2 5.451 2 5.667 L 2 19 C 2 19.265 2.105 19.519 2.293 19.707 C 2.481 19.895 2.735 20 3 20 L 17 20 C 17.265 20 17.519 19.895 17.707 19.707 C 17.895 19.519 18 19.265 18 19 L 18 5.667 Z M 20 19 C 20 19.796 19.684 20.558 19.121 21.121 C 18.558 21.684 17.796 22 17 22 L 3 22 C 2.204 22 1.442 21.684 0.879 21.121 C 0.316 20.558 0 19.796 0 19 L 0 5.667 C 0 5.018 0.21 4.386 0.6 3.867 L 2.6 1.2 C 2.879 0.828 3.242 0.525 3.658 0.316 C 4.075 0.108 4.534 0 5 0 L 15 0 C 15.466 0 15.925 0.108 16.342 0.316 C 16.758 0.525 17.121 0.828 17.4 1.2 L 19.4 3.867 C 19.79 4.386 20 5.018 20 5.667 L 20 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconShoppingBasket": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14.11 7.006 C 14.659 7.067 15.055 7.562 14.994 8.11 L 13.994 17.11 C 13.933 17.659 13.439 18.055 12.89 17.994 C 12.341 17.933 11.945 17.439 12.006 16.89 L 13.006 7.89 C 13.067 7.341 13.561 6.945 14.11 7.006 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/><path d=\"M 13.504 0.132 C 13.983 -0.142 14.594 0.024 14.868 0.504 L 18.868 7.504 C 19.142 7.984 18.976 8.594 18.496 8.868 C 18.017 9.142 17.406 8.976 17.132 8.496 L 13.132 1.496 C 12.858 1.017 13.024 0.406 13.504 0.132 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/><path d=\"M 21 7 C 21.552 7 22 7.448 22 8 C 22 8.552 21.552 9 21 9 L 1 9 C 0.448 9 0 8.552 0 8 C 0 7.448 0.448 7 1 7 L 21 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/><path d=\"M 18.625 7.776 C 18.749 7.238 19.286 6.902 19.824 7.025 C 20.362 7.149 20.698 7.686 20.574 8.224 L 18.875 15.624 L 18.873 15.623 C 18.729 16.301 18.356 16.909 17.814 17.343 C 17.272 17.777 16.595 18.008 15.9 17.999 L 6.1 18 C 5.405 18.009 4.728 17.777 4.186 17.343 C 3.637 16.904 3.26 16.287 3.12 15.6 L 1.522 8.211 C 1.406 7.671 1.749 7.139 2.289 7.023 C 2.829 6.906 3.361 7.249 3.478 7.789 L 5.077 15.189 L 5.08 15.2 L 5.101 15.285 C 5.158 15.48 5.275 15.653 5.435 15.781 C 5.617 15.928 5.846 16.005 6.08 16 L 15.92 16 C 16.154 16.005 16.383 15.928 16.565 15.781 C 16.748 15.635 16.873 15.429 16.92 15.2 C 16.922 15.192 16.924 15.184 16.926 15.176 L 18.625 7.776 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/><path d=\"M 18.5 11.5 C 19.052 11.5 19.5 11.948 19.5 12.5 C 19.5 13.052 19.052 13.5 18.5 13.5 L 3.5 13.5 C 2.948 13.5 2.5 13.052 2.5 12.5 C 2.5 11.948 2.948 11.5 3.5 11.5 L 18.5 11.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/><path d=\"M 7.132 0.504 C 7.406 0.024 8.017 -0.142 8.496 0.132 C 8.976 0.406 9.142 1.017 8.868 1.496 L 4.868 8.496 C 4.594 8.976 3.983 9.142 3.504 8.868 C 3.024 8.594 2.858 7.984 3.132 7.504 L 7.132 0.504 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/><path d=\"M 7.89 7.006 C 8.439 6.945 8.933 7.341 8.994 7.89 L 9.994 16.89 C 10.055 17.439 9.659 17.933 9.11 17.994 C 8.561 18.055 8.067 17.659 8.006 17.11 L 7.006 8.11 C 6.945 7.562 7.341 7.067 7.89 7.006 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.000)\"/>"
    },
    "IconShoppingCart": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 4.95 19.95 C 4.95 18.845 5.845 17.95 6.95 17.95 C 8.055 17.95 8.95 18.845 8.95 19.95 C 8.95 21.055 8.055 21.95 6.95 21.95 C 5.845 21.95 4.95 21.055 4.95 19.95 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.050 1.050)\"/><path d=\"M 15.95 19.95 C 15.95 18.845 16.845 17.95 17.95 17.95 C 19.055 17.95 19.95 18.845 19.95 19.95 C 19.95 21.055 19.055 21.95 17.95 21.95 C 16.845 21.95 15.95 21.055 15.95 19.95 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.050 1.050)\"/><path d=\"M 3 0 C 3.472 0 3.879 0.33 3.978 0.791 L 4.879 5 L 21.04 5 C 21.343 5 21.631 5.137 21.82 5.374 C 22.01 5.611 22.082 5.921 22.017 6.217 L 20.366 13.646 L 20.365 13.646 C 20.218 14.312 19.85 14.909 19.318 15.337 C 18.787 15.765 18.124 15.999 17.441 16 L 7.66 16 C 6.97 16.01 6.298 15.783 5.756 15.354 C 5.208 14.922 4.829 14.312 4.683 13.63 L 3.099 6.237 C 3.094 6.216 3.089 6.195 3.085 6.174 L 2.191 2 L 1 2 C 0.448 2 0 1.552 0 1 C 0 0.448 0.448 0 1 0 L 3 0 Z M 6.638 13.21 C 6.686 13.437 6.814 13.641 6.996 13.785 C 7.179 13.929 7.405 14.005 7.638 14 L 17.438 14 C 17.666 14 17.886 13.922 18.063 13.779 C 18.241 13.637 18.364 13.437 18.413 13.215 L 18.414 13.213 L 19.793 7 L 5.308 7 L 6.638 13.21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.050 1.050)\"/>"
    },
    "IconSmartphone": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 3 C 14 2.448 13.552 2 13 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 19 C 2 19.552 2.448 20 3 20 L 13 20 C 13.552 20 14 19.552 14 19 L 14 3 Z M 16 19 C 16 20.657 14.657 22 13 22 L 3 22 C 1.343 22 0 20.657 0 19 L 0 3 C 0 1.343 1.343 0 3 0 L 13 0 C 14.657 0 16 1.343 16 3 L 16 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/><path d=\"M 8.01 16 C 8.562 16 9.01 16.448 9.01 17 C 9.01 17.552 8.562 18 8.01 18 L 8 18 C 7.448 18 7 17.552 7 17 C 7 16.448 7.448 16 8 16 L 8.01 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 1)\"/>"
    },
    "IconSmartphoneNfc": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 2 3.9 L 2 13.9 L 7 13.9 L 7 3.9 L 2 3.9 Z M 9 13.9 C 9 15.005 8.105 15.9 7 15.9 L 2 15.9 C 0.895 15.9 0 15.005 0 13.9 L 0 3.9 C 0 2.796 0.895 1.9 2 1.9 L 7 1.9 C 8.105 1.9 9 2.796 9 3.9 L 9 13.9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.100)\"/><path d=\"M 11.976 8.9 C 11.976 7.783 11.684 6.686 11.131 5.716 C 10.858 5.236 11.025 4.625 11.505 4.351 C 11.985 4.078 12.596 4.246 12.869 4.725 C 13.594 5.997 13.976 7.436 13.976 8.9 C 13.976 10.364 13.594 11.804 12.869 13.076 C 12.596 13.556 11.985 13.722 11.505 13.449 C 11.025 13.175 10.857 12.564 11.131 12.085 C 11.684 11.114 11.976 10.017 11.976 8.9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.100)\"/><path d=\"M 15.984 8.9 C 15.984 7.044 15.504 5.219 14.59 3.603 C 14.318 3.122 14.487 2.512 14.968 2.24 C 15.449 1.968 16.058 2.138 16.33 2.618 C 17.414 4.535 17.984 6.699 17.984 8.9 C 17.984 11.102 17.414 13.266 16.33 15.183 C 16.058 15.663 15.448 15.832 14.968 15.561 C 14.487 15.289 14.318 14.679 14.59 14.198 C 15.504 12.582 15.984 10.757 15.984 8.9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.100)\"/><path d=\"M 18.413 0.132 C 18.892 -0.142 19.504 0.024 19.778 0.503 C 21.242 3.059 22.013 5.953 22.014 8.899 C 22.016 11.844 21.249 14.739 19.788 17.296 C 19.514 17.776 18.903 17.942 18.424 17.668 C 17.944 17.394 17.778 16.784 18.052 16.304 C 19.34 14.049 20.016 11.497 20.014 8.9 C 20.013 6.303 19.333 3.751 18.042 1.497 C 17.767 1.018 17.934 0.407 18.413 0.132 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 3.100)\"/>"
    },
    "IconSmile": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20 11 C 20 6.029 15.971 2 11 2 C 6.029 2 2 6.029 2 11 C 2 15.971 6.029 20 11 20 C 15.971 20 20 15.971 20 11 Z M 22 11 C 22 17.075 17.075 22 11 22 C 4.925 22 0 17.075 0 11 C 0 4.925 4.925 0 11 0 C 17.075 0 22 4.925 22 11 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14.201 12.397 L 14.2 12.4 C 14.532 11.959 15.158 11.869 15.6 12.2 C 16.041 12.532 16.131 13.158 15.8 13.6 L 15 13 C 15.784 13.588 15.8 13.599 15.8 13.6 L 15.798 13.603 C 15.797 13.604 15.796 13.605 15.795 13.606 C 15.793 13.609 15.791 13.613 15.788 13.616 C 15.783 13.623 15.775 13.633 15.767 13.644 C 15.749 13.665 15.726 13.694 15.696 13.729 C 15.638 13.798 15.555 13.894 15.448 14.005 C 15.236 14.226 14.926 14.517 14.525 14.809 C 13.727 15.389 12.525 16 11 16 C 9.475 16 8.273 15.389 7.475 14.809 C 7.074 14.517 6.764 14.226 6.552 14.005 C 6.445 13.894 6.362 13.798 6.304 13.729 C 6.274 13.694 6.251 13.665 6.233 13.644 C 6.225 13.633 6.217 13.623 6.212 13.616 C 6.209 13.613 6.207 13.609 6.205 13.606 C 6.204 13.605 6.203 13.604 6.202 13.603 L 6.2 13.601 C 6.2 13.6 6.216 13.588 7 13 L 6.2 13.601 C 5.869 13.159 5.959 12.532 6.4 12.2 C 6.842 11.869 7.467 11.959 7.799 12.4 L 7.8 12.399 L 7.799 12.397 C 7.8 12.398 7.8 12.4 7.802 12.401 C 7.808 12.409 7.818 12.424 7.835 12.443 C 7.868 12.483 7.922 12.544 7.995 12.62 C 8.142 12.774 8.364 12.983 8.65 13.191 C 9.227 13.611 10.026 14 11 14 C 11.974 14 12.773 13.611 13.35 13.191 C 13.636 12.983 13.858 12.774 14.005 12.62 C 14.078 12.544 14.132 12.483 14.165 12.443 C 14.182 12.424 14.192 12.409 14.198 12.401 L 14.201 12.397 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 8.01 7 C 8.562 7 9.01 7.448 9.01 8 C 9.01 8.552 8.562 9 8.01 9 L 8 9 C 7.448 9 7 8.552 7 8 C 7 7.448 7.448 7 8 7 L 8.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 14.01 7 C 14.562 7 15.01 7.448 15.01 8 C 15.01 8.552 14.562 9 14.01 9 L 14 9 C 13.448 9 13 8.552 13 8 C 13 7.448 13.448 7 14 7 L 14.01 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconSparkles": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.003 11.002 L 14.444 9.951 C 13.852 9.839 13.306 9.55 12.88 9.124 C 12.454 8.698 12.166 8.153 12.054 7.561 L 11.003 2.002 L 9.951 7.561 C 9.839 8.153 9.55 8.698 9.124 9.124 C 8.697 9.551 8.152 9.838 7.56 9.95 L 2.002 11.002 L 7.561 12.054 C 8.153 12.166 8.698 12.454 9.124 12.88 C 9.55 13.306 9.839 13.852 9.951 14.444 L 11.002 20.003 L 12.054 14.444 C 12.166 13.852 12.453 13.306 12.88 12.88 C 13.306 12.453 13.852 12.166 14.444 12.054 L 20.003 11.002 Z M 22.005 11.002 C 22.005 11.469 21.841 11.921 21.543 12.28 C 21.245 12.639 20.831 12.883 20.372 12.969 L 20.371 12.968 L 14.816 14.019 C 14.619 14.056 14.437 14.153 14.295 14.295 C 14.153 14.437 14.056 14.619 14.019 14.816 L 12.968 20.371 C 12.882 20.83 12.639 21.245 12.28 21.543 C 11.921 21.841 11.469 22.005 11.002 22.005 C 10.535 22.005 10.084 21.841 9.725 21.543 C 9.366 21.245 9.122 20.831 9.036 20.372 L 7.985 14.816 C 7.948 14.619 7.852 14.437 7.71 14.295 C 7.568 14.153 7.386 14.056 7.188 14.019 L 1.633 12.968 C 1.174 12.882 0.759 12.639 0.461 12.28 C 0.163 11.921 0 11.469 0 11.002 C 0 10.535 0.163 10.084 0.461 9.725 C 0.722 9.41 1.072 9.185 1.463 9.076 L 1.633 9.036 L 7.188 7.985 C 7.386 7.948 7.568 7.852 7.71 7.71 C 7.852 7.568 7.948 7.386 7.985 7.188 L 9.036 1.633 L 9.076 1.463 C 9.185 1.072 9.41 0.722 9.725 0.461 C 10.084 0.163 10.535 0 11.002 0 C 11.469 0 11.921 0.163 12.28 0.461 C 12.639 0.759 12.883 1.174 12.969 1.633 L 14.019 7.188 C 14.056 7.386 14.153 7.568 14.295 7.71 C 14.437 7.852 14.619 7.948 14.816 7.985 L 20.371 9.036 C 20.83 9.122 21.245 9.366 21.543 9.725 C 21.841 10.084 22.005 10.535 22.005 11.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 0.998)\"/><path d=\"M 18.002 5.002 L 18.002 1.002 C 18.002 0.45 18.45 0.002 19.002 0.002 C 19.555 0.002 20.002 0.45 20.002 1.002 L 20.002 5.002 C 20.002 5.555 19.555 6.002 19.002 6.002 C 18.45 6.002 18.002 5.555 18.002 5.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 0.998)\"/><path d=\"M 21.002 2.002 C 21.555 2.002 22.002 2.45 22.002 3.002 C 22.002 3.555 21.555 4.002 21.002 4.002 L 17.002 4.002 C 16.45 4.002 16.002 3.555 16.002 3.002 C 16.002 2.45 16.45 2.002 17.002 2.002 L 21.002 2.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 0.998)\"/><path d=\"M 4.002 19.002 C 4.002 18.45 3.555 18.002 3.002 18.002 C 2.45 18.002 2.002 18.45 2.002 19.002 C 2.002 19.555 2.45 20.002 3.002 20.002 C 3.555 20.002 4.002 19.555 4.002 19.002 Z M 6.002 19.002 C 6.002 20.659 4.659 22.002 3.002 22.002 C 1.346 22.002 0.002 20.659 0.002 19.002 C 0.002 17.346 1.346 16.002 3.002 16.002 C 4.659 16.002 6.002 17.346 6.002 19.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 0.998)\"/>"
    },
    "IconSquare": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconSquareArrowRightExit": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 19 9 C 19.552 9 20 9.448 20 10 C 20 10.552 19.552 11 19 11 L 8 11 C 7.448 11 7 10.552 7 10 C 7 9.448 7.448 9 8 9 L 19 9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 14.293 5.293 C 14.683 4.902 15.317 4.902 15.707 5.293 L 19.707 9.293 C 20.098 9.683 20.098 10.317 19.707 10.707 L 15.707 14.707 C 15.317 15.098 14.683 15.098 14.293 14.707 C 13.902 14.317 13.902 13.683 14.293 13.293 L 17.586 10 L 14.293 6.707 C 13.902 6.317 13.902 5.683 14.293 5.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 4.344 L 18 3 C 18 2.735 17.895 2.481 17.707 2.293 C 17.519 2.105 17.265 2 17 2 L 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 17 18 C 17.265 18 17.519 17.895 17.707 17.707 C 17.895 17.519 18 17.265 18 17 L 18 15.656 C 18 15.104 18.448 14.656 19 14.656 C 19.552 14.656 20 15.104 20 15.656 L 20 17 C 20 17.796 19.684 18.558 19.121 19.121 C 18.558 19.684 17.796 20 17 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 L 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 17 0 C 17.796 0 18.558 0.316 19.121 0.879 C 19.684 1.442 20 2.204 20 3 L 20 4.344 C 20 4.896 19.552 5.344 19 5.344 C 18.448 5.344 18 4.896 18 4.344 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconSquarePen": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 17.996 L 0 3.996 C 0 3.201 0.316 2.438 0.879 1.875 C 1.442 1.313 2.204 0.996 3 0.996 L 10 0.996 C 10.552 0.996 11 1.444 11 1.996 C 11 2.549 10.552 2.996 10 2.996 L 3 2.996 C 2.735 2.996 2.481 3.102 2.293 3.289 C 2.105 3.477 2 3.731 2 3.996 L 2 17.996 C 2 18.262 2.105 18.516 2.293 18.703 C 2.481 18.891 2.735 18.996 3 18.996 L 17 18.996 C 17.265 18.996 17.519 18.891 17.707 18.703 C 17.895 18.516 18 18.262 18 17.996 L 18 10.996 C 18 10.444 18.448 9.996 19 9.996 C 19.552 9.996 20 10.444 20 10.996 L 20 17.996 C 20 18.792 19.684 19.555 19.121 20.117 C 18.558 20.68 17.796 20.996 17 20.996 L 3 20.996 C 2.204 20.996 1.442 20.68 0.879 20.117 C 0.316 19.555 0 18.792 0 17.996 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.004)\"/><path d=\"M 18.996 3.121 C 18.996 2.824 18.878 2.538 18.668 2.328 C 18.458 2.118 18.172 2 17.875 2 C 17.578 2 17.292 2.118 17.082 2.328 L 8.069 11.343 C 7.951 11.461 7.863 11.608 7.815 11.769 L 7.231 13.764 L 9.228 13.181 L 9.347 13.138 C 9.461 13.088 9.566 13.017 9.655 12.928 L 18.668 3.914 L 18.742 3.832 C 18.906 3.632 18.996 3.381 18.996 3.121 Z M 20.996 3.121 C 20.996 3.949 20.667 4.743 20.082 5.328 L 11.069 14.343 C 10.713 14.699 10.272 14.958 9.789 15.1 L 9.79 15.101 L 6.917 15.94 C 6.659 16.016 6.384 16.02 6.124 15.953 C 5.863 15.886 5.626 15.751 5.435 15.561 C 5.245 15.371 5.11 15.133 5.043 14.873 C 4.976 14.613 4.98 14.338 5.056 14.08 L 5.896 11.207 C 6.02 10.784 6.236 10.393 6.526 10.064 L 6.655 9.928 L 15.668 0.914 L 15.78 0.808 C 16.353 0.289 17.099 0 17.875 0 C 18.703 0 19.497 0.329 20.082 0.914 C 20.667 1.499 20.996 2.293 20.996 3.121 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1.004)\"/>"
    },
    "IconSquarePlay": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 13 9.999 L 8.003 7.002 L 8 7 L 8 13 L 8.003 12.998 L 13 10.001 L 13.002 10 L 13 9.999 Z M 15.002 10 C 15.002 10.346 14.912 10.687 14.741 10.988 C 14.57 11.289 14.324 11.539 14.027 11.716 L 14.028 11.717 L 9.031 14.714 L 9.03 14.713 C 8.727 14.895 8.381 14.995 8.027 15 C 7.672 15.005 7.322 14.915 7.014 14.74 C 6.705 14.565 6.448 14.31 6.27 14.003 C 6.092 13.696 5.999 13.347 6 12.992 L 6 7.003 C 5.999 6.649 6.093 6.301 6.271 5.995 C 6.449 5.688 6.706 5.435 7.015 5.26 C 7.323 5.085 7.673 4.995 8.028 5 C 8.382 5.005 8.727 5.105 9.03 5.287 L 9.031 5.286 L 14.026 8.282 L 14.135 8.352 C 14.384 8.523 14.591 8.748 14.741 9.012 C 14.912 9.313 15.002 9.654 15.002 10 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconStar": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.214 0.015 C 11.424 0.044 11.627 0.118 11.809 0.23 C 11.99 0.343 12.146 0.492 12.266 0.668 L 12.373 0.852 L 14.684 5.531 C 14.764 5.694 14.883 5.835 15.029 5.941 C 15.176 6.048 15.348 6.118 15.527 6.145 L 20.692 6.9 C 20.904 6.931 21.105 7.006 21.285 7.119 L 21.458 7.244 L 21.61 7.393 C 21.705 7.498 21.784 7.617 21.847 7.744 L 21.927 7.941 L 21.978 8.148 C 22.015 8.358 22.008 8.573 21.957 8.781 C 21.889 9.058 21.744 9.311 21.54 9.51 L 21.539 9.511 L 17.804 13.148 C 17.674 13.275 17.576 13.432 17.519 13.604 C 17.463 13.777 17.45 13.962 17.48 14.141 L 18.361 19.276 L 18.384 19.489 C 18.391 19.703 18.354 19.916 18.273 20.115 C 18.166 20.381 17.986 20.612 17.754 20.78 C 17.522 20.949 17.247 21.048 16.961 21.068 C 16.675 21.088 16.389 21.027 16.136 20.893 L 11.522 18.467 C 11.362 18.383 11.182 18.339 11.001 18.339 C 10.82 18.339 10.641 18.383 10.48 18.467 L 5.864 20.893 L 5.865 20.894 C 5.612 21.027 5.326 21.088 5.041 21.067 C 4.756 21.047 4.481 20.948 4.25 20.779 C 4.018 20.611 3.839 20.381 3.731 20.115 C 3.651 19.916 3.614 19.702 3.621 19.489 L 3.643 19.277 L 4.523 14.142 C 4.554 13.962 4.541 13.778 4.484 13.605 C 4.442 13.476 4.377 13.355 4.292 13.249 L 4.2 13.148 L 0.464 9.512 L 0.465 9.511 C 0.26 9.312 0.115 9.061 0.046 8.784 C -0.024 8.506 -0.014 8.214 0.074 7.941 L 0.154 7.743 C 0.248 7.551 0.381 7.381 0.546 7.242 C 0.765 7.058 1.032 6.939 1.315 6.898 L 6.477 6.145 L 6.609 6.116 C 6.74 6.081 6.864 6.022 6.975 5.941 C 7.122 5.835 7.241 5.694 7.321 5.531 L 9.63 0.853 L 9.631 0.852 C 9.757 0.596 9.952 0.381 10.194 0.23 C 10.437 0.08 10.717 0 11.002 0 L 11.214 0.015 Z M 16.392 19.624 L 16.392 19.619 L 16.39 19.611 L 16.392 19.624 Z M 17.071 19.125 L 17.076 19.127 C 17.074 19.126 17.072 19.124 17.069 19.123 L 17.071 19.125 Z M 4.93 19.126 L 4.933 19.125 L 4.935 19.123 C 4.934 19.124 4.932 19.125 4.93 19.126 Z M 9.114 6.416 C 8.89 6.869 8.559 7.262 8.15 7.56 C 7.741 7.857 7.266 8.05 6.766 8.123 L 2.539 8.74 L 5.596 11.716 C 5.958 12.069 6.23 12.505 6.387 12.986 C 6.543 13.468 6.58 13.98 6.494 14.479 L 5.773 18.683 L 9.55 16.697 C 9.997 16.462 10.495 16.339 11.001 16.339 C 11.507 16.339 12.005 16.461 12.453 16.696 L 16.23 18.683 L 15.509 14.479 C 15.424 13.981 15.462 13.468 15.618 12.986 C 15.775 12.505 16.046 12.069 16.408 11.716 L 19.462 8.741 L 15.237 8.123 C 14.738 8.05 14.262 7.857 13.853 7.56 C 13.445 7.262 13.114 6.87 12.891 6.417 L 11.001 2.592 L 9.114 6.416 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.999 1.464)\"/>"
    },
    "IconStarFilled": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.214 0.015 C 11.424 0.044 11.627 0.118 11.809 0.23 C 11.99 0.343 12.146 0.492 12.266 0.668 L 12.373 0.852 L 14.684 5.531 C 14.764 5.694 14.883 5.835 15.029 5.941 C 15.176 6.048 15.347 6.118 15.527 6.145 L 20.692 6.9 C 20.904 6.931 21.105 7.006 21.285 7.119 L 21.458 7.244 L 21.61 7.393 C 21.705 7.498 21.784 7.617 21.847 7.744 L 21.927 7.941 L 21.978 8.148 C 22.015 8.358 22.008 8.574 21.957 8.781 C 21.889 9.058 21.744 9.311 21.54 9.51 L 21.539 9.511 L 17.804 13.148 C 17.674 13.275 17.576 13.432 17.519 13.604 C 17.463 13.777 17.45 13.962 17.48 14.141 L 18.361 19.276 L 18.384 19.489 C 18.391 19.702 18.354 19.916 18.273 20.115 C 18.166 20.381 17.986 20.612 17.754 20.78 C 17.522 20.949 17.247 21.048 16.961 21.068 C 16.675 21.088 16.389 21.027 16.136 20.893 L 11.522 18.467 C 11.362 18.383 11.182 18.339 11.001 18.339 C 10.82 18.339 10.641 18.383 10.48 18.467 L 5.864 20.893 L 5.865 20.894 C 5.612 21.027 5.326 21.088 5.041 21.067 C 4.756 21.047 4.481 20.948 4.25 20.779 C 4.018 20.611 3.839 20.381 3.731 20.115 C 3.651 19.916 3.614 19.702 3.621 19.489 L 3.643 19.277 L 4.523 14.142 C 4.554 13.962 4.54 13.778 4.484 13.605 C 4.442 13.476 4.377 13.355 4.292 13.249 L 4.2 13.148 L 0.464 9.512 L 0.465 9.511 C 0.26 9.312 0.115 9.061 0.046 8.784 C -0.024 8.506 -0.014 8.214 0.074 7.941 L 0.154 7.743 C 0.248 7.551 0.381 7.38 0.546 7.242 C 0.765 7.058 1.032 6.939 1.315 6.898 L 6.476 6.145 L 6.609 6.116 C 6.74 6.081 6.864 6.022 6.975 5.941 C 7.121 5.835 7.241 5.694 7.321 5.531 L 9.63 0.853 L 9.631 0.852 C 9.757 0.596 9.952 0.381 10.194 0.23 C 10.437 0.08 10.717 0 11.002 0 L 11.214 0.015 Z M 17.071 19.125 L 17.076 19.127 C 17.074 19.126 17.072 19.124 17.069 19.123 L 17.071 19.125 Z\" fill=\"currentColor\" fill-rule=\"evenodd\" transform=\"matrix(1 0 0 1 0.999 1.464)\"/>"
    },
    "IconStarHalf": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.103 0.005 C 11.608 0.056 12.002 0.482 12.002 1 C 12.002 1.441 11.716 1.813 11.319 1.946 L 9.114 6.417 C 8.89 6.871 8.56 7.263 8.15 7.561 C 7.741 7.858 7.265 8.051 6.765 8.124 L 6.764 8.123 L 2.54 8.741 L 5.595 11.715 C 5.958 12.068 6.23 12.505 6.387 12.986 C 6.543 13.468 6.58 13.981 6.494 14.48 L 5.773 18.683 L 9.547 16.698 L 9.718 16.614 C 10.121 16.432 10.56 16.337 11.004 16.338 C 11.556 16.339 12.003 16.788 12.002 17.34 C 12.001 17.892 11.552 18.339 11 18.338 C 10.82 18.338 10.642 18.382 10.482 18.466 L 10.48 18.467 L 5.863 20.896 L 5.862 20.895 C 5.61 21.027 5.326 21.088 5.041 21.067 C 4.756 21.047 4.481 20.948 4.25 20.779 C 4.018 20.611 3.839 20.381 3.731 20.115 C 3.651 19.916 3.614 19.703 3.621 19.49 L 3.643 19.277 L 4.523 14.142 L 4.538 14.007 C 4.545 13.871 4.527 13.735 4.484 13.605 C 4.428 13.433 4.331 13.275 4.2 13.148 L 0.464 9.512 L 0.465 9.511 C 0.26 9.312 0.115 9.061 0.046 8.784 C -0.024 8.506 -0.014 8.214 0.074 7.941 L 0.154 7.743 C 0.248 7.551 0.381 7.38 0.546 7.242 C 0.765 7.058 1.032 6.939 1.315 6.898 L 6.477 6.145 C 6.656 6.118 6.828 6.049 6.975 5.942 C 7.122 5.836 7.241 5.694 7.321 5.531 L 9.63 0.853 L 9.631 0.852 C 9.757 0.596 9.952 0.381 10.194 0.23 C 10.437 0.08 10.717 0 11.002 0 L 11.103 0.005 Z M 4.93 19.126 L 4.933 19.125 L 4.936 19.123 C 4.934 19.124 4.932 19.125 4.93 19.126 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 1.464)\"/>"
    },
    "IconStarOff": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.214 0.015 C 11.424 0.044 11.627 0.118 11.809 0.23 C 11.99 0.343 12.146 0.492 12.266 0.668 L 12.373 0.852 L 14.684 5.531 L 14.751 5.649 C 14.825 5.763 14.919 5.862 15.029 5.942 C 15.176 6.049 15.347 6.118 15.526 6.145 L 20.692 6.9 C 20.975 6.941 21.239 7.06 21.457 7.244 C 21.621 7.382 21.754 7.553 21.847 7.744 L 21.927 7.941 L 21.979 8.148 C 22.015 8.358 22.008 8.574 21.957 8.781 C 21.889 9.058 21.744 9.311 21.54 9.51 L 21.539 9.511 L 18.303 12.662 C 17.907 13.047 17.274 13.039 16.889 12.644 C 16.503 12.248 16.512 11.615 16.907 11.23 L 19.462 8.741 L 15.237 8.123 C 14.737 8.05 14.262 7.857 13.853 7.56 C 13.444 7.262 13.113 6.869 12.89 6.416 L 11.001 2.592 L 10.242 4.131 C 9.998 4.626 9.398 4.829 8.903 4.585 C 8.408 4.341 8.205 3.74 8.449 3.245 L 9.63 0.853 L 9.631 0.852 C 9.757 0.596 9.952 0.381 10.194 0.23 C 10.437 0.08 10.717 0 11.002 0 L 11.214 0.015 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 1.000)\"/><path d=\"M 6.756 6.071 C 7.288 5.925 7.839 6.237 7.985 6.769 C 8.132 7.302 7.818 7.852 7.286 7.999 C 7.137 8.04 6.987 8.077 6.836 8.11 C 6.813 8.115 6.789 8.12 6.766 8.124 L 2.539 8.741 L 5.596 11.716 C 5.959 12.069 6.23 12.505 6.387 12.987 C 6.524 13.409 6.569 13.854 6.52 14.293 L 6.494 14.48 L 5.773 18.682 L 9.55 16.697 L 9.72 16.614 C 10.122 16.433 10.558 16.339 11.001 16.339 C 11.444 16.339 11.881 16.433 12.283 16.614 L 12.453 16.697 L 16.23 18.682 L 15.961 17.114 C 15.868 16.57 16.233 16.053 16.777 15.96 C 17.322 15.866 17.839 16.232 17.933 16.776 L 18.361 19.276 L 18.384 19.489 C 18.391 19.702 18.354 19.916 18.273 20.115 C 18.166 20.381 17.986 20.611 17.754 20.78 C 17.522 20.949 17.247 21.048 16.961 21.068 C 16.676 21.088 16.393 21.027 16.141 20.894 L 11.522 18.467 C 11.362 18.382 11.182 18.339 11.001 18.339 C 10.819 18.339 10.641 18.383 10.48 18.468 L 10.479 18.467 L 5.863 20.895 L 5.862 20.894 C 5.61 21.027 5.326 21.088 5.041 21.068 C 4.756 21.048 4.481 20.947 4.25 20.779 C 4.018 20.611 3.839 20.38 3.731 20.115 C 3.624 19.85 3.593 19.559 3.643 19.277 L 4.523 14.142 C 4.554 13.963 4.541 13.778 4.484 13.605 C 4.428 13.432 4.331 13.275 4.2 13.148 L 0.464 9.511 L 0.465 9.511 C 0.26 9.312 0.115 9.061 0.046 8.784 C -0.024 8.506 -0.014 8.214 0.074 7.941 L 0.154 7.743 C 0.248 7.551 0.381 7.38 0.546 7.242 C 0.764 7.059 1.029 6.941 1.311 6.9 L 6.428 6.152 C 6.538 6.128 6.647 6.101 6.756 6.071 Z M 16.392 19.624 L 16.392 19.619 L 16.39 19.611 C 16.39 19.615 16.391 19.62 16.392 19.624 Z M 4.93 19.126 L 4.933 19.125 L 4.936 19.123 C 4.934 19.124 4.932 19.125 4.93 19.126 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 1.000)\"/><path d=\"M 0.295 0.293 C 0.685 -0.098 1.318 -0.098 1.709 0.293 L 21.709 20.293 C 22.099 20.683 22.099 21.316 21.709 21.707 C 21.318 22.097 20.685 22.097 20.295 21.707 L 0.295 1.707 C -0.096 1.316 -0.096 0.683 0.295 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.998 1.000)\"/>"
    },
    "IconStore": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13.001 20 L 13.001 15 L 9.001 15 L 9.001 20 C 9.001 20.552 8.553 21 8.001 21 C 7.449 21 7.001 20.552 7.001 20 L 7.001 15 C 7.001 14.47 7.212 13.961 7.587 13.586 C 7.962 13.211 8.471 13 9.001 13 L 13.001 13 C 13.531 13 14.04 13.211 14.415 13.586 C 14.79 13.961 15.001 14.47 15.001 15 L 15.001 20 C 15.001 20.552 14.553 21 14.001 21 C 13.449 21 13.001 20.552 13.001 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.999 1)\"/><path d=\"M 16.001 0 C 16.489 0 16.97 0.12 17.402 0.348 C 17.834 0.576 18.205 0.906 18.48 1.31 L 21.366 5.489 C 21.867 6.2 22.085 7.073 21.978 7.936 C 21.87 8.799 21.446 9.591 20.786 10.158 C 20.127 10.725 19.28 11.026 18.41 11.003 C 17.547 10.98 16.723 10.638 16.097 10.044 C 16.092 10.04 16.087 10.036 16.083 10.032 C 16.061 10.011 16.031 9.999 16 9.999 C 15.969 9.999 15.939 10.011 15.917 10.032 L 15.916 10.033 C 15.265 10.654 14.4 11.001 13.5 11.001 C 12.601 11.001 11.736 10.654 11.085 10.033 C 11.063 10.012 11.032 10 11.001 10 C 10.97 10 10.94 10.012 10.918 10.033 C 10.267 10.654 9.401 11.001 8.501 11.001 C 7.601 11.001 6.736 10.654 6.085 10.033 L 6.083 10.032 C 6.061 10.011 6.031 9.999 6 9.999 C 5.969 9.999 5.939 10.011 5.917 10.032 L 5.916 10.033 C 5.287 10.633 4.458 10.978 3.589 11 C 2.72 11.022 1.874 10.72 1.216 10.153 C 0.557 9.586 0.133 8.793 0.026 7.931 C -0.08 7.071 0.137 6.203 0.634 5.494 L 3.522 1.31 C 3.797 0.907 4.165 0.578 4.596 0.35 C 5.029 0.12 5.511 0 6.001 0 L 16.001 0 Z M 6.001 2 C 5.838 2 5.677 2.04 5.532 2.116 C 5.388 2.193 5.265 2.304 5.173 2.439 L 5.168 2.446 L 2.279 6.63 L 2.273 6.638 C 2.059 6.942 1.966 7.316 2.012 7.686 C 2.057 8.055 2.238 8.395 2.521 8.638 C 2.803 8.881 3.166 9.01 3.538 9.001 C 3.91 8.992 4.266 8.844 4.535 8.587 C 4.93 8.21 5.454 7.999 6 7.999 C 6.546 7.999 7.072 8.21 7.467 8.588 C 7.746 8.854 8.116 9.001 8.501 9.001 C 8.886 9.001 9.257 8.853 9.536 8.587 L 9.689 8.454 C 10.062 8.161 10.523 8 11.001 8 C 11.546 8 12.071 8.21 12.465 8.586 C 12.744 8.852 13.115 9.001 13.5 9.001 C 13.886 9.001 14.257 8.852 14.536 8.586 C 14.93 8.209 15.455 7.999 16 7.999 C 16.508 7.999 16.996 8.183 17.38 8.513 C 17.41 8.536 17.439 8.56 17.467 8.587 C 17.736 8.845 18.091 8.993 18.464 9.003 C 18.836 9.013 19.2 8.885 19.482 8.642 C 19.765 8.399 19.947 8.059 19.993 7.689 C 20.039 7.32 19.946 6.945 19.731 6.641 L 19.726 6.633 L 16.831 2.441 L 16.828 2.437 C 16.736 2.302 16.613 2.192 16.469 2.116 C 16.361 2.059 16.244 2.023 16.123 2.008 L 16.001 2 L 6.001 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.999 1)\"/><path d=\"M 2.001 18 L 2.001 9.95 C 2.001 9.398 2.449 8.95 3.001 8.95 C 3.553 8.95 4.001 9.398 4.001 9.95 L 4.001 18 C 4.001 18.265 4.106 18.519 4.294 18.707 C 4.481 18.894 4.736 19 5.001 19 L 17.001 19 C 17.266 19 17.52 18.894 17.708 18.707 C 17.895 18.519 18.001 18.265 18.001 18 L 18.001 9.95 C 18.001 9.398 18.449 8.95 19.001 8.95 C 19.553 8.95 20.001 9.398 20.001 9.95 L 20.001 18 C 20.001 18.795 19.685 19.558 19.122 20.121 C 18.559 20.684 17.797 21 17.001 21 L 5.001 21 C 4.205 21 3.442 20.684 2.88 20.121 C 2.317 19.558 2.001 18.795 2.001 18 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.999 1)\"/>"
    },
    "IconStrikethrough": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13 0 C 13.552 0 14 0.448 14 1 C 14 1.552 13.552 2 13 2 L 5.999 2 C 5.679 2 5.364 2.077 5.079 2.224 C 4.795 2.371 4.55 2.584 4.366 2.845 C 4.181 3.106 4.061 3.408 4.017 3.725 C 3.973 4.042 4.006 4.365 4.113 4.667 C 4.297 5.188 4.024 5.758 3.503 5.942 C 2.983 6.126 2.411 5.854 2.227 5.333 C 2.014 4.73 1.949 4.084 2.037 3.45 C 2.125 2.816 2.363 2.212 2.733 1.689 C 3.102 1.167 3.592 0.741 4.161 0.447 C 4.729 0.153 5.36 0 6 0 L 13 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/><path d=\"M 14 13 C 14 12.204 13.684 11.442 13.121 10.879 C 12.558 10.316 11.796 10 11 10 C 10.448 10 10 9.552 10 9 C 10 8.448 10.448 8 11 8 C 12.326 8 13.597 8.527 14.535 9.465 C 15.473 10.403 16 11.674 16 13 C 16 14.326 15.473 15.597 14.535 16.535 C 13.597 17.473 12.326 18 11 18 L 3 18 C 2.448 18 2 17.552 2 17 C 2 16.448 2.448 16 3 16 L 11 16 C 11.796 16 12.558 15.684 13.121 15.121 C 13.684 14.558 14 13.796 14 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/><path d=\"M 17 8 C 17.552 8 18 8.448 18 9 C 18 9.552 17.552 10 17 10 L 1 10 C 0.448 10 0 9.552 0 9 C 0 8.448 0.448 8 1 8 L 17 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/>"
    },
    "IconTrash": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 2 19 L 2 5 C 2 4.448 2.448 4 3 4 C 3.552 4 4 4.448 4 5 L 4 19 C 4 19.265 4.105 19.519 4.293 19.707 C 4.481 19.895 4.735 20 5 20 L 15 20 C 15.265 20 15.519 19.895 15.707 19.707 C 15.895 19.519 16 19.265 16 19 L 16 5 C 16 4.448 16.448 4 17 4 C 17.552 4 18 4.448 18 5 L 18 19 C 18 19.796 17.684 20.558 17.121 21.121 C 16.558 21.684 15.796 22 15 22 L 5 22 C 4.204 22 3.442 21.684 2.879 21.121 C 2.316 20.558 2 19.796 2 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 19 4 C 19.552 4 20 4.448 20 5 C 20 5.552 19.552 6 19 6 L 1 6 C 0.448 6 0 5.552 0 5 C 0 4.448 0.448 4 1 4 L 19 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 13 5 L 13 3 C 13 2.735 12.895 2.481 12.707 2.293 C 12.519 2.105 12.265 2 12 2 L 8 2 C 7.735 2 7.481 2.105 7.293 2.293 C 7.105 2.481 7 2.735 7 3 L 7 5 C 7 5.552 6.552 6 6 6 C 5.448 6 5 5.552 5 5 L 5 3 C 5 2.204 5.316 1.442 5.879 0.879 C 6.442 0.316 7.204 0 8 0 L 12 0 C 12.796 0 13.558 0.316 14.121 0.879 C 14.684 1.442 15 2.204 15 3 L 15 5 C 15 5.552 14.552 6 14 6 C 13.448 6 13 5.552 13 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconTriangleAlert": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.008 0 C 11.539 0 12.06 0.141 12.519 0.408 C 12.976 0.675 13.355 1.057 13.616 1.518 L 21.614 15.514 L 21.707 15.688 C 21.91 16.099 22.015 16.552 22.016 17.013 C 22.016 17.539 21.878 18.057 21.615 18.513 C 21.352 18.969 20.973 19.347 20.518 19.61 C 20.062 19.874 19.545 20.013 19.019 20.014 L 3.018 20.014 C 2.492 20.017 1.975 19.882 1.518 19.622 C 1.058 19.361 0.675 18.982 0.408 18.525 C 0.142 18.069 0.001 17.549 0 17.021 C -0.001 16.493 0.137 15.975 0.4 15.518 L 8.399 1.518 C 8.661 1.057 9.041 0.675 9.498 0.408 C 9.956 0.141 10.477 0 11.008 0 Z M 11.008 2 C 10.831 2 10.658 2.047 10.505 2.136 C 10.352 2.225 10.225 2.353 10.138 2.507 L 10.137 2.51 L 2.137 16.51 L 2.134 16.514 C 2.046 16.666 2 16.84 2 17.017 C 2 17.193 2.047 17.366 2.136 17.518 C 2.225 17.67 2.353 17.797 2.506 17.884 C 2.659 17.971 2.833 18.015 3.009 18.014 L 19.017 18.014 C 19.192 18.013 19.365 17.968 19.517 17.88 C 19.668 17.792 19.794 17.666 19.882 17.514 C 19.969 17.362 20.016 17.189 20.016 17.014 C 20.016 16.838 19.97 16.666 19.882 16.514 L 19.88 16.51 L 11.88 2.51 L 11.878 2.507 C 11.791 2.353 11.664 2.225 11.512 2.136 C 11.359 2.047 11.185 2 11.008 2 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.982 1.986)\"/><path d=\"M 10.018 11.014 L 10.018 7.014 C 10.018 6.462 10.466 6.014 11.018 6.014 C 11.57 6.014 12.018 6.462 12.018 7.014 L 12.018 11.014 C 12.018 11.566 11.57 12.014 11.018 12.014 C 10.466 12.014 10.018 11.566 10.018 11.014 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.982 1.986)\"/><path d=\"M 11.028 14.014 C 11.58 14.014 12.028 14.462 12.028 15.014 C 12.028 15.566 11.58 16.014 11.028 16.014 L 11.018 16.014 C 10.466 16.014 10.018 15.566 10.018 15.014 C 10.018 14.462 10.466 14.014 11.018 14.014 L 11.028 14.014 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 0.982 1.986)\"/>"
    },
    "IconTrophy": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 13.66 C 8 13.108 8.448 12.66 9 12.66 C 9.552 12.66 10 13.108 10 13.66 L 10 15.297 C 9.994 15.811 9.857 16.315 9.601 16.761 C 9.358 17.181 9.017 17.535 8.607 17.795 C 8.113 18.164 7.71 18.642 7.432 19.192 C 7.151 19.747 7.003 20.36 7 20.982 C 6.998 21.534 6.548 21.981 5.996 21.978 C 5.444 21.976 4.998 21.526 5 20.973 C 5.004 20.04 5.226 19.121 5.647 18.289 C 6.069 17.457 6.679 16.734 7.429 16.179 L 7.512 16.123 C 7.659 16.035 7.782 15.911 7.867 15.763 C 7.952 15.614 7.998 15.446 8 15.275 L 8 13.66 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 12 13.66 C 12 13.108 12.448 12.66 13 12.66 C 13.552 12.66 14 13.108 14 13.66 L 14 15.275 L 14.01 15.402 C 14.027 15.529 14.069 15.651 14.133 15.763 C 14.197 15.874 14.282 15.972 14.383 16.051 L 14.488 16.123 L 14.571 16.179 C 15.321 16.734 15.931 17.457 16.353 18.289 C 16.774 19.121 16.996 20.04 17 20.973 C 17.002 21.526 16.556 21.976 16.004 21.978 C 15.452 21.981 15.002 21.534 15 20.982 C 14.997 20.36 14.849 19.747 14.568 19.192 C 14.289 18.642 13.886 18.164 13.392 17.795 C 12.983 17.535 12.641 17.181 12.399 16.761 C 12.143 16.315 12.006 15.811 12 15.297 L 12 13.66 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 20 5.5 C 20 5.102 19.842 4.721 19.561 4.439 C 19.279 4.158 18.898 4 18.5 4 L 17 4 C 16.448 4 16 3.552 16 3 C 16 2.448 16.448 2 17 2 L 18.5 2 C 19.428 2 20.318 2.369 20.975 3.025 C 21.631 3.682 22 4.572 22 5.5 C 22 6.428 21.631 7.318 20.975 7.975 C 20.318 8.631 19.428 9 18.5 9 L 17 9 C 16.448 9 16 8.552 16 8 C 16 7.448 16.448 7 17 7 L 18.5 7 C 18.898 7 19.279 6.842 19.561 6.561 C 19.842 6.279 20 5.898 20 5.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 19 20 C 19.552 20 20 20.448 20 21 C 20 21.552 19.552 22 19 22 L 3 22 C 2.448 22 2 21.552 2 21 C 2 20.448 2.448 20 3 20 L 19 20 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 6 2 L 6 8 C 6 9.326 6.527 10.597 7.465 11.535 C 8.403 12.473 9.674 13 11 13 C 12.326 13 13.597 12.473 14.535 11.535 C 15.473 10.597 16 9.326 16 8 L 16 2 L 6 2 Z M 18 8 C 18 9.857 17.263 11.637 15.95 12.95 C 14.637 14.263 12.857 15 11 15 C 9.143 15 7.363 14.263 6.05 12.95 C 4.737 11.637 4 9.857 4 8 L 4 2 C 4 1.47 4.211 0.961 4.586 0.586 C 4.961 0.211 5.47 0 6 0 L 16 0 C 16.53 0 17.039 0.211 17.414 0.586 C 17.789 0.961 18 1.47 18 2 L 18 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/><path d=\"M 0 5.5 C 0 4.572 0.369 3.682 1.025 3.025 C 1.682 2.369 2.572 2 3.5 2 L 5 2 C 5.552 2 6 2.448 6 3 C 6 3.552 5.552 4 5 4 L 3.5 4 C 3.102 4 2.721 4.158 2.439 4.439 C 2.158 4.721 2 5.102 2 5.5 C 2 5.898 2.158 6.279 2.439 6.561 C 2.721 6.842 3.102 7 3.5 7 L 5 7 C 5.552 7 6 7.448 6 8 C 6 8.552 5.552 9 5 9 L 3.5 9 C 2.572 9 1.682 8.631 1.025 7.975 C 0.369 7.318 0 6.428 0 5.5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1)\"/>"
    },
    "IconUnderline": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 2 7 L 2 1 C 2 0.448 2.448 0 3 0 C 3.552 0 4 0.448 4 1 L 4 7 C 4 8.326 4.527 9.597 5.465 10.535 C 6.403 11.473 7.674 12 9 12 C 10.326 12 11.597 11.473 12.535 10.535 C 13.473 9.597 14 8.326 14 7 L 14 1 C 14 0.448 14.448 0 15 0 C 15.552 0 16 0.448 16 1 L 16 7 C 16 8.857 15.263 10.637 13.95 11.95 C 12.637 13.263 10.857 14 9 14 C 7.143 14 5.363 13.263 4.05 11.95 C 2.737 10.637 2 8.857 2 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/><path d=\"M 17 16 C 17.552 16 18 16.448 18 17 C 18 17.552 17.552 18 17 18 L 1 18 C 0.448 18 0 17.552 0 17 C 0 16.448 0.448 16 1 16 L 17 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 3 3)\"/>"
    },
    "IconUnplug": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 20.293 0.293 C 20.683 -0.098 21.316 -0.098 21.707 0.293 C 22.097 0.683 22.097 1.316 21.707 1.707 L 18.707 4.707 C 18.316 5.097 17.683 5.097 17.293 4.707 C 16.902 4.316 16.902 3.683 17.293 3.293 L 20.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 3.293 17.293 C 3.683 16.902 4.316 16.902 4.707 17.293 C 5.097 17.683 5.097 18.316 4.707 18.707 L 1.707 21.707 C 1.316 22.097 0.683 22.097 0.293 21.707 C -0.098 21.316 -0.098 20.683 0.293 20.293 L 3.293 17.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 5 10 C 5.265 10 5.519 10.105 5.707 10.293 L 11.707 16.293 C 11.894 16.48 12 16.735 12 17 C 12 17.265 11.894 17.519 11.707 17.707 L 9.407 20.007 C 9.091 20.323 8.716 20.575 8.304 20.746 C 7.89 20.918 7.447 21.006 7 21.006 C 6.552 21.006 6.109 20.918 5.696 20.746 C 5.283 20.575 4.908 20.323 4.593 20.007 L 1.993 17.407 L 1.994 17.406 C 1.678 17.091 1.425 16.716 1.254 16.304 C 1.082 15.89 0.994 15.447 0.994 15 C 0.994 14.553 1.082 14.109 1.254 13.696 C 1.425 13.283 1.677 12.908 1.994 12.592 L 4.293 10.293 L 4.366 10.226 C 4.544 10.081 4.768 10 5 10 Z M 2.994 15 C 2.994 15.184 3.031 15.367 3.101 15.537 C 3.154 15.665 3.226 15.783 3.313 15.89 L 3.406 15.991 L 3.407 15.993 L 6.007 18.593 L 6.009 18.594 C 6.139 18.724 6.293 18.828 6.463 18.898 C 6.633 18.969 6.816 19.006 7 19.006 C 7.184 19.006 7.367 18.969 7.537 18.898 C 7.707 18.828 7.862 18.724 7.992 18.594 L 9.586 17 L 5 12.414 L 3.407 14.007 L 3.406 14.009 C 3.276 14.139 3.172 14.293 3.101 14.463 C 3.031 14.633 2.994 14.816 2.994 15 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 8.293 9.293 C 8.683 8.902 9.316 8.902 9.707 9.293 C 10.097 9.683 10.097 10.316 9.707 10.707 L 7.207 13.207 C 6.816 13.597 6.183 13.597 5.793 13.207 C 5.402 12.816 5.402 12.183 5.793 11.793 L 8.293 9.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 11.293 12.293 C 11.683 11.902 12.316 11.902 12.707 12.293 C 13.097 12.683 13.097 13.316 12.707 13.707 L 10.207 16.207 C 9.816 16.597 9.183 16.597 8.793 16.207 C 8.402 15.816 8.402 15.183 8.793 14.793 L 11.293 12.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/><path d=\"M 19.006 7 C 19.006 6.816 18.969 6.633 18.898 6.463 C 18.828 6.293 18.724 6.139 18.594 6.009 L 18.593 6.007 L 15.993 3.407 L 15.991 3.406 C 15.861 3.276 15.707 3.172 15.537 3.101 C 15.367 3.031 15.184 2.994 15 2.994 C 14.816 2.994 14.633 3.031 14.463 3.101 C 14.293 3.172 14.139 3.276 14.009 3.406 L 14.007 3.407 L 12.414 5 L 17 9.586 L 18.593 7.993 L 18.594 7.991 C 18.724 7.861 18.828 7.707 18.898 7.537 C 18.969 7.367 19.006 7.184 19.006 7 Z M 21.006 7 C 21.006 7.447 20.918 7.89 20.746 8.304 C 20.575 8.716 20.322 9.09 20.006 9.406 L 20.007 9.407 L 17.707 11.707 C 17.519 11.894 17.265 12 17 12 C 16.735 12 16.48 11.894 16.293 11.707 L 10.293 5.707 C 10.105 5.519 10 5.265 10 5 C 10 4.735 10.105 4.48 10.293 4.293 L 12.593 1.993 C 12.908 1.677 13.283 1.425 13.696 1.254 C 14.109 1.082 14.553 0.994 15 0.994 C 15.447 0.994 15.89 1.082 16.304 1.254 C 16.716 1.425 17.091 1.677 17.407 1.993 L 20.006 4.592 L 20.122 4.713 C 20.385 5.002 20.596 5.335 20.746 5.696 C 20.918 6.109 21.006 6.552 21.006 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 1.000)\"/>"
    },
    "IconUntensils": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 8 L 0 1 C 0 0.448 0.448 0 1 0 C 1.552 0 2 0.448 2 1 L 2 8 C 2 8.548 2.452 9 3 9 L 7 9 C 7.265 9 7.519 8.895 7.707 8.707 C 7.895 8.519 8 8.265 8 8 L 8 1 C 8 0.448 8.448 0 9 0 C 9.552 0 10 0.448 10 1 L 10 8 C 10 8.796 9.684 9.558 9.121 10.121 C 8.558 10.684 7.796 11 7 11 L 3 11 C 1.348 11 0 9.652 0 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 4 21 L 4 1 C 4 0.448 4.448 0 5 0 C 5.552 0 6 0.448 6 1 L 6 21 C 6 21.552 5.552 22 5 22 C 4.448 22 4 21.552 4 21 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/><path d=\"M 18 21 L 18 15 L 16 15 C 14.348 15 13 13.652 13 12 L 13 6 C 13 4.409 13.633 2.883 14.758 1.758 C 15.883 0.633 17.409 0 19 0 C 19.265 0 19.519 0.105 19.707 0.293 C 19.895 0.481 20 0.735 20 1 L 20 21 C 20 21.552 19.552 22 19 22 C 18.448 22 18 21.552 18 21 Z M 15 12 C 15 12.548 15.452 13 16 13 L 18 13 L 18 2.128 C 17.314 2.305 16.681 2.662 16.172 3.172 C 15.422 3.922 15 4.939 15 6 L 15 12 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 1)\"/>"
    },
    "IconUntensilsCrossed": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 10.803 5.4 C 10.803 4.353 11.214 3.347 11.947 2.599 L 14.253 0.293 C 14.644 -0.098 15.277 -0.098 15.667 0.293 C 16.058 0.683 16.058 1.316 15.667 1.707 L 13.374 4 C 13.008 4.374 12.803 4.877 12.803 5.4 C 12.803 5.923 13.008 6.426 13.374 6.8 L 15.16 8.586 L 15.307 8.716 C 15.661 9 16.103 9.157 16.561 9.157 C 17.084 9.157 17.586 8.952 17.96 8.586 L 20.253 6.293 C 20.644 5.902 21.277 5.902 21.667 6.293 C 22.058 6.683 22.058 7.316 21.667 7.707 L 19.367 10.007 L 19.361 10.014 L 19.36 10.014 C 18.612 10.746 17.608 11.157 16.561 11.157 C 15.514 11.157 14.509 10.746 13.761 10.014 L 13.753 10.007 L 11.947 8.2 C 11.214 7.452 10.803 6.447 10.803 5.4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.039 1.000)\"/><path d=\"M 1.561 1.586 C 1.952 1.202 2.58 1.205 2.968 1.593 L 21.668 20.293 C 22.058 20.684 22.058 21.317 21.668 21.707 C 21.278 22.098 20.644 22.097 20.254 21.707 L 13.96 15.413 L 13.067 16.307 C 13.052 16.322 13.036 16.338 13.02 16.353 C 11.87 17.359 9.968 17.421 8.854 16.307 L 1.554 9.007 C 1.063 8.524 0.673 7.949 0.406 7.314 C 0.138 6.677 0 5.992 0 5.3 C 0 4.608 0.138 3.923 0.406 3.285 C 0.674 2.648 1.067 2.07 1.561 1.586 Z M 2 5.3 C 2 5.725 2.085 6.147 2.25 6.539 C 2.394 6.882 2.597 7.198 2.85 7.471 L 2.961 7.586 L 10.268 14.893 C 10.549 15.174 11.233 15.239 11.684 14.861 L 12.546 13.999 L 2.364 3.817 C 2.323 3.897 2.285 3.978 2.25 4.061 C 2.085 4.453 2 4.874 2 5.3 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.039 1.000)\"/><path d=\"M 6.759 13.787 C 7.152 13.4 7.785 13.405 8.173 13.799 C 8.56 14.192 8.556 14.825 8.162 15.213 L 1.762 21.513 C 1.368 21.9 0.735 21.895 0.348 21.502 C -0.04 21.108 -0.034 20.474 0.359 20.087 L 6.759 13.787 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.039 1.000)\"/><path d=\"M 17.254 3.293 C 17.644 2.902 18.277 2.902 18.668 3.293 C 19.058 3.683 19.058 4.316 18.668 4.707 L 11.668 11.707 C 11.277 12.097 10.644 12.097 10.254 11.707 C 9.863 11.316 9.863 10.683 10.254 10.293 L 17.254 3.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.039 1.000)\"/>"
    },
    "IconUpload": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9 13 L 9 1 C 9 0.448 9.448 0 10 0 C 10.552 0 11 0.448 11 1 L 11 13 C 11 13.552 10.552 14 10 14 C 9.448 14 9 13.552 9 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 9.369 0.225 C 9.762 -0.096 10.341 -0.073 10.707 0.293 L 15.707 5.293 C 16.098 5.683 16.098 6.317 15.707 6.707 C 15.317 7.098 14.683 7.098 14.293 6.707 L 10 2.414 L 5.707 6.707 C 5.317 7.098 4.683 7.098 4.293 6.707 C 3.902 6.317 3.902 5.683 4.293 5.293 L 9.293 0.293 L 9.369 0.225 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0 17 L 0 13 C 0 12.448 0.448 12 1 12 C 1.552 12 2 12.448 2 13 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 17 18 C 17.265 18 17.519 17.895 17.707 17.707 C 17.895 17.519 18 17.265 18 17 L 18 13 C 18 12.448 18.448 12 19 12 C 19.552 12 20 12.448 20 13 L 20 17 C 20 17.796 19.684 18.558 19.121 19.121 C 18.558 19.684 17.796 20 17 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconUser": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 19 L 14 17 C 14 16.204 13.684 15.442 13.121 14.879 C 12.558 14.316 11.796 14 11 14 L 5 14 C 4.204 14 3.442 14.316 2.879 14.879 C 2.316 15.442 2 16.204 2 17 L 2 19 C 2 19.552 1.552 20 1 20 C 0.448 20 0 19.552 0 19 L 0 17 C 0 15.674 0.527 14.403 1.465 13.465 C 2.403 12.527 3.674 12 5 12 L 11 12 C 12.326 12 13.597 12.527 14.535 13.465 C 15.473 14.403 16 15.674 16 17 L 16 19 C 16 19.552 15.552 20 15 20 C 14.448 20 14 19.552 14 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 2)\"/><path d=\"M 11 5 C 11 3.343 9.657 2 8 2 C 6.343 2 5 3.343 5 5 C 5 6.657 6.343 8 8 8 C 9.657 8 11 6.657 11 5 Z M 13 5 C 13 7.761 10.761 10 8 10 C 5.239 10 3 7.761 3 5 C 3 2.239 5.239 0 8 0 C 10.761 0 13 2.239 13 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 4 2)\"/>"
    },
    "IconUserRoundPen": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 0 19 C 0 17.545 0.353 16.111 1.028 14.821 C 1.704 13.532 2.682 12.426 3.879 11.598 C 5.076 10.77 6.456 10.244 7.9 10.066 C 9.345 9.889 10.812 10.064 12.174 10.577 C 12.69 10.772 12.951 11.349 12.757 11.865 C 12.562 12.382 11.986 12.643 11.469 12.448 C 10.41 12.049 9.269 11.914 8.146 12.052 C 7.022 12.19 5.948 12.598 5.018 13.242 C 4.087 13.886 3.325 14.747 2.8 15.75 C 2.274 16.753 2 17.868 2 19 C 2 19.552 1.552 20 1 20 C 0.448 20 0 19.552 0 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.000)\"/><path d=\"M 20 13.124 C 20 12.826 19.882 12.54 19.671 12.329 C 19.46 12.118 19.174 12 18.876 12 C 18.615 12 18.363 12.091 18.163 12.255 L 18.081 12.329 L 14.071 16.341 C 13.952 16.459 13.865 16.607 13.818 16.768 L 13.236 18.763 L 15.231 18.181 C 15.392 18.133 15.539 18.047 15.657 17.929 L 19.671 13.919 L 19.745 13.837 C 19.909 13.637 20 13.385 20 13.124 Z M 22 13.124 C 22 13.952 21.671 14.747 21.085 15.333 L 17.071 19.343 C 16.715 19.699 16.275 19.959 15.791 20.1 L 12.921 20.938 C 12.663 21.014 12.389 21.018 12.129 20.951 C 11.868 20.884 11.631 20.749 11.44 20.558 C 11.25 20.368 11.115 20.13 11.048 19.87 C 10.981 19.61 10.985 19.336 11.061 19.078 L 11.898 16.208 L 11.957 16.028 C 12.107 15.615 12.344 15.238 12.656 14.927 L 16.667 10.915 C 17.253 10.329 18.047 10 18.876 10 C 19.705 10 20.499 10.329 21.085 10.915 C 21.671 11.501 22 12.295 22 13.124 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.000)\"/><path d=\"M 13 6 C 13 3.791 11.209 2 9 2 C 6.791 2 5 3.791 5 6 C 5 8.209 6.791 10 9 10 C 11.209 10 13 8.209 13 6 Z M 15 6 C 15 9.314 12.314 12 9 12 C 5.686 12 3 9.314 3 6 C 3 2.686 5.686 0 9 0 C 12.314 0 15 2.686 15 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.000)\"/>"
    },
    "IconUserSearchRound": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 13 6 C 13 3.791 11.209 2 9 2 C 6.791 2 5 3.791 5 6 C 5 8.209 6.791 10 9 10 C 11.209 10 13 8.209 13 6 Z M 15 6 C 15 9.314 12.314 12 9 12 C 5.686 12 3 9.314 3 6 C 3 2.686 5.686 0 9 0 C 12.314 0 15 2.686 15 6 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 0 19 C 0 17.583 0.335 16.187 0.977 14.925 C 1.618 13.662 2.549 12.568 3.692 11.732 C 4.836 10.897 6.161 10.344 7.559 10.117 C 8.957 9.89 10.389 9.997 11.738 10.427 C 12.264 10.596 12.555 11.158 12.387 11.684 C 12.219 12.21 11.656 12.501 11.13 12.333 C 10.08 11.998 8.966 11.914 7.879 12.091 C 6.792 12.267 5.762 12.698 4.872 13.347 C 3.982 13.997 3.258 14.848 2.759 15.83 C 2.26 16.812 2 17.898 2 19 C 2 19.552 1.552 20 1 20 C 0.448 20 0 19.552 0 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 19 16 C 19 14.895 18.105 14 17 14 C 15.895 14 15 14.895 15 16 C 15 17.105 15.895 18 17 18 C 18.105 18 19 17.105 19 16 Z M 21 16 C 21 18.209 19.209 20 17 20 C 14.791 20 13 18.209 13 16 C 13 13.791 14.791 12 17 12 C 19.209 12 21 13.791 21 16 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 18.393 17.393 C 18.783 17.002 19.417 17.002 19.807 17.393 L 21.707 19.293 C 22.098 19.684 22.098 20.317 21.707 20.707 C 21.317 21.098 20.684 21.098 20.293 20.707 L 18.393 18.807 C 18.002 18.417 18.002 17.783 18.393 17.393 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconUsers": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 14 19 L 14 17 C 14 16.204 13.684 15.442 13.121 14.879 C 12.558 14.316 11.796 14 11 14 L 5 14 C 4.204 14 3.442 14.316 2.879 14.879 C 2.316 15.442 2 16.204 2 17 L 2 19 C 2 19.552 1.552 20 1 20 C 0.448 20 0 19.552 0 19 L 0 17 C 0 15.674 0.527 14.403 1.465 13.465 C 2.403 12.527 3.674 12 5 12 L 11 12 C 12.326 12 13.597 12.527 14.535 13.465 C 15.473 14.403 16 15.674 16 17 L 16 19 C 16 19.552 15.552 20 15 20 C 14.448 20 14 19.552 14 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 16.996 5 C 16.996 4.336 16.776 3.69 16.369 3.164 C 15.962 2.639 15.392 2.263 14.749 2.096 C 14.214 1.957 13.894 1.412 14.032 0.877 C 14.171 0.342 14.716 0.022 15.251 0.16 C 16.323 0.438 17.272 1.065 17.95 1.94 C 18.628 2.816 18.996 3.892 18.996 5 C 18.996 6.108 18.628 7.184 17.95 8.06 C 17.272 8.936 16.323 9.562 15.251 9.84 C 14.716 9.978 14.171 9.658 14.032 9.123 C 13.894 8.589 14.214 8.043 14.749 7.904 C 15.392 7.738 15.962 7.362 16.369 6.836 C 16.776 6.31 16.996 5.665 16.996 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 20 19 L 20 17.001 L 19.989 16.753 C 19.941 16.177 19.727 15.625 19.371 15.165 C 18.964 14.64 18.394 14.264 17.75 14.098 C 17.215 13.96 16.894 13.415 17.032 12.88 C 17.17 12.345 17.715 12.024 18.25 12.162 C 19.323 12.439 20.273 13.064 20.952 13.94 C 21.631 14.815 21.999 15.891 22 16.999 L 22 19 C 22 19.552 21.552 20 21 20 C 20.448 20 20 19.552 20 19 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/><path d=\"M 11 5 C 11 3.343 9.657 2 8 2 C 6.343 2 5 3.343 5 5 C 5 6.657 6.343 8 8 8 C 9.657 8 11 6.657 11 5 Z M 13 5 C 13 7.761 10.761 10 8 10 C 5.239 10 3 7.761 3 5 C 3 2.239 5.239 0 8 0 C 10.761 0 13 2.239 13 5 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2)\"/>"
    },
    "IconVolume2": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 9.088 0.013 C 9.337 -0.018 9.59 0.007 9.829 0.086 L 9.947 0.13 L 10.062 0.182 C 10.286 0.295 10.483 0.456 10.638 0.654 L 10.712 0.757 L 10.778 0.864 C 10.923 1.119 11 1.408 11 1.702 L 11 16.299 L 10.995 16.425 C 10.974 16.718 10.878 17.001 10.714 17.247 C 10.527 17.528 10.26 17.747 9.948 17.876 C 9.636 18.005 9.293 18.039 8.962 17.973 C 8.631 17.907 8.326 17.745 8.088 17.506 L 4.704 14.12 C 4.667 14.083 4.622 14.052 4.573 14.032 C 4.524 14.012 4.472 14.002 4.419 14.002 L 2 14.002 C 1.47 14.002 0.961 13.791 0.586 13.416 C 0.211 13.041 0 12.532 0 12.002 L 0 6.002 C 0 5.471 0.211 4.963 0.586 4.588 C 0.961 4.213 1.47 4.002 2 4.002 L 4.419 4.002 C 4.472 4.002 4.524 3.992 4.573 3.972 C 4.622 3.951 4.667 3.921 4.704 3.884 L 8.091 0.498 C 8.329 0.26 8.633 0.098 8.963 0.032 L 9.088 0.013 Z M 2 12.002 L 4.416 12.002 C 4.733 12.001 5.046 12.063 5.339 12.184 C 5.631 12.306 5.897 12.484 6.12 12.708 L 9 15.588 L 9 2.416 L 6.12 5.296 C 5.897 5.52 5.631 5.698 5.339 5.819 C 5.046 5.94 4.733 6.001 4.416 6.001 L 2 6.002 L 2 12.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.998)\"/><path d=\"M 15 9.002 C 15 8.136 14.719 7.294 14.2 6.602 C 13.869 6.16 13.959 5.533 14.4 5.202 C 14.842 4.871 15.468 4.961 15.8 5.402 C 16.579 6.441 17 7.704 17 9.002 C 17 10.3 16.579 11.563 15.8 12.602 C 15.468 13.043 14.842 13.133 14.4 12.802 C 13.959 12.47 13.869 11.844 14.2 11.402 C 14.719 10.71 15 9.867 15 9.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.998)\"/><path d=\"M 20 9.002 C 20 7.952 19.793 6.911 19.391 5.941 C 18.989 4.97 18.4 4.088 17.657 3.345 C 17.266 2.954 17.266 2.321 17.657 1.931 C 18.047 1.54 18.681 1.54 19.071 1.931 C 20 2.859 20.736 3.962 21.239 5.175 C 21.742 6.388 22 7.689 22 9.002 C 22 10.315 21.741 11.615 21.239 12.828 C 20.736 14.042 20 15.145 19.071 16.073 C 18.681 16.464 18.047 16.464 17.657 16.073 C 17.266 15.683 17.266 15.049 17.657 14.658 C 18.4 13.916 18.989 13.034 19.391 12.064 C 19.793 11.093 20 10.053 20 9.002 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1 2.998)\"/>"
    },
    "IconWallet": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 16 11 C 15.735 11 15.481 11.105 15.293 11.293 C 15.105 11.481 15 11.735 15 12 C 15 12.265 15.105 12.519 15.293 12.707 C 15.481 12.895 15.735 13 16 13 L 19 13 L 19 11 L 16 11 Z M 3 2 C 2.735 2 2.481 2.105 2.293 2.293 C 2.105 2.481 2 2.735 2 3 C 2 3.265 2.105 3.519 2.293 3.707 C 2.481 3.895 2.735 4 3 4 L 16 4 L 16 2 L 3 2 Z M 18 4 C 18.53 4 19.039 4.211 19.414 4.586 C 19.789 4.961 20 5.47 20 6 L 20 9.27 C 20.15 9.356 20.29 9.461 20.414 9.586 C 20.789 9.961 21 10.47 21 11 L 21 13 C 21 13.53 20.789 14.039 20.414 14.414 C 20.039 14.789 19.53 15 19 15 L 16 15 C 15.204 15 14.442 14.684 13.879 14.121 C 13.316 13.558 13 12.796 13 12 C 13 11.204 13.316 10.442 13.879 9.879 C 14.442 9.316 15.204 9 16 9 L 18 9 L 18 6 L 3 6 C 2.204 6 1.442 5.684 0.879 5.121 C 0.316 4.558 0 3.796 0 3 C 0 2.204 0.316 1.442 0.879 0.879 C 1.442 0.316 2.204 0 3 0 L 16 0 C 16.53 0 17.039 0.211 17.414 0.586 C 17.789 0.961 18 1.47 18 2 L 18 4 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 0 17 L 0 3 C 0 2.448 0.448 2 1 2 C 1.552 2 2 2.448 2 3 L 2 17 C 2 17.265 2.105 17.519 2.293 17.707 C 2.481 17.895 2.735 18 3 18 L 18 18 L 18 14 C 18 13.448 18.448 13 19 13 C 19.552 13 20 13.448 20 14 L 20 18 C 20 18.53 19.789 19.039 19.414 19.414 C 19.039 19.789 18.53 20 18 20 L 3 20 C 2.204 20 1.442 19.684 0.879 19.121 C 0.316 18.558 0 17.796 0 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconWalletCards": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 18 3 C 18 2.448 17.552 2 17 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 17 C 2 17.552 2.448 18 3 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 3 Z M 20 17 C 20 18.657 18.657 20 17 20 L 3 20 C 1.343 20 0 18.657 0 17 L 0 3 C 0 1.343 1.343 0 3 0 L 17 0 C 18.657 0 20 1.343 20 3 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 7 C 18 6.735 17.895 6.481 17.707 6.293 C 17.519 6.105 17.265 6 17 6 L 3 6 C 2.735 6 2.481 6.105 2.293 6.293 C 2.105 6.481 2 6.735 2 7 C 2 7.552 1.552 8 1 8 C 0.448 8 0 7.552 0 7 C 0 6.204 0.316 5.442 0.879 4.879 C 1.442 4.316 2.204 4 3 4 L 17 4 C 17.796 4 18.558 4.316 19.121 4.879 C 19.684 5.442 20 6.204 20 7 C 20 7.552 19.552 8 19 8 C 18.448 8 18 7.552 18 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 4 8 C 4.991 8 6.059 8.358 6.789 9.172 L 7.833 10.026 L 7.907 10.093 C 9.117 11.302 10.984 11.302 12.193 10.093 L 12.267 10.026 L 13.342 9.146 C 14.001 8.511 15.021 8 16.1 8 L 19 8 C 19.552 8 20 8.448 20 9 C 20 9.552 19.552 10 19 10 L 16.1 10 C 15.605 10 15.05 10.265 14.707 10.607 C 14.684 10.631 14.658 10.653 14.633 10.674 L 13.556 11.555 C 11.581 13.478 8.524 13.48 6.548 11.559 L 5.467 10.674 C 5.418 10.634 5.373 10.589 5.332 10.54 C 5.063 10.217 4.574 10 4 10 L 1 10 C 0.448 10 0 9.552 0 9 C 0 8.448 0.448 8 1 8 L 4 8 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconWiipo": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 1.946 0 C 1.563 -0.003 1.188 0.109 0.869 0.321 C 0.549 0.533 0.299 0.835 0.151 1.19 C 0.003 1.545 -0.038 1.936 0.035 2.314 C 0.108 2.692 0.291 3.039 0.561 3.312 C 0.83 3.585 1.175 3.772 1.55 3.848 C 1.925 3.924 2.314 3.887 2.668 3.74 C 3.022 3.593 3.324 3.344 3.537 3.024 C 3.75 2.704 3.864 2.328 3.864 1.943 C 3.865 1.689 3.816 1.437 3.72 1.202 C 3.624 0.967 3.483 0.753 3.305 0.572 C 3.127 0.392 2.915 0.248 2.682 0.15 C 2.449 0.052 2.199 0.001 1.946 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 1.461)\"/><path d=\"M 10.074 0 C 9.692 -0.003 9.317 0.109 8.997 0.321 C 8.678 0.533 8.428 0.835 8.28 1.19 C 8.131 1.545 8.091 1.936 8.164 2.314 C 8.237 2.692 8.42 3.039 8.689 3.312 C 8.959 3.585 9.303 3.772 9.678 3.848 C 10.053 3.924 10.442 3.887 10.796 3.74 C 11.15 3.593 11.453 3.344 11.666 3.024 C 11.878 2.704 11.992 2.328 11.992 1.943 C 11.993 1.689 11.944 1.437 11.848 1.202 C 11.752 0.967 11.611 0.753 11.433 0.572 C 11.255 0.392 11.043 0.248 10.81 0.15 C 10.577 0.052 10.327 0.001 10.074 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 1.461)\"/><path d=\"M 1.056 5.543 L 3.869 6.78 L 3.869 20.276 C 3.87 20.371 3.852 20.465 3.816 20.552 C 3.78 20.64 3.728 20.72 3.661 20.787 C 3.595 20.854 3.516 20.908 3.429 20.944 C 3.342 20.981 3.249 21 3.155 21 L 0.8 21 C 0.706 21 0.613 20.981 0.526 20.944 C 0.439 20.908 0.36 20.854 0.294 20.787 C 0.227 20.72 0.175 20.64 0.139 20.552 C 0.103 20.465 0.085 20.371 0.085 20.276 L 0.085 6.186 C 0.086 6.07 0.115 5.957 0.17 5.855 C 0.224 5.753 0.303 5.667 0.4 5.603 C 0.496 5.539 0.606 5.501 0.72 5.49 C 0.835 5.48 0.95 5.498 1.056 5.543 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 1.461)\"/><path d=\"M 11.029 5.543 L 8.216 6.78 L 8.216 20.276 C 8.216 20.371 8.234 20.465 8.27 20.552 C 8.305 20.64 8.358 20.72 8.424 20.787 C 8.491 20.854 8.569 20.908 8.656 20.944 C 8.743 20.981 8.837 21 8.931 21 L 11.285 21 C 11.379 21 11.473 20.981 11.56 20.944 C 11.647 20.908 11.725 20.854 11.792 20.787 C 11.858 20.72 11.911 20.64 11.946 20.552 C 11.982 20.465 12 20.371 12 20.276 L 12 6.186 C 11.999 6.07 11.971 5.957 11.916 5.855 C 11.861 5.753 11.782 5.667 11.686 5.603 C 11.59 5.539 11.479 5.501 11.365 5.49 C 11.25 5.48 11.135 5.498 11.029 5.543 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 6 1.461)\"/>"
    },
    "IconWorkflow": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 8 3 C 8 2.448 7.552 2 7 2 L 3 2 C 2.448 2 2 2.448 2 3 L 2 7 C 2 7.552 2.448 8 3 8 L 7 8 C 7.552 8 8 7.552 8 7 L 8 3 Z M 10 7 C 10 8.657 8.657 10 7 10 L 3 10 C 1.343 10 0 8.657 0 7 L 0 3 C 0 1.343 1.343 0 3 0 L 7 0 C 8.657 0 10 1.343 10 3 L 10 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 4 13 L 4 9 C 4 8.448 4.448 8 5 8 C 5.552 8 6 8.448 6 9 L 6 13 C 6 13.265 6.105 13.519 6.293 13.707 C 6.481 13.895 6.735 14 7 14 L 11 14 C 11.552 14 12 14.448 12 15 C 12 15.552 11.552 16 11 16 L 7 16 C 6.204 16 5.442 15.684 4.879 15.121 C 4.316 14.558 4 13.796 4 13 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/><path d=\"M 18 13 C 18 12.448 17.552 12 17 12 L 13 12 C 12.448 12 12 12.448 12 13 L 12 17 C 12 17.552 12.448 18 13 18 L 17 18 C 17.552 18 18 17.552 18 17 L 18 13 Z M 20 17 C 20 18.657 18.657 20 17 20 L 13 20 C 11.343 20 10 18.657 10 17 L 10 13 C 10 11.343 11.343 10 13 10 L 17 10 C 18.657 10 20 11.343 20 13 L 20 17 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 2 2)\"/>"
    },
    "IconX": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 12.293 0.293 C 12.683 -0.098 13.316 -0.098 13.707 0.293 C 14.097 0.683 14.097 1.316 13.707 1.707 L 1.707 13.707 C 1.316 14.097 0.683 14.097 0.293 13.707 C -0.098 13.316 -0.098 12.683 0.293 12.293 L 12.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 5)\"/><path d=\"M 0.293 0.293 C 0.683 -0.098 1.316 -0.098 1.707 0.293 L 13.707 12.293 C 14.097 12.683 14.097 13.316 13.707 13.707 C 13.316 14.097 12.683 14.097 12.293 13.707 L 0.293 1.707 C -0.098 1.316 -0.098 0.683 0.293 0.293 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 5 5)\"/>"
    },
    "IconZap": {
      viewBox: "0 0 24 24",
      body: "<path d=\"M 11.229 0.025 C 11.521 -0.029 11.823 0.005 12.095 0.122 L 12.209 0.177 L 12.318 0.242 C 12.531 0.38 12.705 0.57 12.824 0.794 L 12.88 0.908 L 12.925 1.027 C 13.018 1.308 13.026 1.61 12.947 1.897 C 12.944 1.91 12.941 1.924 12.937 1.936 L 11.017 7.956 L 11 8.003 L 18.003 8.003 C 18.38 8.002 18.751 8.108 19.07 8.308 C 19.391 8.51 19.647 8.798 19.811 9.139 C 19.974 9.481 20.038 9.861 19.993 10.237 C 19.949 10.613 19.798 10.969 19.56 11.262 C 19.541 11.285 19.522 11.308 19.501 11.329 L 9.601 21.529 L 9.6 21.528 C 9.381 21.762 9.094 21.922 8.778 21.98 C 8.444 22.042 8.098 21.988 7.798 21.828 C 7.498 21.667 7.261 21.409 7.127 21.096 C 6.993 20.784 6.969 20.435 7.06 20.107 L 7.07 20.068 L 8.99 14.049 L 9.007 14.003 L 2.003 14.003 C 1.626 14.003 1.256 13.897 0.937 13.696 C 0.616 13.495 0.36 13.207 0.196 12.866 C 0.033 12.525 -0.031 12.143 0.014 11.767 C 0.058 11.392 0.209 11.036 0.447 10.742 C 0.466 10.719 0.485 10.697 0.506 10.676 L 10.406 0.476 C 10.625 0.242 10.913 0.084 11.229 0.025 Z M 2.006 12.003 L 9.003 12.003 C 9.326 12.002 9.644 12.079 9.93 12.228 C 10.217 12.378 10.464 12.594 10.649 12.859 C 10.833 13.125 10.951 13.432 10.991 13.753 C 11.03 14.057 10.994 14.365 10.894 14.655 L 10.897 14.656 L 9.63 18.627 L 18.001 10.003 L 11.003 10.003 C 10.681 10.003 10.363 9.926 10.077 9.777 C 9.79 9.628 9.543 9.411 9.358 9.145 C 9.174 8.88 9.056 8.573 9.016 8.253 C 8.977 7.948 9.012 7.638 9.112 7.348 L 9.11 7.348 L 10.376 3.377 L 2.006 12.003 Z\" fill=\"currentColor\" fill-rule=\"nonzero\" transform=\"matrix(1 0 0 1 1.996 0.998)\"/>"
    }
  };
} catch {}
Object.assign(__ds_scope, { __ds_default_components_icons_icon_data_12stud1 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/icon-data.js", error: String((e && e.message) || e) }); }

__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Wiipo icon. Renders one of the ~188 glyphs from the Figma icon set
 * (Lucide-family + Wiipo brand marks). Paints with `currentColor`, so
 * set color via the `color` CSS property (or a wrapping element).
 */
function Icon({
  name,
  size = 20,
  color,
  style,
  ...rest
}) {
  const d = __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1[name];
  if (!d) return null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: d.viewBox,
    fill: "none",
    style: {
      display: 'inline-block',
      flexShrink: 0,
      color,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: d.body
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon, __ds_default_components_icons_Icon_fio49a: Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const SIZES = {
  sm: {
    h: 32,
    px: 8,
    gap: 4,
    font: 14,
    icon: 16
  },
  md: {
    h: 40,
    px: 12,
    gap: 8,
    font: 16,
    icon: 18
  },
  lg: {
    h: 48,
    px: 16,
    gap: 8,
    font: 16,
    icon: 20
  }
};
// tone → [500, 600(hover), 700(pressed)] filled backgrounds
const FILL = {
  primary: ['var(--violet-violet-500)', 'var(--violet-violet-600)', 'var(--violet-violet-700)'],
  neutral: ['var(--gray-gray-700)', 'var(--gray-gray-800)', 'var(--gray-gray-900)'],
  positive: ['var(--green-green-500)', 'var(--green-green-600)', 'var(--green-green-700)'],
  negative: ['var(--red-red-500)', 'var(--red-red-600)', 'var(--red-red-700)'],
  warning: ['var(--orange-orange-500)', 'var(--orange-orange-600)', 'var(--orange-orange-700)'],
  white: ['var(--gray-gray-50)', 'var(--gray-gray-100)', 'var(--gray-gray-300)']
};
const INK = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-700)',
  positive: 'var(--green-green-600)',
  negative: 'var(--red-red-600)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-900)'
};
const TINT = {
  primary: 'var(--violet-violet-100)',
  neutral: 'var(--gray-gray-200)',
  positive: 'var(--green-green-100)',
  negative: 'var(--red-red-100)',
  warning: 'var(--orange-orange-100)',
  white: 'var(--gray-gray-100)'
};

/**
 * Wiipo primary action. Pill-shaped, Urbanist SemiBold label, optional
 * leading/trailing icons, four visual styles across six tones and three sizes.
 */
function Button({
  label = 'Button',
  children,
  tone = 'primary',
  variant = 'default',
  size = 'lg',
  startIcon,
  endIcon,
  loading = false,
  disabled = false,
  onClick,
  style,
  className,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const s = SIZES[size] || SIZES.lg;
  const off = disabled || loading;
  const idx = active ? 2 : hover ? 1 : 0;
  const onWhite = tone === 'white';
  let bg = 'transparent',
    color,
    border = 'none',
    padX = s.px;
  if (variant === 'default') {
    bg = FILL[tone][idx];
    color = onWhite ? 'var(--gray-gray-900)' : 'var(--text-on-brand)';
  } else if (variant === 'inverted') {
    bg = TINT[tone];
    color = INK[tone];
    if (idx === 1) bg = `color-mix(in srgb, ${TINT[tone]} 80%, black)`;
  } else if (variant === 'outline') {
    color = onWhite ? 'var(--gray-gray-50)' : INK[tone];
    border = `1px solid ${onWhite ? 'var(--gray-gray-50)' : FILL[tone][idx]}`;
  } else {
    // ghost
    color = onWhite ? 'var(--gray-gray-50)' : INK[tone];
    padX = 0;
    if (hover && !onWhite) bg = TINT[tone];
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: off,
    onClick: onClick,
    className: className,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: s.h,
      gap: s.gap,
      padding: `0 ${padX}px`,
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-full)',
      background: bg,
      color,
      border,
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: s.font,
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      cursor: off ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background .15s, border-color .15s, opacity .15s',
      ...style
    }
  }, rest), loading ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconLoaderCircle",
    size: s.icon,
    style: {
      animation: 'wp-spin 1s linear infinite'
    }
  }) : startIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: startIcon,
    size: s.icon
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, children ?? label), !loading && endIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: endIcon,
    size: s.icon
  }), /*#__PURE__*/React.createElement("style", null, `@keyframes wp-spin{to{transform:rotate(360deg)}}`));
}
Object.assign(__ds_scope, { Button, __ds_default_components_actions_Button_8qpwqe: Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const SIZES = {
  sm: 32,
  md: 40,
  lg: 48
};
const GLYPH = {
  sm: 16,
  md: 18,
  lg: 20
};
const FILL = {
  primary: ['var(--violet-violet-500)', 'var(--violet-violet-600)', 'var(--violet-violet-700)'],
  neutral: ['var(--gray-gray-700)', 'var(--gray-gray-800)', 'var(--gray-gray-900)'],
  positive: ['var(--green-green-500)', 'var(--green-green-600)', 'var(--green-green-700)'],
  negative: ['var(--red-red-500)', 'var(--red-red-600)', 'var(--red-red-700)'],
  warning: ['var(--orange-orange-500)', 'var(--orange-orange-600)', 'var(--orange-orange-700)'],
  white: ['var(--gray-gray-50)', 'var(--gray-gray-100)', 'var(--gray-gray-300)']
};
const INK = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-700)',
  positive: 'var(--green-green-600)',
  negative: 'var(--red-red-600)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-900)'
};
const TINT = {
  primary: 'var(--violet-violet-100)',
  neutral: 'var(--gray-gray-200)',
  positive: 'var(--green-green-100)',
  negative: 'var(--red-red-100)',
  warning: 'var(--orange-orange-100)',
  white: 'var(--gray-gray-100)'
};

/**
 * Square-ish icon-only action. Same tone/variant/size model as Button,
 * always rendering a single glyph from the Wiipo icon set.
 */
function IconButton({
  icon = 'IconEllipsis',
  tone = 'primary',
  variant = 'default',
  size = 'lg',
  disabled = false,
  onClick,
  ariaLabel,
  style,
  className,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const dim = SIZES[size] || SIZES.lg;
  const idx = active ? 2 : hover ? 1 : 0;
  const onWhite = tone === 'white';
  let bg = 'transparent',
    color,
    border = 'none';
  if (variant === 'default') {
    bg = FILL[tone][idx];
    color = onWhite ? 'var(--gray-gray-900)' : 'var(--text-on-brand)';
  } else if (variant === 'inverted') {
    bg = TINT[tone];
    color = INK[tone];
  } else if (variant === 'outline') {
    color = onWhite ? 'var(--gray-gray-50)' : INK[tone];
    border = `1px solid ${onWhite ? 'var(--gray-gray-50)' : FILL[tone][idx]}`;
  } else {
    color = onWhite ? 'var(--gray-gray-50)' : INK[tone];
    if (hover && !onWhite) bg = TINT[tone];
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel || icon,
    disabled: disabled,
    onClick: onClick,
    className: className,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: dim,
      height: dim,
      borderRadius: 'var(--radius-full)',
      background: bg,
      color,
      border,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background .15s, border-color .15s',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: GLYPH[size]
  }));
}
Object.assign(__ds_scope, { IconButton, __ds_default_components_actions_IconButton_1gqf9dr: IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/Link.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const SIZES = {
  sm: 12,
  md: 14,
  lg: 16
};
const BASE = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-700)',
  positive: 'var(--green-green-600)',
  negative: 'var(--red-red-600)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-50)',
  ink: 'var(--gray-gray-900)'
};
const HOVER = {
  primary: 'var(--violet-violet-600)',
  neutral: 'var(--gray-gray-900)',
  positive: 'var(--green-green-700)',
  negative: 'var(--red-red-700)',
  warning: 'var(--orange-orange-600)',
  white: 'var(--gray-gray-200)',
  ink: 'var(--gray-gray-700)'
};

/**
 * Inline text link. Tone-colored, underline on hover, optional trailing
 * icon (e.g. external-link / move-right). Three sizes track the type scale.
 */
function Link({
  children = 'Link',
  href = '#',
  tone = 'primary',
  size = 'lg',
  weight = 600,
  endIcon,
  startIcon,
  disabled = false,
  onClick,
  style,
  className,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const font = SIZES[size] || SIZES.lg;
  const color = disabled ? 'var(--text-disabled)' : hover ? HOVER[tone] : BASE[tone];
  return /*#__PURE__*/React.createElement("a", _extends({
    href: disabled ? undefined : href,
    onClick: onClick,
    className: className,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      color,
      fontFamily: 'var(--font-sans)',
      fontWeight: weight,
      fontSize: font,
      lineHeight: 1.4,
      textDecoration: hover && !disabled ? 'underline' : 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      pointerEvents: disabled ? 'none' : 'auto',
      ...style
    }
  }, rest), startIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: startIcon,
    size: font + 2
  }), children, endIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: endIcon,
    size: font + 2
  }));
}
Object.assign(__ds_scope, { Link, __ds_default_components_actions_Link_1lxmtbc: Link });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Link.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
const ICON = {
  primary: 'IconInfo',
  neutral: 'IconInfo',
  positive: 'IconCircleCheck',
  negative: 'IconCircleX',
  warning: 'IconTriangleAlert'
};
const COLOR = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-500)',
  positive: 'var(--green-green-500)',
  negative: 'var(--red-red-500)',
  warning: 'var(--orange-orange-500)'
};

/**
 * Alert — white card (radius 12, hairline border + shadow) carrying a
 * tone-colored icon, bold title, optional body text, optional action slot
 * and dismiss button.
 */
function Alert({
  tone = 'primary',
  title = 'Alert title',
  children,
  icon,
  action,
  onDismiss,
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: children ? 'flex-start' : 'center',
      gap: 8,
      padding: 12,
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      boxShadow: 'inset 0 0 0 1px var(--border-subtle), var(--shadow-md)',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon || ICON[tone],
    size: 20,
    style: {
      color: COLOR[tone],
      flexShrink: 0,
      marginTop: children ? 1 : 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 12,
      color: 'var(--text-strong)'
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 400,
      fontSize: 14,
      color: 'var(--text-body)',
      lineHeight: 1.4
    }
  }, children)), action, onDismiss && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onDismiss,
    "aria-label": "Fechar",
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      display: 'flex',
      color: 'var(--gray-gray-600)',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconX",
    size: 18
  })));
}
Object.assign(__ds_scope, { Alert, __ds_default_components_feedback_Alert_s1ujgm: Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
const C500 = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-500)',
  positive: 'var(--green-green-500)',
  negative: 'var(--red-red-500)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-50)'
};
const C100 = {
  primary: 'var(--violet-violet-100)',
  neutral: 'var(--gray-gray-200)',
  positive: 'var(--green-green-100)',
  negative: 'var(--red-red-100)',
  warning: 'var(--orange-orange-100)',
  white: 'var(--gray-gray-50)'
};

/**
 * Badge — small status label. Radius 4, Urbanist SemiBold 12px. `default`
 * fills with the tone-100 tint and tone-500 text; `outline` is transparent
 * with a tone-500 border + text. Optional leading/trailing icons.
 */
function Badge({
  children = 'Badge',
  tone = 'primary',
  variant = 'default',
  startIcon,
  endIcon,
  style,
  className
}) {
  const isOutline = variant === 'outline';
  const color = tone === 'white' ? 'var(--gray-gray-700)' : C500[tone];
  return /*#__PURE__*/React.createElement("span", {
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '4px 8px',
      borderRadius: 'var(--radius-sm)',
      background: isOutline ? 'transparent' : C100[tone],
      border: isOutline ? `1px solid ${C500[tone]}` : 'none',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: 1,
      color,
      whiteSpace: 'nowrap',
      ...style
    }
  }, startIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: startIcon,
    size: 14
  }), children, endIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: endIcon,
    size: 14
  }));
}
Object.assign(__ds_scope, { Badge, __ds_default_components_feedback_Badge_s2bgdd: Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/BadgeInteractive.jsx
try { (() => {
const {
  useState
} = React;
const C500 = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-500)',
  positive: 'var(--green-green-500)',
  negative: 'var(--red-red-500)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-50)'
};
const C100 = {
  primary: 'var(--violet-violet-100)',
  neutral: 'var(--gray-gray-200)',
  positive: 'var(--green-green-100)',
  negative: 'var(--red-red-100)',
  warning: 'var(--orange-orange-100)',
  white: 'var(--gray-gray-50)'
};
const C200 = {
  primary: 'var(--violet-violet-200)',
  neutral: 'var(--gray-gray-300)',
  positive: 'var(--green-green-200)',
  negative: 'var(--red-red-200)',
  warning: 'var(--orange-orange-200)',
  white: 'var(--gray-gray-100)'
};

/**
 * Interactive badge — a clickable/selectable chip. Same tinted look as Badge
 * but with hover/pressed feedback and an optional selected state; commonly
 * used as a removable tag or filter chip.
 */
function BadgeInteractive({
  children = 'Badge',
  tone = 'primary',
  variant = 'default',
  selected = false,
  disabled = false,
  startIcon,
  endIcon,
  onClick,
  style,
  className
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const isOutline = variant === 'outline';
  const color = tone === 'white' ? 'var(--gray-gray-700)' : C500[tone];
  let bg = isOutline ? 'transparent' : C100[tone];
  if (!isOutline && (active || selected)) bg = C200[tone];else if (!isOutline && hover) bg = C200[tone];
  return /*#__PURE__*/React.createElement("span", {
    className: className,
    onClick: () => !disabled && onClick && onClick(),
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '4px 8px',
      borderRadius: 'var(--radius-sm)',
      background: bg,
      border: isOutline ? `1px solid ${C500[tone]}` : 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 12,
      lineHeight: 1,
      color,
      whiteSpace: 'nowrap',
      transition: 'background .12s',
      userSelect: 'none',
      ...style
    }
  }, startIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: startIcon,
    size: 14
  }), children, endIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: endIcon,
    size: 14
  }));
}
Object.assign(__ds_scope, { BadgeInteractive, __ds_default_components_feedback_BadgeInteractive_7pyv3z: BadgeInteractive });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/BadgeInteractive.jsx", error: String((e && e.message) || e) }); }

// components/feedback/BadgeSymbol.jsx
try { (() => {
const C500 = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-500)',
  positive: 'var(--green-green-500)',
  negative: 'var(--red-red-500)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-50)'
};

/**
 * Badge-symbol — a compact circular indicator carrying either a count
 * (`number`) or a single icon (`icon`). Used on nav items, avatars, tabs.
 * Filled with the tone-500 color; white tone inverts to dark glyph.
 */
function BadgeSymbol({
  tone = 'negative',
  number,
  icon,
  size = 20,
  style,
  className
}) {
  const white = tone === 'white';
  const bg = white ? 'var(--gray-gray-50)' : C500[tone];
  const fg = white ? 'var(--gray-gray-900)' : 'var(--gray-gray-50)';
  const content = icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(size * 0.6),
    style: {
      color: fg
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: Math.round(size * 0.55),
      color: fg,
      lineHeight: 1
    }
  }, number);
  return /*#__PURE__*/React.createElement("span", {
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: size,
      height: size,
      padding: number != null && String(number).length > 1 ? '0 6px' : 0,
      borderRadius: 'var(--radius-full)',
      background: bg,
      boxSizing: 'border-box',
      border: white ? '1px solid var(--border-subtle)' : 'none',
      ...style
    }
  }, content);
}
Object.assign(__ds_scope, { BadgeSymbol, __ds_default_components_feedback_BadgeSymbol_8tlabb: BadgeSymbol });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/BadgeSymbol.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Disclaimer.jsx
try { (() => {
const C500 = {
  primary: 'var(--violet-violet-500)',
  neutral: 'var(--gray-gray-500)',
  positive: 'var(--green-green-500)',
  negative: 'var(--red-red-500)',
  warning: 'var(--orange-orange-500)',
  white: 'var(--gray-gray-500)'
};
const C50 = {
  primary: 'var(--violet-violet-50)',
  neutral: 'var(--gray-gray-100)',
  positive: 'var(--green-green-50)',
  negative: 'var(--red-red-50)',
  warning: 'var(--orange-orange-50)',
  white: 'var(--gray-gray-100)'
};
const ICON = {
  primary: 'IconInfo',
  neutral: 'IconInfo',
  positive: 'IconCircleCheck',
  negative: 'IconCircleAlert',
  warning: 'IconTriangleAlert'
};

/**
 * Disclaimer — a lightweight inline informational message on a tinted (tone-50)
 * background with a tone-colored leading icon. `alignment` centers or
 * left-aligns the content. No border, no shadow.
 */
function Disclaimer({
  children = 'Texto informativo',
  tone = 'neutral',
  icon,
  alignment = 'horizontal',
  style,
  className
}) {
  const centered = alignment === 'vertical';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      flexDirection: centered ? 'column' : 'row',
      alignItems: 'center',
      gap: 8,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      background: C50[tone],
      textAlign: centered ? 'center' : 'left',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon || ICON[tone],
    size: 18,
    style: {
      color: C500[tone],
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      lineHeight: 1.4,
      color: 'var(--text-body)'
    }
  }, children));
}
Object.assign(__ds_scope, { Disclaimer, __ds_default_components_feedback_Disclaimer_1pod697: Disclaimer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Disclaimer.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Checkbox with optional label. Square (radius-sm), violet fill + white check
 * when selected. Supports indeterminate state and disabled.
 */
function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  label,
  indeterminate = false,
  disabled = false,
  style,
  className,
  ...rest
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onChange && onChange(!on);
  };
  const filled = on || indeterminate;
  return /*#__PURE__*/React.createElement("label", _extends({
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    onClick: toggle,
    style: {
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-sm)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      background: filled ? 'var(--violet-violet-500)' : 'var(--surface-card)',
      border: `1px solid ${filled ? 'var(--violet-violet-500)' : 'var(--border-strong)'}`,
      transition: 'all .15s'
    }
  }, indeterminate ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconMinus",
    size: 16,
    style: {
      color: '#fff'
    }
  }) : on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCheck",
    size: 16,
    style: {
      color: '#fff'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: 'var(--text-body)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox, __ds_default_components_forms_Checkbox_i1jt6f: Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/DatePicker.jsx
try { (() => {
const {
  useState
} = React;
const WD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const fmt = d => d ? `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}` : '';

/** Date field with a pop-over month calendar. Portuguese labels. */
function DatePicker({
  label,
  value,
  onChange,
  placeholder = 'dd/mm/aaaa',
  helper,
  error,
  disabled = false,
  style,
  className
}) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(value || null);
  const [view, setView] = useState(value || new Date());
  const y = view.getFullYear(),
    m = view.getMonth();
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const pick = d => {
    const nd = new Date(y, m, d);
    setSel(nd);
    onChange && onChange(nd);
    setOpen(false);
  };
  const shift = n => setView(new Date(y, m + n, 1));
  const border = error ? 'var(--red-red-500)' : open ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 302,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      padding: '0 4px'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 48,
      padding: '0 16px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-card)',
      border: `1px solid ${border}`,
      cursor: 'pointer',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: sel ? 'var(--text-strong)' : 'var(--gray-gray-400)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCalendar",
    size: 20,
    style: {
      color: 'var(--gray-gray-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, sel ? fmt(sel) : placeholder)), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: label ? 84 : 56,
      left: 0,
      zIndex: 20,
      width: 302,
      padding: 16,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => shift(-1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronLeft",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 16,
      color: 'var(--text-strong)'
    }
  }, MONTHS[m], " ", y), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => shift(1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronRight",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      gap: 2
    }
  }, WD.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-muted)',
      padding: '4px 0'
    }
  }, d)), Array.from({
    length: first
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: 'e' + i
  })), Array.from({
    length: days
  }).map((_, i) => {
    const d = i + 1;
    const on = sel && sel.getDate() === d && sel.getMonth() === m && sel.getFullYear() === y;
    return /*#__PURE__*/React.createElement("button", {
      key: d,
      type: "button",
      onClick: () => pick(d),
      style: {
        height: 34,
        borderRadius: 'var(--radius-full)',
        border: 'none',
        cursor: 'pointer',
        fontSize: 14,
        fontFamily: 'var(--font-sans)',
        fontWeight: on ? 600 : 400,
        background: on ? 'var(--violet-violet-500)' : 'transparent',
        color: on ? '#fff' : 'var(--text-body)'
      },
      onMouseEnter: e => {
        if (!on) e.currentTarget.style.background = 'var(--violet-violet-50)';
      },
      onMouseLeave: e => {
        if (!on) e.currentTarget.style.background = 'transparent';
      }
    }, d);
  }))), (error || helper) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 4px',
      fontSize: 12,
      color: error ? 'var(--red-red-500)' : 'var(--text-muted)'
    }
  }, error || helper));
}
const navBtn = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 32,
  height: 32,
  borderRadius: '50%',
  border: 'none',
  background: 'var(--gray-gray-200)',
  cursor: 'pointer',
  color: 'var(--text-body)'
};
Object.assign(__ds_scope, { DatePicker, __ds_default_components_forms_DatePicker_1akgv8s: DatePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DatePicker.jsx", error: String((e && e.message) || e) }); }

// components/forms/DropdownMenu.jsx
try { (() => {
/**
 * Floating menu surface. Renders a list of items (label + optional icon,
 * destructive flag, disabled, dividers) in a rounded, shadowed card.
 * `items`: [{ label, icon?, onClick?, destructive?, disabled?, divider? }]
 */
function DropdownMenu({
  items = [],
  width = 240,
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width,
      padding: 6,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, items.map((it, i) => it.divider ? /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 1,
      background: 'var(--border-subtle)',
      margin: '6px 4px'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => !it.disabled && it.onClick && it.onClick(),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 12px',
      borderRadius: 'var(--radius-md)',
      cursor: it.disabled ? 'not-allowed' : 'pointer',
      opacity: it.disabled ? 0.5 : 1,
      fontSize: 16,
      color: it.destructive ? 'var(--red-red-600)' : 'var(--text-body)',
      fontWeight: 500
    },
    onMouseEnter: e => {
      if (!it.disabled) e.currentTarget.style.background = it.destructive ? 'var(--red-red-50)' : 'var(--gray-gray-200)';
    },
    onMouseLeave: e => e.currentTarget.style.background = 'transparent'
  }, it.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: it.icon,
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, it.label))));
}
Object.assign(__ds_scope, { DropdownMenu, __ds_default_components_forms_DropdownMenu_d8cw9e: DropdownMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DropdownMenu.jsx", error: String((e && e.message) || e) }); }

// components/forms/InputText.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Wiipo text field — pill-shaped, with optional label (+required mark &
 * character counter), leading/trailing icon, helper text and error state.
 */
function InputText({
  label,
  value,
  defaultValue,
  onChange,
  placeholder = '',
  helper,
  error,
  required = false,
  disabled = false,
  maxLength,
  startIcon,
  endIcon,
  type = 'text',
  filled = false,
  style,
  className,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  const [inner, setInner] = useState(defaultValue ?? '');
  const val = value !== undefined ? value : inner;
  const set = e => {
    if (value === undefined) setInner(e.target.value);
    onChange && onChange(e);
  };
  const borderColor = error ? 'var(--red-red-500)' : focus ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
  const bg = disabled ? 'var(--gray-gray-200)' : filled ? 'var(--gray-gray-200)' : 'var(--surface-card)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: '100%',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 4px'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, label), required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--red-red-500)',
      fontSize: 14
    }
  }, "*"), maxLength && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, String(val).length, "/", maxLength)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 48,
      padding: '0 16px',
      borderRadius: 'var(--radius-full)',
      background: bg,
      boxSizing: 'border-box',
      border: `1px solid ${borderColor}`,
      boxShadow: focus && !error ? '0 0 0 3px var(--violet-violet-100)' : 'none',
      transition: 'border-color .15s, box-shadow .15s',
      opacity: disabled ? 0.6 : 1
    }
  }, startIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: startIcon,
    size: 20,
    style: {
      color: 'var(--gray-gray-500)'
    }
  }), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: val,
    onChange: set,
    placeholder: placeholder,
    disabled: disabled,
    maxLength: maxLength,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontWeight: 400,
      fontSize: 16,
      color: 'var(--text-strong)'
    }
  }, rest)), endIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: endIcon,
    size: 20,
    style: {
      color: 'var(--gray-gray-500)'
    }
  })), (error || helper) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 4px',
      fontSize: 12,
      color: error ? 'var(--red-red-500)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { InputText, __ds_default_components_forms_InputText_8t21r9: InputText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InputText.jsx", error: String((e && e.message) || e) }); }

// components/forms/MonthPicker.jsx
try { (() => {
const {
  useState
} = React;
const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

/** Month/year field with a pop-over 12-month grid. */
function MonthPicker({
  label,
  value,
  onChange,
  placeholder = 'Selecione o mês',
  helper,
  error,
  disabled = false,
  style,
  className
}) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(value || null); // { month, year }
  const [year, setYear] = useState(value && value.year || new Date().getFullYear());
  const pick = month => {
    const v = {
      month,
      year
    };
    setSel(v);
    onChange && onChange(v);
    setOpen(false);
  };
  const border = error ? 'var(--red-red-500)' : open ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 302,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      padding: '0 4px'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 48,
      padding: '0 16px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-card)',
      border: `1px solid ${border}`,
      cursor: 'pointer',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: sel ? 'var(--text-strong)' : 'var(--gray-gray-400)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconCalendarDays",
    size: 20,
    style: {
      color: 'var(--gray-gray-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, sel ? `${MONTHS[sel.month]} ${sel.year}` : placeholder)), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: label ? 84 : 56,
      left: 0,
      zIndex: 20,
      width: 302,
      padding: 16,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setYear(y => y - 1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronLeft",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 16,
      color: 'var(--text-strong)'
    }
  }, year), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setYear(y => y + 1),
    style: navBtn
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronRight",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 6
    }
  }, MONTHS.map((mo, i) => {
    const on = sel && sel.month === i && sel.year === year;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => pick(i),
      style: {
        height: 44,
        borderRadius: 'var(--radius-md)',
        border: 'none',
        cursor: 'pointer',
        fontSize: 14,
        fontFamily: 'var(--font-sans)',
        fontWeight: on ? 600 : 500,
        background: on ? 'var(--violet-violet-500)' : 'var(--gray-gray-200)',
        color: on ? '#fff' : 'var(--text-body)'
      }
    }, mo);
  }))), (error || helper) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 4px',
      fontSize: 12,
      color: error ? 'var(--red-red-500)' : 'var(--text-muted)'
    }
  }, error || helper));
}
const navBtn = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 32,
  height: 32,
  borderRadius: '50%',
  border: 'none',
  background: 'var(--gray-gray-200)',
  cursor: 'pointer',
  color: 'var(--text-body)'
};
Object.assign(__ds_scope, { MonthPicker, __ds_default_components_forms_MonthPicker_1a1cgpg: MonthPicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/MonthPicker.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Select — pill trigger matching InputText, with a chevron and a floating
 * option list. Supports label, helper, error, disabled.
 */
function Select({
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  placeholder = 'Selecione',
  helper,
  error,
  required = false,
  disabled = false,
  style,
  className
}) {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const val = value !== undefined ? value : inner;
  const opts = options.map(o => typeof o === 'string' ? {
    label: o,
    value: o
  } : o);
  const current = opts.find(o => o.value === val);
  const pick = o => {
    if (value === undefined) setInner(o.value);
    onChange && onChange(o.value);
    setOpen(false);
  };
  const borderColor = error ? 'var(--red-red-500)' : open ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: '100%',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 4px'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, label), required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--red-red-500)',
      fontSize: 14
    }
  }, "*")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 48,
      padding: '0 16px',
      width: '100%',
      borderRadius: 'var(--radius-full)',
      background: disabled ? 'var(--gray-gray-200)' : 'var(--surface-card)',
      border: `1px solid ${borderColor}`,
      boxShadow: open && !error ? '0 0 0 3px var(--violet-violet-100)' : 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxSizing: 'border-box',
      opacity: disabled ? 0.6 : 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: current ? 'var(--text-strong)' : 'var(--gray-gray-400)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, current ? current.label : placeholder), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? 'IconChevronUp' : 'IconChevronDown',
    size: 20,
    style: {
      color: 'var(--gray-gray-500)'
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: label ? 84 : 56,
      left: 0,
      right: 0,
      zIndex: 20,
      padding: 6,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      maxHeight: 260,
      overflowY: 'auto'
    }
  }, opts.map((o, i) => {
    const sel = o.value === val;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      onClick: () => pick(o),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 12px',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        fontSize: 16,
        color: sel ? 'var(--violet-violet-600)' : 'var(--text-body)',
        fontWeight: sel ? 600 : 400,
        background: sel ? 'var(--violet-violet-50)' : 'transparent'
      },
      onMouseEnter: e => {
        if (!sel) e.currentTarget.style.background = 'var(--gray-gray-200)';
      },
      onMouseLeave: e => {
        if (!sel) e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, o.label), sel && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "IconCheck",
      size: 18
    }));
  })), (error || helper) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 4px',
      fontSize: 12,
      color: error ? 'var(--red-red-500)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { Select, __ds_default_components_forms_Select_k3ngq8: Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/TimePicker.jsx
try { (() => {
const {
  useState
} = React;
const pad = n => String(n).padStart(2, '0');

/** Time field with pop-over hour + minute scroll columns (24h). */
function TimePicker({
  label,
  value,
  onChange,
  placeholder = '--:--',
  minuteStep = 5,
  helper,
  error,
  disabled = false,
  style,
  className
}) {
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(value || null); // { h, m }
  const set = (h, m) => {
    const v = {
      h,
      m
    };
    setSel(v);
    onChange && onChange(v);
  };
  const border = error ? 'var(--red-red-500)' : open ? 'var(--violet-violet-500)' : 'var(--border-subtle)';
  const hours = Array.from({
    length: 24
  }, (_, i) => i);
  const mins = Array.from({
    length: Math.floor(60 / minuteStep)
  }, (_, i) => i * minuteStep);
  const col = {
    flex: 1,
    maxHeight: 200,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 2
  };
  const cell = on => ({
    padding: '8px 0',
    textAlign: 'center',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    fontSize: 15,
    fontWeight: on ? 600 : 400,
    background: on ? 'var(--violet-violet-500)' : 'transparent',
    color: on ? '#fff' : 'var(--text-body)'
  });
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 200,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      padding: '0 4px'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 48,
      padding: '0 16px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-card)',
      border: `1px solid ${border}`,
      cursor: 'pointer',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: sel ? 'var(--text-strong)' : 'var(--gray-gray-400)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconClock3",
    size: 20,
    style: {
      color: 'var(--gray-gray-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, sel ? `${pad(sel.h)}:${pad(sel.m)}` : placeholder)), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: label ? 84 : 56,
      left: 0,
      zIndex: 20,
      width: 200,
      padding: 8,
      display: 'flex',
      gap: 4,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-default)',
      boxShadow: 'var(--shadow-lg)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: col
  }, hours.map(h => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: cell(sel && sel.h === h),
    onClick: () => set(h, sel ? sel.m : 0)
  }, pad(h)))), /*#__PURE__*/React.createElement("div", {
    style: col
  }, mins.map(m => /*#__PURE__*/React.createElement("div", {
    key: m,
    style: cell(sel && sel.m === m),
    onClick: () => set(sel ? sel.h : 0, m)
  }, pad(m))))), (error || helper) && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 4px',
      fontSize: 12,
      color: error ? 'var(--red-red-500)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { TimePicker, __ds_default_components_forms_TimePicker_69ljbx: TimePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TimePicker.jsx", error: String((e && e.message) || e) }); }

// components/navigation/AppBar.jsx
try { (() => {
/**
 * Top app bar. A leading control (back / menu), a centered or leading title,
 * and optional trailing action slot. `variant`:
 *  - default: white bar, dark title
 *  - brand: violet bar, white title
 *  - transparent: no background
 */
function AppBar({
  title = 'Título',
  variant = 'default',
  leadingIcon = 'IconChevronLeft',
  onLeading,
  actions,
  centerTitle = true,
  style,
  className
}) {
  const brand = variant === 'brand';
  const bg = brand ? 'var(--violet-violet-500)' : variant === 'transparent' ? 'transparent' : 'var(--surface-card)';
  const fg = brand ? 'var(--gray-gray-50)' : 'var(--text-strong)';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 56,
      padding: '0 8px',
      background: bg,
      borderBottom: variant === 'default' ? '1px solid var(--border-subtle)' : 'none',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      color: fg,
      ...style
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onLeading,
    "aria-label": "Voltar",
    style: {
      display: 'flex',
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: fg,
      borderRadius: '50%'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: 24
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontWeight: 700,
      fontSize: 20,
      textAlign: centerTitle ? 'center' : 'left',
      color: fg,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      minWidth: leadingIcon && centerTitle ? 40 : 0,
      justifyContent: 'flex-end'
    }
  }, actions));
}
Object.assign(__ds_scope, { AppBar, __ds_default_components_navigation_AppBar_1rzuzzj: AppBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/AppBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BottomBar.jsx
try { (() => {
/**
 * Bottom action bar — a sticky footer surface (white, top hairline + shadow)
 * that hosts primary/secondary action buttons. `alignment="horizontal"` lays
 * them side-by-side; `"vertical"` stacks them full-width.
 */
function BottomBar({
  children,
  alignment = 'horizontal',
  style,
  className
}) {
  const vertical = alignment === 'vertical';
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      flexDirection: vertical ? 'column' : 'row',
      gap: 12,
      padding: 16,
      background: 'var(--surface-card)',
      boxShadow: 'inset 0 1px 0 var(--border-subtle), 0 -4px 12px -6px rgba(0,0,0,0.12)',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { BottomBar, __ds_default_components_navigation_BottomBar_4ggvk3: BottomBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BottomBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
/**
 * Breadcrumb trail. `items`: [{ label, href?, onClick? }]. The last item is
 * the current page (bold, non-interactive); separators are chevrons.
 */
function Breadcrumb({
  items = [],
  separator = 'IconChevronRight',
  style,
  className
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: className,
    "aria-label": "breadcrumb",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      flexWrap: 'wrap',
      ...style
    }
  }, items.map((it, i) => {
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, last ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        color: 'var(--text-strong)'
      }
    }, it.label) : /*#__PURE__*/React.createElement("a", {
      href: it.href || '#',
      onClick: it.onClick,
      style: {
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--text-muted)',
        textDecoration: 'none'
      },
      onMouseEnter: e => e.currentTarget.style.color = 'var(--violet-violet-500)',
      onMouseLeave: e => e.currentTarget.style.color = 'var(--text-muted)'
    }, it.label), !last && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: separator,
      size: 16,
      style: {
        color: 'var(--gray-gray-400)'
      }
    }));
  }));
}
Object.assign(__ds_scope, { Breadcrumb, __ds_default_components_navigation_Breadcrumb_1j6vgds: Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Bottom navigation — a floating white pill bar (mobile). Each tab is an
 * icon + label; the active tab is violet. Optional per-tab count badge.
 * `tabs`: [{ icon, label, badge? }]
 */
function NavBar({
  tabs = [{
    icon: 'IconHouse',
    label: 'Início'
  }, {
    icon: 'IconCreditCard',
    label: 'Flex'
  }, {
    icon: 'IconCircleDollarSign',
    label: 'Holerite'
  }, {
    icon: 'IconMessageCircleMore',
    label: 'Social',
    badge: 2
  }, {
    icon: 'IconMenu',
    label: 'Menu'
  }],
  active,
  defaultActive = 0,
  onChange,
  style,
  className
}) {
  const [inner, setInner] = useState(defaultActive);
  const cur = active !== undefined ? active : inner;
  const pick = i => {
    if (active === undefined) setInner(i);
    onChange && onChange(i);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'inline-flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 4,
      padding: '8px 16px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-card)',
      border: '1px solid var(--gray-gray-200)',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, tabs.map((t, i) => {
    const on = cur === i;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => pick(i),
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        padding: '4px 10px',
        color: on ? 'var(--violet-violet-500)' : 'var(--gray-gray-500)',
        transition: 'color .15s'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon,
      size: 24
    }), t.badge != null && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: -4,
        right: -6
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.BadgeSymbol, {
      tone: "negative",
      number: t.badge,
      size: 16
    }))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: on ? 600 : 500
      }
    }, t.label));
  }));
}
Object.assign(__ds_scope, { NavBar, __ds_default_components_navigation_NavBar_136s9f: NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Pagination — prev / next chevrons with numbered page pills (and ellipses
 * for large ranges). The current page is a filled violet pill.
 */
function Pagination({
  total = 10,
  page,
  defaultPage = 1,
  onChange,
  tone = 'primary',
  style,
  className
}) {
  const [inner, setInner] = useState(defaultPage);
  const cur = page !== undefined ? page : inner;
  const go = p => {
    if (p < 1 || p > total) return;
    if (page === undefined) setInner(p);
    onChange && onChange(p);
  };
  const fill = tone === 'neutral' ? 'var(--gray-gray-700)' : 'var(--violet-violet-500)';
  const pages = [];
  const push = p => pages.push(p);
  if (total <= 7) {
    for (let i = 1; i <= total; i++) push(i);
  } else {
    push(1);
    if (cur > 3) push('…');
    for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) push(i);
    if (cur < total - 2) push('…');
    push(total);
  }
  const nav = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    borderRadius: '50%',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    color: 'var(--text-body)'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => go(cur - 1),
    disabled: cur === 1,
    style: {
      ...nav,
      opacity: cur === 1 ? 0.4 : 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronLeft",
    size: 18
  })), pages.map((p, i) => p === '…' ? /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 36,
      textAlign: 'center',
      color: 'var(--text-muted)'
    }
  }, "\u2026") : /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    onClick: () => go(p),
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 14,
      background: p === cur ? fill : 'transparent',
      color: p === cur ? '#fff' : 'var(--text-body)'
    }
  }, p)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => go(cur + 1),
    disabled: cur === total,
    style: {
      ...nav,
      opacity: cur === total ? 0.4 : 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "IconChevronRight",
    size: 18
  })));
}
Object.assign(__ds_scope, { Pagination, __ds_default_components_navigation_Pagination_16xqq9v: Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Separator.jsx
try { (() => {
/**
 * Separator — a hairline divider. `alignment="horizontal"` is a full-width
 * rule; `"vertical"` is a stretch-height line. Optional centered `label`.
 */
function Separator({
  alignment = 'horizontal',
  label,
  style,
  className
}) {
  if (alignment === 'vertical') {
    return /*#__PURE__*/React.createElement("div", {
      className: className,
      role: "separator",
      style: {
        width: 1,
        alignSelf: 'stretch',
        background: 'var(--border-default)',
        ...style
      }
    });
  }
  if (label) {
    return /*#__PURE__*/React.createElement("div", {
      className: className,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontFamily: 'var(--font-sans)',
        ...style
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--border-default)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 500,
        color: 'var(--text-muted)'
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'var(--border-default)'
      }
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    role: "separator",
    style: {
      height: 1,
      width: '100%',
      background: 'var(--border-default)',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Separator, __ds_default_components_navigation_Separator_dslqbu: Separator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Separator.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const {
  useState
} = React;
/**
 * Tabs — a horizontal set of section tabs with an underline indicator on the
 * active tab. `tabs`: (string | { label, icon? })[]. Full-width or hugging.
 */
function Tabs({
  tabs = ['Um', 'Dois', 'Três'],
  active,
  defaultActive = 0,
  onChange,
  fullWidth = false,
  style,
  className
}) {
  const [inner, setInner] = useState(defaultActive);
  const cur = active !== undefined ? active : inner;
  const pick = i => {
    if (active === undefined) setInner(i);
    onChange && onChange(i);
  };
  const items = tabs.map(t => typeof t === 'string' ? {
    label: t
  } : t);
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      borderBottom: '1px solid var(--border-subtle)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, items.map((t, i) => {
    const on = cur === i;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: () => pick(i),
      style: {
        flex: fullWidth ? 1 : 'initial',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        padding: '12px 16px',
        fontFamily: 'var(--font-sans)',
        fontWeight: on ? 600 : 500,
        fontSize: 14,
        color: on ? 'var(--violet-violet-500)' : 'var(--text-muted)',
        boxShadow: on ? 'inset 0 -2px 0 var(--violet-violet-500)' : 'none',
        transition: 'color .15s',
        whiteSpace: 'nowrap'
      }
    }, t.icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon,
      size: 18
    }), t.label);
  }));
}
Object.assign(__ds_scope, { Tabs, __ds_default_components_navigation_Tabs_14bb2wz: Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/BenefitScreen.jsx
try { (() => {
// Wiipo app — Benefit detail. Exposes window.BenefitScreen.
function BenefitScreen({
  benefit,
  onBack
}) {
  const DS = window.WiipoDesignSystem_314c64;
  const {
    AppBar,
    Button,
    Tabs,
    Badge,
    Icon,
    Separator
  } = DS;
  const b = benefit || {
    icon: 'IconUntensils',
    label: 'Alimentação',
    value: 840,
    tone: 'orange'
  };
  const money = v => 'R$ ' + v.toLocaleString('pt-BR', {
    minimumFractionDigits: 2
  });
  const tint = {
    orange: 'var(--orange-orange-500)',
    green: 'var(--green-green-600)',
    blue: 'var(--blue-blue-500)',
    pink: 'var(--pink-pink-600)'
  }[b.tone] || 'var(--violet-violet-500)';
  const [tab, setTab] = React.useState(0);
  const rows = [{
    name: 'iFood',
    date: '05 mai · 20:12',
    amt: -54.30
  }, {
    name: 'Padaria Aurora',
    date: '05 mai · 08:03',
    amt: -18.50
  }, {
    name: 'Crédito mensal',
    date: '01 mai',
    amt: 840.00
  }, {
    name: 'Restaurante Sabor & Cia',
    date: '28 abr',
    amt: -42.00
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement(AppBar, {
    title: b.label,
    variant: "default",
    onLeading: onBack,
    actions: /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40
      }
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 20,
      padding: 20,
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: 'color-mix(in srgb,' + tint + ' 14%, white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b.icon,
    size: 26,
    style: {
      color: tint
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      fontWeight: 500
    }
  }, "Saldo dispon\xEDvel"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 28,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, money(b.value))), /*#__PURE__*/React.createElement(Badge, {
    tone: "positive",
    style: {
      marginLeft: 'auto'
    }
  }, "Ativo")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md",
    style: {
      flex: 1
    },
    startIcon: "IconBarcode"
  }, "Pagar"), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    variant: "outline",
    tone: "neutral",
    style: {
      flex: 1
    },
    startIcon: "IconCreditCard"
  }, "Cart\xE3o")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: ['Extrato', 'Regras'],
    active: tab,
    onChange: setTab,
    fullWidth: true
  })), tab === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20
    }
  }, rows.map((t, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'var(--gray-gray-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.amt < 0 ? 'IconShoppingBag' : 'IconBanknoteArrowDown',
    size: 20,
    style: {
      color: 'var(--gray-gray-600)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, t.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, t.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 14,
      fontWeight: 700,
      color: t.amt < 0 ? 'var(--text-strong)' : 'var(--green-green-600)'
    }
  }, t.amt < 0 ? '- ' : '+ ', money(Math.abs(t.amt)))), i < rows.length - 1 && /*#__PURE__*/React.createElement(Separator, null)))) : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      fontSize: 14,
      color: 'var(--text-body)',
      lineHeight: 1.6
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 0
    }
  }, "Este benef\xEDcio segue as regras definidas pelo seu empregador:"), /*#__PURE__*/React.createElement("ul", {
    style: {
      paddingLeft: 18,
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("li", null, "Uso exclusivo em estabelecimentos da categoria ", b.label, "."), /*#__PURE__*/React.createElement("li", null, "Saldo acumul\xE1vel entre meses."), /*#__PURE__*/React.createElement("li", null, "N\xE3o permite saque em esp\xE9cie.")))));
}
window.BenefitScreen = BenefitScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/BenefitScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/HomeScreen.jsx
try { (() => {
// Wiipo app — Home / dashboard. Exposes window.HomeScreen.
function HomeScreen({
  onOpenBenefit
}) {
  const DS = window.WiipoDesignSystem_314c64;
  const {
    AppBar,
    IconButton,
    Badge,
    BadgeSymbol,
    Icon,
    Disclaimer
  } = DS;
  const money = v => 'R$ ' + v.toLocaleString('pt-BR', {
    minimumFractionDigits: 2
  });
  const benefits = [{
    icon: 'IconUntensils',
    label: 'Alimentação',
    value: 840.00,
    tone: 'orange'
  }, {
    icon: 'IconShoppingBasket',
    label: 'Refeição',
    value: 620.50,
    tone: 'green'
  }, {
    icon: 'IconCar',
    label: 'Mobilidade',
    value: 300.00,
    tone: 'blue'
  }, {
    icon: 'IconGift',
    label: 'Cultura',
    value: 100.00,
    tone: 'pink'
  }];
  const tx = [{
    icon: 'IconUntensils',
    name: 'Restaurante Sabor & Cia',
    date: 'Hoje · 12:34',
    amt: -38.90
  }, {
    icon: 'IconBanknoteArrowDown',
    name: 'Crédito de benefício',
    date: 'Ontem',
    amt: 840.00
  }, {
    icon: 'IconShoppingCart',
    name: 'Supermercado Dia',
    date: '02 mai',
    amt: -126.47
  }];
  const tint = {
    orange: ['var(--orange-orange-100)', 'var(--orange-orange-500)'],
    green: ['var(--green-green-100)', 'var(--green-green-600)'],
    blue: ['var(--blue-blue-100)', 'var(--blue-blue-500)'],
    pink: ['var(--pink-pink-100)', 'var(--pink-pink-600)']
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      overflowY: 'auto',
      background: 'var(--surface-page)',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--violet-violet-500)',
      padding: '48px 20px 28px',
      borderRadius: '0 0 24px 24px',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'rgba(255,255,255,.18)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "IconUser",
    size: 22
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      opacity: .85
    }
  }, "Ol\xE1,"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700
    }
  }, "Marina Alves"))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "IconBell",
    variant: "ghost",
    tone: "white"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 4,
      right: 4
    }
  }, /*#__PURE__*/React.createElement(BadgeSymbol, {
    tone: "negative",
    number: 2,
    size: 16
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      opacity: .85
    }
  }, "Saldo total dispon\xEDvel"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 34,
      fontWeight: 700,
      letterSpacing: '-.5px'
    }
  }, money(1860.50)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      marginTop: 20
    }
  }, [['IconSend', 'Transferir'], ['IconBarcode', 'Pagar'], ['IconPix', 'Pix'], ['IconReceipt', 'Extrato']].map(([ic, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 46,
      borderRadius: '50%',
      background: 'rgba(255,255,255,.16)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 22
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 500
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 100px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-strong)',
      marginBottom: 12
    }
  }, "Meus benef\xEDcios"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, benefits.map(b => /*#__PURE__*/React.createElement("button", {
    key: b.label,
    onClick: () => onOpenBenefit && onOpenBenefit(b),
    style: {
      textAlign: 'left',
      border: '1px solid var(--border-subtle)',
      background: 'var(--surface-card)',
      borderRadius: 16,
      padding: 14,
      cursor: 'pointer',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: tint[b.tone][0],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b.icon,
    size: 22,
    style: {
      color: tint[b.tone][1]
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)',
      fontWeight: 500
    }
  }, b.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, money(b.value))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '24px 0 12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-strong)'
    }
  }, "\xDAltimas transa\xE7\xF5es"), /*#__PURE__*/React.createElement(Badge, {
    tone: "primary",
    variant: "outline"
  }, "Ver tudo")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 16,
      border: '1px solid var(--border-subtle)',
      overflow: 'hidden'
    }
  }, tx.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 16px',
      borderTop: i ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'var(--gray-gray-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.icon,
    size: 20,
    style: {
      color: 'var(--gray-gray-600)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, t.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, t.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 14,
      fontWeight: 700,
      color: t.amt < 0 ? 'var(--text-strong)' : 'var(--green-green-600)'
    }
  }, t.amt < 0 ? '- ' : '+ ', money(Math.abs(t.amt)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Disclaimer, {
    tone: "neutral"
  }, "Saldos atualizados a cada 24h. Valores sujeitos \xE0s regras do seu empregador."))));
}
window.HomeScreen = HomeScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/LoginScreen.jsx
try { (() => {
// Wiipo app — Login / OTP screen. Exposes window.LoginScreen.
const {
  useState
} = React;
function LoginScreen({
  onLogin
}) {
  const DS = window.WiipoDesignSystem_314c64;
  const {
    Button,
    InputText,
    InputOTP,
    Link,
    Icon
  } = DS;
  const [step, setStep] = useState('cpf');
  const wrap = {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    background: 'var(--surface-card)',
    padding: '48px 24px 24px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96,
      height: 34,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "IconWiipo",
    size: 34,
    style: {
      color: 'var(--violet-violet-500)',
      width: 96
    }
  })), step === 'cpf' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 28,
      color: 'var(--text-strong)',
      margin: '0 0 8px'
    }
  }, "Bem-vindo de volta"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--text-muted)',
      margin: '0 0 32px'
    }
  }, "Acesse com o seu CPF para continuar."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(InputText, {
    label: "CPF",
    placeholder: "000.000.000-00",
    startIcon: "IconUser"
  }), /*#__PURE__*/React.createElement(InputText, {
    label: "Senha",
    placeholder: "Sua senha",
    type: "password",
    startIcon: "IconLock",
    endIcon: "IconEye"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Link, {
    tone: "primary",
    size: "md"
  }, "Esqueci minha senha")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    style: {
      width: '100%'
    },
    onClick: () => setStep('otp')
  }, "Entrar")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 28,
      color: 'var(--text-strong)',
      margin: '0 0 8px'
    }
  }, "Confirme o c\xF3digo"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--text-muted)',
      margin: '0 0 32px'
    }
  }, "Enviamos um c\xF3digo de 4 d\xEDgitos para o seu celular."), /*#__PURE__*/React.createElement(InputOTP, {
    length: 4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Link, {
    tone: "primary",
    size: "md",
    startIcon: "IconRotateCw"
  }, "Reenviar c\xF3digo")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    style: {
      width: '100%'
    },
    onClick: onLogin
  }, "Confirmar"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Link, {
    tone: "neutral",
    size: "md",
    onClick: () => setStep('cpf')
  }, "Voltar"))));
}
window.LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/LoginScreen.jsx", error: String((e && e.message) || e) }); }

if (__ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 === undefined) __ds_scope.__ds_default_components_icons_icon_data_12stud1$1nb03e1 = __ds_scope.__ds_default_components_icons_icon_data_12stud1;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Link = __ds_scope.Link;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.BadgeInteractive = __ds_scope.BadgeInteractive;

__ds_ns.BadgeSymbol = __ds_scope.BadgeSymbol;

__ds_ns.Disclaimer = __ds_scope.Disclaimer;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.DatePicker = __ds_scope.DatePicker;

__ds_ns.DropdownMenu = __ds_scope.DropdownMenu;

__ds_ns.InputOTP = __ds_scope.InputOTP;

__ds_ns.InputText = __ds_scope.InputText;

__ds_ns.InputTextArea = __ds_scope.InputTextArea;

__ds_ns.MonthPicker = __ds_scope.MonthPicker;

__ds_ns.RadioButton = __ds_scope.RadioButton;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.TimePicker = __ds_scope.TimePicker;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.AppBar = __ds_scope.AppBar;

__ds_ns.BottomBar = __ds_scope.BottomBar;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.Pagination = __ds_scope.Pagination;

__ds_ns.Separator = __ds_scope.Separator;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
