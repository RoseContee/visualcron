import { getNode } from '../workflow/node-creator';
import { NodeType } from '../workflow/node-type';
import { INode, getParentWithType } from './workflowReducer';

export const getNewAddNode = (newNode: INode): INode => {
  if (DoNodes.includes(newNode.type)) {
    return getNodeWithChildSequence(newNode, 'Do');
  }
  if (ActionNodes.includes(newNode.type)) {
    return getNodeWithChildSequence(newNode, 'Actions');
  }
  return newNode;
};

export const getNewSequenceChildNode = (newNode: INode, sequenceNodeId: string, root: INode): INode => {
  if (isFlowNode(newNode.type, sequenceNodeId, root)) {
    return getNodeWithNode(newNode, getNode(NodeType.LoopsFlow));
  }
  if (isExcelNode(newNode.type, sequenceNodeId, root)) {
    return getNodeWithContainer(newNode, getNewAddNode(getNode(NodeType.ExcelAttachToExcel)));
  }
  if (isBrowserNode(newNode.type, sequenceNodeId, root)) {
    return getNodeWithContainer(newNode, getNewAddNode(getNode(NodeType.WebMacroOpenBrowser)));
  }
  if (isInstanceNode(newNode.type, sequenceNodeId, root)) {
    const containerNode = getNodeWithContainer(newNode, getNewAddNode(getNode(NodeType.WebMacroLaunchNewInstance)));
    return getNodeWithContainer(containerNode, getNewAddNode(getNode(NodeType.WebMacroOpenBrowser)));
  }
  return newNode;
};

export const getNewSequenceNodeWithChildren = (newNode: INode, oldNode: INode): INode => {
  const sequenceNode = getNode(NodeType.OtherSequence);
  sequenceNode.nodes = [newNode, oldNode]
    .filter((item) => item?.id)
    .sort((node1, node2) => node1.index - node2.index)
    .map((item, index) => {
      item.index = index;
      return item;
    });
  return sequenceNode;
};

const getNodeWithChildSequence = (node: INode, sequenceDisplayName: string): INode => {
  const sequenceNode = getNode(NodeType.OtherSequence);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (sequenceNode.value as any)['displayName'] = sequenceDisplayName;
  node.nodes[0] = sequenceNode;
  return node;
};

const isFlowNode = (type: NodeType, sequenceNodeId: string, root: INode): boolean => {
  return FlowNodes.includes(type) && !getParentWithType(root, sequenceNodeId, FlowActions).id;
};

const isExcelNode = (type: NodeType, sequenceNodeId: string, root: INode): boolean => {
  return ExcelNodes.includes(type) && !getParentWithType(root, sequenceNodeId, ExcelActions).id;
};

const isBrowserNode = (type: NodeType, sequenceNodeId: string, root: INode): boolean => {
  return BrowserNodes.includes(type) && !getParentWithType(root, sequenceNodeId, BrowserActions).id;
};

const isInstanceNode = (type: NodeType, sequenceNodeId: string, root: INode): boolean => {
  return InstanceNodes.includes(type) && !getParentWithType(root, sequenceNodeId, InstanceActions).id;
};

const getNodeWithNode = (newNode: INode, parentNode: INode): INode => {
  parentNode.index = newNode.index;
  newNode.index = 0;
  parentNode.nodes[0] = newNode;
  return parentNode;
};

const getNodeWithContainer = (newNode: INode, containerNode: INode): INode => {
  containerNode.index = newNode.index;
  newNode.index = 0;
  containerNode.nodes[0].nodes[0] = newNode;
  return containerNode;
};

