import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnglesUp, faAnglesDown, faTimes } from '@fortawesome/free-solid-svg-icons'

import { ConditionsIf, ConditionsSwitch } from './views/conditions'
import {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow
} from './views/error-handlings'
import {
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
    LoopsGoTo, LoopsEndLoop, LoopsContinueLoop
} from './views/loops'
import { OtherAssign, OtherSequence, OtherWait } from './views/other'
import { ProcessesStartProcess, ProcessesCloseProcess } from './views/processes'
import {
    WindowsAttachWindow, WindowsGetActiveWindow, WindowsCloseWindow,
    WindowsHideWindow, WindowsShowWindow, WindowsMaximizeWindow,
    WindowsMinimizeWindow, WindowsRestoreWindow, WindowsResizeWindow,
    WindowsMoveWindow
} from './views/windows'
import { TextSendText } from './views/text'
import { ImageTakeScreenshot } from './views/image'
import {
    ControlsInvoke, ControlsSetValue, ControlsGetValue, ControlsSelectionState,
    ControlsExpandCollapse, ControlsSetFocus
} from './views/controls'
import { MouseClick, MouseDoubleClick, MouseMouseMove, MouseMouseKey } from './views/mouse'
import {
    OCRSearchTextAndClick, OCRSearchTextAndHover, OCRRecognizeAndGetText,
    OCRWaitForText
} from './views/ocr'
import { VariablesSetVariable } from './views/variables'
import { KeyboardKeyEvent, KeyboardPressKey } from './views/keyboard'
import {
    ClipboardSetClipboard, ClipboardGetClipboard, ClipboardClearClipboard
} from './views/clipboard'
import {
    FileWriteFile, FileAppendFile, FileDeleteFile, FileCopyFile, FileMoveFile,
    FileFileExists, FileDownloadFile, FileReadFile, FileOpenFile, FileRenameFile,
    FileTouchFile, FileGetFiles, FileArchiveCompress, FileArchiveExtract,
    FileWaitForFile, FileCreateShortcut, FileEmptyRecycleBin
} from './views/file'
import {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder, FolderEmptyFolder,
    FolderFolderExists, FolderMoveFolder, FolderOpenFolder, FolderRenameFolder,
    FolderTouchFolder, FolderGetFolders, FolderWaitForFolder
} from './views/folder'
import {
    ListCreate, ListUpdate, ListDelete, ListClear, ListSetValue, ListExists,
    ListDuplicate, ListMerge, ListRename, ListReverse, ListShuffle, ListSort,
    ListSubtract, ListDistinct, ListSave, ListGetInfo, ListColumnCreate,
    ListColumnDelete, ListColumnDuplicate, ListColumnClear, ListColumnExists,
    ListColumnMove, ListColumnRename, ListRowAdd, ListRowInsert, ListRowUpdate,
    ListRowDelete, ListRowClear, ListRowMove
} from './views/list-variable'
import {
    ExcelNewExcel, ExcelAttachToExcel, ExcelQuitExcel, ExcelSetExcelVisibility,
    ExcelSetExcelInteractivity, ExcelSetDisplayAlerts, ExcelSetFullScreenMode
} from './views/excel'
import {
    ExcelCellActivateCell, //ExcelCellSelectAddress, ExcelCellSelectAllCells,
    // ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
    // ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    // ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    // ExcelCellPasteToCell
} from './views/excel-cell'
// import {
//     ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
//     ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
//     ExcelRowUnmergeRows
// } from './views/excel-row'
// import {
//     ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
//     ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
//     ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns
// } from './views/excel-column'
// import {
//     ExcelSheetActivateSheet, ExcelSheetSelectAllSheets, ExcelSheetSelectSheet,
//     ExcelSheetCreateSheet, ExcelSheetDeleteSheet, ExcelSheetHideSheet,
//     ExcelSheetShowSheet, ExcelSheetCopySheet, ExcelSheetMoveSheet,
//     ExcelSheetRenameSheet, ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
//     ExcelSheetSetPageOrientation
// } from './views/excel-sheet'
// import {
//     ExcelWorkbookActivateWorkbook, ExcelWorkbookOpenWorkbook,
//     ExcelWorkbookCloseWorkbook, ExcelWorkbookCloseWorkbooks,
//     ExcelWorkbookCreateWorkbook, ExcelWorkbookSaveWorkbook,
//     ExcelWorkbookSaveAsWorkbook, ExcelWorkbookSaveCopyAsWorkbook,
//     ExcelWorkbookProtectWorkbook, ExcelWorkbookUnprotectWorkbook,
//     ExcelWorkbookPrintWorkbook, ExcelWorkbookZoomWorkbook,
//     ExcelWorkbookFreezeWorkbookPanes, ExcelWorkbookUnfreezeWorkbookPanes,
//     ExcelWorkbookGetInfoWorkbook
// } from './views/excel-workbook'
// import { ExcelMacrosRunMacro } from './views/excel-macros'
// import {
//     WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
//     WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
//     WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
//     WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
//     WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
//     WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy
// } from './views/web-macro'
// import {
//     WebBrowserNewTab, WebBrowserChangeTab, WebBrowserCloseTab,
//     WebBrowserNavigateToURL, WebBrowserClickElement, WebBrowserCheckElement,
//     WebBrowserPopulateField, WebBrowserDownloadFile, WebBrowserExtractData,
//     WebBrowserTakeScreenshot, WebBrowserFocusElement,
//     WebBrowserElementExists, WebBrowserExtractTable, WebBrowserSelectElement,
//     WebBrowserSavePageSource, WebBrowserPrintPage, WebBrowserSetProxy,
//     WebBrowserWaitElement, WebBrowserWaitAttributeChange, WebBrowserGoBack,
//     WebBrowserGoForward, WebBrowserReloadPage, WebBrowserSelectText,
//     WebBrowserCopy, WebBrowserCut, WebBrowserPaste
// } from './views/web-browser'

