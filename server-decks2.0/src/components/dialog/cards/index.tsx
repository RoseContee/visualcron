import React, { FC, ReactElement } from 'react';
import { GetComponent } from './component-fabric';
import { ICard } from '../../../store/workspace-reducer';

interface IProps {
  card: ICard;
  updateTitle: (title: string) => void;
}

const DialogBody: FC<IProps> = ({ card, updateTitle }): ReactElement => {
  return <GetComponent card={card} updateTitle={updateTitle} />;
};

export default DialogBody;
