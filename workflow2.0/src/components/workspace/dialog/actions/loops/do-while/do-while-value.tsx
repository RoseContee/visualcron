import React, { FC, ReactElement } from 'react';
import Form from '../../../../../form';
import { useAppDispatch } from '../../../../../../store';
import { INode, updateNodeProperty } from '../../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../../providers/properties-provider';
import { NodeType } from '../../../../../../workflow/node-type';
import IconVariables from '../../../../../../assets/icons/variables.png';

interface IProps {
  node: INode;
}

interface INodeValue {
  leftOperand: string;
  operatorType: string;
  rightOperand: string;
  valueType: string;
}

const LeftOperandPropertyName = 'leftOperand',
  OperatorTypePropertyName = 'operatorType',
  RightOperandPropertyName = 'rightOperand',
  ValueTypePropertyName = 'valueType';

const DoWhile: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { leftOperand, operatorType, rightOperand, valueType } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.LoopsDoWhile),
    leftOperandProperty = properties.find((item) => item.name === LeftOperandPropertyName),
    operatorTypeProperty = properties.find((item) => item.name === OperatorTypePropertyName),
    rightOperandProperty = properties.find((item) => item.name === RightOperandPropertyName),
    valueTypeProperty = properties.find((item) => item.name === ValueTypePropertyName);

  return (
    <div className="pb-2" style={{ minWidth: 275 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Left operand:</span>
        <Form
          property={leftOperandProperty}
          value={leftOperand}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: leftOperandProperty?.name ?? LeftOperandPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Operator:</span>
        <Form
          property={operatorTypeProperty}
          value={operatorType}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: operatorTypeProperty?.name ?? OperatorTypePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1 invisible" />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Right operand:</span>
        <Form
          property={rightOperandProperty}
          value={rightOperand}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: rightOperandProperty?.name ?? RightOperandPropertyName,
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
        <span className="input-group-text w-35">Type:</span>
        <Form
          property={valueTypeProperty}
          value={valueType}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: valueTypeProperty?.name ?? ValueTypePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <div className="input-group-text form-button ms-1 invisible" />
      </div>
    </div>
  );
};

export default DoWhile;
