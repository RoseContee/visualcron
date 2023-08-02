import React, { FC, ReactElement } from 'react';
import Form from '../../../../form';
import { useAppDispatch } from '../../../../../store';
import { INode, updateNodeProperty } from '../../../../../store/workflowReducer';
import { PropertiesProvider } from '../../../../../providers/properties-provider';
import { NodeType } from '../../../../../workflow/node-type';

interface IProps {
  node: INode;
}

interface INodeValue {
  fileName: string;
}

const FileNamePropertyName = 'workbook';

const OpenWorkbook: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { fileName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelWorkbookOpenWorkbook),
    fileNameProperty = properties.find((item) => item.name === FileNamePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="input-group">
        <span className="input-group-text me-1">File name:</span>
        <Form
          property={fileNameProperty}
          value={fileName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: fileNameProperty?.name ?? FileNamePropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default OpenWorkbook;
