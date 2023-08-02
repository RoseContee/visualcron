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
  workbook: string;
  info: string;
  variableType: string;
  variableName: string;
}

const WorkbookPropertyName = 'workbook',
  InfoPropertyName = 'info',
  VariableTypePropertyName = 'variableType',
  VariableNamePropertyName = 'variableName';

const GetInfoWorkbook: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { workbook, info, variableType, variableName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelWorkbookGetInfoWorkbook),
    workbookProperty = properties.find((item) => item.name === WorkbookPropertyName),
    infoProperty = properties.find((item) => item.name === InfoPropertyName),
    variableTypeProperty = properties.find((item) => item.name === VariableTypePropertyName),
    variableNameProperty = properties.find((item) => item.name === VariableNamePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Workbook:</span>
        <Form
          property={workbookProperty}
          value={workbook}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: workbookProperty?.name ?? WorkbookPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Info:</span>
        <Form
          property={infoProperty}
          value={info}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: infoProperty?.name ?? InfoPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button px-1 ms-1">Select</div>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Variable type:</span>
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

export default GetInfoWorkbook;
