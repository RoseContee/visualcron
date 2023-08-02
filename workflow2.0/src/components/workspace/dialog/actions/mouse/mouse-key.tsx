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
  mouseButton: string;
  status: string;
}

const MouseButtonPropertyName = 'mouseButton',
  StatusPropertyName = 'status';

const MouseKey: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { mouseButton, status } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.MouseMouseKey),
    mouseButtonProperty = properties.find((item) => item.name === MouseButtonPropertyName),
    statusProperty = properties.find((item) => item.name === StatusPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select and element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-15">Key:</span>
        <Form
          property={mouseButtonProperty}
          value={mouseButton}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: mouseButtonProperty?.name ?? MouseButtonPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-15">Status:</span>
        <Form
          property={statusProperty}
          value={status}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: statusProperty?.name ?? StatusPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default MouseKey;
