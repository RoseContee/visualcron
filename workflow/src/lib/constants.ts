export const DRAG_DATA_FORMAT = 'dragging',
    CONTROLBOX = 'controlbox',
    DIALOG = 'dialog',
    OPERATORS = [
        'Equal', 'Not Equal', 'Contains', 'Smaller', 'Larger', 'SmallerOrEqual',
        'LargerOrEqual', 'NotContains', 'NotCheck', 'RegExMatch', 'RegExNoMatch',
    ],
    TYPES = [
        'Boolean', 'Decimal', 'Double', 'Date Time', 'Int16', 'Int32', 'Int64', 'String',
    ],
    CASES = [
        '(null)', '(empty)',
    ],
    EXCEPTIONS = [
        'System.ArgumentException', 'System.NullReferenceException', 'System.IO.IOException',
        'System.InvalidOperationException', 'System.Exception', 'Browse for Types...',
    ],
    FIELD_SEPARATORS = [
        'Colon', 'Semicolon', 'Comma', 'Pipe', 'Tab', 'Blankspace',
        'Tilde', 'None', 'Equal', 'Cr', 'CrLF', 'Lf',
    ],
    LINE_BREAKS = [
        'Cr', 'CrLf', 'Lf', 'Comma', 'SemiColon', 'Pipe', 'Tab', 'NoLineBreak',
    ],
    VARIABLE_TYPE = [
        'User', 'Job'
    ],
    MOUSE_KEYS = [
        'None', 'Left', 'Right', 'Middle', 'XButton1', 'XButton2', 'HScroll', 'VScroll'
    ],
    KEY_STATUS = [
        'Up', 'Down'
    ],
    KEYBOARD_KEYS = [
        'None', 'LButton', 'RButton', 'Cancel', 'MButton', 'XButton1', 'XButton2', 'Backspace', 'Tab',
        'LineFeed', 'Clear', 'Return', 'LShiftKey', 'Control', 'Alt', 'Pause', 'Capital', 'HanguelMode',
        'JunjaMode', 'FinalMode', 'HanjsMode', 'Escape', 'IMEConvert', 'IMENonconvert', 'IMEAccept',
        'IMEModeChange', 'Space', 'PageUp', 'PageDown', 'End', 'Home', 'Left', 'Up', 'Right', 'Down',
        'Select', 'Print', 'Execute', 'PrintScreen', 'Insert', 'Delete', 'Help', 'D0', 'D1', 'D2', 'D3',
        'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L',
        'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'LWin', 'RWin', 'Apps',
        'Sleep', 'NumPad0', 'NumPad1', 'NumPad2', 'NumPad3', 'NumPad4', 'NumPad5', 'NumPad6', 'NumPad7',
        'NumPad8', 'NumPad9', 'Multiply', 'Add', 'Separator', 'Subtract', 'Decimal', 'Divide', 'F1', 'F2',
        'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'F13', 'F14', 'F15', 'F16', 'F17',
        'F18', 'F19', 'F20', 'F21', 'F22', 'F23', 'F24', 'NumLock', 'Scroll', 'LShift', 'RShift', 'LControlKey',
        'RControl', 'LAlt', 'RMenu', 'BrowserBack', 'BrowserForward', 'BrowserRefresh', 'BrowserStop',
        'BrowserSeach', 'BrowserFavorites', 'BrowserHome', 'VolumnMute', 'VolumnDown', 'VolumnUp', 'MediaNextTrack',
        'MediaPreviousTrack', 'MediaStop', 'MediaPlayPause', 'LaunchMail', 'SelectMedia', 'LaunchApplication1',
        'LaunchApplication2', 'OemSemicolon', 'Oemplus', 'Oemcomma', 'OemMinus', 'OemPeriod', 'Oem2', 'Oemtilde',
        'OemOpenBrackets', 'Oem5', 'OemCloseBrackets', 'OemQuotes', 'Oem8', 'OemBackslash', 'ProcessKey',
        'Packets', 'Attn', 'Crsel', 'Exsel', 'EraseEof', 'Play', 'Zoom', 'NoName', 'Pa1', 'OemClear'
    ],
    SHEET_ORIENTATION = [
        'Portrait', 'Landscape'
    ]