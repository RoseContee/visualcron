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
  sourceRow: string;
  destRow: string;
}

const SourceRowPropertyName = 'sourceRow',
  DestRowPropertyName = 'destRow';

const MergeRows: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sourceRow, destRow } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelRowMergeRows),
    sourceRowProperty = properties.find((item) => item.name === SourceRowPropertyName),
    destRowProperty = properties.find((item) => item.name === DestRowPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Source:</span>
        <Form
          property={sourceRowProperty}
          value={sourceRow}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sourceRowProperty?.name ?? SourceRowPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-25">Destination:</span>
        <Form
          property={destRowProperty}
          value={destRow}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: destRowProperty?.name ?? DestRowPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default MergeRows;
