import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';

interface IData {
  productName: string;
  licenseStatus: string;
  activationCode: string;
  expires: string;
}

interface IProps {
  card: ICard;
}

const ServerLicense: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="p-1">
      <div className="main-area">
        <p>Product name: {data?.productName || 'N/A'}</p>
        <p>License status: {data?.licenseStatus || 'N/A'}</p>
        <p>Activation code: {data?.activationCode || 'N/A'}</p>
        <p className="m-0">Expires: {data?.expires || 'N/A'}</p>
      </div>
    </div>
  );
};

export default ServerLicense;
