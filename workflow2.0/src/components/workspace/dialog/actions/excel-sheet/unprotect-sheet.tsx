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
  sheet: string;
  password: string;
}

const SheetPropertyName = 'sheet',
  PasswordPropertyName = 'password';

const UnprotectSheet: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sheet, password } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSheetUnprotectSheet),
    sheetProperty = properties.find((item) => item.name === SheetPropertyName),
    passwordProperty = properties.find((item) => item.name === PasswordPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-20">Sheet:</span>
        <Form
          property={sheetProperty}
          value={sheet}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sheetProperty?.name ?? SheetPropertyName,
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

export default UnprotectSheet;
