import React, { FC, ReactElement } from 'react';
import IconHealth1 from '../../../../../assets/icons/health1.png';
import IconHealth2 from '../../../../../assets/icons/health2.png';
import IconHealth3 from '../../../../../assets/icons/health3.png';
import IconHealth4 from '../../../../../assets/icons/health4.png';
import IconHealth5 from '../../../../../assets/icons/health5.png';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';
import { healthData } from '../../../../../providers/chart-option-provider';

interface IData {
  serverHealth: number;
}

const healthIcons = new Map<number, string>([
  [1, IconHealth1],
  [2, IconHealth2],
  [3, IconHealth3],
  [4, IconHealth4],
  [5, IconHealth5],
]);

interface IProps {
  card: ICard;
}

const ServerHealth: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const serverHealth = healthData.get(data?.serverHealth) ?? healthData.get(1);
  const healthIcon = healthIcons.get(data?.serverHealth) ?? healthIcons.get(1);

  return (
    <div className="p-2">
      <div className="main-area">
        <h5 className="fw-normal d-flex align-items-center m-0">
          <img alt="Health" style={{ width: 60, height: 40 }} src={healthIcon} />
          <span className="ms-2" style={{ color: serverHealth?.color }}>
            {serverHealth?.text}
          </span>
        </h5>
      </div>
    </div>
  );
};

export default ServerHealth;
