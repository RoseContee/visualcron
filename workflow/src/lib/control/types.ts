import { Base } from './base'
import {
    ConditionsIf, ConditionsSwitch,
    IConditionsIfData, IConditionsSwitchData,
    IConditionsIfValueField, IConditionsIfBodyField,
    IConditionsSwitchValueField
} from './conditions'
import {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow,
    IErrorHandlingTryCatchData, IErrorHandlingRethrowData, IErrorHandlingThrowData,
    IErrorHandlingThrowValueField
} from './error-handling'
import {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
    LoopsGoTo, LoopsEndLoop, LoopsContinueLoop,
    ILoopsWhileData, ILoopsDoWhileData, ILoopsForData, ILoopsForEachData,
    ILoopsFlowData, ILoopsLabelData, ILoopsGoToData, ILoopsEndLoopData,
    ILoopsContinueLoopData,
    ILoopsWhileValueField, ILoopsDoWhileValueField,
    ILoopsForValueField, ILoopsForEachValueField,
    ILoopsGoToValueField
} from './loops'
import {
    OtherAssign, OtherSequence, OtherWait,
    IOtherAssignData, IOtherSequenceData, IOtherWaitData,
    IOtherAssignValueField, IOtherWaitValueField
} from './other'
import {
    ProcessesStartProcess, ProcessesCloseProcess,
    IProcessesStartProcessData, IProcessesCloseProcessData,
    IProcessesStartProcessValueField, IProcessesCloseProcessValueField
} from './processes'
import {
    WindowsAttachWindow, WindowsGetActiveWindow, WindowsCloseWindow,
    WindowsHideWindow, WindowsShowWindow, WindowsMaximizeWindow,
    WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
    WindowsMoveWindow,
    IWindowsAttachWindowData, IWindowsGetActiveWindowData, IWindowsCloseWindowData,
    IWindowsHideWindowData, IWindowsShowWindowData, IWindowsMaximizeWindowData,
    IWindowsMinimizeWindowData, IWindowsRestoreWindowData,
    IWindowsResizeWindowData, IWindowsMoveWindowData,
    IWindowsResizeWindowValueField, IWindowsMoveWindowValueField
} from './windows'
import {
    TextSendText,
    ITextSendTextData,
    ITextSendTextValueField
} from './text'
import {
    ImageTakeScreenshot,
    IImageTakeScreenshotData
} from './image'
import {
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState,
    ControlsExpandCollapse, ControlsSetFocus,
    IControlsInvokeData, IControlsSetValueData, IControlsGetValueData,
    IControlsSelectionStateData, IControlsExpandCollapseData,
    IControlsSetFocusData,
    IControlsSetValueValueField, IControlsGetValueValueField
} from './controls'
import {
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey,
    IMouseClickData, IMouseDoubleClickData, IMouseMouseMoveData,
    IMouseMouseKeyData,
    IMouseMouseKeyValueField
} from './mouse'
import {
    OCRSearchTextAndClick, OCRSearchTextAndHover, OCRRecognizeAndGetText,
    OCRWaitForText,
    IOCRSearchTextAndClickData, IOCRSearchTextAndHoverData,
    IOCRRecognizeAndGetTextData, IOCRWaitForTextData,
    IOCRSearchTextAndClickValueField, IOCRSearchTextAndHoverValueField,
    IOCRRecognizeAndGetTextValueField, IOCRWaitForTextValueField
} from './ocr'
import {
    VariablesSetVariable,
    IVariablesSetVariableData,
    IVariablesSetVariableValueField
} from './variables'
import {
    KeyboardKeyEvent, KeyboardPressKey,
    IKeyboardKeyEventData, IKeyboardPressKeyData,
    IKeyboardKeyEventValueField, IKeyboardPressKeyValueField
} from './keyboard'
import {
    ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard,
    IClipboardSetClipboardData, IClipboardGetClipboardData,
    IClipboardClearClipboardData,
    IClipboardSetClipboardValueField, IClipboardGetClipboardValueField
} from './clipboard'
import {
    FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile, FileMoveFile,
    FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile, FileRenameFile,
    FileTouchFile, FileGetFiles, FileArchiveCompress, FileArchiveExtract,
    FileWaitForFile, FileCreateShortcut, FileEmptyRecycleBin,
    IFileWriteFileData, IFileAppendFileData, IFileDeleteFileData,
    IFileCopyFileData, IFileMoveFileData, IFileFileExistsData,
    IFileDownloadFileData, IFileReadFileData, IFileOpenFileData,
    IFileRenameFileData, IFileTouchFileData, IFileGetFilesData,
    IFileArchiveCompressData, IFileArchiveExtractData, IFileWaitForFileData,
    IFileCreateShortcutData, IFileEmptyRecycleBinData,
    IFileWriteFileValueField, IFileAppendFileValueField,
    IFileDeleteFileValueField, IFileCopyFileValueField,
    IFileMoveFileValueField, IFileFileExistsValueField,
    IFileDownloadFileValueField, IFileReadFileValueField,
    IFileOpenFileValueField, IFileRenameFileValueField,
    IFileTouchFileValueField, IFileGetFilesValueField,
    IFileArchiveCompressValueField, IFileArchiveExtractValueField,
    IFileWaitForFileValueField, IFileCreateShortcutValueField
} from './file'
import {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder, FolderEmptyFolder,
    FolderFolderExists, FolderMoveFolder, FolderOpenFolder, FolderRenameFolder,
    FolderTouchFolder, FolderGetFolders, FolderWaitForFolder,
    IFolderCopyFolderData, IFolderCreateFolderData, IFolderDeleteFolderData,
    IFolderEmptyFolderData, IFolderFolderExistsData, IFolderMoveFolderData,
    IFolderOpenFolderData, IFolderRenameFolderData, IFolderTouchFolderData,
    IFolderGetFoldersData, IFolderWaitForFolderData,
    IFolderCopyFolderValueField, IFolderCreateFolderValueField,
    IFolderDeleteFolderValueField, IFolderEmptyFolderValueField,
    IFolderFolderExistsValueField, IFolderMoveFolderValueField,
    IFolderOpenFolderValueField, IFolderRenameFolderValueField,
    IFolderTouchFolderValueField, IFolderGetFoldersValueField,
    IFolderWaitForFolderValueField
} from './folder'
import {
    ListCreate, ListUpdate, ListDelete, ListClear, ListSetValue, ListExists,
    ListDuplicate, ListMerge, ListRename, ListReverse, ListShuffle, ListSort,
    ListSubtract, ListDistinct, ListSave, ListGetInfo, ListColumnCreate,
    ListColumnDelete, ListColumnDuplicate, ListColumnClear, ListColumnExists,
    ListColumnMove, ListColumnRename, ListRowAdd, ListRowInsert, ListRowUpdate,
    ListRowDelete, ListRowClear, ListRowMove,
    IListCreateData, IListUpdateData, IListDeleteData, IListClearData,
    IListSetValueData, IListExistsData, IListDuplicateData, IListMergeData,
    IListRenameData, IListReverseData, IListShuffleData, IListSortData,
    IListSubtractData, IListDistinctData, IListSaveData, IListGetInfoData,
    IListColumnCreateData, IListColumnDeleteData, IListColumnDuplicateData,
    IListColumnClearData, IListColumnExistsData, IListColumnMoveData,
    IListColumnRenameData, IListRowAddData, IListRowInsertData, IListRowUpdateData,
    IListRowDeleteData, IListRowClearData, IListRowMoveData
} from './list-variable'
import {
    ExcelNewExcel, ExcelAttachToExcel, ExcelQuitExcel, ExcelSetExcelVisibility,
    ExcelSetExcelInteractivity, ExcelSetDisplayAlerts, ExcelSetFullScreenMode,
    IExcelNewExcelData, IExcelAttachToExcelData, IExcelQuitExcelData,
    IExcelSetExcelVisibilityData, IExcelSetExcelInteractivityData,
    IExcelSetDisplayAlertsData, IExcelSetFullScreenModeData,
    IExcelSetExcelVisibilityValueField, IExcelSetExcelInteractivityValueField,
    IExcelSetDisplayAlertsValueField, IExcelSetFullScreenModeValueField
} from './excel'
import {
    ExcelCellActivateCell, ExcelCellSelectAddress, ExcelCellSelectAllCells,
    ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
    ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    ExcelCellPasteToCell,
    IExcelCellActivateCellData, IExcelCellSelectAddressData,
    IExcelCellSelectAllCellsData, IExcelCellSetCellValueData,
    IExcelCellGetCellValueData, IExcelCellClearCellData, IExcelCellDeleteCellData,
    IExcelCellInsertCellData, IExcelCellCopyCellData, IExcelCellCutCellData,
    IExcelCellMergeCellsData, IExcelCellUnmergeCellsData,
    IExcelCellPasteToCellData,
    IExcelCellActivateCellValueField
} from './excel-cell'
import {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
    ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
    ExcelRowUnmergeRows,
    IExcelRowSelectRowData, IExcelRowSetRowValueData, IExcelRowClearRowData,
    IExcelRowDeleteRowData, IExcelRowInsertRowData, IExcelRowCopyRowData,
    IExcelRowCutRowData, IExcelRowMergeRowsData, IExcelRowUnmergeRowsData
} from './excel-row'
import {
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
    ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns,
    IExcelColumnSelectColumnData, IExcelColumnSetColumnValueData,
    IExcelColumnClearColumnData, IExcelColumnDeleteColumnData,
    IExcelColumnInsertColumnData, IExcelColumnCopyColumnData,
    IExcelColumnCutColumnData, IExcelColumnMergeColumnsData,
    IExcelColumnUnmergeColumnsData
} from './excel-column'
import {
    ExcelSheetActivateSheet, ExcelSheetSelectAllSheets, ExcelSheetSelectSheet,
    ExcelSheetCreateSheet, ExcelSheetDeleteSheet, ExcelSheetHideSheet,
    ExcelSheetShowSheet, ExcelSheetCopySheet, ExcelSheetMoveSheet,
    ExcelSheetRenameSheet, ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
    ExcelSheetSetPageOrientation,
    IExcelSheetActivateSheetData, IExcelSheetSelectAllSheetsData,
    IExcelSheetSelectSheet, IExcelSheetCreateSheetData, IExcelSheetDeleteSheetData,
    IExcelSheetHideSheetData, IExcelSheetShowSheetData, IExcelSheetCopySheetData,
    IExcelSheetMoveSheetData, IExcelSheetRenameSheetData,
    IExcelSheetProtectSheetData, IExcelSheetUnprotectSheetData,
    IExcelSheetSetPageOrientationData
} from './excel-sheet'
import {
    ExcelWorkbookActivateWorkbook, ExcelWorkbookOpenWorkbook,
    ExcelWorkbookCloseWorkbook, ExcelWorkbookCloseWorkbooks,
    ExcelWorkbookCreateWorkbook, ExcelWorkbookSaveWorkbook,
    ExcelWorkbookSaveAsWorkbook, ExcelWorkbookSaveCopyAsWorkbook,
    ExcelWorkbookProtectWorkbook, ExcelWorkbookUnprotectWorkbook,
    ExcelWorkbookPrintWorkbook, ExcelWorkbookZoomWorkbook,
    ExcelWorkbookFreezeWorkbookPanes, ExcelWorkbookUnfreezeWorkbookPanes,
    ExcelWorkbookGetInfoWorkbook,
    IExcelWorkbookActivateWorkbookData, IExcelWorkbookOpenWorkbookData,
    IExcelWorkbookCloseWorkbookData, IExcelWorkbookCloseWorkbooksData,
    IExcelWorkbookCreateWorkbookData, IExcelWorkbookSaveWorkbookData,
    IExcelWorkbookSaveAsWorkbookData, IExcelWorkbookSaveCopyAsWorkbookData,
    IExcelWorkbookProtectWorkbookData, IExcelWorkbookUnprotectWorkbookData,
    IExcelWorkbookPrintWorkbookData, IExcelWorkbookZoomWorkbookData,
    IExcelWorkbookFreezeWorkbookPanesData, IExcelWorkbookUnfreezeWorkbookPanesData,
    IExcelWorkbookGetInfoWorkbookData
} from './excel-workbook'
import {
    ExcelMacrosRunMacro,
    IExcelMacrosRunMacroData
} from './excel-macros'
import {
    WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
    WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
    WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
    WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
    WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
    WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy,
    IWebMacroOpenBrowserData, IWebMacroLaunchNewInstanceData,
    IWebMacroCheckedElementData, IWebMacroClickElementData, IWebMacroCopyLinkData,
    IWebMacroCopyValueData, IWebMacroDownloadFileData, IWebMacroExtractDataData,
    IWebMacroInjectJSScriptData, IWebMacroRespondToJSDialogData,
    IWebMacroPopulateFieldData, IWebMacroPrintPageData, IWebMacroSavePageSourceData,
    IWebMacroNavigateToURLData, IWebMacroCreateTabData, IWebMacroTakeScreenshotData,
    IWebMacroUploadFileData, IWebMacroSetProxyData
} from './web-macro'
import {
    WebBrowserNewTab, WebBrowserChangeTab, WebBrowserCloseTab,
    WebBrowserNavigateToURL, WebBrowserClickElement, WebBrowserCheckElement,
    WebBrowserPopulateField, WebBrowserDownloadFile, WebBrowserExtractData,
    WebBrowserTakeScreenshot, WebBrowserFocusElement, WebBrowserElementExists,
    WebBrowserExtractTable, WebBrowserSelectElement, WebBrowserSavePageSource,
    WebBrowserPrintPage, WebBrowserSetProxy, WebBrowserWaitElement,
    WebBrowserWaitAttributeChange, WebBrowserGoBack, WebBrowserGoForward,
    WebBrowserReloadPage, WebBrowserSelectText, WebBrowserCopy, WebBrowserCut,
    WebBrowserPaste,
    IWebBrowserNewTabData, IWebBrowserChangeTabData, IWebBrowserCloseTabData,
    IWebBrowserNavigateToURLData, IWebBrowserClickElementData,
    IWebBrowserCheckElementData, IWebBrowserPopulateFieldData,
    IWebBrowserDownloadFileData, IWebBrowserExtractDataData,
    IWebBrowserTakeScreenshotData, IWebBrowserFocusElementData,
    IWebBrowserElementExistsData, IWebBrowserExtractTableData,
    IWebBrowserSelectElementData, IWebBrowserSavePageSourceData,
    IWebBrowserPrintPageData, IWebBrowserSetProxyData, IWebBrowserWaitElementData,
    IWebBrowserWaitAttributeChangeData, IWebBrowserGoBackData,
    IWebBrowserGoForwardData, IWebBrowserReloadPageData, IWebBrowserSelectTextData,
    IWebBrowserCopyData, IWebBrowserCutData, IWebBrowserPasteData
} from './web-browser'
import store, { generateControlIndex } from '../../store'

