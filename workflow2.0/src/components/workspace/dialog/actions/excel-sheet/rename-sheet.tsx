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
  newName: string;
}

const SheetPropertyName = 'sheet',
  NewNamePropertyName = 'newName';

const RenameSheet: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sheet, newName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSheetRenameSheet),
    sheetProperty = properties.find((item) => item.name === SheetPropertyName),
    newNameProperty = properties.find((item) => item.name === NewNamePropertyName);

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
        <span className="input-group-text w-20">New name:</span>
        <Form
          property={newNameProperty}
          value={newName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: newNameProperty?.name ?? NewNamePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default RenameSheet;
