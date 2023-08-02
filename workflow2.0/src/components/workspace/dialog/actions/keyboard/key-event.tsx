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
  key: string;
  status: string;
}

const KeyPropertyName = 'key',
  StatusPropertyName = 'status';

const KeyEvent: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { key, status } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.KeyboardKeyEvent),
    keyProperty = properties.find((item) => item.name === KeyPropertyName),
    statusProperty = properties.find((item) => item.name === StatusPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-15">Key:</span>
        <Form
          property={keyProperty}
          value={key}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: keyProperty?.name ?? KeyPropertyName,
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

export default KeyEvent;
