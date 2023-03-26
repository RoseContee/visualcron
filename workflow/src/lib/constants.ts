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
    MOUSE_KEY = [
        'None', 'Left', 'Right', 'Middle', 'XButton1', 'XButton2', 'HScroll', 'VScroll'
    ],
    MOUSE_KEY_STATUS = [
        'Up', 'Down'
    ]