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
}

const FolderPathPropertyName = 'folderPath';

const FolderExists: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { folderPath } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FolderFolderExists),
    folderPathProperty = properties.find((item) => item.name === FolderPathPropertyName);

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
    </div>
  );
};

export default FolderExists;
