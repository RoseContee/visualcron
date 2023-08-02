import React, { FC, ReactElement } from 'react';
import Form from '../../../../../form';
import { useAppDispatch } from '../../../../../../store';
import { INode, updateNodeProperty } from '../../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../../providers/properties-provider';
import { NodeType } from '../../../../../../workflow/node-type';

interface IProps {
  node: INode;
}

interface INodeValue {
  folderPath: string;
}

const FolderPathPropertyName = 'folderPath';

const GetFolders: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { folderPath } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FolderGetFolders),
    folderPathProperty = properties.find((item) => item.name === FolderPathPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text me-1">Folder path variable name:</span>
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
        <div className="input-group-text form-button px-1 ms-1">Folder filter</div>
      </div>
    </div>
  );
};

export default GetFolders;
