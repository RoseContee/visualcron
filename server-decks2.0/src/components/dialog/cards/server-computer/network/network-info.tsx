import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  address: string;
  domain: string;
}

interface IProps {
  card: ICard;
}

const NetworkInfo: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <p>Address: {data?.address}</p>
        <p className="m-0">Domain name: {data?.domain}</p>
      </div>
    </div>
  );
};

export default NetworkInfo;
