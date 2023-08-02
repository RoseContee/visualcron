import { v4 as guid } from 'uuid';
import { PropertiesProvider, IProperty } from '../providers/properties-provider';
import { INode } from '../store/workflowReducer';
import { NodeType } from './node-type';

export const getNode = (type: NodeType, defaultValues?: unknown): INode => {
  const nodeCreator = creators.get(type) ?? defaultCreator;
  return nodeCreator(type, defaultValues);
};

const ifCreator = (): INode => {
  const node = defaultCreator(NodeType.ConditionsIf);
  node.nodes = [defaultCreator(NodeType.ConditionsIfChild), defaultCreator(NodeType.ConditionsIfChild)];
  return node;
};

const defaultCreator = (type: NodeType, defaultValues?: unknown): INode => {
  const properties = PropertiesProvider.GetProperties(type);
  return {
    id: guid(),
    type: type,
    index: 0,
    value: {
      ...properties.reduce((obj, cur: IProperty) => ({ ...obj, [cur.name]: getDefaultValue(cur) }), {}),
      ...(defaultValues as object),
    },
    nodes: new Array<INode>(),
  } as INode;
};

const getDefaultValue = (property: IProperty) => {
  if (property.default !== undefined) return property.default;
  if (property.type === 'number') return 0;
  if (['string', 'multiline', 'combobox', 'keys'].includes(property.type)) return '';
  if (property.type === 'checkbox') return false;
  return null;
};

const creators: Map<NodeType, () => INode> = new Map<NodeType, () => INode>([[NodeType.ConditionsIf, ifCreator]]);
