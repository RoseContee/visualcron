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
  afterSheet: string;
}

const SheetPropertyName = 'sheet',
  AfterSheetPropertyName = 'afterSheet';

const MoveSheet: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sheet, afterSheet } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSheetMoveSheet),
    sheetProperty = properties.find((item) => item.name === SheetPropertyName),
    afterSheetProperty = properties.find((item) => item.name === AfterSheetPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Sheet:</span>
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
        <span className="input-group-text w-25">After Sheet:</span>
        <Form
          property={afterSheetProperty}
          value={afterSheet}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: afterSheetProperty?.name ?? AfterSheetPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default MoveSheet;
