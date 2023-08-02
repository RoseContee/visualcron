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
  processName: string;
}

const ProcessNamePropertyName = 'processName';

const CloseProcess: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { processName } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ProcessesCloseProcess),
    processNameProperty = properties.find((item) => item.name === ProcessNamePropertyName);

  return (
    <div style={{ minWidth: 250 }}>
      <div className="text-center mb-2">
        <span className="text-link">Click to select</span>
      </div>
      <div className="input-group">
        <span className="input-group-text w-30">File name:</span>
        <Form
          property={processNameProperty}
          value={processName}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: processNameProperty?.name ?? ProcessNamePropertyName,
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

export default CloseProcess;
