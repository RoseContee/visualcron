import { If as ConditionsIf, Switch as ConditionsSwitch } from './conditions'
import {
    TryCatch as ErrorHandlingTryCatch, Rethrow as ErrorHandlingRethrow,
    Throw as ErrorHandlingThrow
} from './error-handling'
import {
    While as LoopsWhile, DoWhile as LoopsDoWhile, For as LoopsFor,
    ForEach as LoopsForEach, Flow as LoopsFlow, Label as LoopsLabel,
    GoTo as LoopsGoTo, EndLoop as LoopsEndLoop, ContinueLoop as LoopsContinueLoop
} from './loops'
import {
    Assign as OtherAssign, Sequence as OtherSequence, Wait as OtherWait
} from './other'
import {
    StartProcess as ProcessesStartProcess, CloseProcess as ProcessesCloseProcess
} from './processes'
import {
    AttachWindow as WindowsAttachWindow, GetActiveWindow as WindowsGetActiveWindow,
    CloseWindow as WindowsCloseWindow, HideWindow as WindowsHideWindow,
    ShowWindow as WindowsShowWindow, MaximizeWindow as WindowsMaximizeWindow,
    MinimizeWindow as WindowsMinimizeWindow, RestoreWindow as WindowsRestoreWindow,
    ResizeWindow as WindowsResizeWindow, MoveWindow as WindowsMoveWindow
} from './windows'
import { SendText as TextSendText } from './text'
import { TakeScreenshot as ImageTakeScreenshot } from './image'
import {
    Invoke as ControlsInvoke, SetValue as ControlsSetValue,
    GetValue as ControlsGetValue, SelectionState as ControlsSelectionState,
    ExpandCollapse as ControlsExpandCollapse, SetFocus as ControlsSetFocus
} from './controls'
import {
    Click as MouseClick, DoubleClick as MouseDoubleClick,
    MouseMove as MouseMouseMove, MouseKey as MouseMouseKey
} from './mouse'
import {
    SearchTextAndClick as OCRSearchTextAndClick,
    SearchTextAndHover as OCRSearchTextAndHover,
    RecognizeAndGetText as OCRRecognizeAndGetText, WaitForText as OCRWaitForText
} from './ocr'
import { SetVariable as VariablesSetVariable } from './variables'
import {
    KeyEvent as KeyboardKeyEvent, PressKey as KeyboardPressKey
} from './keyboard'
import {
    SetClipboard as ClipboardSetClipboard, GetClipboard as ClipboardGetClipboard,
    ClearClipboard as ClipboardClearClipboard
} from './clipboard'
import {
    WriteFile as FileWriteFile, AppendFile as FileAppendFile,
    DeleteFile as FileDeleteFile, CopyFile as FileCopyFile,
    MoveFile as FileMoveFile, FileExists as FileFileExists,
    DownloadFile as FileDownloadFile, ReadFile as FileReadFile,
    OpenFile as FileOpenFile, RenameFile as FileRenameFile,
    TouchFile as FileTouchFile, GetFiles as FileGetFiles,
    ArchiveCompress as FileArchiveCompress, ArchiveExtract as FileArchiveExtract,
    WaitForFile as FileWaitForFile, CreateShortcut as FileCreateShortcut,
    EmptyRecycleBin as FileEmptyRecycleBin
} from './file'
import {
    CopyFolder as FolderCopyFolder, CreateFolder as FolderCreateFolder,
    DeleteFolder as FolderDeleteFolder, EmptyFolder as FolderEmptyFolder,
    FolderExists as FolderFolderExists, MoveFolder as FolderMoveFolder,
    OpenFolder as FolderOpenFolder, RenameFolder as FolderRenameFolder,
    TouchFolder as FolderTouchFolder, GetFolders as FolderGetFolders,
    WaitForFolder as FolderWaitForFolder
} from './folder'
import {
    Create as ListCreate, Update as ListUpdate, Delete as ListDelete,
    Clear as ListClear, SetValue as ListSetValue, Exists as ListExists,
    Duplicate as ListDuplicate, Merge as ListMerge, Rename as ListRename,
    Reverse as ListReverse, Shuffle as ListShuffle, Sort as ListSort,
    Subtract as ListSubtract, Distinct as ListDistinct, Save as ListSave,
    GetInfo as ListGetInfo, ColumnCreate as ListColumnCreate,
    ColumnDelete as ListColumnDelete, ColumnDuplicate as ListColumnDuplicate,
    ColumnClear as ListColumnClear, ColumnExists as ListColumnExists,
    ColumnMove as ListColumnMove, ColumnRename as ListColumnRename,
    RowAdd as ListRowAdd, RowInsert as ListRowInsert, RowUpdate as ListRowUpdate,
    RowDelete as ListRowDelete, RowClear as ListRowClear, RowMove as ListRowMove
} from './list-variable'
import {
    NewExcel as ExcelNewExcel, AttachToExcel as ExcelAttachToExcel,
    QuitExcel as ExcelQuitExcel, SetExcelVisibility as ExcelSetExcelVisibility,
    SetExcelInteractivity as ExcelSetExcelInteractivity,
    SetDisplayAlerts as ExcelSetDisplayAlerts,
    SetFullScreenMode as ExcelSetFullScreenMode
} from './excel'
import {
    ActivateCell as ExcelCellActivateCell, SelectAddress as ExcelCellSelectAddress,
    SelectAllCells as ExcelCellSelectAllCells, SetCellValue as ExcelCellSetCellValue,
    GetCellValue as ExcelCellGetCellValue, ClearCell as ExcelCellClearCell,
    DeleteCell as ExcelCellDeleteCell, InsertCell as ExcelCellInsertCell,
    CopyCell as ExcelCellCopyCell, CutCell as ExcelCellCutCell,
    MergeCells as ExcelCellMergeCells, UnmergeCells as ExcelCellUnmergeCells,
    PasteToCell as ExcelCellPasteToCell
} from './excel-cell'
import {
    SelectRow as ExcelRowSelectRow, SetRowValue as ExcelRowSetRowValue,
    ClearRow as ExcelRowClearRow, DeleteRow as ExcelRowDeleteRow,
    InsertRow as ExcelRowInsertRow, CopyRow as ExcelRowCopyRow,
    CutRow as ExcelRowCutRow, MergeRows as ExcelRowMergeRows,
    UnmergeRows as ExcelRowUnmergeRows
} from './excel-row'
import {
    SelectColumn as ExcelColumnSelectColumn, SetColumnValue as ExcelColumnSetColumnValue,
    ClearColumn as ExcelColumnClearColumn, DeleteColumn as ExcelColumnDeleteColumn,
    InsertColumn as ExcelColumnInsertColumn, CopyColumn as ExcelColumnCopyColumn,
    CutColumn as ExcelColumnCutColumn, MergeColumns as ExcelColumnMergeColumns,
    UnmergeColumns as ExcelColumnUnmergeColumns
} from './excel-column'
import {
    ActivateSheet as ExcelSheetActivateSheet,
    SelectAllSheets as ExcelSheetSelectAllSheets,
    SelectSheet as ExcelSheetSelectSheet, CreateSheet as ExcelSheetCreateSheet,
    DeleteSheet as ExcelSheetDeleteSheet, HideSheet as ExcelSheetHideSheet,
    ShowSheet as ExcelSheetShowSheet, CopySheet as ExcelSheetCopySheet,
    MoveSheet as ExcelSheetMoveSheet, RenameSheet as ExcelSheetRenameSheet,
    ProtectSheet as ExcelSheetProtectSheet, UnprotectSheet as ExcelSheetUnprotectSheet,
    SetPageOrientation as ExcelSheetSetPageOrientation
} from './excel-sheet'
import {
    ActivateWorkbook as ExcelWorkbookActivateWorkbook,
    OpenWorkbook as ExcelWorkbookOpenWorkbook,
    CloseWorkbook as ExcelWorkbookCloseWorkbook,
    CloseWorkbooks as ExcelWorkbookCloseWorkbooks,
    CreateWorkbook as ExcelWorkbookCreateWorkbook,
    SaveWorkbook as ExcelWorkbookSaveWorkbook,
    SaveAsWorkbook as ExcelWorkbookSaveAsWorkbook,
    SaveCopyAsWorkbook as ExcelWorkbookSaveCopyAsWorkbook,
    ProtectWorkbook as ExcelWorkbookProtectWorkbook,
    UnprotectWorkbook as ExcelWorkbookUnprotectWorkbook,
    PrintWorkbook as ExcelWorkbookPrintWorkbook,
    ZoomWorkbook as ExcelWorkbookZoomWorkbook,
    FreezeWorkbookPanes as ExcelWorkbookFreezeWorkbookPanes,
    UnfreezeWorkbookPanes as ExcelWorkbookUnfreezeWorkbookPanes,
    GetInfoWorkbook as ExcelWorkbookGetInfoWorkbook
} from './excel-workbook'
import { RunMacro as ExcelMacrosRunMacro } from './excel-macros'
import {
    OpenBrowser as WebMacroOpenBrowser, LaunchNewInstance as WebMacroLaunchNewInstance,
    CheckedElement as WebMacroCheckedElement, ClickElement as WebMacroClickElement,
    CopyLink as WebMacroCopyLink, CopyValue as WebMacroCopyValue,
    DownloadFile as WebMacroDownloadFile, ExtractData as WebMacroExtractData,
    InjectJSScript as WebMacroInjectJSScript,
    RespondToJSDialog as WebMacroRespondToJSDialog,
    PopulateField as WebMacroPopulateField, PrintPage as WebMacroPrintPage,
    SavePageSource as WebMacroSavePageSource, NavigateToURL as WebMacroNavigateToURL,
    CreateTab as WebMacroCreateTab, TakeScreenshot as WebMacroTakeScreenshot,
    UploadFile as WebMacroUploadFile, SetProxy as WebMacroSetProxy
} from './web-macro'
import {
    NewTab as WebBrowserNewTab, ChangeTab as WebBrowserChangeTab,
    CloseTab as WebBrowserCloseTab, NavigateToURL as WebBrowserNavigateToURL,
    ClickElement as WebBrowserClickElement, CheckElement as WebBrowserCheckElement,
    PopulateField as WebBrowserPopulateField, DownloadFile as WebBrowserDownloadFile,
    ExtractData as WebBrowserExtractData, TakeScreenshot as WebBrowserTakeScreenshot,
    FocusElement as WebBrowserFocusElement, ElementExists as WebBrowserElementExists,
    ExtractTable as WebBrowserExtractTable, SelectElement as WebBrowserSelectElement,
    SavePageSource as WebBrowserSavePageSource, PrintPage as WebBrowserPrintPage,
    SetProxy as WebBrowserSetProxy, WaitElement as WebBrowserWaitElement,
    WaitAttributeChange as WebBrowserWaitAttributeChange, GoBack as WebBrowserGoBack,
    GoForward as WebBrowserGoForward, ReloadPage as WebBrowserReloadPage,
    SelectText as WebBrowserSelectText, Copy as WebBrowserCopy, Cut as WebBrowserCut,
    Paste as WebBrowserPaste
} from './web-browser'
import store, { forceRendering, generateControlIndex } from '../../store'

