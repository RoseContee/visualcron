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
  sourceSheet: string;
  destSheet: string;
}

const SourceSheetPropertyName = 'sourceSheet',
  DestSheetPropertyName = 'destSheet';

const CopySheet: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sourceSheet, destSheet } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSheetCopySheet),
    sourceSheetProperty = properties.find((item) => item.name === SourceSheetPropertyName),
    destSheetProperty = properties.find((item) => item.name === DestSheetPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Source:</span>
        <Form
          property={sourceSheetProperty}
          value={sourceSheet}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sourceSheetProperty?.name ?? SourceSheetPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-25">Destination:</span>
        <Form
          property={destSheetProperty}
          value={destSheet}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: destSheetProperty?.name ?? DestSheetPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default CopySheet;
