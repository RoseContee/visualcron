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
  compressedFilePath: string;
}

const CompressedFilePathPropertyName = 'compressedFilePath';

const ArchiveCompress: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { compressedFilePath } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.FileArchiveCompress),
    compressedFilePathProperty = properties.find((item) => item.name === CompressedFilePathPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group mb-2">
        <span className="input-group-text me-1">Select:</span>
        <div className="input-group-text form-button px-1">File filter</div>
      </div>
      <div className="input-group">
        <span className="input-group-text me-1">Compressed file path:</span>
        <Form
          property={compressedFilePathProperty}
          value={compressedFilePath}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: compressedFilePathProperty?.name ?? CompressedFilePathPropertyName,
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

export default ArchiveCompress;
