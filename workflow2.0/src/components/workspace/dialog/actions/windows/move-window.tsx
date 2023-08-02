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
  x: string;
  y: string;
}

const XPropertyName = 'x',
  YPropertyName = 'y';

const MoveWindow: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { x, y } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.WindowsMoveWindow),
    xProperty = properties.find((item) => item.name === XPropertyName),
    yProperty = properties.find((item) => item.name === YPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select</span>
      </div>
      <div className="input-group mb-1">
        <span className="input-group-text w-5">X:</span>
        <Form
          property={xProperty}
          value={x}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: xProperty?.name ?? XPropertyName,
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
        <span className="input-group-text w-5">Y:</span>
        <Form
          property={yProperty}
          value={y}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: yProperty?.name ?? YPropertyName,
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

export default MoveWindow;
