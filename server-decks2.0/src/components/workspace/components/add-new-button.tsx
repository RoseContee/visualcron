import React, { FC, ReactElement } from 'react';
import Button from './button';
import IconAdd from '../../../assets/icons/add.png';
import { useAppDispatch } from '../../../store';
import { addDeck } from '../../../store/workspace-reducer';
import { getDeck } from '../../../workspace/workspace-creator';

interface IProps {
  className?: string;
}

const AddNewButton: FC<IProps> = ({ className }): ReactElement => {
  const dispatch = useAppDispatch();

  return (
    <Button
      className={className}
      icon={IconAdd}
      text="Add New"
      onClick={() => {
        dispatch(addDeck(getDeck({ name: 'localhost', version: '0.0.0' })));
      }}
    />
  );
};

export default AddNewButton;
