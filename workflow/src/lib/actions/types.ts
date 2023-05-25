import { Base } from './base'
import {
    ConditionsIf, ConditionsSwitch,
    IConditionsIfProps, IConditionsSwitchProps,
    IConditionsIfBodyField
} from './conditions'
import {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow,
    IErrorHandlingTryCatchProps, IErrorHandlingRethrowProps, IErrorHandlingThrowProps
} from './error-handling'
import {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
    LoopsGoTo, LoopsEndLoop, LoopsContinueLoop,
    ILoopsWhileProps, ILoopsDoWhileProps, ILoopsForProps, ILoopsForEachProps,
    ILoopsFlowProps, ILoopsLabelProps, ILoopsGoToProps, ILoopsEndLoopProps,
    ILoopsContinueLoopProps
} from './loops'
import {
    OtherAssign, OtherSequence, OtherWait,
    IOtherAssignProps, IOtherSequenceProps, IOtherWaitProps
} from './other'
import {
    ProcessesStartProcess, ProcessesCloseProcess,
    IProcessesStartProcessProps, IProcessesCloseProcessProps
} from './processes'
import {
    WindowsAttachWindow, WindowsGetActiveWindow, WindowsCloseWindow,
    WindowsHideWindow, WindowsShowWindow, WindowsMaximizeWindow,
    WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
    WindowsMoveWindow,
    IWindowsAttachWindowProps, IWindowsGetActiveWindowProps, IWindowsCloseWindowProps,
    IWindowsHideWindowProps, IWindowsShowWindowProps, IWindowsMaximizeWindowProps,
    IWindowsMinimizeWindowProps, IWindowsRestoreWindowProps,
    IWindowsResizeWindowProps, IWindowsMoveWindowProps
} from './windows'
import {
    TextSendText,
    ITextSendTextProps
} from './text'
import {
    ImageTakeScreenshot,
    IImageTakeScreenshotProps
} from './image'
import {
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState,
    ControlsExpandCollapse, ControlsSetFocus,
    IControlsInvokeProps, IControlsSetValueProps, IControlsGetValueProps,
    IControlsSelectionStateProps, IControlsExpandCollapseProps,
    IControlsSetFocusProps
} from './controls'
import {
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey,
    IMouseClickProps, IMouseDoubleClickProps, IMouseMouseMoveProps,
    IMouseMouseKeyProps
} from './mouse'
import {
    OCRSearchTextAndClick, OCRSearchTextAndHover, OCRRecognizeAndGetText,
    OCRWaitForText,
    IOCRSearchTextAndClickProps, IOCRSearchTextAndHoverProps,
    IOCRRecognizeAndGetTextProps, IOCRWaitForTextProps
} from './ocr'
import {
    VariablesSetVariable,
    IVariablesSetVariableProps
} from './variables'
import {
    KeyboardKeyEvent, KeyboardPressKey,
    IKeyboardKeyEventProps, IKeyboardPressKeyProps
} from './keyboard'
import {
    ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard,
    IClipboardSetClipboardProps, IClipboardGetClipboardProps,
    IClipboardClearClipboardProps
} from './clipboard'
import {
    FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile, FileMoveFile,
    FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile, FileRenameFile,
    FileTouchFile, FileGetFiles, FileArchiveCompress, FileArchiveExtract,
    FileWaitForFile, FileCreateShortcut, FileEmptyRecycleBin,
    IFileWriteFileProps, IFileAppendFileProps, IFileDeleteFileProps,
    IFileCopyFileProps, IFileMoveFileProps, IFileFileExistsProps,
    IFileDownloadFileProps, IFileReadFileProps, IFileOpenFileProps,
    IFileRenameFileProps, IFileTouchFileProps, IFileGetFilesProps,
    IFileArchiveCompressProps, IFileArchiveExtractProps, IFileWaitForFileProps,
    IFileCreateShortcutProps, IFileEmptyRecycleBinProps
} from './file'
import {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder, FolderEmptyFolder,
    FolderFolderExists, FolderMoveFolder, FolderOpenFolder, FolderRenameFolder,
    FolderTouchFolder, FolderGetFolders, FolderWaitForFolder,
    IFolderCopyFolderProps, IFolderCreateFolderProps, IFolderDeleteFolderProps,
    IFolderEmptyFolderProps, IFolderFolderExistsProps, IFolderMoveFolderProps,
    IFolderOpenFolderProps, IFolderRenameFolderProps, IFolderTouchFolderProps,
    IFolderGetFoldersProps, IFolderWaitForFolderProps
} from './folder'
import {
    ListCreate, ListUpdate, ListDelete, ListClear, ListSetValue, ListExists,
    ListDuplicate, ListMerge, ListRename, ListReverse, ListShuffle, ListSort,
    ListSubtract, ListDistinct, ListSave, ListGetInfo, ListColumnCreate,
    ListColumnDelete, ListColumnDuplicate, ListColumnClear, ListColumnExists,
    ListColumnMove, ListColumnRename, ListRowAdd, ListRowInsert, ListRowUpdate,
    ListRowDelete, ListRowClear, ListRowMove,
    IListCreateProps, IListUpdateProps, IListDeleteProps, IListClearProps,
    IListSetValueProps, IListExistsProps, IListDuplicateProps, IListMergeProps,
    IListRenameProps, IListReverseProps, IListShuffleProps, IListSortProps,
    IListSubtractProps, IListDistinctProps, IListSaveProps, IListGetInfoProps,
    IListColumnCreateProps, IListColumnDeleteProps, IListColumnDuplicateProps,
    IListColumnClearProps, IListColumnExistsProps, IListColumnMoveProps,
    IListColumnRenameProps, IListRowAddProps, IListRowInsertProps, IListRowUpdateProps,
    IListRowDeleteProps, IListRowClearProps, IListRowMoveProps
} from './list-variable'
import {
    ExcelNewExcel, ExcelAttachToExcel, ExcelQuitExcel, ExcelSetExcelVisibility,
    ExcelSetExcelInteractivity, ExcelSetDisplayAlerts, ExcelSetFullScreenMode,
    IExcelNewExcelProps, IExcelAttachToExcelProps, IExcelQuitExcelProps,
    IExcelSetExcelVisibilityProps, IExcelSetExcelInteractivityProps,
    IExcelSetDisplayAlertsProps, IExcelSetFullScreenModeProps
} from './excel'
import {
    ExcelCellActivateCell, ExcelCellSelectAddress, ExcelCellSelectAllCells,
    ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
    ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    ExcelCellPasteToCell,
    IExcelCellActivateCellProps, IExcelCellSelectAddressProps,
    IExcelCellSelectAllCellsProps, IExcelCellSetCellValueProps,
    IExcelCellGetCellValueProps, IExcelCellClearCellProps, IExcelCellDeleteCellProps,
    IExcelCellInsertCellProps, IExcelCellCopyCellProps, IExcelCellCutCellProps,
    IExcelCellMergeCellsProps, IExcelCellUnmergeCellsProps,
    IExcelCellPasteToCellProps
} from './excel-cell'
import {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
    ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
    ExcelRowUnmergeRows,
    IExcelRowSelectRowProps, IExcelRowSetRowValueProps, IExcelRowClearRowProps,
    IExcelRowDeleteRowProps, IExcelRowInsertRowProps, IExcelRowCopyRowProps,
    IExcelRowCutRowProps, IExcelRowMergeRowsProps, IExcelRowUnmergeRowsProps
} from './excel-row'
import {
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
    ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns,
    IExcelColumnSelectColumnProps, IExcelColumnSetColumnValueProps,
    IExcelColumnClearColumnProps, IExcelColumnDeleteColumnProps,
    IExcelColumnInsertColumnProps, IExcelColumnCopyColumnProps,
    IExcelColumnCutColumnProps, IExcelColumnMergeColumnsProps,
    IExcelColumnUnmergeColumnsProps
} from './excel-column'
import {
    ExcelSheetActivateSheet, ExcelSheetSelectAllSheets, ExcelSheetSelectSheet,
    ExcelSheetCreateSheet, ExcelSheetDeleteSheet, ExcelSheetHideSheet,
    ExcelSheetShowSheet, ExcelSheetCopySheet, ExcelSheetMoveSheet,
    ExcelSheetRenameSheet, ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
    ExcelSheetSetPageOrientation,
    IExcelSheetActivateSheetProps, IExcelSheetSelectAllSheetsProps,
    IExcelSheetSelectSheetProps, IExcelSheetCreateSheetProps, IExcelSheetDeleteSheetProps,
    IExcelSheetHideSheetProps, IExcelSheetShowSheetProps, IExcelSheetCopySheetProps,
    IExcelSheetMoveSheetProps, IExcelSheetRenameSheetProps,
    IExcelSheetProtectSheetProps, IExcelSheetUnprotectSheetProps,
    IExcelSheetSetPageOrientationProps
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
    IExcelWorkbookActivateWorkbookProps, IExcelWorkbookOpenWorkbookProps,
    IExcelWorkbookCloseWorkbookProps, IExcelWorkbookCloseWorkbooksProps,
    IExcelWorkbookCreateWorkbookProps, IExcelWorkbookSaveWorkbookProps,
    IExcelWorkbookSaveAsWorkbookProps, IExcelWorkbookSaveCopyAsWorkbookProps,
    IExcelWorkbookProtectWorkbookProps, IExcelWorkbookUnprotectWorkbookProps,
    IExcelWorkbookPrintWorkbookProps, IExcelWorkbookZoomWorkbookProps,
    IExcelWorkbookFreezeWorkbookPanesProps, IExcelWorkbookUnfreezeWorkbookPanesProps,
    IExcelWorkbookGetInfoWorkbookProps
} from './excel-workbook'
import {
    ExcelMacrosRunMacro,
    IExcelMacrosRunMacroProps
} from './excel-macros'
import {
    WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
    WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
    WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
    WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
    WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
    WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy,
    IWebMacroOpenBrowserProps, IWebMacroLaunchNewInstanceProps,
    IWebMacroCheckedElementProps, IWebMacroClickElementProps, IWebMacroCopyLinkProps,
    IWebMacroCopyValueProps, IWebMacroDownloadFileProps, IWebMacroExtractDataProps,
    IWebMacroInjectJSScriptProps, IWebMacroRespondToJSDialogProps,
    IWebMacroPopulateFieldProps, IWebMacroPrintPageProps, IWebMacroSavePageSourceProps,
    IWebMacroNavigateToURLProps, IWebMacroCreateTabProps, IWebMacroTakeScreenshotProps,
    IWebMacroUploadFileProps, IWebMacroSetProxyProps
} from './web-macro'
import {
    WebTriggerElementAttributeChanged,
    IWebTriggerElementAttributeChangedProps
} from './web-trigger'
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
    IWebBrowserNewTabProps, IWebBrowserChangeTabProps, IWebBrowserCloseTabProps,
    IWebBrowserNavigateToURLProps, IWebBrowserClickElementProps,
    IWebBrowserCheckElementProps, IWebBrowserPopulateFieldProps,
    IWebBrowserDownloadFileProps, IWebBrowserExtractDataProps,
    IWebBrowserTakeScreenshotProps, IWebBrowserFocusElementProps,
    IWebBrowserElementExistsProps, IWebBrowserExtractTableProps,
    IWebBrowserSelectElementProps, IWebBrowserSavePageSourceProps,
    IWebBrowserPrintPageProps, IWebBrowserSetProxyProps, IWebBrowserWaitElementProps,
    IWebBrowserWaitAttributeChangeProps, IWebBrowserGoBackProps,
    IWebBrowserGoForwardProps, IWebBrowserReloadPageProps, IWebBrowserSelectTextProps,
    IWebBrowserCopyProps, IWebBrowserCutProps, IWebBrowserPasteProps
} from './web-browser'

