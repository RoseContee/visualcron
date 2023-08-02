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
}

const RowPropertyName = 'row';

const UnmergeRows: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { row } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelRowUnmergeRows),
    rowProperty = properties.find((item) => item.name === RowPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group">
        <span className="input-group-text me-1">Row:</span>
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
    </div>
  );
};

export default UnmergeRows;
