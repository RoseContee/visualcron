import {
    IConditionsIfProps, IConditionsSwitchProps,
    IConditionsIfBodyField, IConditionsSwitchCaseItem
} from './conditions'
import {
    IErrorHandlingTryCatchProps, IErrorHandlingRethrowProps, IErrorHandlingThrowProps,
    IErrorHandlingTryCatchItem
} from './error-handling'
import {
    ILoopsWhileProps, ILoopsDoWhileProps, ILoopsForProps, ILoopsForEachProps,
    ILoopsFlowProps, ILoopsLabelProps, ILoopsGoToProps, ILoopsEndLoopProps,
    ILoopsContinueLoopProps
} from './loops'
import {
    IOtherAssignProps, IOtherSequenceProps, IOtherWaitProps
} from './other'
import {
    IProcessesStartProcessProps, IProcessesCloseProcessProps
} from './processes'
import {
    IWindowsAttachWindowProps, IWindowsGetActiveWindowProps, IWindowsCloseWindowProps,
    IWindowsHideWindowProps, IWindowsShowWindowProps, IWindowsMaximizeWindowProps,
    IWindowsMinimizeWindowProps, IWindowsRestoreWindowProps,
    IWindowsResizeWindowProps, IWindowsMoveWindowProps
} from './windows'
import {
    ITextSendTextProps
} from './text'
import {
    IImageTakeScreenshotProps
} from './image'
import {
    IControlsInvokeProps, IControlsSetValueProps, IControlsGetValueProps,
    IControlsSelectionStateProps, IControlsExpandCollapseProps,
    IControlsSetFocusProps
} from './controls'
import {
    IMouseClickProps, IMouseDoubleClickProps, IMouseMouseMoveProps,
    IMouseMouseKeyProps
} from './mouse'
import {
    IOCRSearchTextAndClickProps, IOCRSearchTextAndHoverProps,
    IOCRRecognizeAndGetTextProps, IOCRWaitForTextProps
} from './ocr'
import {
    IVariablesSetVariableProps
} from './variables'
import {
    IKeyboardKeyEventProps, IKeyboardPressKeyProps
} from './keyboard'
import {
    IClipboardSetClipboardProps, IClipboardGetClipboardProps,
    IClipboardClearClipboardProps
} from './clipboard'
import {
    IFileWriteFileProps, IFileAppendFileProps, IFileDeleteFileProps,
    IFileCopyFileProps, IFileMoveFileProps, IFileFileExistsProps,
    IFileDownloadFileProps, IFileReadFileProps, IFileOpenFileProps,
    IFileRenameFileProps, IFileTouchFileProps, IFileGetFilesProps,
    IFileArchiveCompressProps, IFileArchiveExtractProps, IFileWaitForFileProps,
    IFileCreateShortcutProps, IFileEmptyRecycleBinProps
} from './file'
import {
    IFolderCopyFolderProps, IFolderCreateFolderProps, IFolderDeleteFolderProps,
    IFolderEmptyFolderProps, IFolderFolderExistsProps, IFolderMoveFolderProps,
    IFolderOpenFolderProps, IFolderRenameFolderProps, IFolderTouchFolderProps,
    IFolderGetFoldersProps, IFolderWaitForFolderProps
} from './folder'
import {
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
    IExcelNewExcelProps, IExcelAttachToExcelProps, IExcelQuitExcelProps,
    IExcelSetExcelVisibilityProps, IExcelSetExcelInteractivityProps,
    IExcelSetDisplayAlertsProps, IExcelSetFullScreenModeProps
} from './excel'
import {
    IExcelCellActivateCellProps, IExcelCellSelectAddressProps,
    IExcelCellSelectAllCellsProps, IExcelCellSetCellValueProps,
    IExcelCellGetCellValueProps, IExcelCellClearCellProps, IExcelCellDeleteCellProps,
    IExcelCellInsertCellProps, IExcelCellCopyCellProps, IExcelCellCutCellProps,
    IExcelCellMergeCellsProps, IExcelCellUnmergeCellsProps,
    IExcelCellPasteToCellProps
} from './excel-cell'
import {
    IExcelRowSelectRowProps, IExcelRowSetRowValueProps, IExcelRowClearRowProps,
    IExcelRowDeleteRowProps, IExcelRowInsertRowProps, IExcelRowCopyRowProps,
    IExcelRowCutRowProps, IExcelRowMergeRowsProps, IExcelRowUnmergeRowsProps
} from './excel-row'
import {
    IExcelColumnSelectColumnProps, IExcelColumnSetColumnValueProps,
    IExcelColumnClearColumnProps, IExcelColumnDeleteColumnProps,
    IExcelColumnInsertColumnProps, IExcelColumnCopyColumnProps,
    IExcelColumnCutColumnProps, IExcelColumnMergeColumnsProps,
    IExcelColumnUnmergeColumnsProps
} from './excel-column'
import {
    IExcelSheetActivateSheetProps, IExcelSheetSelectAllSheetsProps,
    IExcelSheetSelectSheetProps, IExcelSheetCreateSheetProps, IExcelSheetDeleteSheetProps,
    IExcelSheetHideSheetProps, IExcelSheetShowSheetProps, IExcelSheetCopySheetProps,
    IExcelSheetMoveSheetProps, IExcelSheetRenameSheetProps,
    IExcelSheetProtectSheetProps, IExcelSheetUnprotectSheetProps,
    IExcelSheetSetPageOrientationProps
} from './excel-sheet'
import {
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
    IExcelMacrosRunMacroProps
} from './excel-macros'
import {
    IWebMacroOpenBrowserProps, IWebMacroLaunchNewInstanceProps,
    IWebMacroCheckedElementProps, IWebMacroClickElementProps, IWebMacroCopyLinkProps,
    IWebMacroCopyValueProps, IWebMacroDownloadFileProps, IWebMacroExtractDataProps,
    IWebMacroInjectJSScriptProps, IWebMacroRespondToJSDialogProps,
    IWebMacroPopulateFieldProps, IWebMacroPrintPageProps, IWebMacroSavePageSourceProps,
    IWebMacroNavigateToURLProps, IWebMacroCreateTabProps, IWebMacroTakeScreenshotProps,
    IWebMacroUploadFileProps, IWebMacroSetProxyProps
} from './web-macro'
import {
    IWebTriggerElementAttributeChangedProps
} from './web-trigger'
import {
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

export {
    type IConditionsIfProps, type IConditionsSwitchProps,
    type IErrorHandlingTryCatchProps, type IErrorHandlingRethrowProps,
        type IErrorHandlingThrowProps,
    type ILoopsWhileProps, type ILoopsDoWhileProps, type ILoopsForProps,
        type ILoopsForEachProps, type ILoopsFlowProps, type ILoopsLabelProps,
        type ILoopsGoToProps, type ILoopsEndLoopProps, type ILoopsContinueLoopProps,
    type IOtherAssignProps, type IOtherSequenceProps, type IOtherWaitProps,
    type IProcessesStartProcessProps, type IProcessesCloseProcessProps,
    type IWindowsAttachWindowProps, type IWindowsGetActiveWindowProps,
        type IWindowsCloseWindowProps, type IWindowsHideWindowProps,
        type IWindowsShowWindowProps, type IWindowsMaximizeWindowProps,
        type IWindowsMinimizeWindowProps, type IWindowsRestoreWindowProps,
        type IWindowsResizeWindowProps, type IWindowsMoveWindowProps,
    type ITextSendTextProps,
    type IImageTakeScreenshotProps,
    type IControlsInvokeProps, type IControlsSetValueProps,
        type IControlsGetValueProps, type IControlsSelectionStateProps,
        type IControlsExpandCollapseProps, type IControlsSetFocusProps,
    type IMouseClickProps, type IMouseDoubleClickProps, type IMouseMouseMoveProps,
        type IMouseMouseKeyProps,
    type IOCRSearchTextAndClickProps, type IOCRSearchTextAndHoverProps,
        type IOCRRecognizeAndGetTextProps, type IOCRWaitForTextProps,
    type IVariablesSetVariableProps,
    type IKeyboardKeyEventProps, type IKeyboardPressKeyProps,
    type IClipboardSetClipboardProps, type IClipboardGetClipboardProps,
        type IClipboardClearClipboardProps,
    type IFileWriteFileProps, type IFileAppendFileProps, type IFileDeleteFileProps,
        type IFileCopyFileProps, type IFileMoveFileProps, type IFileFileExistsProps,
        type IFileDownloadFileProps, type IFileReadFileProps, type IFileOpenFileProps,
        type IFileRenameFileProps, type IFileTouchFileProps, type IFileGetFilesProps,
        type IFileArchiveCompressProps, type IFileArchiveExtractProps,
        type IFileWaitForFileProps, type IFileCreateShortcutProps,
        type IFileEmptyRecycleBinProps,
    type IFolderCopyFolderProps, type IFolderCreateFolderProps,
        type IFolderDeleteFolderProps, type IFolderEmptyFolderProps,
        type IFolderFolderExistsProps, type IFolderMoveFolderProps,
        type IFolderOpenFolderProps, type IFolderRenameFolderProps,
        type IFolderTouchFolderProps, type IFolderGetFoldersProps,
        type IFolderWaitForFolderProps,
    type IListCreateProps, type IListUpdateProps, type IListDeleteProps,
        type IListClearProps, type IListSetValueProps, type IListExistsProps,
        type IListDuplicateProps, type IListMergeProps, type IListRenameProps,
        type IListReverseProps, type IListShuffleProps, type IListSortProps,
        type IListSubtractProps, type IListDistinctProps, type IListSaveProps,
        type IListGetInfoProps, type IListColumnCreateProps, type IListColumnDeleteProps,
        type IListColumnDuplicateProps, type IListColumnClearProps,
        type IListColumnExistsProps, type IListColumnMoveProps,
        type IListColumnRenameProps, type IListRowAddProps, type IListRowInsertProps,
        type IListRowUpdateProps, type IListRowDeleteProps, type IListRowClearProps,
        type IListRowMoveProps,
    type IExcelNewExcelProps, type IExcelAttachToExcelProps,
        type IExcelQuitExcelProps, type IExcelSetExcelVisibilityProps,
        type IExcelSetExcelInteractivityProps, type IExcelSetDisplayAlertsProps,
        type IExcelSetFullScreenModeProps,
    type IExcelCellActivateCellProps, type IExcelCellSelectAddressProps,
        type IExcelCellSelectAllCellsProps, type IExcelCellSetCellValueProps,
        type IExcelCellGetCellValueProps, type IExcelCellClearCellProps,
        type IExcelCellDeleteCellProps, type IExcelCellInsertCellProps,
        type IExcelCellCopyCellProps, type IExcelCellCutCellProps,
        type IExcelCellMergeCellsProps, type IExcelCellUnmergeCellsProps,
        type IExcelCellPasteToCellProps,
    type IExcelRowSelectRowProps, type IExcelRowSetRowValueProps,
        type IExcelRowClearRowProps, type IExcelRowDeleteRowProps,
        type IExcelRowInsertRowProps, type IExcelRowCopyRowProps,
        type IExcelRowCutRowProps, type IExcelRowMergeRowsProps,
        type IExcelRowUnmergeRowsProps,
    type IExcelColumnSelectColumnProps, type IExcelColumnSetColumnValueProps,
        type IExcelColumnClearColumnProps, type IExcelColumnDeleteColumnProps,
        type IExcelColumnInsertColumnProps, type IExcelColumnCopyColumnProps,
        type IExcelColumnCutColumnProps, type IExcelColumnMergeColumnsProps,
        type IExcelColumnUnmergeColumnsProps,
    type IExcelSheetActivateSheetProps, type IExcelSheetSelectAllSheetsProps,
        type IExcelSheetSelectSheetProps, type IExcelSheetCreateSheetProps,
        type IExcelSheetDeleteSheetProps, type IExcelSheetHideSheetProps,
        type IExcelSheetShowSheetProps, type IExcelSheetCopySheetProps,
        type IExcelSheetMoveSheetProps, type IExcelSheetRenameSheetProps,
        type IExcelSheetProtectSheetProps, type IExcelSheetUnprotectSheetProps,
        type IExcelSheetSetPageOrientationProps,
    type IExcelWorkbookActivateWorkbookProps, type IExcelWorkbookOpenWorkbookProps,
        type IExcelWorkbookCloseWorkbookProps, type IExcelWorkbookCloseWorkbooksProps,
        type IExcelWorkbookCreateWorkbookProps, type IExcelWorkbookSaveWorkbookProps,
        type IExcelWorkbookSaveAsWorkbookProps, type IExcelWorkbookSaveCopyAsWorkbookProps,
        type IExcelWorkbookProtectWorkbookProps, type IExcelWorkbookUnprotectWorkbookProps,
        type IExcelWorkbookPrintWorkbookProps, type IExcelWorkbookZoomWorkbookProps,
        type IExcelWorkbookFreezeWorkbookPanesProps, type IExcelWorkbookUnfreezeWorkbookPanesProps,
        type IExcelWorkbookGetInfoWorkbookProps,
    type IExcelMacrosRunMacroProps,
    type IWebMacroOpenBrowserProps, type IWebMacroLaunchNewInstanceProps,
        type IWebMacroCheckedElementProps, type IWebMacroClickElementProps,
        type IWebMacroCopyLinkProps, type IWebMacroCopyValueProps,
        type IWebMacroDownloadFileProps, type IWebMacroExtractDataProps,
        type IWebMacroInjectJSScriptProps, type IWebMacroRespondToJSDialogProps,
        type IWebMacroPopulateFieldProps, type IWebMacroPrintPageProps,
        type IWebMacroSavePageSourceProps, type IWebMacroNavigateToURLProps,
        type IWebMacroCreateTabProps, type IWebMacroTakeScreenshotProps,
        type IWebMacroUploadFileProps, type IWebMacroSetProxyProps,
    type IWebTriggerElementAttributeChangedProps,
    type IWebBrowserNewTabProps, type IWebBrowserChangeTabProps,
        type IWebBrowserCloseTabProps, type IWebBrowserNavigateToURLProps,
        type IWebBrowserClickElementProps, type IWebBrowserCheckElementProps,
        type IWebBrowserPopulateFieldProps, type IWebBrowserDownloadFileProps,
        type IWebBrowserExtractDataProps, type IWebBrowserTakeScreenshotProps,
        type IWebBrowserFocusElementProps, type IWebBrowserElementExistsProps,
        type IWebBrowserExtractTableProps, type IWebBrowserSelectElementProps,
        type IWebBrowserSavePageSourceProps, type IWebBrowserPrintPageProps,
        type IWebBrowserSetProxyProps, type IWebBrowserWaitElementProps,
        type IWebBrowserWaitAttributeChangeProps, type IWebBrowserGoBackProps,
        type IWebBrowserGoForwardProps, type IWebBrowserReloadPageProps,
        type IWebBrowserSelectTextProps, type IWebBrowserCopyProps,
        type IWebBrowserCutProps, type IWebBrowserPasteProps
}
export {
    type IConditionsIfBodyField, type IConditionsSwitchCaseItem,
    type IErrorHandlingTryCatchItem
}
export { type IActionProps }