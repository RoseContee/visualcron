import { INode } from '../store/workflowReducer';
import { ISerializer } from './serializers/iserializer';
import { DefaultSerializer } from './serializers/default-serializer';
import { SingleChildSerializer } from './serializers/single-child-serializer';
import { ArrayChildSerializer } from './serializers/array-child-serializer';
import { IfSerializer } from './serializers/conditions-if-serializer';
import { SwitchSerializer } from './serializers/conditions-switch-serializer';
import { TryCatchSerializer } from './serializers/error-handling-try-catch-serializer';
import { NodeType } from './node-type';

export interface IWorkflow {
  type: NodeType;
}

export class WorkflowNodeManager {
  public static importNode = (workflow: string): INode => {
    return this.createNode(JSON.parse(workflow));
  };

  public static exportNode = (node: INode | null): string => {
    return JSON.stringify(this.getSerializedObject(node));
  };

  public static copyNode = (node: INode | null): string => {
    const clonedNode = this.cloneNode(node) as INode;
    return JSON.stringify(this.getSerializedObject(this.removeIdFromNode(clonedNode)));
  };

  public static createNode = (object: IWorkflow, index = 0): INode => {
    const serializer = this.serializers.get(object?.type) ?? new DefaultSerializer();
    const result = serializer.createNode(object);
    result.index = index;
    return result;
  };

  public static getSerializedObject = (node: INode | null): unknown => {
    if (!node?.type) return null;
    const serializer = this.serializers.get(node.type) ?? new DefaultSerializer();
    return serializer.getSerializedObject(node);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private static cloneNode = (node: any) => {
    if (node === null) return null;
    if (typeof node !== 'object') return node;
    const clone = Object.assign({}, node);
    Object.keys(clone).forEach((key) => (clone[key] = this.cloneNode(node[key])));
    if (Array.isArray(node)) {
      clone.length = node.length;
      return Array.from(clone);
    }
    return clone;
  };

  private static removeIdFromNode = (node: INode): INode => {
    if (!node) return node;
    return {
      id: '',
      type: node.type,
      index: node.index,
      value: { ...(node.value as object) },
      nodes: node.nodes.map((item) => this.removeIdFromNode(item)),
    };
  };

  private static serializers: Map<NodeType, ISerializer> = new Map<NodeType, ISerializer>([
    [NodeType.ConditionsIf, new IfSerializer()],
    [NodeType.ConditionsSwitch, new SwitchSerializer()],
    [NodeType.ErrorHandlingTryCatch, new TryCatchSerializer()],
    [NodeType.LoopsWhile, new SingleChildSerializer(NodeType.LoopsWhile, ['body'])],
    [NodeType.LoopsDoWhile, new SingleChildSerializer(NodeType.LoopsDoWhile, ['body'])],
    [NodeType.LoopsFor, new SingleChildSerializer(NodeType.LoopsFor, ['body'])],
    [NodeType.LoopsForEach, new SingleChildSerializer(NodeType.LoopsForEach, ['body'])],
    [NodeType.LoopsFlow, new ArrayChildSerializer(NodeType.LoopsFlow, 'activities')],
    [NodeType.OtherSequence, new ArrayChildSerializer(NodeType.OtherSequence, 'activities')],
    [NodeType.WindowsAttachWindow, new SingleChildSerializer(NodeType.WindowsAttachWindow, ['activity'])],
    [NodeType.WindowsGetActiveWindow, new SingleChildSerializer(NodeType.WindowsGetActiveWindow, ['activity'])],
    [NodeType.FileGetFiles, new SingleChildSerializer(NodeType.FileGetFiles, ['body'])],
    [NodeType.FolderGetFolders, new SingleChildSerializer(NodeType.FolderGetFolders, ['body'])],
    [NodeType.ExcelNewExcel, new SingleChildSerializer(NodeType.ExcelNewExcel, ['activity'])],
    [NodeType.ExcelAttachToExcel, new SingleChildSerializer(NodeType.ExcelAttachToExcel, ['activity'])],
    [NodeType.WebMacroOpenBrowser, new SingleChildSerializer(NodeType.WebMacroOpenBrowser, ['activity'])],
    [NodeType.WebMacroLaunchNewInstance, new SingleChildSerializer(NodeType.WebMacroLaunchNewInstance, ['activity'])],
  ]);
}
