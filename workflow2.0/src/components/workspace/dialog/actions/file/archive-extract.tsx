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
  sourceFilePath: string;
  destinationFolderPath: string;
}

const SourceFilePathPropertyName = 'sourceFilePath',
  DestinationFolderPathPropertyName = 'destinationFolderPath';

const ArchiveExtract: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sourceFilePath, destinationFolderPath } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FileArchiveExtract),
    sourceFilePathProperty = properties.find((item) => item.name === SourceFilePathPropertyName),
    destinationFolderPathProperty = properties.find((item) => item.name === DestinationFolderPathPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-45">Source file path:</span>
        <Form
          property={sourceFilePathProperty}
          value={sourceFilePath}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sourceFilePathProperty?.name ?? SourceFilePathPropertyName,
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
        <span className="input-group-text w-45">Destination folder path:</span>
        <Form
          property={destinationFolderPathProperty}
          value={destinationFolderPath}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: destinationFolderPathProperty?.name ?? DestinationFolderPathPropertyName,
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

export default ArchiveExtract;
