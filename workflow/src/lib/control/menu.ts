const ControlboxMenu = [{
    title: 'Conditions',
    controls: ['ConditionsIf', 'ConditionsSwitch']
}, {
    title: 'Error handling',
    controls: ['ErrorHandlingTryCatch', 'ErrorHandlingRethrow', 'ErrorHandlingThrow']
}, {
    title: 'Loops',
    controls: [
        'LoopsWhile', 'LoopsDoWhile', 'LoopsFor', 'LoopsForEach', 'LoopsFlow',
        'LoopsLabel', 'LoopsGoTo', 'LoopsEndLoop', 'LoopsContinueLoop'
    ]
}, {
    title: 'Other',
    controls: ['OtherAssign', 'OtherSequence', 'OtherWait']
}, {
    title: 'Processes',
    controls: ['ProcessesStartProcess', 'ProcessesCloseProcess']
}, {
    title: 'Windows',
    controls: [
        'WindowsAttachWindow', 'WindowsGetActiveWindow', 'WindowsCloseWindow',
        'WindowsHideWindow', 'WindowsShowWindow', 'WindowsMaximizeWindow',
        'WindowsMinimizeWindow', 'WindowsRestoreWindow', 'WindowsResizeWindow',
        'WindowsMoveWindow'
    ]
}, {
    title: 'Text',
    controls: ['TextSendText']
}, {
    title: 'Image',
    controls: ['ImageTakeScreenshot']
}, {
    title: 'Controls',
    controls: [
        'ControlsInvoke', 'ControlsSetValue', 'ControlsGetValue', 'ControlsSelectionState',
        'ControlsExpandCollapse', 'ControlsSetFocus'
    ]
}, {
    title: 'Mouse',
    controls: ['MouseClick', 'MouseDoubleClick', 'MouseMouseMove', 'MouseMouseKey']
}, {
    title: 'OCR',
    controls: [
        'OCRSearchTextAndClick', 'OCRSearchTextAndHover', 'OCRRecognizeAndGetText', 'OCRWaitForText'
    ]
}, {
    title: 'Variables',
    controls: ['VariablesSetVariable']
}, {
    title: 'Keyboard',
    controls: ['KeyboardKeyEvent', 'KeyboardPressKey']
}, {
    title: 'Clipboard',
    controls: ['ClipboardSetClipboard', 'ClipboardGetClipboard', 'ClipboardClearClipboard']
}, {
    title: 'File',
    controls: [
        'FileWriteFile', 'FileAppendFile', 'FileDeleteFile', 'FileCopyFile', 'FileMoveFile',
        'FileFileExists', 'FileDownloadFile', 'FileReadFile', 'FileOpenFile', 'FileRenameFile',
        'FileTouchFile', 'FileGetFiles', 'FileArchiveCompress', 'FileArchiveExtract',
        'FileWaitForFile', 'FileCreateShortcut', 'FileEmptyRecycleBin'
    ]
}, {
    title: 'Folder',
    controls: [
        'FolderCopyFolder', 'FolderCreateFolder', 'FolderDeleteFolder', 'FolderEmptyFolder',
        'FolderFolderExists', 'FolderMoveFolder', 'FolderOpenFolder', 'FolderRenameFolder',
        'FolderTouchFolder', 'FolderGetFolders', 'FolderWaitForFolder'
    ]
}, {
    title: 'List Variable',
    controls: [
        'ListCreate', 'ListUpdate', 'ListDelete', 'ListClear', 'ListSetValue', 'ListExists',
        'ListDuplicate', 'ListMerge', 'ListRename', 'ListReverse', 'ListShuffle', 'ListSort',
        'ListSubtract', 'ListDistinct', 'ListSave', 'ListGetInfo', 'ListColumnCreate',
        'ListColumnDelete', 'ListColumnDuplicate', 'ListColumnClear', 'ListColumnExists',
        'ListColumnMove', 'ListColumnRename', 'ListRowAdd', 'ListRowInsert', 'ListRowUpdate',
        'ListRowDelete', 'ListRowClear', 'ListRowMove'
    ]
}, {
    title: 'Excel',
    controls: [
        'ExcelNewExcel', 'ExcelAttachToExcel', 'ExcelQuitExcel', 'ExcelSetExcelVisibility',
        'ExcelSetExcelInteractivity', 'ExcelSetDisplayAlerts', 'ExcelSetFullScreenMode'
    ]
}, {
    title: 'Excel Cell',
    controls: [
        'ExcelCellActivateCell', 'ExcelCellSelectAddress', 'ExcelCellSelectAllCells',
        'ExcelCellSetCellValue', 'ExcelCellGetCellValue', 'ExcelCellClearCell',
        'ExcelCellDeleteCell', 'ExcelCellInsertCell', 'ExcelCellCopyCell',
        'ExcelCellCutCell', 'ExcelCellMergeCells', 'ExcelCellUnmergeCells',
        'ExcelCellPasteToCell'
    ]
}, {
    title: 'Excel Row',
    controls: [
        'ExcelRowSelectRow', 'ExcelRowSetRowValue', 'ExcelRowClearRow', 'ExcelRowDeleteRow',
        'ExcelRowInsertRow', 'ExcelRowCopyRow', 'ExcelRowCutRow', 'ExcelRowMergeRows',
        'ExcelRowUnmergeRows'
    ]
}, {
    title: 'Excel Column',
    controls: [
        'ExcelColumnSelectColumn', 'ExcelColumnSetColumnValue', 'ExcelColumnClearColumn',
        'ExcelColumnDeleteColumn', 'ExcelColumnInsertColumn', 'ExcelColumnCopyColumn',
        'ExcelColumnCutColumn', 'ExcelColumnMergeColumns', 'ExcelColumnUnmergeColumns'
    ]
}]
export default ControlboxMenu