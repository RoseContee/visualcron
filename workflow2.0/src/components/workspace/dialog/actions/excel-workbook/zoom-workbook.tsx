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
  zoom: string;
}

const WorkbookPropertyName = 'workbook',
  ZoomPropertyName = 'zoom';

const ZoomWorkbook: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { workbook, zoom } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelWorkbookZoomWorkbook),
    workbookProperty = properties.find((item) => item.name === WorkbookPropertyName),
    zoomProperty = properties.find((item) => item.name === ZoomPropertyName);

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
        <span className="input-group-text w-20">Zoom:</span>
        <Form
          property={zoomProperty}
          value={zoom}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: zoomProperty?.name ?? ZoomPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default ZoomWorkbook;
