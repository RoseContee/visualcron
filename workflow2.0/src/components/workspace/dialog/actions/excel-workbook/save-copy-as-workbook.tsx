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
  workbook: string;
  fileName: string;
}

const WorkbookPropertyName = 'workbook',
  FileNamePropertyName = 'fileName';

const SaveCopyAsWorkbook: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { workbook, fileName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelWorkbookSaveCopyAsWorkbook),
    workbookProperty = properties.find((item) => item.name === WorkbookPropertyName),
    fileNameProperty = properties.find((item) => item.name === FileNamePropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select Excel element</span>
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-20">Workbook:</span>
        <Form
          property={workbookProperty}
          value={workbook}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: workbookProperty?.name ?? WorkbookPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-20">File name:</span>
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

export default SaveCopyAsWorkbook;