const ActionClasses = {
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
    WebTriggerElementAttributeChanged,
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

type IActionParent = ConditionsIf | ConditionsSwitch
    | ErrorHandlingTryCatch
    | LoopsWhile | LoopsDoWhile | LoopsFor | LoopsForEach | LoopsFlow
    | OtherSequence
    | WindowsAttachWindow | WindowsGetActiveWindow
    | FileGetFiles
    | FolderGetFolders
    | ExcelNewExcel | ExcelAttachToExcel

type IActionType = 'ConditionsIf' | 'ConditionsSwitch'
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
    | 'WebTriggerElementAttributeChanged'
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

type IActionProps = IConditionsIfProps | IConditionsSwitchProps
    | IErrorHandlingTryCatchProps | IErrorHandlingRethrowProps
        | IErrorHandlingThrowProps
    | ILoopsWhileProps | ILoopsDoWhileProps | ILoopsForProps | ILoopsForEachProps
        | ILoopsFlowProps | ILoopsLabelProps | ILoopsGoToProps | ILoopsEndLoopProps
        | ILoopsContinueLoopProps
    | IOtherAssignProps | IOtherSequenceProps | IOtherWaitProps
    | IProcessesStartProcessProps | IProcessesCloseProcessProps
    | IWindowsAttachWindowProps | IWindowsGetActiveWindowProps
        | IWindowsCloseWindowProps
        | IWindowsHideWindowProps | IWindowsShowWindowProps
        | IWindowsMaximizeWindowProps | IWindowsMinimizeWindowProps
        | IWindowsRestoreWindowProps | IWindowsResizeWindowProps
        | IWindowsMoveWindowProps
    | ITextSendTextProps
    | IImageTakeScreenshotProps
    | IControlsInvokeProps | IControlsSetValueProps | IControlsGetValueProps
        | IControlsSelectionStateProps | IControlsExpandCollapseProps
        | IControlsSetFocusProps
    | IMouseClickProps | IMouseDoubleClickProps | IMouseMouseMoveProps
        | IMouseMouseKeyProps
    | IOCRSearchTextAndClickProps | IOCRSearchTextAndHoverProps
        | IOCRRecognizeAndGetTextProps | IOCRWaitForTextProps
    | IVariablesSetVariableProps
    | IKeyboardKeyEventProps | IKeyboardPressKeyProps
    | IClipboardSetClipboardProps | IClipboardGetClipboardProps
        | IClipboardClearClipboardProps
    | IFileWriteFileProps | IFileAppendFileProps | IFileDeleteFileProps
        | IFileCopyFileProps | IFileMoveFileProps | IFileFileExistsProps
        | IFileDownloadFileProps | IFileReadFileProps | IFileOpenFileProps
        | IFileRenameFileProps | IFileTouchFileProps | IFileGetFilesProps
        | IFileArchiveCompressProps | IFileArchiveExtractProps
        | IFileWaitForFileProps | IFileCreateShortcutProps | IFileEmptyRecycleBinProps
    | IFolderCopyFolderProps | IFolderCreateFolderProps | IFolderDeleteFolderProps
        | IFolderEmptyFolderProps | IFolderFolderExistsProps | IFolderMoveFolderProps
        | IFolderOpenFolderProps | IFolderRenameFolderProps | IFolderTouchFolderProps
        | IFolderGetFoldersProps | IFolderWaitForFolderProps
    | IListCreateProps | IListUpdateProps | IListDeleteProps | IListClearProps
        | IListSetValueProps | IListExistsProps | IListDuplicateProps | IListMergeProps
        | IListRenameProps | IListReverseProps | IListShuffleProps | IListSortProps
        | IListSubtractProps | IListDistinctProps | IListSaveProps | IListGetInfoProps
        | IListColumnCreateProps | IListColumnDeleteProps | IListColumnDuplicateProps
        | IListColumnClearProps | IListColumnExistsProps | IListColumnMoveProps
        | IListColumnRenameProps | IListRowAddProps | IListRowInsertProps
        | IListRowUpdateProps | IListRowDeleteProps | IListRowClearProps
        | IListRowMoveProps
    | IExcelNewExcelProps | IExcelAttachToExcelProps | IExcelQuitExcelProps
        | IExcelSetExcelVisibilityProps | IExcelSetExcelInteractivityProps
        | IExcelSetDisplayAlertsProps | IExcelSetFullScreenModeProps
    | IExcelCellActivateCellProps | IExcelCellSelectAddressProps
        | IExcelCellSelectAllCellsProps | IExcelCellSetCellValueProps
        | IExcelCellGetCellValueProps | IExcelCellClearCellProps
        | IExcelCellDeleteCellProps | IExcelCellInsertCellProps
        | IExcelCellCopyCellProps | IExcelCellCutCellProps
        | IExcelCellMergeCellsProps | IExcelCellUnmergeCellsProps
        | IExcelCellPasteToCellProps
    | IExcelRowSelectRowProps | IExcelRowSetRowValueProps | IExcelRowClearRowProps
        | IExcelRowDeleteRowProps | IExcelRowInsertRowProps | IExcelRowCopyRowProps
        | IExcelRowCutRowProps | IExcelRowMergeRowsProps | IExcelRowUnmergeRowsProps
    | IExcelColumnSelectColumnProps | IExcelColumnSetColumnValueProps
        | IExcelColumnClearColumnProps | IExcelColumnDeleteColumnProps
        | IExcelColumnInsertColumnProps | IExcelColumnCopyColumnProps
        | IExcelColumnCutColumnProps | IExcelColumnMergeColumnsProps
        | IExcelColumnUnmergeColumnsProps
    | IExcelSheetActivateSheetProps | IExcelSheetSelectAllSheetsProps
        | IExcelSheetSelectSheetProps | IExcelSheetCreateSheetProps
        | IExcelSheetDeleteSheetProps | IExcelSheetHideSheetProps
        | IExcelSheetShowSheetProps | IExcelSheetCopySheetProps
        | IExcelSheetMoveSheetProps | IExcelSheetRenameSheetProps
        | IExcelSheetProtectSheetProps | IExcelSheetUnprotectSheetProps
        | IExcelSheetSetPageOrientationProps
    | IExcelWorkbookActivateWorkbookProps | IExcelWorkbookOpenWorkbookProps
        | IExcelWorkbookCloseWorkbookProps | IExcelWorkbookCloseWorkbooksProps
        | IExcelWorkbookCreateWorkbookProps | IExcelWorkbookSaveWorkbookProps
        | IExcelWorkbookSaveAsWorkbookProps | IExcelWorkbookSaveCopyAsWorkbookProps
        | IExcelWorkbookProtectWorkbookProps | IExcelWorkbookUnprotectWorkbookProps
        | IExcelWorkbookPrintWorkbookProps | IExcelWorkbookZoomWorkbookProps
        | IExcelWorkbookFreezeWorkbookPanesProps
        | IExcelWorkbookUnfreezeWorkbookPanesProps
        | IExcelWorkbookGetInfoWorkbookProps
    | IExcelMacrosRunMacroProps
    | IWebMacroOpenBrowserProps | IWebMacroLaunchNewInstanceProps
        | IWebMacroCheckedElementProps | IWebMacroClickElementProps
        | IWebMacroCopyLinkProps | IWebMacroCopyValueProps
        | IWebMacroDownloadFileProps | IWebMacroExtractDataProps
        | IWebMacroInjectJSScriptProps | IWebMacroRespondToJSDialogProps
        | IWebMacroPopulateFieldProps | IWebMacroPrintPageProps
        | IWebMacroSavePageSourceProps | IWebMacroNavigateToURLProps
        | IWebMacroCreateTabProps | IWebMacroTakeScreenshotProps
        | IWebMacroUploadFileProps | IWebMacroSetProxyProps
    | IWebTriggerElementAttributeChangedProps
    | IWebBrowserNewTabProps | IWebBrowserChangeTabProps | IWebBrowserCloseTabProps
        | IWebBrowserNavigateToURLProps | IWebBrowserClickElementProps
        | IWebBrowserCheckElementProps | IWebBrowserPopulateFieldProps
        | IWebBrowserDownloadFileProps | IWebBrowserExtractDataProps
        | IWebBrowserTakeScreenshotProps | IWebBrowserFocusElementProps
        | IWebBrowserElementExistsProps | IWebBrowserExtractTableProps
        | IWebBrowserSelectElementProps | IWebBrowserSavePageSourceProps
        | IWebBrowserPrintPageProps | IWebBrowserSetProxyProps
        | IWebBrowserWaitElementProps | IWebBrowserWaitAttributeChangeProps
        | IWebBrowserGoBackProps | IWebBrowserGoForwardProps
        | IWebBrowserReloadPageProps | IWebBrowserSelectTextProps
        | IWebBrowserCopyProps | IWebBrowserCutProps | IWebBrowserPasteProps


interface IProps {
    [key: string]: IPropertyType
}
interface IDialogProps {
    action: Base
    properties: IProps
}
type IBlockAreaIndex = 0 | 1


interface IActionMenuItem {
    icon: string
    title: string
    tooltip: string
}
type IActionMenu = {
    [type in IActionType]?: IActionMenuItem
}
interface IActionGroup {
    title: string
    actions: IActionMenu
}
type IActionsBoxMenu = Array<IActionGroup>


interface IPropertyType {
    name: string
    groupName: string
    title: string
    type: string
    values?: Array<{value: string, text: string} | string>
    default?: string | number | boolean
}
type IPropertiesType = {
    [type in IActionType]: Array<IPropertyType>
}
const getProperties = (properties?: Array<IPropertyType> | null) => {
    const props = {} as IProps
    properties?.map(el => props[el.name] = el)
    return props
}


interface ISelectedParent {
    guid: string
    which?: IConditionsIfBodyField | number
    where?: IBlockAreaIndex
}


interface IFlowType {
    type: IActionType
    activityId?: string
    properties: IActionProps
}


export {
    Base, ActionClasses
}
export {
    type IActionParent, type IActionType,
    type IActionProps
}
export {
    type IBlockAreaIndex, type IDialogProps
}
export {
    type IActionMenuItem, type IActionMenu,
    type IActionGroup, type IActionsBoxMenu
}
export {
    type IPropertyType, type IPropertiesType,
    getProperties
}
export {
    type ISelectedParent
}
export {
    type IFlowType
}