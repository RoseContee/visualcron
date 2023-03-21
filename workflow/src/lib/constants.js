export const CONTROLBOX = 'controlbox', DIALOG = 'dialog', DRAG_DATA_FORMAT = 'dragging'

export const operators = [
    'Equal', 'Not Equal', 'Contains', 'Smaller', 'Larger', 'SmallerOrEqual',
    'LargerOrEqual', 'NotContains', 'NotCheck', 'RegExMatch', 'RegExNoMatch',
]

export const types = [
    'Boolean', 'Decimal', 'Double', 'Date Time', 'Int16', 'Int32', 'Int64', 'String',
]

export const cases = [
    '(null)', '(empty)',
]

export const exceptions = [
    'System.ArgumentException', 'System.NullReferenceException', 'System.IO.IOException',
    'System.InvalidOperationException', 'System.Exception', 'Browse for Types...',
]

export const fieldSeparators = [
    'Colon', 'Semicolon', 'Comma', 'Pipe', 'Tab', 'Blankspace',
    'Tilde', 'None', 'Equal', 'Cr', 'CrLF', 'Lf',
]

export const lineBreaks = [
    'Cr', 'CrLf', 'Lf', 'Comma', 'SemiColon', 'Pipe', 'Tab', 'NoLineBreak',
]