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
  isVisible: string;
}

const IsVisiblePropertyName = 'isVisible';

const SetExcelVisibility: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { isVisible } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSetExcelVisibility),
    isVisibleProperty = properties.find((item) => item.name === IsVisiblePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <label className="form-check">
        <span className="form-check-label me-1">Is visible:</span>
        <Form
          property={isVisibleProperty}
          value={isVisible}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: isVisibleProperty?.name ?? IsVisiblePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </label>
    </div>
  );
};

export default SetExcelVisibility;
