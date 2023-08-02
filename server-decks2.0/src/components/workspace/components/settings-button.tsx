import React, { FC, ReactElement } from 'react';
import Button from './button';
import IconSettings from '../../../assets/icons/settings.png';

interface IProps {
  className?: string;
}

const SettingsButton: FC<IProps> = ({ className }): ReactElement => {
  return <Button className={className} icon={IconSettings} text="Settings" />;
};

export default SettingsButton;
