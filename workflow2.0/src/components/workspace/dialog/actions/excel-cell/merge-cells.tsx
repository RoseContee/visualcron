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
  sourceAddress: string;
  destAddress: string;
}

const SourceAddressPropertyName = 'sourceAddress',
  DestAddressPropertyName = 'destAddress';

const MergeCells: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sourceAddress, destAddress } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelCellMergeCells),
    sourceAddressProperty = properties.find((item) => item.name === SourceAddressPropertyName),
    destAddressProperty = properties.find((item) => item.name === DestAddressPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Source:</span>
        <Form
          property={sourceAddressProperty}
          value={sourceAddress}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sourceAddressProperty?.name ?? SourceAddressPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-25">Destination:</span>
        <Form
          property={destAddressProperty}
          value={destAddress}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: destAddressProperty?.name ?? DestAddressPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default MergeCells;
