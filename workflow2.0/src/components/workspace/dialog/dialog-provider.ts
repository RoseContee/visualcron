import { INode } from '../../../store/workflowReducer';
import { NodeType } from '../../../workflow/node-type';

export const getDefaultChildIndex = (node: INode): number => {
  if (AlwaysAllowedNodes.includes(node.type)) {
    return node.nodes.length;
  }
  if (ConditionalAllowedNodes.includes(node.type) && !node.nodes[0]) {
    return 0;
  }
  return -1;
};

const AlwaysAllowedNodes = [NodeType.OtherSequence, NodeType.LoopsFlow];
const ConditionalAllowedNodes = [
  NodeType.ConditionsSwitch,
  NodeType.ErrorHandlingTryCatch,
  NodeType.LoopsWhile,
  NodeType.LoopsDoWhile,
  NodeType.LoopsFor,
  NodeType.LoopsForEach,
  NodeType.WindowsAttachWindow,
  NodeType.WindowsGetActiveWindow,
  NodeType.FileGetFiles,
  NodeType.FolderGetFolders,
  NodeType.ExcelNewExcel,
  NodeType.ExcelAttachToExcel,
  NodeType.WebMacroOpenBrowser,
  NodeType.WebMacroLaunchNewInstance,
];
