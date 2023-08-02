import React, { FC, ReactElement } from 'react';
import Form from '../../../../form';
import { useAppDispatch } from '../../../../../store';
import { INode, updateNodeProperty } from '../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../providers/properties-provider';
import { externalGetVariableKeys } from '../../../../../providers/external-request-provider';
import { NodeType } from '../../../../../workflow/node-type';

interface IProps {
  node: INode;
}

interface INodeValue {
  variableType: string;
  variableName: string;
}

const VariableTypePropertyName = 'variableType',
  VariableNamePropertyName = 'variableName';

const GetClipboard: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { variableType, variableName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ClipboardGetClipboard),
    variableTypeProperty = properties.find((item) => item.name === VariableTypePropertyName),
    variableNameProperty = properties.find((item) => item.name === VariableNamePropertyName);

  const selectVariableProperty =
    variableNameProperty === undefined
      ? undefined
      : {
          ...variableNameProperty,
          type: 'enum',
          values: externalGetVariableKeys(variableType),
        };

  return (
    <div style={{ minWidth: 200 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-40">Variable type:</span>
        <Form
          property={variableTypeProperty}
          value={variableType}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: variableTypeProperty?.name ?? VariableTypePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-40">Variable:</span>
        <Form
          property={selectVariableProperty}
          value={variableName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: variableNameProperty?.name ?? VariableNamePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default GetClipboard;
