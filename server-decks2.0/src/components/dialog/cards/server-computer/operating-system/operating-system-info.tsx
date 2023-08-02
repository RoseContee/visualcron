import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  os: string;
  installedOn: string;
}

interface IProps {
  card: ICard;
}

const OperatingSystemInfo: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <p>{data?.os}</p>
        <p className="m-0">Installed on: {data?.installedOn}</p>
      </div>
    </div>
  );
};

export default OperatingSystemInfo;
