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
  sourceColumn: string;
  destColumn: string;
}

const SourceColumnPropertyName = 'sourceColumn',
  DestColumnPropertyName = 'destColumn';

const MergeColumns: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sourceColumn, destColumn } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelColumnMergeColumns),
    sourceColumnProperty = properties.find((item) => item.name === SourceColumnPropertyName),
    destColumnProperty = properties.find((item) => item.name === DestColumnPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Source:</span>
        <Form
          property={sourceColumnProperty}
          value={sourceColumn}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sourceColumnProperty?.name ?? SourceColumnPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-25">Destination:</span>
        <Form
          property={destColumnProperty}
          value={destColumn}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: destColumnProperty?.name ?? DestColumnPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default MergeColumns;
