import React, { FC, ReactElement } from 'react';

interface IProps {
  className?: string;
  icon: string;
  text: string;
  onClick?: () => void;
}

const Button: FC<IProps> = ({ className, icon, text, onClick }): ReactElement => {
  return (
    <div className={`form-button p-1 ${className || ''}`} onClick={() => onClick && onClick()}>
      <img src={icon} className="me-1" alt={text} /> {text}
    </div>
  );
};

export default Button;
