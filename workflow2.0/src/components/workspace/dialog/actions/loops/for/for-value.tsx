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
  from: string;
  to: string;
  step: string;
}

const FromPropertyName = 'from',
  ToPropertyName = 'to',
  StepPropertyName = 'step';

const For: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { from, to, step } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.LoopsFor),
    fromProperty = properties.find((item) => item.name === FromPropertyName),
    toProperty = properties.find((item) => item.name === ToPropertyName),
    stepProperty = properties.find((item) => item.name === StepPropertyName);

  return (
    <div className="pt-2" style={{ minWidth: 440 }}>
      <div className="row">
        <div className="col-6">
          <div className="input-group mb-2">
            <span className="input-group-text w-20">For X:</span>
            <Form
              property={fromProperty}
              value={from}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: fromProperty?.name ?? FromPropertyName,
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
        <div className="col-6">
          <div className="input-group mb-2">
            <span className="input-group-text w-20">For Y:</span>
            <Form
              property={toProperty}
              value={to}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: toProperty?.name ?? ToPropertyName,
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
      </div>
      <div className="row">
        <div className="col-6">
          <div className="input-group mb-2">
            <span className="input-group-text w-20">Step:</span>
            <Form
              property={stepProperty}
              value={step}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: stepProperty?.name ?? StepPropertyName,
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
      </div>
    </div>
  );
};

export default For;
