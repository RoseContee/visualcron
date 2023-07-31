import React, { FC, ReactElement } from 'react';

interface Props {
  icon: string;
  text: string;
  disabled?: boolean;
  onClick?: () => void;
}

const ContextMenuItem: FC<Props> = ({ icon, text, disabled, onClick }: Props): ReactElement => {
  const onMenuClick = () => {
    !disabled && onClick && onClick();
  };

  return (
    <div className="menu-item">
      <p className={disabled ? 'disabled' : ''} onClick={onMenuClick}>
        <img src={icon} alt={text} /> {text}
      </p>
    </div>
  );
};

export default ContextMenuItem;
