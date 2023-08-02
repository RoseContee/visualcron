import React, { FC, ReactElement } from 'react';

interface IProps {
  className?: string;
}

const WorkspaceHeader: FC<IProps> = ({ className }): ReactElement => {
  return <div className={className}></div>;
};

export default WorkspaceHeader;
