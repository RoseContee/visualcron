import React, { FC, ReactElement, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareMinus, faSquarePlus } from '@fortawesome/free-solid-svg-icons';
import Property from './property';
import { INode } from '../../store/workflowReducer';
import { IProperty } from '../../providers/properties-provider';

interface IProps {
  node: INode;
  title: string;
  properties: IProperty[];
}

const PropertyGroup: FC<IProps> = ({ node, title, properties }): ReactElement => {
  const [active, setActive] = useState(true);

  return (
    <li className={`property-group ${active ? 'active' : ''}`}>
      {title && (
        <p className="property-group-title">
          <span className="group-button" onClick={() => setActive(!active)}>
            <FontAwesomeIcon icon={active ? faSquareMinus : faSquarePlus} />
          </span>
          {title}
        </p>
      )}
      <div className="properties">
        {properties.map((property, index) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const value = (node.value as any)[property.name] ?? property.default ?? '';
          return <Property key={index} property={property} value={value} nodeId={node.id} nodeType={node.type} />;
        })}
      </div>
    </li>
  );
};

export default PropertyGroup;
