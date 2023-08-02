import React, { FC, ReactElement } from 'react';

interface IProps {
  icon: string;
  text: string;
  disabled?: boolean;
  onClick?: () => void;
}

const MenuItem: FC<IProps> = ({ icon, text, disabled, onClick }): ReactElement => {
  return (
    <div className="menu-item">
      <p className={disabled ? 'disabled' : ''} onClick={() => !disabled && onClick && onClick()}>
        <img src={icon} alt={text} /> {text}
      </p>
    </div>
  );
};

export default MenuItem;
