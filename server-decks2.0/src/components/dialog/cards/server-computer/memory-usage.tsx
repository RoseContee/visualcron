import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';

interface IData {
  used: number;
  total: number;
}

interface IProps {
  card: ICard;
}

const MemoryUsage: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const used = data?.used ?? 0;
  const total = data?.total ?? 0;

  return (
    <div className="p-1">
      <div className="main-area">
        <p className="m-0">
          {used.toFixed(2)}GB / {total.toFixed(2)}GB ({total ? Math.floor((used / total) * 100) : 0}%)
        </p>
      </div>
    </div>
  );
};

export default MemoryUsage;
