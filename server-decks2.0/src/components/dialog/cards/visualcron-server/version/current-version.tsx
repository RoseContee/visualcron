import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  version: string;
  date: string;
}

interface IProps {
  card: ICard;
}

const CurrentVersion: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <p>Version: {data?.version}</p>
        <p className="m-0">Build Date: {data?.date}</p>
      </div>
    </div>
  );
};

export default CurrentVersion;
