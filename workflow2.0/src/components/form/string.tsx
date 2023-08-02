import React, { FC, ReactElement, useEffect, useState } from 'react';

interface IProps {
  className?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

const String: FC<IProps> = ({ className, placeholder, value, onChange }): ReactElement => {
  const [val, setVal] = useState(value);

  useEffect(() => {
    setVal(value);
    // eslint-disable-next-line
  }, [value]);

  const onValChange = (value: string) => {
    setVal(value);
    onChange && onChange(value);
  };

  return (
    <input
      type="text"
      className={`form-control ${className || ''}`}
      placeholder={placeholder}
      value={val}
      onChange={(e) => onValChange(e.target.value)}
    />
  );
};

export default String;