import store from '../../../store'
import { Base } from '../../../lib/control'
import { DIALOG } from '../../../lib/constants'
import { setDragStart, setDragEnd } from '../../../lib/utils'

import IconFailure from '../../../assets/icons/failure.png'

interface Props {
    control: Base,
    root?: boolean
}

const views = {
    ConditionsIf, ConditionsSwitch,
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow,
    LoopsWhile, LoopsDoWhile, LoopsFor, LoopsForEach, LoopsFlow, LoopsLabel,
        LoopsGoTo, LoopsEndLoop, LoopsContinueLoop,
    OtherAssign,OtherSequence, OtherWait,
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
    ExcelCellActivateCell, //ExcelCellSelectAddress, ExcelCellSelectAllCells,
    //     ExcelCellSetCellValue, ExcelCellGetCellValue, ExcelCellClearCell,
    //     ExcelCellDeleteCell, ExcelCellInsertCell, ExcelCellCopyCell,
    //     ExcelCellCutCell, ExcelCellMergeCells, ExcelCellUnmergeCells,
    //     ExcelCellPasteToCell,
    // ExcelRowSelectRow, ExcelRowSetRowValue, ExcelRowClearRow, ExcelRowDeleteRow,
    //     ExcelRowInsertRow, ExcelRowCopyRow, ExcelRowCutRow, ExcelRowMergeRows,
    //     ExcelRowUnmergeRows,
    // ExcelColumnSelectColumn, ExcelColumnSetColumnValue, ExcelColumnClearColumn,
    //     ExcelColumnDeleteColumn, ExcelColumnInsertColumn, ExcelColumnCopyColumn,
    //     ExcelColumnCutColumn, ExcelColumnMergeColumns, ExcelColumnUnmergeColumns,
    // ExcelSheetActivateSheet, ExcelSheetSelectAllSheets, ExcelSheetSelectSheet,
    //     ExcelSheetCreateSheet, ExcelSheetDeleteSheet, ExcelSheetHideSheet,
    //     ExcelSheetShowSheet, ExcelSheetCopySheet, ExcelSheetMoveSheet,
    //     ExcelSheetRenameSheet, ExcelSheetProtectSheet, ExcelSheetUnprotectSheet,
    //     ExcelSheetSetPageOrientation,
    // ExcelWorkbookActivateWorkbook, ExcelWorkbookOpenWorkbook,
    //     ExcelWorkbookCloseWorkbook, ExcelWorkbookCloseWorkbooks,
    //     ExcelWorkbookCreateWorkbook, ExcelWorkbookSaveWorkbook,
    //     ExcelWorkbookSaveAsWorkbook, ExcelWorkbookSaveCopyAsWorkbook,
    //     ExcelWorkbookProtectWorkbook, ExcelWorkbookUnprotectWorkbook,
    //     ExcelWorkbookPrintWorkbook, ExcelWorkbookZoomWorkbook,
    //     ExcelWorkbookFreezeWorkbookPanes, ExcelWorkbookUnfreezeWorkbookPanes,
    //     ExcelWorkbookGetInfoWorkbook,
    // ExcelMacrosRunMacro,
    // WebMacroOpenBrowser, WebMacroLaunchNewInstance, WebMacroCheckedElement,
    //     WebMacroClickElement, WebMacroCopyLink, WebMacroCopyValue,
    //     WebMacroDownloadFile, WebMacroExtractData, WebMacroInjectJSScript,
    //     WebMacroRespondToJSDialog, WebMacroPopulateField, WebMacroPrintPage,
    //     WebMacroSavePageSource, WebMacroNavigateToURL, WebMacroCreateTab,
    //     WebMacroTakeScreenshot, WebMacroUploadFile, WebMacroSetProxy,
    // WebBrowserNewTab, WebBrowserChangeTab, WebBrowserCloseTab,
    //     WebBrowserNavigateToURL, WebBrowserClickElement, WebBrowserCheckElement,
    //     WebBrowserPopulateField, WebBrowserDownloadFile, WebBrowserExtractData,
    //     WebBrowserTakeScreenshot, WebBrowserFocusElement,
    //     WebBrowserElementExists, WebBrowserExtractTable, WebBrowserSelectElement,
    //     WebBrowserSavePageSource, WebBrowserPrintPage, WebBrowserSetProxy,
    //     WebBrowserWaitElement, WebBrowserWaitAttributeChange, WebBrowserGoBack,
    //     WebBrowserGoForward, WebBrowserReloadPage, WebBrowserSelectText,
    //     WebBrowserCopy, WebBrowserCut, WebBrowserPaste
}

