/* eslint-disable @typescript-eslint/no-explicit-any */
import { ISerializer } from './iserializer';
import { INode } from '../../store/workflowReducer';
import { IWorkflow, WorkflowNodeManager } from '../workflow-node-manager';
import { getNode } from '../node-creator';
import { NodeType } from '../node-type';
import { ICaseValue } from '../../components/workspace/dialog/actions/conditions/switch/switch-provider';

interface ISwitchCase {
  value: string | null;
  activity: unknown;
}

export class SwitchSerializer implements ISerializer {
  createNode = (object: any): INode => {
    try {
      const node = getNode(NodeType.ConditionsSwitch);
      node.id = object.activityId || node.id;
      node.value = { ...(node.value as object), ...object.properties };

      if (object.properties.default) {
        node.nodes[0] = WorkflowNodeManager.createNode(object.properties.default);
      }

      (object.properties.cases as ISwitchCase[]).forEach((item, index) => {
        const caseNode = getNode(NodeType.ConditionsSwitchChild, { value: item.value } as ICaseValue);
        caseNode.index = index + 1;
        caseNode.nodes[0] = WorkflowNodeManager.createNode(item.activity as IWorkflow);
        node.nodes[caseNode.index] = caseNode;
      });

      delete (node.value as any)['default'];
      delete (node.value as any)['cases'];

      return node;
    } catch (ex) {
      console.log(`Can't createNode in SwitchSerializer the object: ${object}`);
      return {} as INode;
    }
  };

  getSerializedObject = (node: INode): unknown => {
    try {
      const cases = new Array<ISwitchCase>();
      node.nodes.forEach((item, index) => {
        if (index > 0 && item?.id) {
          cases.push({
            ...(item.value as ICaseValue),
            activity: WorkflowNodeManager.getSerializedObject(item.nodes[0]),
          });
        }
      });
      return {
        type: node.type,
        activityId: node.id,
        properties: {
          ...(node.value as object),
          default: WorkflowNodeManager.getSerializedObject(node.nodes[0]),
          cases: cases,
        },
      };
    } catch (ex) {
      console.log(`Can't getSerializedObject in SwitchSerializer the node: ${node}`);
      return null;
    }
  };
}
