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
  labelName: string;
}

const LabelNamePropertyName = 'labelName';

const GoTo: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { labelName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.LoopsGoTo),
    labelNameProperty = properties.find((item) => item.name === LabelNamePropertyName);

  return (
    <div style={{ minWidth: 200 }}>
      <div className="input-group">
        <span className="input-group-text me-1">Label:</span>
        <Form
          property={labelNameProperty}
          value={labelName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: labelNameProperty?.name ?? LabelNamePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default GoTo;
