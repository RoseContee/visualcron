/* eslint-disable @typescript-eslint/no-explicit-any */
import { INode, INodeError, getNode, getParentWithType } from '../store/workflowReducer';
import { FlowNodes, FlowActions, ExcelNodes, ExcelActions } from '../store/node-add-sequence-child';
import { NodeType } from '../workflow/node-type';

export const getNodeErrors = (root: INode | null): INodeError[] => {
  if (!root) return [];
  return getNodeErrorBags(root, root);
};

const getNodeErrorBags = (node: INode, root: INode, errors: INodeError[] = []): INodeError[] => {
  if (!node?.id) return errors;
  const error = getNodeErrorMessage(node, root);
  if (error) {
    errors = [...errors, { nodeId: node.id, error: error }];
  }
  for (const item of node.nodes) {
    errors = [...errors, ...getNodeErrorBags(item, root, errors)];
  }
  return errors;
};

const getNodeErrorMessage = (node: INode, root: INode): string => {
  if (!node?.id) return '';
  for (const item of node.nodes) {
    if (getNodeErrorMessage(item, root)) {
      return 'One or more children have validation errors or warnings.';
    }
  }
  return getNodeError(node, root);
};

const getNodeError = (node: INode, root: INode): string => {
  const getError = nodeErrors.get(node.type) ?? otherNodeError;
  return getError(node, root);
};

const getTryCatchError = (node: INode): string => {
  return node.nodes.find((item) => item?.index > 0)
    ? ''
    : `Catch or Finally excepted for TryCatch activity '${(node.value as any).displayName}'.`;
};

const getRethrowError = (node: INode, root: INode): string => {
  const errMsg = `Rethrow activity '${
    (node.value as any).displayName
  }' must be the child of a Catch handler of a TryCatch activity.`;
  const tryCatchNode = getParentWithType(root, node.id, [NodeType.ErrorHandlingTryCatch]);
  if (!tryCatchNode.id) {
    return errMsg;
  }
  if (tryCatchNode.nodes.filter((item) => item.index > 1).find((item) => getNode(item, node.id).id)) {
    return '';
  }
  return tryCatchNode.nodes
    .filter((item) => item.index <= 1)
    .reduce((error, item) => {
      if (!error) return '';
      return getRethrowError(node, item);
    }, errMsg);
};

const getFlowError = (node: INode, root: INode): string => {
  return getParentWithType(root, node.id, FlowActions).id
    ? ''
    : `${node.type === NodeType.LoopsLabel ? 'GotoLabel' : 'GoTo'} has to be inside a Flow action.`;
};

const getLoopError = (node: INode, root: INode): string => {
  return getParentWithType(root, node.id, LoopActions).id
    ? ''
    : `${
        node.type === NodeType.LoopsEndLoop ? 'EndLoop' : 'ContinueLoop'
      } has to be inside a Loop (While, Do While, For, For Each, Get Files, Get Folders) action.`;
};

const getExcelError = (node: INode, root: INode): string => {
  return getParentWithType(root, node.id, ExcelActions).id
    ? ''
    : `Excel actions has to be inside a NewExcel or AttachToExcel action.`;
};

const getFieldRequireError = (node: INode, requireFields: string[], optionalFields: string[] = []) => {
  if (node.type === NodeType.ErrorHandlingThrow) {
    return !(node.value as any).exception ? `Value for a required activity argument 'Exception' was not supplied.` : '';
  }
  return (
    requireFields
      .filter((field) => !(node.value as any)[field])
      .map((field) => `The '${capitalize(field)}' field must be filled.\n`)
      .join('') +
    (optionalFields.length && !optionalFields.find((field) => (node.value as any)[field])
      ? `The '${optionalFields.map((field) => capitalize(field)).join(`' or '`)}', one of the field must be filled.`
      : '')
  );
};

const capitalize = (str = '') => [...str].map((ch, index) => (!index ? ch.toUpperCase() : ch)).join('');

const otherNodeError = (node: INode, root: INode): string => {
  if (FlowNodes.includes(node.type)) {
    return getFlowError(node, root);
  }
  if (LoopNodes.includes(node.type)) {
    return getLoopError(node, root);
  }
  if (ProcessNodes.includes(node.type)) {
    return getFieldRequireError(node, ['fileName', 'processName']);
  }
  if (ControlNodes.includes(node.type)) {
    return getFieldRequireError(node, ['processName'], ['name', 'className', 'automationId']);
  }
  if (ListNodes.includes(node.type)) {
    return getFieldRequireError(node, ['settings']);
  }
  if (ExcelNodes.includes(node.type)) {
    return getExcelError(node, root);
  }
  if (SelectorNodes.includes(node.type)) {
    return getFieldRequireError(node, ['selector']);
  }
  return '';
};

