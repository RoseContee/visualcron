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
  macroName: string;
  arguments: string;
  argumentDelimiter: string;
}

const MacroNamePropertyName = 'macroName',
  ArgumentsPropertyName = 'arguments',
  ArgumentDelimiterPropertyName = 'argumentDelimiter';

const RunMacro: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { macroName, arguments: args, argumentDelimiter } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelMacrosRunMacro),
    macroNameProperty = properties.find((item) => item.name === MacroNamePropertyName),
    argumentsProperty = properties.find((item) => item.name === ArgumentsPropertyName),
    argumentDelimiterProperty = properties.find((item) => item.name === ArgumentDelimiterPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-40">Macro name:</span>
        <Form
          property={macroNameProperty}
          value={macroName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: macroNameProperty?.name ?? MacroNamePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-40">Arguments:</span>
        <Form
          property={argumentsProperty}
          value={args}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: argumentsProperty?.name ?? ArgumentsPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-40">Argument delimiter:</span>
        <Form
          property={argumentDelimiterProperty}
          value={argumentDelimiter}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: argumentDelimiterProperty?.name ?? ArgumentDelimiterPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default RunMacro;
