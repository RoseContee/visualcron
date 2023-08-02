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
  address: string;
}

const AddressPropertyName = 'address';

const SelectAddress: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { address } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelCellSelectAddress),
    addressProperty = properties.find((item) => item.name === AddressPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group">
        <span className="input-group-text me-1">Address:</span>
        <Form
          property={addressProperty}
          value={address}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: addressProperty?.name ?? AddressPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default SelectAddress;