const nodeErrors: Map<NodeType, (node: INode, root: INode) => string> = new Map<
  NodeType,
  (node: INode, root: INode) => string
>([
  [NodeType.ErrorHandlingTryCatch, (node) => getTryCatchError(node)],
  [NodeType.ErrorHandlingRethrow, (node, root) => getRethrowError(node, root)],
  [NodeType.ErrorHandlingThrow, (node) => getFieldRequireError(node, ['exception'])],
  [NodeType.ImageTakeScreenshot, (node) => getFieldRequireError(node, ['filePath'])],
  [NodeType.WebBrowserChangeTab, (node) => getFieldRequireError(node, ['tabName'])],
  [NodeType.WebBrowserNavigateToURL, (node) => getFieldRequireError(node, ['url'])],
  [NodeType.WebBrowserDownloadFile, (node) => getFieldRequireError(node, ['url', 'folderPath', 'fileName'])],
  [
    NodeType.WebBrowserExtractData,
    (node) => getFieldRequireError(node, ['selector', 'attribute', 'folderPath', 'fileName']),
  ],
  [NodeType.WebBrowserTakeScreenshot, (node) => getFieldRequireError(node, ['folderPath', 'fileName'])],
  [NodeType.WebBrowserElementExists, (node) => getFieldRequireError(node, ['selector', 'folderPath', 'fileName'])],
  [NodeType.WebBrowserExtractTable, (node) => getFieldRequireError(node, ['selector', 'folderPath', 'fileName'])],
  [NodeType.WebBrowserSavePageSource, (node) => getFieldRequireError(node, ['folderPath', 'fileName'])],
  [NodeType.WebBrowserSetProxy, (node) => getFieldRequireError(node, ['schema', 'host', 'port'])],
  [
    NodeType.WebBrowserWaitAttributeChange,
    (node) => getFieldRequireError(node, ['selector', 'attribute', 'folderPath', 'fileName']),
  ],
  [NodeType.WebBrowserSelectText, (node) => getFieldRequireError(node, ['startElementSelector'])],
]);

const LoopNodes = [NodeType.LoopsEndLoop, NodeType.LoopsContinueLoop];
const LoopActions = [
  NodeType.LoopsWhile,
  NodeType.LoopsDoWhile,
  NodeType.LoopsFor,
  NodeType.LoopsForEach,
  NodeType.FileGetFiles,
  NodeType.FolderGetFolders,
];
const ProcessNodes = [NodeType.ProcessesStartProcess, NodeType.ProcessesCloseProcess];
const ControlNodes = [
  NodeType.ControlsInvoke,
  NodeType.ControlsSetValue,
  NodeType.ControlsGetValue,
  NodeType.ControlsSelectionState,
  NodeType.ControlsExpandCollapse,
  NodeType.ControlsSetFocus,
  NodeType.MouseClick,
  NodeType.MouseDoubleClick,
  NodeType.MouseMouseMove,
  NodeType.MouseMouseKey,
  NodeType.OCRSearchTextAndClick,
  NodeType.OCRSearchTextAndHover,
  NodeType.OCRRecognizeAndGetText,
  NodeType.OCRWaitForText,
];
const ListNodes = [
  NodeType.ListCreate,
  NodeType.ListUpdate,
  NodeType.ListDelete,
  NodeType.ListClear,
  NodeType.ListSetValue,
  NodeType.ListExists,
  NodeType.ListDuplicate,
  NodeType.ListMerge,
  NodeType.ListRename,
  NodeType.ListReverse,
  NodeType.ListShuffle,
  NodeType.ListSort,
  NodeType.ListSubtract,
  NodeType.ListDistinct,
  NodeType.ListSave,
  NodeType.ListGetInfo,
  NodeType.ListColumnCreate,
  NodeType.ListColumnDelete,
  NodeType.ListColumnDuplicate,
  NodeType.ListColumnClear,
  NodeType.ListColumnExists,
  NodeType.ListColumnMove,
  NodeType.ListColumnRename,
  NodeType.ListRowAdd,
  NodeType.ListRowInsert,
  NodeType.ListRowUpdate,
  NodeType.ListRowDelete,
  NodeType.ListRowClear,
  NodeType.ListRowMove,
];
const SelectorNodes = [
  NodeType.WebBrowserClickElement,
  NodeType.WebBrowserCheckElement,
  NodeType.WebBrowserPopulateField,
  NodeType.WebBrowserFocusElement,
  NodeType.WebBrowserSelectElement,
  NodeType.WebBrowserWaitElement,
];
