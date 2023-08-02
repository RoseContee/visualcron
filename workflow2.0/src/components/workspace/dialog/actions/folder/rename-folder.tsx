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
  newName: string;
}

const FolderPathPropertyName = 'folderPath',
  NewNamePropertyName = 'newName';

const RenameFolder: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { folderPath, newName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FolderRenameFolder),
    folderPathProperty = properties.find((item) => item.name === FolderPathPropertyName),
    newNameProperty = properties.find((item) => item.name === NewNamePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">Folder path:</span>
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
      <div className="input-group">
        <span className="input-group-text w-25">New name:</span>
        <Form
          property={newNameProperty}
          value={newName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: newNameProperty?.name ?? NewNamePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default RenameFolder;
