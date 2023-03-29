import { Base } from './base'
import { ConditionsIf, ConditionsSwitch } from './conditions'
import {
    IConditionsIfData, IConditionsSwitchData
} from './conditions'
import {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow
} from './error-handling'
import {
    IErrorHandlingTryCatchData, IErrorHandlingRethrowData, IErrorHandlingThrowData
} from './error-handling'
import {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
    LoopsGoTo, LoopsEndLoop, LoopsContinueLoop
} from './loops'
import {
    ILoopsWhileData, ILoopsDoWhileData, ILoopsForData, ILoopsForEachData,
    ILoopsFlowData, ILoopsLabelData, ILoopsGoToData, ILoopsEndLoopData,
    ILoopsContinueLoopData
} from './loops'
import {
    OtherAssign, OtherSequence, OtherWait
} from './other'
import {
    IOtherAssignData, IOtherSequenceData, IOtherWaitData
} from './other'
import {
    ProcessesStartProcess, ProcessesCloseProcess
} from './processes'
import {
    IProcessesStartProcessData, IProcessesCloseProcessData
} from './processes'
import {
    WindowsAttachWindow, WindowsGetActiveWindow, WindowsCloseWindow,
    WindowsHideWindow, WindowsShowWindow, WindowsMaximizeWindow,
    WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
    WindowsMoveWindow
} from './windows'
import {
    IWindowsAttachWindowData, IWindowsGetActiveWindowData, IWindowsCloseWindowData,
    IWindowsHideWindowData, IWindowsShowWindowData, IWindowsMaximizeWindowData,
    IWindowsMinimizeWindowData, IWindowsRestoreWindowData,
    IWindowsResizeWindowData, IWindowsMoveWindowData
} from './windows'
import { TextSendText } from './text'
import { ITextSendTextData } from './text'
import { ImageTakeScreenshot } from './image'
import { IImageTakeScreenshotData } from './image'
import {
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState,
    ControlsExpandCollapse, ControlsSetFocus
} from './controls'
import {
    IControlsInvokeData, IControlsSetValueData, IControlsGetValueData,
    IControlsSelectionStateData, IControlsExpandCollapseData,
    IControlsSetFocusData
} from './controls'
import {
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey
} from './mouse'
import {
    IMouseClickData, IMouseDoubleClickData, IMouseMouseMoveData,
    IMouseMouseKeyData
} from './mouse'
import {
    OCRSearchTextAndClick, OCRSearchTextAndHover, OCRRecognizeAndGetText,
    OCRWaitForText
} from './ocr'
import {
    IOCRSearchTextAndClickData, IOCRSearchTextAndHoverData,
    IOCRRecognizeAndGetTextData, IOCRWaitForTextData
} from './ocr'
import { VariablesSetVariable } from './variables'
import { IVariablesSetVariableData } from './variables'
import {
    KeyboardKeyEvent, KeyboardPressKey
} from './keyboard'
import {
    IKeyboardKeyEventData, IKeyboardPressKeyData
} from './keyboard'
import {
    ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard
} from './clipboard'
import {
    IClipboardSetClipboardData, IClipboardGetClipboardData,
    IClipboardClearClipboardData
} from './clipboard'
import {
    FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile, FileMoveFile,
    FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile, FileRenameFile,
    FileTouchFile, FileGetFiles, FileArchiveCompress, FileArchiveExtract,
    FileWaitForFile, FileCreateShortcut, FileEmptyRecycleBin
} from './file'
import {
    IFileWriteFileData, IFileAppendFileData, IFileDeleteFileData,
    IFileCopyFileData, IFileMoveFileData, IFileFileExistsData,
    IFileDownloadFileData, IFileReadFileData, IFileOpenFileData,
    IFileRenameFileData, IFileTouchFileData, IFileGetFilesData,
    IFileArchiveCompressData, IFileArchiveExtractData, IFileWaitForFileData,
    IFileCreateShortcutData, IFileEmptyRecycleBinData
} from './file'
import {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder, FolderEmptyFolder,
    FolderFolderExists, FolderMoveFolder, FolderOpenFolder, FolderRenameFolder,
    FolderTouchFolder, FolderGetFolders, FolderWaitForFolder
} from './folder'
import {
    IFolderCopyFolderData, IFolderCreateFolderData, IFolderDeleteFolderData,
    IFolderEmptyFolderData, IFolderFolderExistsData, IFolderMoveFolderData,
    IFolderOpenFolderData, IFolderRenameFolderData, IFolderTouchFolderData,
    IFolderGetFoldersData, IFolderWaitForFolderData
} from './folder'
import {
    ListCreate, ListUpdate, ListDelete, ListClear, ListSetValue, ListExists,
    ListDuplicate, ListMerge, ListRename, ListReverse, ListShuffle, ListSort,
    ListSubtract, ListDistinct, ListSave, ListGetInfo, ListColumnCreate,
    ListColumnDelete, ListColumnDuplicate, ListColumnClear, ListColumnExists,
    ListColumnMove, ListColumnRename, ListRowAdd, ListRowInsert, ListRowUpdate,
    ListRowDelete, ListRowClear, ListRowMove
} from './list-variable'
import {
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
    ExcelSetExcelInteractivity, ExcelSetDisplayAlerts, ExcelSetFullScreenMode
} from './excel'
import {
    IExcelNewExcelData, IExcelAttachToExcelData, IExcelQuitExcelData,
    IExcelSetExcelVisibilityData, IExcelSetExcelInteractivityData,
    IExcelSetDisplayAlertsData, IExcelSetFullScreenModeData
} from './excel'
import {
    ExcelCellActivateCell, ExcelCellSelectAddress, ExcelCellSelectAllCells,
    ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
    ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    ExcelCellPasteToCell
} from './excel-cell'
import {
    IExcelCellActivateCellData, IExcelCellSelectAddressData,
    IExcelCellSelectAllCellsData, IExcelCellSetCellValueData,
    IExcelCellGetCellValueData, IExcelCellClearCellData, IExcelCellDeleteCellData,
    IExcelCellInsertCellData, IExcelCellCopyCellData, IExcelCellCutCellData,
    IExcelCellMergeCellsData, IExcelCellUnmergeCellsData,
    IExcelCellPasteToCellData
} from './excel-cell'
import {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
    ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
    ExcelRowUnmergeRows
} from './excel-row'
import {
    IExcelRowSelectRowData, IExcelRowSetRowValueData, IExcelRowClearRowData,
    IExcelRowDeleteRowData, IExcelRowInsertRowData, IExcelRowCopyRowData,
    IExcelRowCutRowData, IExcelRowMergeRowsData, IExcelRowUnmergeRowsData
} from './excel-row'
import {
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
    ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns
} from './excel-column'
import {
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
    ExcelSheetSetPageOrientation
} from './excel-sheet'
import {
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
    ExcelWorkbookGetInfoWorkbook
} from './excel-workbook'
import {
    IExcelWorkbookActivateWorkbookData, IExcelWorkbookOpenWorkbookData,
    IExcelWorkbookCloseWorkbookData, IExcelWorkbookCloseWorkbooksData,
    IExcelWorkbookCreateWorkbookData, IExcelWorkbookSaveWorkbookData,
    IExcelWorkbookSaveAsWorkbookData, IExcelWorkbookSaveCopyAsWorkbookData,
    IExcelWorkbookProtectWorkbookData, IExcelWorkbookUnprotectWorkbookData,
    IExcelWorkbookPrintWorkbookData, IExcelWorkbookZoomWorkbookData,
    IExcelWorkbookFreezeWorkbookPanesData, IExcelWorkbookUnfreezeWorkbookPanesData,
    IExcelWorkbookGetInfoWorkbookData
} from './excel-workbook'
import { ExcelMacrosRunMacro } from './excel-macros'
import { IExcelMacrosRunMacroData } from './excel-macros'
import {
    WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
    WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
    WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
    WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
    WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
    WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy
} from './web-macro'
import {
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
    WebBrowserPaste
} from './web-browser'
import {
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
    const index: number = store.getState().control.index,
        control: Base = new ControlClasses[type](index) as Base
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
    type IControlData
}
export {
    type IControlItem, type IControlMenu,
    type IControlGroup, type IControlboxMenu
}