const ControlClasses = {
    ConditionsIf, ConditionsSwitch,
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow,
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
        LoopsGoTo, LoopsEndLoop, LoopsContinueLoop,
    OtherAssign, OtherSequence, OtherWait,
    ProcessesStartProcess, ProcessesCloseProcess,
    WindowsAttachWindow, WindowsGetActiveWindow, WindowsCloseWindow,
        WindowsHideWindow, WindowsShowWindow, WindowsMaximizeWindow,
        WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
        WindowsMoveWindow,
    TextSendText,
    ImageTakeScreenshot,
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState,
        ControlsExpandCollapse, ControlsSetFocus,
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey,
    OCRSearchTextAndClick, OCRSearchTextAndHover, OCRRecognizeAndGetText,
        OCRWaitForText,
    VariablesSetVariable,
    KeyboardKeyEvent, KeyboardPressKey,
    ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard,
    FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile, FileMoveFile,
        FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile,
        FileRenameFile, FileTouchFile, FileGetFiles, FileArchiveCompress,
        FileArchiveExtract, FileWaitForFile, FileCreateShortcut,
        FileEmptyRecycleBin,
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder, FolderEmptyFolder,
        FolderFolderExists, FolderMoveFolder, FolderOpenFolder,
        FolderRenameFolder, FolderTouchFolder, FolderGetFolders,
        FolderWaitForFolder,
    ListCreate, ListUpdate, ListDelete, ListClear, ListSetValue, ListExists,
        ListDuplicate, ListMerge, ListRename, ListReverse, ListShuffle,
        ListSort, ListSubtract, ListDistinct, ListSave, ListGetInfo,
        ListColumnCreate, ListColumnDelete, ListColumnDuplicate, ListColumnClear,
        ListColumnExists, ListColumnMove, ListColumnRename, ListRowAdd,
        ListRowInsert, ListRowUpdate, ListRowDelete, ListRowClear, ListRowMove,
    ExcelNewExcel, ExcelAttachToExcel, ExcelQuitExcel, ExcelSetExcelVisibility,
        ExcelSetExcelInteractivity, ExcelSetDisplayAlerts,
        ExcelSetFullScreenMode,
    ExcelCellActivateCell, ExcelCellSelectAddress, ExcelCellSelectAllCells,
        ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
        ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
        ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
        ExcelCellPasteToCell,
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
        ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
        ExcelRowUnmergeRows,
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
        ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
        ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns,
    ExcelSheetActivateSheet, ExcelSheetSelectAllSheets, ExcelSheetSelectSheet,
        ExcelSheetCreateSheet, ExcelSheetDeleteSheet, ExcelSheetHideSheet,
        ExcelSheetShowSheet, ExcelSheetCopySheet, ExcelSheetMoveSheet,
        ExcelSheetRenameSheet, ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
        ExcelSheetSetPageOrientation,
    ExcelWorkbookActivateWorkbook, ExcelWorkbookOpenWorkbook,
        ExcelWorkbookCloseWorkbook, ExcelWorkbookCloseWorkbooks,
        ExcelWorkbookCreateWorkbook, ExcelWorkbookSaveWorkbook,
        ExcelWorkbookSaveAsWorkbook, ExcelWorkbookSaveCopyAsWorkbook,
        ExcelWorkbookProtectWorkbook, ExcelWorkbookUnprotectWorkbook,
        ExcelWorkbookPrintWorkbook, ExcelWorkbookZoomWorkbook,
        ExcelWorkbookFreezeWorkbookPanes, ExcelWorkbookUnfreezeWorkbookPanes,
        ExcelWorkbookGetInfoWorkbook,
    ExcelMacrosRunMacro,
    WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
        WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
        WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
        WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
        WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
        WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy,
    WebBrowserNewTab, WebBrowserChangeTab, WebBrowserCloseTab,
        WebBrowserNavigateToURL, WebBrowserClickElement, WebBrowserCheckElement,
        WebBrowserPopulateField, WebBrowserDownloadFile, WebBrowserExtractData,
        WebBrowserTakeScreenshot, WebBrowserFocusElement,
        WebBrowserElementExists, WebBrowserExtractTable, WebBrowserSelectElement,
        WebBrowserSavePageSource, WebBrowserPrintPage, WebBrowserSetProxy,
        WebBrowserWaitElement, WebBrowserWaitAttributeChange, WebBrowserGoBack,
        WebBrowserGoForward, WebBrowserReloadPage, WebBrowserSelectText,
        WebBrowserCopy, WebBrowserCut, WebBrowserPaste
}

