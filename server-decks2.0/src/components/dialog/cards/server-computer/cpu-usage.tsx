import React, { FC, ReactElement } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';
import { ChartOptionType, ChartOptionProvider } from '../../../../providers/chart-option-provider';

interface IData {
  usage: number;
}

interface IProps {
  card: ICard;
}

const CPUUsage: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const chartOption = ChartOptionProvider.GetOption(ChartOptionType.CPUUsage);
  const usage = data?.usage ?? 0;

  return (
    <div className="p-1">
      <div className="main-area">
        <div className="d-flex align-items-center">
          <Chart className="chart" type="radialBar" width={200} options={chartOption as ApexOptions} series={[usage]} />
          <h4 className="m-0">{usage}%</h4>
        </div>
      </div>
    </div>
  );
};

export default CPUUsage;