const DoNodes = [
  NodeType.WindowsAttachWindow,
  NodeType.WindowsGetActiveWindow,
  NodeType.ExcelNewExcel,
  NodeType.ExcelAttachToExcel,
  NodeType.WebMacroOpenBrowser,
];
const ActionNodes = [NodeType.WebMacroLaunchNewInstance];
export const BlockNodes = [
  NodeType.ConditionsIfChild,
  NodeType.ConditionsSwitch,
  NodeType.ConditionsSwitchChild,
  NodeType.ErrorHandlingTryCatch,
  NodeType.ErrorHandlingTryCatchChild,
  NodeType.LoopsWhile,
  NodeType.LoopsDoWhile,
  NodeType.LoopsFor,
  NodeType.LoopsForEach,
  NodeType.FileGetFiles,
  NodeType.FolderGetFolders,
];
export const FlowNodes = [NodeType.LoopsLabel, NodeType.LoopsGoTo];
export const FlowActions = [NodeType.LoopsFlow];
export const ExcelNodes = [
  NodeType.ExcelQuitExcel,
  NodeType.ExcelSetExcelVisibility,
  NodeType.ExcelSetExcelInteractivity,
  NodeType.ExcelSetDisplayAlerts,
  NodeType.ExcelSetFullScreenMode,
  NodeType.ExcelCellActivateCell,
  NodeType.ExcelCellSelectAddress,
  NodeType.ExcelCellSelectAllCells,
  NodeType.ExcelCellSetCellValue,
  NodeType.ExcelCellGetCellValue,
  NodeType.ExcelCellClearCell,
  NodeType.ExcelCellDeleteCell,
  NodeType.ExcelCellInsertCell,
  NodeType.ExcelCellCopyCell,
  NodeType.ExcelCellCutCell,
  NodeType.ExcelCellMergeCells,
  NodeType.ExcelCellUnmergeCells,
  NodeType.ExcelCellPasteToCell,
  NodeType.ExcelRowSelectRow,
  NodeType.ExcelRowSetRowValue,
  NodeType.ExcelRowClearRow,
  NodeType.ExcelRowDeleteRow,
  NodeType.ExcelRowInsertRow,
  NodeType.ExcelRowCopyRow,
  NodeType.ExcelRowCutRow,
  NodeType.ExcelRowMergeRows,
  NodeType.ExcelRowUnmergeRows,
  NodeType.ExcelColumnSelectColumn,
  NodeType.ExcelColumnSetColumnValue,
  NodeType.ExcelColumnClearColumn,
  NodeType.ExcelColumnDeleteColumn,
  NodeType.ExcelColumnInsertColumn,
  NodeType.ExcelColumnCopyColumn,
  NodeType.ExcelColumnCutColumn,
  NodeType.ExcelColumnMergeColumns,
  NodeType.ExcelColumnUnmergeColumns,
  NodeType.ExcelSheetActivateSheet,
  NodeType.ExcelSheetSelectAllSheets,
  NodeType.ExcelSheetSelectSheet,
  NodeType.ExcelSheetCreateSheet,
  NodeType.ExcelSheetDeleteSheet,
  NodeType.ExcelSheetHideSheet,
  NodeType.ExcelSheetShowSheet,
  NodeType.ExcelSheetCopySheet,
  NodeType.ExcelSheetMoveSheet,
  NodeType.ExcelSheetRenameSheet,
  NodeType.ExcelSheetProtectSheet,
  NodeType.ExcelSheetUnprotectSheet,
  NodeType.ExcelSheetSetPageOrientation,
  NodeType.ExcelWorkbookActivateWorkbook,
  NodeType.ExcelWorkbookOpenWorkbook,
  NodeType.ExcelWorkbookCloseWorkbook,
  NodeType.ExcelWorkbookCloseWorkbooks,
  NodeType.ExcelWorkbookCreateWorkbook,
  NodeType.ExcelWorkbookSaveWorkbook,
  NodeType.ExcelWorkbookSaveAsWorkbook,
  NodeType.ExcelWorkbookSaveCopyAsWorkbook,
  NodeType.ExcelWorkbookProtectWorkbook,
  NodeType.ExcelWorkbookUnprotectWorkbook,
  NodeType.ExcelWorkbookPrintWorkbook,
  NodeType.ExcelWorkbookZoomWorkbook,
  NodeType.ExcelWorkbookFreezeWorkbookPanes,
  NodeType.ExcelWorkbookUnfreezeWorkbookPanes,
  NodeType.ExcelWorkbookGetInfoWorkbook,
  NodeType.ExcelMacrosRunMacro,
];
export const ExcelActions = [NodeType.ExcelNewExcel, NodeType.ExcelAttachToExcel];
const BrowserNodes = [NodeType.WebMacroLaunchNewInstance];
const BrowserActions = [NodeType.WebMacroOpenBrowser];
const InstanceNodes = [
  NodeType.WebMacroCheckedElement,
  NodeType.WebMacroClickElement,
  NodeType.WebMacroCopyLink,
  NodeType.WebMacroCopyValue,
  NodeType.WebMacroDownloadFile,
  NodeType.WebMacroExtractData,
  NodeType.WebMacroInjectJSScript,
  NodeType.WebMacroRespondToJSDialog,
  NodeType.WebMacroPopulateField,
  NodeType.WebMacroPrintPage,
  NodeType.WebMacroSavePageSource,
  NodeType.WebMacroNavigateToURL,
  NodeType.WebMacroCreateTab,
  NodeType.WebMacroTakeScreenshot,
  NodeType.WebMacroUploadFile,
  NodeType.WebMacroSetProxy,
];
const InstanceActions = [NodeType.WebMacroLaunchNewInstance];
