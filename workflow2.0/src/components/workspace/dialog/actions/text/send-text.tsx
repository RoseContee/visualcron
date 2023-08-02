import React, { FC, ReactElement } from 'react';
import Form from '../../../../form';
import { useAppDispatch } from '../../../../../store';
import { INode, updateNodeProperty } from '../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../providers/properties-provider';
import { NodeType } from '../../../../../workflow/node-type';
import IconVariables from '../../../../../assets/icons/variables.png';

interface IProps {
  node: INode;
}

interface INodeValue {
  inputText: string;
}

const InputTextPropertyName = 'inputText';

const SendText: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { inputText } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.TextSendText),
    inputTextProperty = properties.find((item) => item.name === InputTextPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select an element</span>
      </div>
      <div className="input-group">
        <span className="input-group-text w-10">Text:</span>
        <Form
          property={inputTextProperty}
          value={inputText}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: inputTextProperty?.name ?? InputTextPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
      </div>
    </div>
  );
};

export default SendText;
