import { Base } from './base'
import { ConditionsIf, ConditionsSwitch } from './conditions'
import {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow
} from './error-handling'
import {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
    LoopsGoTo, LoopsEndLoop, LoopsContinueLoop
} from './loops'
import {
    OtherAssign, OtherSequence, OtherWait
} from './other'
import {
    ProcessesStartProcess, ProcessesCloseProcess
} from './processes'
import {
    WindowsAttachWindow, WindowsGetActiveWindow, WindowsCloseWindow,
    WindowsHideWindow, WindowsShowWindow, WindowsMaximizeWindow,
    WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
    WindowsMoveWindow
} from './windows'
import { TextSendText } from './text'
import { ImageTakeScreenshot } from './image'
import {
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState,
    ControlsExpandCollapse, ControlsSetFocus
} from './controls'
import {
    MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey
} from './mouse'
import {
    OCRSearchTextAndClick, OCRSearchTextAndHover, OCRRecognizeAndGetText,
    OCRWaitForText
} from './ocr'
import { VariablesSetVariable } from './variables'
import {
    KeyboardKeyEvent, KeyboardPressKey
} from './keyboard'
import {
    ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard
} from './clipboard'
import {
    FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile, FileMoveFile,
    FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile, FileRenameFile,
    FileTouchFile, FileGetFiles, FileArchiveCompress, FileArchiveExtract,
    FileWaitForFile, FileCreateShortcut, FileEmptyRecycleBin
} from './file'
import {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder, FolderEmptyFolder,
    FolderFolderExists, FolderMoveFolder, FolderOpenFolder, FolderRenameFolder,
    FolderTouchFolder, FolderGetFolders, FolderWaitForFolder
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
    ExcelNewExcel, ExcelAttachToExcel, ExcelQuitExcel, ExcelSetExcelVisibility,
    ExcelSetExcelInteractivity, ExcelSetDisplayAlerts, ExcelSetFullScreenMode
} from './excel'
import {
    ExcelCellActivateCell, ExcelCellSelectAddress, ExcelCellSelectAllCells,
    ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
    ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    ExcelCellPasteToCell
} from './excel-cell'
import {
    ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
    ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
    ExcelRowUnmergeRows
} from './excel-row'
import {
    ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
    ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns
} from './excel-column'
import {
    ExcelSheetActivateSheet, ExcelSheetSelectAllSheets, ExcelSheetSelectSheet,
    ExcelSheetCreateSheet, ExcelSheetDeleteSheet, ExcelSheetHideSheet,
    ExcelSheetShowSheet, ExcelSheetCopySheet, ExcelSheetMoveSheet,
    ExcelSheetRenameSheet, ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
    ExcelSheetSetPageOrientation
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
import { ExcelMacrosRunMacro } from './excel-macros'
import {
    WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
    WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
    WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
    WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
    WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
    WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy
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

type ControlParentClass = ConditionsIf | ConditionsSwitch
    | ErrorHandlingTryCatch
    | LoopsWhile | LoopsDoWhile | LoopsFor | LoopsForEach | LoopsFlow
    | OtherSequence
    | WindowsAttachWindow | WindowsGetActiveWindow
    | FileGetFiles
    | FolderGetFolders
    | ExcelNewExcel | ExcelAttachToExcel

type ControlType = 'ConditionsIf' | 'ConditionsSwitch'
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

interface ControlItemDataType {
    icon: string,
    title: string,
    tooltip: string
}
type ControlMenuType = {
    [type in ControlType]?: ControlItemDataType
}
interface ControlGroupMenuType {
    title: string,
    controls: ControlMenuType
}
type ControlboxMenuType = Array<ControlGroupMenuType>

const newControl = (type: ControlType): Base => {
    generateControlIndex()
    const index: number = store.getState().control.index,
        control: Base = new ControlClasses[type](index)
    return control
}

export {
    Base, ControlClasses, type ControlParentClass,
    type ControlType, type ControlItemDataType, type ControlMenuType,
    type ControlGroupMenuType, type ControlboxMenuType,
    newControl
}