const Dialog: FC<Props> = ({ control, root = false }: Props): ReactElement => {
    const type = control.constructor.name, View = views[type as keyof typeof views],
        {icon, index, data} = control, w = control.GetMinWidth(),
        parentErrorMsg = 'One or more children have validation errors or warnings.',
        [collapsed, setCollapsed] = useState(control.collapsed),
        [width, setWidth] = useState(!control.collapsed ? w : undefined),
        [title, setTitle] = useState(control.title),
        [error, setError] = useState(control.error || (control.errorChild ? parentErrorMsg : null)),
        [editTitle, setEditTitle] = useState(false)

    const [rendering, setRendering] = useState(0)
    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().control.rendering)
        })
        return () => {
            unsubscribe()
        }
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [control, rendering])

    const resetLayout = () => {
        setCollapsed(control.collapsed)
        setWidth(!control.collapsed ? w : undefined)
        setTitle(control.title)
        setError(control.error || (control.errorChild ? parentErrorMsg : null))
    }

    const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
        if (store.getState().drag.source) return
        setDragStart(e, DIALOG, index.toString())
    }

    const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        setDragEnd(e)
    }

    const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        control.title = e.target.value
        resetLayout()
    }

    const onToggleCollapse = () => {
        control.collapsed = !control.collapsed
        resetLayout()
    }

    const onDelete = () => {
        control.Remove()
    }

    return (
        <div className={`dialog ${collapsed ? 'collapsed' : ''} ${data === false ? 'empty' : ''}`}
            data-dialog={index}
            draggable={!root}
            style={{minWidth: root && data.activities.length ? 'auto' : width}}
            onDragStart={e => !root && onDragStart(e)}
            onDragEnd={e => !root && onDragEnd(e)}
        >
            <div className="dialog-header">
                <div className="dialog-title" title={`Type:   ${type}\nName: ${title}`}>
                    <div className="dialog-icon">
                        <img src={icon} className="icon" alt="Dialog" />
                    </div>
                    {
                        editTitle ?
                        <input type="text" className="form-control px-0"
                            autoFocus={true}
                            value={title} onChange={onTitleChange}
                            onBlur={() => setEditTitle(false)}
                        />
                        :
                        <span onClick={() => setEditTitle(true)}>{ title }&nbsp;</span>
                    }
                </div>
                <div className="dialog-toolbox">
                    {
                        error &&
                        <span className="dialog-icon">
                            <img src={IconFailure} className="icon" alt="Failure" title={error} />
                        </span>
                    }
                    {
                        data !== false && !root &&
                        <span className="dialog-button" title={collapsed ? 'Expand' : 'Collapse'}
                            onClick={onToggleCollapse}
                        >
                            <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
                        </span>
                    }
                    {
                        !root &&
                        <span className="dialog-button close" title="Delete"
                            onClick={onDelete}
                        >
                            <FontAwesomeIcon icon={faTimes} />
                        </span>
                    }
                </div>
            </div>
            <div className="dialog-body">
                {
                    collapsed && data ?
                    <p className="text-center m-0">This is the collapsed view</p>
                    :
                    <View control={control} />
                }
            </div>
        </div>
    )
}
export default Dialog