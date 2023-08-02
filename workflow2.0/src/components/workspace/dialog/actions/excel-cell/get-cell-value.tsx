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
  address: string;
  variableType: string;
  variableName: string;
}

const AddressPropertyName = 'address',
  VariableTypePropertyName = 'variableType',
  VariableNamePropertyName = 'variableName';

const GetCellValue: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { address, variableType, variableName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelCellGetCellValue),
    addressProperty = properties.find((item) => item.name === AddressPropertyName),
    variableTypeProperty = properties.find((item) => item.name === VariableTypePropertyName),
    variableNameProperty = properties.find((item) => item.name === VariableNamePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Address:</span>
        <Form
          property={addressProperty}
          value={address}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: addressProperty?.name ?? AddressPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Variable Type:</span>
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
        <span className="input-group-text w-25">Variable:</span>
        <Form
          property={variableNameProperty}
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

export default GetCellValue;
