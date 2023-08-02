import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  clients: number;
  users: number;
}

interface IProps {
  card: ICard;
}

const Count: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <p>Connected Clients: {data?.clients ?? 0}</p>
        <p className="m-0">Connected Users: {data?.users ?? 0}</p>
      </div>
    </div>
  );
};

export default Count;
