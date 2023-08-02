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
  recursive: boolean;
}

const FolderPathPropertyName = 'folderPath',
  RecursivePropertyName = 'recursive';

const DeleteFolder: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { folderPath, recursive } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FolderDeleteFolder),
    folderPathProperty = properties.find((item) => item.name === FolderPathPropertyName),
    recursiveProperty = properties.find((item) => item.name === RecursivePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group">
        <span className="input-group-text me-1">Folder path:</span>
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
      <label className="form-check">
        <Form
          property={recursiveProperty}
          value={recursive}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: recursiveProperty?.name ?? RecursivePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
        <span className="form-check-label ms-1">Recursive</span>
      </label>
    </div>
  );
};

export default DeleteFolder;
