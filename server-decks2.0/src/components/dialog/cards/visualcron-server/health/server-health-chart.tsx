import React, { FC, ReactElement } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';
import { ChartOptionType, ChartOptionProvider, ILineChartItem } from '../../../../../providers/chart-option-provider';

interface IData {
  serverHealth: {
    time: string;
    health: number;
  }[];
}

interface IProps {
  card: ICard;
}

const ServerHealthChart: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const chartOption = ChartOptionProvider.GetOption(ChartOptionType.Health);
  const serverHealth =
    data?.serverHealth?.map((item) => {
      return { x: item.time, y: item.health } as ILineChartItem;
    }) ?? [];

  return (
    <div className="main-area">
      <div className="overflow-hidden p-1">
        {serverHealth.length ? (
          <Chart type="line" options={chartOption as ApexOptions} series={[{ data: serverHealth }]} />
        ) : (
          <p className="py-5"></p>
        )}
      </div>
    </div>
  );
};

export default ServerHealthChart;
