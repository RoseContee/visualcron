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
  filePath: string;
  waitForFileTime: string;
  throwException: string;
}

const FilePathPropertyName = 'filePath',
  WaitForFileTimePropertyName = 'waitForFileTime',
  ThrowExceptionPropertyName = 'throwException';

const WaitForFile: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { filePath, waitForFileTime, throwException } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FileWaitForFile),
    filePathProperty = properties.find((item) => item.name === FilePathPropertyName),
    waitForFileTimeProperty = properties.find((item) => item.name === WaitForFileTimePropertyName),
    throwExceptionProperty = properties.find((item) => item.name === ThrowExceptionPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">File path:</span>
        <Form
          property={filePathProperty}
          value={filePath}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: filePathProperty?.name ?? FilePathPropertyName,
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
        <span className="input-group-text w-25">Wait for file:</span>
        <Form
          property={waitForFileTimeProperty}
          value={waitForFileTime}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: waitForFileTimeProperty?.name ?? WaitForFileTimePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <span className="input-group-text ms-1">ms</span>
      </div>
      <label className="form-check">
        <Form
          property={throwExceptionProperty}
          value={throwException}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: throwExceptionProperty?.name ?? ThrowExceptionPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <span className="form-check-label ms-1">Throw Exception</span>
      </label>
    </div>
  );
};

export default WaitForFile;