class Base {
    icon: string
    title: string
    parent: Base | null
    index: number
    collapsed: boolean
    error: string
    errorChild: number
    data: any
    constructor(index: number) {
        this.icon =  this.title = ''
        this.parent = null
        this.index = index
        this.collapsed = false
        this.error = ''
        this.errorChild = 0
        this.data = null
    }
    Root(): Base {
        return this.parent ? this.parent.Root() : this
    }
    UpdateValue(which: string, value: string | number | boolean): void {
        this.data[which] = value
    }
    AddActivity(which: string | number | null, where: number | null, control: Base, oldActivity?: Base | null): void {
        //Old Parent
        control.Remove(false)
        //Old Parent

        let newActivity = control
        if (oldActivity) {
            newActivity = newControl(OtherSequence.name)
            if (where) newActivity.data.activities.push(oldActivity, control)
            else newActivity.data.activities.push(control, oldActivity)
            control.parent = oldActivity.parent = newActivity
        } else if (this instanceof OtherSequence) {
            if (control instanceof LoopsLabel || control instanceof LoopsGoTo) {
                newActivity = newControl(LoopsFlow.name)
                newActivity.data.activities.push(control)
                control.parent = newActivity
            } else if (control instanceof ExcelQuitExcel
                || control instanceof ExcelSetExcelVisibility
                || control instanceof ExcelSetExcelInteractivity
                || control instanceof ExcelSetDisplayAlerts
                || control instanceof ExcelSetFullScreenMode
                || control instanceof ExcelCellActivateCell
            ) {
                newActivity = newControl(ExcelAttachToExcel.name)
                const sequence = newActivity.data.activity
                sequence.data.activities.push(control)
                control.parent = newActivity.data.activity
            }
        }
        newActivity.parent = this;
        (this as unknown as ControlParentClass).AddNewActivity(which, newActivity)

        this.Root().CheckError()
        forceRendering()
    }
    Remove(needRendering: boolean = true): void {
        if (!this.parent) return
        (this.parent as ControlParentClass).RemoveChild(this.index)
        if (needRendering) {
            this.Root().CheckError()
            forceRendering()
        }
    }
    Search(index: number): Base | null {
        if (this.index === index) return this
        return null
    }
    CheckError(): void {
        this.errorChild = 0
        if ((this.error = this.GetError())) {
            let node = this.parent
            while (node) {
                node.errorChild++
                node = node.parent
            }
        }
    }
    GetError(): string {
        return this.error
    }
    GetExcelActionsError(): string {
        let node = this.parent
        while (node
            && !(node instanceof ExcelNewExcel)
            && !(node instanceof ExcelAttachToExcel)
        ) {
            node = node.parent
        }
        return node && (node instanceof ExcelNewExcel || node instanceof ExcelAttachToExcel) ? ''
            : `Excel actions has to be inside a NewExcel or AttachToExcel action.`
    }
    GetProcessNameRequireError(): string {
        return `The 'ProcessName' field must be filled.\nThe 'Name' or 'ClassName' or 'AutomationId', one of the field must be filled.`
    }
    GetSettingsRequireError(): string {
        return `The 'Settings' property must be filled.`
    }
    GetMinWidth(): number | undefined {
        return this instanceof ConditionsSwitch || this instanceof ErrorHandlingTryCatch ? 400
            : this instanceof LoopsFlow
                || this instanceof WindowsAttachWindow || this instanceof WindowsGetActiveWindow
                || this instanceof WindowsCloseWindow || this instanceof WindowsHideWindow
                || this instanceof WindowsShowWindow || this instanceof WindowsMaximizeWindow
                || this instanceof WindowsMinimizeWindow || this instanceof WindowsRestoreWindow
                || this instanceof WindowsResizeWindow || this instanceof WindowsMoveWindow
                || this instanceof TextSendText || this instanceof ControlsInvoke
                || this instanceof ControlsSetValue || this instanceof ControlsSelectionState
                || this instanceof ControlsExpandCollapse || this instanceof MouseClick
                || this instanceof MouseDoubleClick || this instanceof MouseMouseMove
                || this instanceof MouseMouseKey || this instanceof OCRSearchTextAndClick
                || this instanceof OCRSearchTextAndHover || this instanceof OCRRecognizeAndGetText
                || this instanceof OCRWaitForText || this instanceof VariablesSetVariable
                || this instanceof KeyboardKeyEvent || this instanceof KeyboardPressKey
                || this instanceof FileWriteFile || this instanceof FileAppendFile
                || this instanceof FileDeleteFile || this instanceof FileCopyFile
                || this instanceof FileMoveFile || this instanceof FileFileExists
                || this instanceof FileDownloadFile || this instanceof FileReadFile
                || this instanceof FileOpenFile || this instanceof FileRenameFile
                || this instanceof FileTouchFile || this instanceof FileGetFiles
                || this instanceof FileArchiveCompress || this instanceof FileArchiveExtract
                || this instanceof FileWaitForFile || this instanceof FileCreateShortcut
                || this instanceof FolderCopyFolder || this instanceof FolderCreateFolder
                || this instanceof FolderDeleteFolder || this instanceof FolderEmptyFolder
                || this instanceof FolderFolderExists || this instanceof FolderMoveFolder
                || this instanceof FolderOpenFolder || this instanceof FolderRenameFolder
                || this instanceof FolderTouchFolder || this instanceof FolderGetFolders
                || this instanceof FolderWaitForFolder || this instanceof ListCreate
                || this instanceof ListUpdate || this instanceof ListDelete
                || this instanceof ListClear || this instanceof ListSetValue
                || this instanceof ListExists || this instanceof ListDuplicate
                || this instanceof ListMerge || this instanceof ListRename
                || this instanceof ListReverse || this instanceof ListShuffle
                || this instanceof ListSort || this instanceof ListSubtract
                || this instanceof ListDistinct || this instanceof ListSave
                || this instanceof ListGetInfo || this instanceof ListColumnCreate
                || this instanceof ListColumnDelete || this instanceof ListColumnDuplicate
                || this instanceof ListColumnClear || this instanceof ListColumnExists
                || this instanceof ListColumnMove || this instanceof ListColumnRename
                || this instanceof ListRowAdd || this instanceof ListRowInsert
                || this instanceof ListRowUpdate || this instanceof ListRowDelete
                || this instanceof ListRowClear || this instanceof ListRowMove
                || this instanceof ExcelNewExcel || this instanceof ExcelAttachToExcel
                || this instanceof ExcelSetExcelVisibility || this instanceof ExcelSetExcelInteractivity
                || this instanceof ExcelSetDisplayAlerts || this instanceof ExcelSetFullScreenMode
                || this instanceof ExcelCellActivateCell
                ? 320
            : undefined
    }
}

