import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';

interface IData {
  processor: string;
  ram: string;
}

interface IProps {
  card: ICard;
}

const ComputerInfo: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <p>Processor: {data?.processor}</p>
        <p className="m-0">Installed RAM: {data?.ram}</p>
      </div>
    </div>
  );
};

export default ComputerInfo;
