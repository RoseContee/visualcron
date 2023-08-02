import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  running: number;
  total: number;
}

interface IProps {
  card: ICard;
}

const RunningJobs: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const running = data?.running ?? 0;
  const total = data?.total ?? 0;

  return (
    <div className="p-1">
      <div className="main-area">
        <p className="m-0">
          {running} / {total}({total ? Math.floor(running / total) : 0}%)
        </p>
      </div>
    </div>
  );
};

export default RunningJobs;
