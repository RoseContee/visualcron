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
  keys: string;
  isCombination: boolean;
}

const KeysPropertyName = 'keys',
  IsCombinationPropertyName = 'isCombination';

const PressKey: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { keys, isCombination } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.KeyboardPressKey),
    keysProperty = properties.find((item) => item.name === KeysPropertyName),
    isCombinationProperty = properties.find((item) => item.name === IsCombinationPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-10">Keys:</span>
        <Form
          property={keysProperty}
          value={keys}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: keysProperty?.name ?? KeysPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
      </div>
      <label className="form-check">
        <span className="form-check-label me-1">Is combination:</span>
        <Form
          property={isCombinationProperty}
          value={isCombination}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: isCombinationProperty?.name ?? IsCombinationPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </label>
    </div>
  );
};

export default PressKey;
