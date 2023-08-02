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
  folderPath: string;
  waitForFolderTime: string;
  throwException: string;
}

const FolderPathPropertyName = 'folderPath',
  WaitForFolderTimePropertyName = 'waitForFolderTime',
  ThrowExceptionPropertyName = 'throwException';

const WaitForFolder: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { folderPath, waitForFolderTime, throwException } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FolderWaitForFolder),
    folderPathProperty = properties.find((item) => item.name === FolderPathPropertyName),
    waitForFolderTimeProperty = properties.find((item) => item.name === WaitForFolderTimePropertyName),
    throwExceptionProperty = properties.find((item) => item.name === ThrowExceptionPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-30">Folder path:</span>
        <Form
          property={folderPathProperty}
          value={folderPath}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: folderPathProperty?.name ?? FolderPathPropertyName,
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
        <span className="input-group-text w-30">Wait for folder:</span>
        <Form
          property={waitForFolderTimeProperty}
          value={waitForFolderTime}
          onChange={(value: number) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: waitForFolderTimeProperty?.name ?? WaitForFolderTimePropertyName,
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
          onChange={(value: boolean) => {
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

export default WaitForFolder;
