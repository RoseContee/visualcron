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
  fileName: string;
  arguments: string;
}

const FileNamePropertyName = 'fileName',
  ArgumentsPropertyName = 'arguments';

const StartProcess: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { fileName, arguments: args } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ProcessesStartProcess),
    fileNameProperty = properties.find((item) => item.name === FileNamePropertyName),
    argumentsProperty = properties.find((item) => item.name === ArgumentsPropertyName);

  return (
    <div style={{ minWidth: 260 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-30">File name:</span>
        <Form
          property={fileNameProperty}
          value={fileName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: fileNameProperty?.name ?? FileNamePropertyName,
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
        <span className="input-group-text w-30">Arguments:</span>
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
        <div className="input-group-text form-button ms-1">
          <img src={IconVariables} className="icon" alt="Variables" />
        </div>
      </div>
    </div>
  );
};

export default StartProcess;
