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
  sourceFolder: string;
  destinationFolder: string;
}

const SourceFolderPropertyName = 'sourceFolder',
  DestinationFolderPropertyName = 'destinationFolder';

const MoveFolder: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { sourceFolder, destinationFolder } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FolderMoveFolder),
    sourceFolderProperty = properties.find((item) => item.name === SourceFolderPropertyName),
    destinationFolderProperty = properties.find((item) => item.name === DestinationFolderPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Source folder:</span>
        <Form
          property={sourceFolderProperty}
          value={sourceFolder}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: sourceFolderProperty?.name ?? SourceFolderPropertyName,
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
        <span className="input-group-text w-35">Destination folder:</span>
        <Form
          property={destinationFolderProperty}
          value={destinationFolder}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: destinationFolderProperty?.name ?? DestinationFolderPropertyName,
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

export default MoveFolder;
