import React, { FC, ReactElement } from 'react';
import Form from '../../../../form';
import { useAppDispatch } from '../../../../../store';
import { INode, updateNodeProperty } from '../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../providers/properties-provider';
import { NodeType } from '../../../../../workflow/node-type';

interface IProps {
  node: INode;
}

interface INodeValue {
  variable: string;
  value: string;
}

const VariablePropertyName = 'variable',
  ValuePropertyName = 'value';

const SetVariable: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { variable, value } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.VariablesSetVariable),
    variableProperty = properties.find((item) => item.name === VariablePropertyName),
    valueProperty = properties.find((item) => item.name === ValuePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-20">Variable:</span>
        <Form
          property={variableProperty}
          value={variable}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: variableProperty?.name ?? VariablePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-20">Value:</span>
        <Form
          property={valueProperty}
          value={value}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: valueProperty?.name ?? ValuePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default SetVariable;