const newControl = (type: IControlType): Base => {
    generateControlIndex()
    const index = store.getState().control.index,
        control: Base = new ControlClasses[type](index)
    return control
}

type IControlParent = ConditionsIf | ConditionsSwitch
    | ErrorHandlingTryCatch
    | LoopsWhile | LoopsDoWhile | LoopsFor | LoopsForEach | LoopsFlow
    | OtherSequence
    | WindowsAttachWindow | WindowsGetActiveWindow
    | FileGetFiles
    | FolderGetFolders
    | ExcelNewExcel | ExcelAttachToExcel

type IControlType = 'ConditionsIf' | 'ConditionsSwitch'
    | 'ErrorHandlingTryCatch' | 'ErrorHandlingRethrow' | 'ErrorHandlingThrow'
    | 'LoopsWhile' | 'LoopsDoWhile' | 'LoopsFor' | 'LoopsForEach' | 'LoopsFlow'
        | 'LoopsLabel' | 'LoopsGoTo' | 'LoopsEndLoop' | 'LoopsContinueLoop'
    | 'OtherAssign' | 'OtherSequence' | 'OtherWait'
    | 'ProcessesStartProcess' | 'ProcessesCloseProcess'
    | 'WindowsAttachWindow' | 'WindowsGetActiveWindow' | 'WindowsCloseWindow'
        | 'WindowsHideWindow' | 'WindowsShowWindow' | 'WindowsMaximizeWindow'
        | 'WindowsMinimizeWindow' | 'WindowsRestoreWindow'
        | 'WindowsResizeWindow' | 'WindowsMoveWindow'
    | 'TextSendText'
    | 'ImageTakeScreenshot'
    | 'ControlsInvoke' | 'ControlsSetValue' | 'ControlsGetValue'
        | 'ControlsSelectionState' | 'ControlsExpandCollapse'
        | 'ControlsSetFocus'
    | 'MouseClick' | 'MouseDoubleClick' | 'MouseMouseMove' | 'MouseMouseKey'
    | 'OCRSearchTextAndClick' | 'OCRSearchTextAndHover'
        | 'OCRRecognizeAndGetText' | 'OCRWaitForText'
    | 'VariablesSetVariable'
    | 'KeyboardKeyEvent' | 'KeyboardPressKey'
    | 'ClipboardSetClipboard' | 'ClipboardGetClipboard'
        | 'ClipboardClearClipboard'
    | 'FileWriteFile' | 'FileAppendFile' | 'FileDeleteFile' | 'FileCopyFile'
        | 'FileMoveFile' | 'FileFileExists' | 'FileDownloadFile' | 'FileReadFile'
        | 'FileOpenFile' | 'FileRenameFile' | 'FileTouchFile' | 'FileGetFiles'
        | 'FileArchiveCompress' | 'FileArchiveExtract' | 'FileWaitForFile'
        | 'FileCreateShortcut' | 'FileEmptyRecycleBin'
    | 'FolderCopyFolder' | 'FolderCreateFolder' | 'FolderDeleteFolder'
        | 'FolderEmptyFolder' | 'FolderFolderExists' | 'FolderMoveFolder'
        | 'FolderOpenFolder' | 'FolderRenameFolder' | 'FolderTouchFolder'
        | 'FolderGetFolders' | 'FolderWaitForFolder'
    | 'ListCreate' | 'ListUpdate' | 'ListDelete' | 'ListClear' | 'ListSetValue'
        | 'ListExists' | 'ListDuplicate' | 'ListMerge' | 'ListRename' | 'ListReverse'
        | 'ListShuffle' | 'ListSort' | 'ListSubtract' | 'ListDistinct' | 'ListSave'
        | 'ListGetInfo' | 'ListColumnCreate' | 'ListColumnDelete'
        | 'ListColumnDuplicate' | 'ListColumnClear' | 'ListColumnExists'
        | 'ListColumnMove' | 'ListColumnRename' | 'ListRowAdd' | 'ListRowInsert'
        | 'ListRowUpdate' | 'ListRowDelete' | 'ListRowClear' | 'ListRowMove'
    | 'ExcelNewExcel' | 'ExcelAttachToExcel' | 'ExcelQuitExcel'
        | 'ExcelSetExcelVisibility' | 'ExcelSetExcelInteractivity'
        | 'ExcelSetDisplayAlerts' | 'ExcelSetFullScreenMode'
    | 'ExcelCellActivateCell' | 'ExcelCellSelectAddress'
        | 'ExcelCellSelectAllCells' | 'ExcelCellSetCellValue'
        | 'ExcelCellGetCellValue' | 'ExcelCellClearCell' | 'ExcelCellDeleteCell'
        | 'ExcelCellInsertCell' | 'ExcelCellCopyCell' | 'ExcelCellCutCell'
        | 'ExcelCellMergeCells' | 'ExcelCellUnmergeCells' | 'ExcelCellPasteToCell'
    | 'ExcelRowSelectRow' | 'ExcelRowSetRowValue' | 'ExcelRowClearRow'
        | 'ExcelRowDeleteRow' | 'ExcelRowInsertRow' | 'ExcelRowCopyRow'
        | 'ExcelRowCutRow' | 'ExcelRowMergeRows' | 'ExcelRowUnmergeRows'
    | 'ExcelColumnSelectColumn' | 'ExcelColumnSetColumnValue'
        | 'ExcelColumnClearColumn' | 'ExcelColumnDeleteColumn'
        | 'ExcelColumnInsertColumn' | 'ExcelColumnCopyColumn'
        | 'ExcelColumnCutColumn' | 'ExcelColumnMergeColumns'
        | 'ExcelColumnUnmergeColumns'
    | 'ExcelSheetActivateSheet' | 'ExcelSheetSelectAllSheets'
        | 'ExcelSheetSelectSheet' | 'ExcelSheetCreateSheet'
        | 'ExcelSheetDeleteSheet' | 'ExcelSheetHideSheet' | 'ExcelSheetShowSheet'
        | 'ExcelSheetCopySheet' | 'ExcelSheetMoveSheet' | 'ExcelSheetRenameSheet'
        | 'ExcelSheetProtectSheet' | 'ExcelSheetUnprotectSheet'
        | 'ExcelSheetSetPageOrientation'
    | 'ExcelWorkbookActivateWorkbook' | 'ExcelWorkbookOpenWorkbook'
        | 'ExcelWorkbookCloseWorkbook' | 'ExcelWorkbookCloseWorkbooks'
        | 'ExcelWorkbookCreateWorkbook' | 'ExcelWorkbookSaveWorkbook'
        | 'ExcelWorkbookSaveAsWorkbook' | 'ExcelWorkbookSaveCopyAsWorkbook'
        | 'ExcelWorkbookProtectWorkbook' | 'ExcelWorkbookUnprotectWorkbook'
        | 'ExcelWorkbookPrintWorkbook' | 'ExcelWorkbookZoomWorkbook'
        | 'ExcelWorkbookFreezeWorkbookPanes'
        | 'ExcelWorkbookUnfreezeWorkbookPanes' | 'ExcelWorkbookGetInfoWorkbook'
    | 'ExcelMacrosRunMacro'
    | 'WebMacroOpenBrowser' | 'WebMacroLaunchNewInstance'
        | 'WebMacroCheckedElement' | 'WebMacroClickElement' | 'WebMacroCopyLink'
        | 'WebMacroCopyValue' | 'WebMacroDownloadFile' | 'WebMacroExtractData'
        | 'WebMacroInjectJSScript' | 'WebMacroRespondToJSDialog'
        | 'WebMacroPopulateField' | 'WebMacroPrintPage' | 'WebMacroSavePageSource'
        | 'WebMacroNavigateToURL' | 'WebMacroCreateTab' | 'WebMacroTakeScreenshot'
        | 'WebMacroUploadFile' | 'WebMacroSetProxy'
    | 'WebBrowserNewTab' | 'WebBrowserChangeTab' | 'WebBrowserCloseTab'
        | 'WebBrowserNavigateToURL' | 'WebBrowserClickElement'
        | 'WebBrowserCheckElement' | 'WebBrowserPopulateField'
        | 'WebBrowserDownloadFile' | 'WebBrowserExtractData'
        | 'WebBrowserTakeScreenshot' | 'WebBrowserFocusElement'
        | 'WebBrowserElementExists' | 'WebBrowserExtractTable'
        | 'WebBrowserSelectElement' | 'WebBrowserSavePageSource'
        | 'WebBrowserPrintPage' | 'WebBrowserSetProxy' | 'WebBrowserWaitElement'
        | 'WebBrowserWaitAttributeChange' | 'WebBrowserGoBack'
        | 'WebBrowserGoForward' | 'WebBrowserReloadPage' | 'WebBrowserSelectText'
        | 'WebBrowserCopy' | 'WebBrowserCut' | 'WebBrowserPaste'

