import React, { FC, ReactElement } from 'react';

interface IProps {
  className?: string;
  icon: string;
  title: string;
  onClick?: () => void;
}

const SidePanel: FC<IProps> = ({ className, icon, title, onClick }): ReactElement => {
  return (
    <div className={`side-panel ${className || ''}`}>
      <div className="panel-area">
        <p className="side-button" onClick={() => onClick && onClick()}>
          <img src={icon} alt="" />
          {title}
        </p>
      </div>
    </div>
  );
};

export default SidePanel;