const newControl = (type: string): Base => {
    generateControlIndex()
    const index = store.getState().control.index,
        control = new ControlTypes[type as keyof typeof ControlTypes](index)
    return control
}

const ControlTypes = {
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

type ControlClass = ConditionsIf | ConditionsSwitch
    | ErrorHandlingTryCatch | ErrorHandlingRethrow | ErrorHandlingThrow
    | LoopsWhile | LoopsDoWhile | LoopsFor | LoopsForEach | LoopsFlow
        | LoopsLabel | LoopsGoTo | LoopsEndLoop | LoopsContinueLoop
    | OtherAssign | OtherSequence | OtherWait
    | ProcessesStartProcess | ProcessesCloseProcess
    | WindowsAttachWindow | WindowsGetActiveWindow | WindowsCloseWindow
        | WindowsHideWindow | WindowsShowWindow | WindowsMaximizeWindow
        | WindowsMinimizeWindow | WindowsRestoreWindow
        | WindowsResizeWindow | WindowsMoveWindow
    | TextSendText
    | ImageTakeScreenshot
    | ControlsInvoke | ControlsSetValue | ControlsGetValue
        | ControlsSelectionState | ControlsExpandCollapse
        | ControlsSetFocus
    | MouseClick | MouseDoubleClick | MouseMouseMove | MouseMouseKey
    | OCRSearchTextAndClick | OCRSearchTextAndHover
        | OCRRecognizeAndGetText | OCRWaitForText
    | VariablesSetVariable
    | KeyboardKeyEvent | KeyboardPressKey
    | ClipboardSetClipboard | ClipboardGetClipboard
        | ClipboardClearClipboard
    | FileWriteFile | FileAppendFile | FileDeleteFile | FileCopyFile
        | FileMoveFile | FileFileExists | FileDownloadFile | FileReadFile
        | FileOpenFile | FileRenameFile | FileTouchFile | FileGetFiles
        | FileArchiveCompress | FileArchiveExtract | FileWaitForFile
        | FileCreateShortcut | FileEmptyRecycleBin
    | FolderCopyFolder | FolderCreateFolder | FolderDeleteFolder
        | FolderEmptyFolder | FolderFolderExists | FolderMoveFolder
        | FolderOpenFolder | FolderRenameFolder | FolderTouchFolder
        | FolderGetFolders | FolderWaitForFolder
    | ListCreate | ListUpdate | ListDelete | ListClear | ListSetValue
        | ListExists | ListDuplicate | ListMerge | ListRename | ListReverse
        | ListShuffle | ListSort | ListSubtract | ListDistinct | ListSave
        | ListGetInfo | ListColumnCreate | ListColumnDelete
        | ListColumnDuplicate | ListColumnClear | ListColumnExists
        | ListColumnMove | ListColumnRename | ListRowAdd | ListRowInsert
        | ListRowUpdate | ListRowDelete | ListRowClear | ListRowMove
    | ExcelNewExcel | ExcelAttachToExcel | ExcelQuitExcel
        | ExcelSetExcelVisibility | ExcelSetExcelInteractivity
        | ExcelSetDisplayAlerts | ExcelSetFullScreenMode
    | ExcelCellActivateCell | ExcelCellSelectAddress
        | ExcelCellSelectAllCells | ExcelCellSetCellValue
        | ExcelCellGetCellValue | ExcelCellClearCell | ExcelCellDeleteCell
        | ExcelCellInsertCell | ExcelCellCopyCell | ExcelCellCutCell
        | ExcelCellMergeCells | ExcelCellUnmergeCells | ExcelCellPasteToCell
    | ExcelRowSelectRow | ExcelRowSetRowValue | ExcelRowClearRow
        | ExcelRowDeleteRow | ExcelRowInsertRow | ExcelRowCopyRow
        | ExcelRowCutRow | ExcelRowMergeRows | ExcelRowUnmergeRows
    | ExcelColumnSelectColumn | ExcelColumnSetColumnValue
        | ExcelColumnClearColumn | ExcelColumnDeleteColumn
        | ExcelColumnInsertColumn | ExcelColumnCopyColumn
        | ExcelColumnCutColumn | ExcelColumnMergeColumns
        | ExcelColumnUnmergeColumns
    | ExcelSheetActivateSheet | ExcelSheetSelectAllSheets
        | ExcelSheetSelectSheet | ExcelSheetCreateSheet
        | ExcelSheetDeleteSheet | ExcelSheetHideSheet | ExcelSheetShowSheet
        | ExcelSheetCopySheet | ExcelSheetMoveSheet | ExcelSheetRenameSheet
        | ExcelSheetProtectSheet | ExcelSheetUnprotectSheet
        | ExcelSheetSetPageOrientation
    | ExcelWorkbookActivateWorkbook | ExcelWorkbookOpenWorkbook
        | ExcelWorkbookCloseWorkbook | ExcelWorkbookCloseWorkbooks
        | ExcelWorkbookCreateWorkbook | ExcelWorkbookSaveWorkbook
        | ExcelWorkbookSaveAsWorkbook | ExcelWorkbookSaveCopyAsWorkbook
        | ExcelWorkbookProtectWorkbook | ExcelWorkbookUnprotectWorkbook
        | ExcelWorkbookPrintWorkbook | ExcelWorkbookZoomWorkbook
        | ExcelWorkbookFreezeWorkbookPanes
        | ExcelWorkbookUnfreezeWorkbookPanes | ExcelWorkbookGetInfoWorkbook
    | ExcelMacrosRunMacro
    | WebMacroOpenBrowser | WebMacroLaunchNewInstance
        | WebMacroCheckedElement | WebMacroClickElement | WebMacroCopyLink
        | WebMacroCopyValue | WebMacroDownloadFile | WebMacroExtractData
        | WebMacroInjectJSScript | WebMacroRespondToJSDialog
        | WebMacroPopulateField | WebMacroPrintPage | WebMacroSavePageSource
        | WebMacroNavigateToURL | WebMacroCreateTab | WebMacroTakeScreenshot
        | WebMacroUploadFile | WebMacroSetProxy
    | WebBrowserNewTab | WebBrowserChangeTab | WebBrowserCloseTab
        | WebBrowserNavigateToURL | WebBrowserClickElement
        | WebBrowserCheckElement | WebBrowserPopulateField
        | WebBrowserDownloadFile | WebBrowserExtractData
        | WebBrowserTakeScreenshot | WebBrowserFocusElement
        | WebBrowserElementExists | WebBrowserExtractTable
        | WebBrowserSelectElement | WebBrowserSavePageSource
        | WebBrowserPrintPage | WebBrowserSetProxy | WebBrowserWaitElement
        | WebBrowserWaitAttributeChange | WebBrowserGoBack
        | WebBrowserGoForward | WebBrowserReloadPage | WebBrowserSelectText
        | WebBrowserCopy | WebBrowserCut | WebBrowserPaste

type ControlParentClass = ConditionsIf | ConditionsSwitch
    | ErrorHandlingTryCatch
    | LoopsWhile | LoopsDoWhile | LoopsFor | LoopsForEach | LoopsFlow
    | OtherSequence
    | WindowsAttachWindow | WindowsGetActiveWindow
    | FileGetFiles
    | FolderGetFolders
    | ExcelNewExcel | ExcelAttachToExcel

export {
    Base, newControl, ControlTypes,
    type ControlClass, type ControlParentClass
}