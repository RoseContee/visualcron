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
  url: string;
  filePath: string;
}

const UrlPropertyName = 'url',
  FilePathPropertyName = 'filePath';

const DownloadFile: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { url, filePath } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FileDownloadFile),
    urlProperty = properties.find((item) => item.name === UrlPropertyName),
    filePathProperty = properties.find((item) => item.name === FilePathPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-25">URL address:</span>
        <Form
          property={urlProperty}
          value={url}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: urlProperty?.name ?? UrlPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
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
    </div>
  );
};

export default DownloadFile;
