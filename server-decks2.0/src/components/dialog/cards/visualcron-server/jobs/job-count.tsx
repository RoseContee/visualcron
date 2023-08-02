import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  jobs: number;
}

interface IProps {
  card: ICard;
}

const JobCount: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <h4 className="text-center fw-light m-0">{data?.jobs ?? 0}</h4>
      </div>
    </div>
  );
};

export default JobCount;
