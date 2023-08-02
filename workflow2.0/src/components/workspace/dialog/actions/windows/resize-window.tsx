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
  width: string;
  height: string;
}

const WidthPropertyName = 'width',
  HeightPropertyName = 'height';

const ResizeWindow: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { width, height } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.WindowsResizeWindow),
    widthProperty = properties.find((item) => item.name === WidthPropertyName),
    heightProperty = properties.find((item) => item.name === HeightPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select</span>
      </div>
      <div className="input-group mb-1">
        <span className="input-group-text w-15">Width:</span>
        <Form
          property={widthProperty}
          value={width}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: widthProperty?.name ?? WidthPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
      </div>
      <div className="input-group">
        <span className="input-group-text w-15">Height:</span>
        <Form
          property={heightProperty}
          value={height}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: heightProperty?.name ?? HeightPropertyName,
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

export default ResizeWindow;