type IControlData = IConditionsIfData | IConditionsSwitchData
    | IErrorHandlingTryCatchData | IErrorHandlingRethrowData
        | IErrorHandlingThrowData
    | ILoopsWhileData | ILoopsDoWhileData | ILoopsForData | ILoopsForEachData
        | ILoopsFlowData | ILoopsLabelData | ILoopsGoToData | ILoopsEndLoopData
        | ILoopsContinueLoopData
    | IOtherAssignData | IOtherSequenceData | IOtherWaitData
    | IProcessesStartProcessData | IProcessesCloseProcessData
    | IWindowsAttachWindowData | IWindowsGetActiveWindowData
        | IWindowsCloseWindowData
        | IWindowsHideWindowData | IWindowsShowWindowData
        | IWindowsMaximizeWindowData | IWindowsMinimizeWindowData
        | IWindowsRestoreWindowData | IWindowsResizeWindowData
        | IWindowsMoveWindowData
    | ITextSendTextData
    | IImageTakeScreenshotData
    | IControlsInvokeData | IControlsSetValueData | IControlsGetValueData
        | IControlsSelectionStateData | IControlsExpandCollapseData
        | IControlsSetFocusData
    | IMouseClickData | IMouseDoubleClickData | IMouseMouseMoveData
        | IMouseMouseKeyData
    | IOCRSearchTextAndClickData | IOCRSearchTextAndHoverData
        | IOCRRecognizeAndGetTextData | IOCRWaitForTextData
    | IVariablesSetVariableData
    | IKeyboardKeyEventData | IKeyboardPressKeyData
    | IClipboardSetClipboardData | IClipboardGetClipboardData
        | IClipboardClearClipboardData
    | IFileWriteFileData | IFileAppendFileData | IFileDeleteFileData
        | IFileCopyFileData | IFileMoveFileData | IFileFileExistsData
        | IFileDownloadFileData | IFileReadFileData | IFileOpenFileData
        | IFileRenameFileData | IFileTouchFileData | IFileGetFilesData
        | IFileArchiveCompressData | IFileArchiveExtractData
        | IFileWaitForFileData | IFileCreateShortcutData | IFileEmptyRecycleBinData
    | IFolderCopyFolderData | IFolderCreateFolderData | IFolderDeleteFolderData
        | IFolderEmptyFolderData | IFolderFolderExistsData | IFolderMoveFolderData
        | IFolderOpenFolderData | IFolderRenameFolderData | IFolderTouchFolderData
        | IFolderGetFoldersData | IFolderWaitForFolderData
    | IListCreateData | IListUpdateData | IListDeleteData | IListClearData
        | IListSetValueData | IListExistsData | IListDuplicateData | IListMergeData
        | IListRenameData | IListReverseData | IListShuffleData | IListSortData
        | IListSubtractData | IListDistinctData | IListSaveData | IListGetInfoData
        | IListColumnCreateData | IListColumnDeleteData | IListColumnDuplicateData
        | IListColumnClearData | IListColumnExistsData | IListColumnMoveData
        | IListColumnRenameData | IListRowAddData | IListRowInsertData
        | IListRowUpdateData | IListRowDeleteData | IListRowClearData
        | IListRowMoveData
    | IExcelNewExcelData | IExcelAttachToExcelData | IExcelQuitExcelData
        | IExcelSetExcelVisibilityData | IExcelSetExcelInteractivityData
        | IExcelSetDisplayAlertsData | IExcelSetFullScreenModeData
    | IExcelCellActivateCellData | IExcelCellSelectAddressData
        | IExcelCellSelectAllCellsData | IExcelCellSetCellValueData
        | IExcelCellGetCellValueData | IExcelCellClearCellData
        | IExcelCellDeleteCellData | IExcelCellInsertCellData
        | IExcelCellCopyCellData | IExcelCellCutCellData
        | IExcelCellMergeCellsData | IExcelCellUnmergeCellsData
        | IExcelCellPasteToCellData
    | IExcelRowSelectRowData | IExcelRowSetRowValueData | IExcelRowClearRowData
        | IExcelRowDeleteRowData | IExcelRowInsertRowData | IExcelRowCopyRowData
        | IExcelRowCutRowData | IExcelRowMergeRowsData | IExcelRowUnmergeRowsData
    | IExcelColumnSelectColumnData | IExcelColumnSetColumnValueData
        | IExcelColumnClearColumnData | IExcelColumnDeleteColumnData
        | IExcelColumnInsertColumnData | IExcelColumnCopyColumnData
        | IExcelColumnCutColumnData | IExcelColumnMergeColumnsData
        | IExcelColumnUnmergeColumnsData
    | IExcelSheetActivateSheetData | IExcelSheetSelectAllSheetsData
        | IExcelSheetSelectSheet | IExcelSheetCreateSheetData
        | IExcelSheetDeleteSheetData | IExcelSheetHideSheetData
        | IExcelSheetShowSheetData | IExcelSheetCopySheetData
        | IExcelSheetMoveSheetData | IExcelSheetRenameSheetData
        | IExcelSheetProtectSheetData | IExcelSheetUnprotectSheetData
        | IExcelSheetSetPageOrientationData
    | IExcelWorkbookActivateWorkbookData | IExcelWorkbookOpenWorkbookData
        | IExcelWorkbookCloseWorkbookData | IExcelWorkbookCloseWorkbooksData
        | IExcelWorkbookCreateWorkbookData | IExcelWorkbookSaveWorkbookData
        | IExcelWorkbookSaveAsWorkbookData | IExcelWorkbookSaveCopyAsWorkbookData
        | IExcelWorkbookProtectWorkbookData | IExcelWorkbookUnprotectWorkbookData
        | IExcelWorkbookPrintWorkbookData | IExcelWorkbookZoomWorkbookData
        | IExcelWorkbookFreezeWorkbookPanesData
        | IExcelWorkbookUnfreezeWorkbookPanesData
        | IExcelWorkbookGetInfoWorkbookData
    | IExcelMacrosRunMacroData
    | IWebMacroOpenBrowserData | IWebMacroLaunchNewInstanceData
        | IWebMacroCheckedElementData | IWebMacroClickElementData
        | IWebMacroCopyLinkData | IWebMacroCopyValueData
        | IWebMacroDownloadFileData | IWebMacroExtractDataData
        | IWebMacroInjectJSScriptData | IWebMacroRespondToJSDialogData
        | IWebMacroPopulateFieldData | IWebMacroPrintPageData
        | IWebMacroSavePageSourceData | IWebMacroNavigateToURLData
        | IWebMacroCreateTabData | IWebMacroTakeScreenshotData
        | IWebMacroUploadFileData | IWebMacroSetProxyData
    | IWebBrowserNewTabData | IWebBrowserChangeTabData | IWebBrowserCloseTabData
        | IWebBrowserNavigateToURLData | IWebBrowserClickElementData
        | IWebBrowserCheckElementData | IWebBrowserPopulateFieldData
        | IWebBrowserDownloadFileData | IWebBrowserExtractDataData
        | IWebBrowserTakeScreenshotData | IWebBrowserFocusElementData
        | IWebBrowserElementExistsData | IWebBrowserExtractTableData
        | IWebBrowserSelectElementData | IWebBrowserSavePageSourceData
        | IWebBrowserPrintPageData | IWebBrowserSetProxyData
        | IWebBrowserWaitElementData | IWebBrowserWaitAttributeChangeData
        | IWebBrowserGoBackData | IWebBrowserGoForwardData
        | IWebBrowserReloadPageData | IWebBrowserSelectTextData
        | IWebBrowserCopyData | IWebBrowserCutData | IWebBrowserPasteData

