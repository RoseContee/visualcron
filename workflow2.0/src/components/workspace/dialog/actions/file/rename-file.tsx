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
  newName: string;
}

const FilePathPropertyName = 'filePath',
  NewNamePropertyName = 'newName';

const RenameFile: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { filePath, newName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FileRenameFile),
    filePathProperty = properties.find((item) => item.name === FilePathPropertyName),
    newNameProperty = properties.find((item) => item.name === NewNamePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-20">File path:</span>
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
      <div className="input-group">
        <span className="input-group-text w-20">New name:</span>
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

export default RenameFile;
