import React, { FC, ReactElement } from 'react';
import Form from '../../../../../form';
import { useAppDispatch } from '../../../../../../store';
import { INode, updateNodeProperty } from '../../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../../providers/properties-provider';
import { NodeType } from '../../../../../../workflow/node-type';

interface IProps {
  node: INode;
}

interface INodeValue {
  value: string;
}

const ValuePropertyName = 'value';

const Switch: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { value } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ConditionsSwitch),
    valueProperty = properties.find((item) => item.name === ValuePropertyName);

  return (
    <div style={{ minWidth: 400 }}>
      <div className="input-group mb-3">
        <span className="input-group-text me-1">Expression:</span>
        <Form
          placeholder="Enter a VB expression"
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

export default Switch;
