import React, { FC, ReactElement } from 'react';
import Form from '../form';
import { useAppDispatch } from '../../store';
import { updateNodeProperty } from '../../store/workflowReducer';
import { NodeType } from '../../workflow/node-type';
import { IProperty } from '../../providers/properties-provider';
import { externalEditProperty } from '../../providers/external-request-provider';

interface IProps {
  property: IProperty;
  value: unknown;
  nodeId: string;
  nodeType: NodeType;
}

const Property: FC<IProps> = ({ property, value, nodeId, nodeType }): ReactElement => {
  const dispatch = useAppDispatch();

  return (
    <div className="row">
      <div className="col-6">{property.title}</div>
      <div className="col-6">
        <Form
          property={property}
          value={value}
          // eslint-disable-next-line  @typescript-eslint/no-explicit-any
          onChange={(value: any) => {
            dispatch(
              updateNodeProperty({
                nodeId: nodeId,
                propertyName: property.name,
                propertyValue: value,
              })
            );
          }}
          onEdit={() => {
            externalEditProperty({
              nodeId: nodeId,
              nodeType: nodeType,
              propertyName: property.name,
              propertyValue: value,
            });
          }}
        />
      </div>
    </div>
  );
};

export default Property;
