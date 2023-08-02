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
  value: string;
}

const ValuePropertyName = 'value';

const SetClipboard: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { value } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ClipboardSetClipboard),
    valueProperty = properties.find((item) => item.name === ValuePropertyName);

  return (
    <div style={{ minWidth: 200 }}>
      <div className="input-group">
        <span className="input-group-text me-1">Value:</span>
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

export default SetClipboard;
