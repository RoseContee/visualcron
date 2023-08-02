/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, ReactElement } from 'react';
import Additional from './additional';
import Checkbox from './checkbox';
import ComboBox from './combo-box';
import Keys from './keys';
import Multiline from './multiline';
import Number from './number';
import Select from './select';
import String from './string';
import { IProperty } from '../../providers/properties-provider';

interface IProps {
  className?: string;
  placeholder?: string;
  property?: IProperty;
  value?: any;
  onChange?: (value?: any) => void;
  onEdit?: () => void;
}

const Form: FC<IProps> = ({ className, placeholder, property, value, onChange, onEdit }): ReactElement => {
  if (property) {
    if (property.type === 'additional') {
      const valueSummary = value?.['summary'] ?? '';
      return <Additional className={className} valueSummary={valueSummary} onEdit={onEdit} />;
    } else if (property.type === 'checkbox') {
      return <Checkbox className={className} value={value} onChange={onChange} />;
    } else if (property.type === 'combobox') {
      return (
        <ComboBox
          className={className}
          placeholder={placeholder}
          datalist={property.values}
          value={value}
          onChange={onChange}
        />
      );
    } else if (property.type === 'keys') {
      return <Keys className={className} placeholder={placeholder} value={value} onChange={onChange} />;
    } else if (property.type === 'multiline') {
      return <Multiline className={className} placeholder={placeholder} value={value} onChange={onChange} />;
    } else if (property.type === 'number') {
      return <Number className={className} placeholder={placeholder} value={value} onChange={onChange} />;
    } else if (property.type === 'enum') {
      return <Select className={className} options={property.values} value={value} onChange={onChange} />;
    }
  }
  return <String className={className} placeholder={placeholder} value={value} onChange={onChange} />;
};

export { Additional, Checkbox, ComboBox, Keys, Multiline, Number, Select, String };
export default Form;
