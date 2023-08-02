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
  password: string;
}

const WorkbookPropertyName = 'workbook',
  PasswordPropertyName = 'password';

const UnprotectWorkbook: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { workbook, password } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelWorkbookUnprotectWorkbook),
    workbookProperty = properties.find((item) => item.name === WorkbookPropertyName),
    passwordProperty = properties.find((item) => item.name === PasswordPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-20">Workbook:</span>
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
      <div className="input-group">
        <span className="input-group-text w-20">Password:</span>
        <Form
          property={passwordProperty}
          value={password}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: passwordProperty?.name ?? PasswordPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default UnprotectWorkbook;