type IControlDataValueField = IConditionsIfValueField | IConditionsIfBodyField |
        IConditionsSwitchValueField
    | IErrorHandlingThrowValueField
    | ILoopsWhileValueField | ILoopsDoWhileValueField
        | ILoopsForValueField | ILoopsForEachValueField
        | ILoopsGoToValueField
    | IOtherAssignValueField | IOtherWaitValueField
    | IProcessesStartProcessValueField | IProcessesCloseProcessValueField
    | IWindowsResizeWindowValueField | IWindowsMoveWindowValueField
    | ITextSendTextValueField
    | IControlsSetValueValueField | IControlsGetValueValueField
    | IMouseMouseKeyValueField
    | IOCRSearchTextAndClickValueField | IOCRSearchTextAndHoverValueField
        | IOCRRecognizeAndGetTextValueField | IOCRWaitForTextValueField
    | IVariablesSetVariableValueField
    | IKeyboardKeyEventValueField | IKeyboardPressKeyValueField
    | IClipboardSetClipboardValueField | IClipboardGetClipboardValueField
    | IFileWriteFileValueField | IFileAppendFileValueField
        | IFileDeleteFileValueField | IFileCopyFileValueField
        | IFileMoveFileValueField | IFileFileExistsValueField
        | IFileDownloadFileValueField | IFileReadFileValueField
        | IFileOpenFileValueField | IFileRenameFileValueField
        | IFileTouchFileValueField | IFileGetFilesValueField
        | IFileArchiveCompressValueField | IFileArchiveExtractValueField
        | IFileWaitForFileValueField | IFileCreateShortcutValueField
    | IFolderCopyFolderValueField | IFolderCreateFolderValueField
        | IFolderDeleteFolderValueField | IFolderEmptyFolderValueField
        | IFolderFolderExistsValueField | IFolderMoveFolderValueField
        | IFolderOpenFolderValueField | IFolderRenameFolderValueField
        | IFolderTouchFolderValueField | IFolderGetFoldersValueField
        | IFolderWaitForFolderValueField
    | IExcelSetExcelVisibilityValueField | IExcelSetExcelInteractivityValueField
        | IExcelSetDisplayAlertsValueField | IExcelSetFullScreenModeValueField
    | IExcelCellActivateCellValueField

interface IControlItem {
    icon: string,
    title: string,
    tooltip: string
}
type IControlMenu = {
    [type in IControlType]?: IControlItem
}
interface IControlGroup {
    title: string,
    controls: IControlMenu
}
type IControlboxMenu = Array<IControlGroup>

export {
    Base, ControlClasses, newControl
}
export {
    type IControlParent, type IControlType,
    type IControlData, type IControlDataValueField
}
export {
    type IControlItem, type IControlMenu,
    type IControlGroup, type IControlboxMenu
}