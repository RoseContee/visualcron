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
  hours: string;
  minutes: string;
  seconds: string;
  milliseconds: string;
}

const HoursPropertyName = 'hours',
  MinutesPropertyName = 'minutes',
  SecondsPropertyName = 'seconds',
  MillisecondsPropertyName = 'milliseconds';

const Wait: FC<IProps> = ({ node }): ReactElement => {
  const dispatch = useAppDispatch();
  const { hours, minutes, seconds, milliseconds } = node.value as INodeValue;
  const properties = PropertiesProvider.GetProperties(NodeType.OtherWait),
    hoursProperty = properties.find((item) => item.name === HoursPropertyName),
    minutesProperty = properties.find((item) => item.name === MinutesPropertyName),
    secondsProperty = properties.find((item) => item.name === SecondsPropertyName),
    millisecondsProperty = properties.find((item) => item.name === MillisecondsPropertyName);

  return (
    <div style={{ minWidth: 240 }}>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Hours:</span>
        <Form
          property={hoursProperty}
          value={hours}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: hoursProperty?.name ?? HoursPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Minutes:</span>
        <Form
          property={minutesProperty}
          value={minutes}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: minutesProperty?.name ?? MinutesPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group mb-2">
        <span className="input-group-text w-35">Seconds:</span>
        <Form
          property={secondsProperty}
          value={seconds}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: secondsProperty?.name ?? SecondsPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
      <div className="input-group">
        <span className="input-group-text w-35">Milliseconds:</span>
        <Form
          property={millisecondsProperty}
          value={milliseconds}
          onChange={(value: string) => {
            dispatch(
              updateNodeProperty({
                nodeId: node.id,
                propertyName: millisecondsProperty?.name ?? MillisecondsPropertyName,
                propertyValue: value,
              })
            );
          }}
        />
      </div>
    </div>
  );
};

export default Wait;
