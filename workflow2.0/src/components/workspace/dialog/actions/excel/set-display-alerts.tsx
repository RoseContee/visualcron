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
  displayAlerts: string;
}

const DisplayAlertsPropertyName = 'displayAlerts';

const SetDisplayAlerts: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { displayAlerts } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.ExcelSetDisplayAlerts),
    displayAlertsProperty = properties.find((item) => item.name === DisplayAlertsPropertyName);

  return (
    <div style={{ minWidth: 320 }}>
      <label className="form-check">
        <span className="form-check-label me-1">Display alerts:</span>
        <Form
          property={displayAlertsProperty}
          value={displayAlerts}
          onChange={(value: boolean) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: displayAlertsProperty?.name ?? DisplayAlertsPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </label>
    </div>
  );
};

export default SetDisplayAlerts;
