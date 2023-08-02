/* eslint-disable @typescript-eslint/no-explicit-any */
import { ISerializer } from './iserializer';
import { INode } from '../../store/workflowReducer';
import { getNode } from '../node-creator';

export class DefaultSerializer implements ISerializer {
  createNode = (object: any): INode => {
    try {
      const node = getNode(object.type);
      node.id = object.activityId || node.id;
      node.value = { ...(node.value as object), ...object.properties };

      return node;
    } catch (ex) {
      console.log(`Can't createNode in DefaultSerializer the object: ${object}`);
      return {} as INode;
    }
  };

  getSerializedObject = (node: INode): unknown => {
    try {
      return {
        type: node.type,
        activityId: node.id,
        properties: {
          ...(node.value as object),
        },
      };
    } catch (ex) {
      console.log(`Can't getSerializedObject in DefaultSerializer the node: ${node}`);
      return null;
    }
  };
}
