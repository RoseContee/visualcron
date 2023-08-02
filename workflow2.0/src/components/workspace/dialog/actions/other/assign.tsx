import React, { FC, ReactElement } from 'react';
import Form from '../../../../form';
import { useAppDispatch } from '../../../../../store';
import { INode, updateNodeProperty } from '../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../providers/properties-provider';
import { NodeType } from '../../../../../workflow/node-type';
import IconVariables from '../../../../../assets/icons/variables.png';

interface IProps {
  node: INode;
}

interface INodeValue {
  assignTo: string;
  assignValue: string;
}

const AssignToPropertyName = 'assignTo',
  AssignValuePropertyName = 'assignValue';

const Assign: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { assignTo, assignValue } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.OtherAssign),
    assignToProperty = properties.find((item) => item.name === AssignToPropertyName),
    assignValueProperty = properties.find((item) => item.name === AssignValuePropertyName);

  return (
    <div style={{ minWidth: 395 }}>
      <div className="input-group">
        <Form
          property={assignToProperty}
          value={assignTo}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: assignToProperty?.name ?? AssignToPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
        <span className="input-group-text mx-1">=</span>
        <Form
          property={assignValueProperty}
          value={assignValue}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: assignValueProperty?.name ?? AssignValuePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
      </div>
    </div>
  );
};

export default Assign;
