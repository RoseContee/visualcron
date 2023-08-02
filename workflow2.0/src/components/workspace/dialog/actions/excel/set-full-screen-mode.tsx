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
  fullScreen: string;
}

const FullScreenPropertyName = 'fullScreen';

const SetFullScreenMode: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { fullScreen } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSetFullScreenMode),
    fullScreenProperty = properties.find((item) => item.name === FullScreenPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <label className="form-check">
        <span className="form-check-label me-1">Full screen:</span>
        <Form
          property={fullScreenProperty}
          value={fullScreen}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: fullScreenProperty?.name ?? FullScreenPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </label>
    </div>
  );
};

export default SetFullScreenMode;
