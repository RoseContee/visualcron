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
  column: string;
  value: string;
}

const ColumnPropertyName = 'column',
  ValuePropertyName = 'value';

const SetColumnValue: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { column, value } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelColumnSetColumnValue),
    columnProperty = properties.find((item) => item.name === ColumnPropertyName),
    valueProperty = properties.find((item) => item.name === ValuePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-15">Column:</span>
        <Form
          property={columnProperty}
          value={column}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: columnProperty?.name ?? ColumnPropertyName,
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

export default SetColumnValue;
