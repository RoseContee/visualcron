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
  row: string;
  value: string;
}

const RowPropertyName = 'row',
  ValuePropertyName = 'value';

const SetRowValue: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { row, value } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelRowSetRowValue),
    rowProperty = properties.find((item) => item.name === RowPropertyName),
    valueProperty = properties.find((item) => item.name === ValuePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-15">Row:</span>
        <Form
          property={rowProperty}
          value={row}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: rowProperty?.name ?? RowPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-15">Value:</span>
        <Form
          property={valueProperty}
          value={value}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: valueProperty?.name ?? ValuePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default SetRowValue;
