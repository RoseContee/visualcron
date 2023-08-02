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
  values: string;
  column: string;
  fieldSeparator: string;
  textQualifier: string;
  lineBreak: string;
  startRow: string;
}

const ValuesPropertyName = 'values',
  ColumnPropertyName = 'column',
  FieldSeparatorPropertyName = 'fieldSeparator',
  TextQualifierPropertyName = 'textQualifier',
  LineBreakPropertyName = 'lineBreak',
  StartRowPropertyName = 'startRow';

const ForEach: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { values, column, fieldSeparator, textQualifier, lineBreak, startRow } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.LoopsForEach),
    valuesProperty = properties.find((item) => item.name === ValuesPropertyName),
    columnProperty = properties.find((item) => item.name === ColumnPropertyName),
    fieldSeparatorProperty = properties.find((item) => item.name === FieldSeparatorPropertyName),
    textQualifierProperty = properties.find((item) => item.name === TextQualifierPropertyName),
    lineBreakProperty = properties.find((item) => item.name === LineBreakPropertyName),
    startRowProperty = properties.find((item) => item.name === StartRowPropertyName);

  return (
    <div className="pt-2" style={{ minWidth: 540 }}>
      <div className="row">
        <div className="col-6">
          <div className="input-group mb-2">
            <span className="input-group-text w-40">For each row x in:</span>
            <Form
              property={valuesProperty}
              value={values}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: valuesProperty?.name ?? ValuesPropertyName,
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
            <div className="input-group-text w-40">Use column:</div>
            <Form
              property={columnProperty}
              value={column}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: columnProperty?.name ?? ColumnPropertyName,
                    propertyValue: value,
                  })
                );
              }}
            />
            <div className="input-group-text form-button ms-1 invisible" />
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-6">
          <div className="input-group mb-2">
            <span className="input-group-text w-40">Field separator:</span>
            <Form
              property={fieldSeparatorProperty}
              value={fieldSeparator}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: fieldSeparatorProperty?.name ?? FieldSeparatorPropertyName,
                    propertyValue: value,
                  })
                );
              }}
            />
            <div className="input-group-text form-button ms-1 invisible" />
          </div>
        </div>
        <div className="col-6">
          <div className="input-group mb-2">
            <div className="input-group-text w-40">Text qualifier:</div>
            <Form
              property={textQualifierProperty}
              value={textQualifier}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: textQualifierProperty?.name ?? TextQualifierPropertyName,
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
            <span className="input-group-text w-40">Line break:</span>
            <Form
              property={lineBreakProperty}
              value={lineBreak}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: lineBreakProperty?.name ?? LineBreakPropertyName,
                    propertyValue: value,
                  })
                );
              }}
            />
            <div className="input-group-text form-button ms-1 invisible" />
          </div>
        </div>
        <div className="col-6">
          <div className="input-group mb-2">
            <div className="input-group-text w-40">Start row:</div>
            <Form
              property={startRowProperty}
              value={startRow}
              onChange={(value: string) => {
                dispatch(
                  updateNodeProperty({
                    nodeId: node.id,
                    propertyName: startRowProperty?.name ?? StartRowPropertyName,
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

export default ForEach;
