const ControlboxMenu = [{
    title: 'Conditions',
    controls: ['If', 'Switch']
}, {
    title: 'Error handling',
    controls: ['TryCatch', 'Rethrow', 'Throw']
}, {
    title: 'Loops',
    controls: ['While', 'DoWhile', 'For', 'ForEach', 'Flow', 'Label', 'GoTo', 'EndLoop', 'ContinueLoop']
}, {
    title: 'Other',
    controls: ['Assign', 'Sequence', 'Wait']
}, {
    title: 'Processes',
    controls: ['StartProcess', 'CloseProcess']
}, {
    title: 'Windows',
    controls: ['AttachWindow', 'GetActiveWindow', 'CloseWindow', 'HideWindow', 'ShowWindow', 'MaximizeWindow', 'MinimizeWindow', 'RestoreWindow', 'ResizeWindow', 'MoveWindow']
}, {
    title: 'Text',
    controls: ['SendText']
}, {
    title: 'Image',
    controls: ['TakeScreenshot']
}, {
    title: 'Controls',
    controls: ['Invoke', 'SetValue', 'GetValue', 'SelectionState', 'ExpandCollapse', 'SetFocus']
}, {
    title: 'Mouse',
    controls: ['Click', 'DoubleClick', 'MouseMove', 'MouseKey']
}, {
    title: 'OCR',
    controls: ['SearchTextAndClick', 'SearchTextAndHover', 'RecognizeAndGetText', 'WaitForText']
}, {
    title: 'Variables',
    controls: ['SetVariable']
}, {
    title: 'Keyboard',
    controls: ['KeyEvent', 'PressKey']
}, {
    title: 'Clipboard',
    controls: ['SetClipboard', 'GetClipboard', 'ClearClipboard']
}, {
    title: 'File',
    controls: [
        'WriteFile', 'AppendFile', 'DeleteFile', 'CopyFile', 'MoveFile', 'FileExists', 'DownloadFile',
        'ReadFile', 'OpenFile', 'RenameFile', 'TouchFile', 'GetFiles', 'ArchiveCompress', 'ArchiveExtract',
        'WaitForFile', 'CreateShortcut', 'EmptyRecycleBin'
    ]
}]
export default ControlboxMenu