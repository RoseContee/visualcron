import React, { FC, ReactElement } from 'react';

interface IProps {
  className?: string;
  valueSummary: string;
  onEdit?: () => void;
}

const Additional: FC<IProps> = ({ className, valueSummary, onEdit }): ReactElement => {
  return (
    <div className={`input-group form-control border-0 p-0 ${className || ''}`}>
      <textarea className="form-control" readOnly={true} value={valueSummary} />
      <div className="input-group-text form-button m-0" onClick={onEdit}>
        <span>...</span>
      </div>
    </div>
  );
};

export default Additional;
