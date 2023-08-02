import React, { FC, ReactElement, useEffect, useState } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import Select from '../../../../components/select';
import { useAppSelector } from '../../../../../../store';
import { getCardDataById } from '../../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../../store/workspace-reducer';
import { dateCompare } from '../../../../../../providers/utils-provider';
import {
  ChartOptionProvider,
  ChartOptionType,
  ILineChartItem,
} from '../../../../../../providers/chart-option-provider';
import {
  getMaxDate,
  getMinDate,
  GroupType,
  groupOptions,
  getGroupChartData,
  getAccumulateChartData,
} from '../roi-provider';

interface IData {
  roi: {
    job: string;
    date: string;
    time: number;
  }[];
}

interface IProps {
  card: ICard;
}

const ChartTime: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const chartOption = ChartOptionProvider.GetOption(ChartOptionType.RoiTime);
  const roi = data?.roi?.map((item) => ({ ...item, amount: item.time })) ?? [];
  const [from, setFrom] = useState(getMinDate(roi));
  const [to, setTo] = useState(getMaxDate(roi));
  const [group, setGroup] = useState<GroupType>(GroupType.None);
  const [accumulate, setAccumulate] = useState(false);
  const [chartData, setChartData] = useState<ILineChartItem[]>([]);

  useEffect(() => {
    const groupChartData = getGroupChartData(
      roi.filter(
        (item) =>
          (!from || dateCompare(`${from} 00:00:00`, item.date) <= 0) &&
          (!to || dateCompare(item.date, `${to} 23:59:59`) <= 0)
      ),
      group
    );
    setChartData(getAccumulateChartData(groupChartData, accumulate));
  }, [from, to, group, accumulate]);

  return (
    <div className="p-1">
      <div id={`card-setting-${card.id}`} className="collapse">
        <div className="row">
          <div className="col-6">
            <p className="mb-1">Date range:</p>
            <div className="input-group">
              <input type="date" className="form-control" value={from} onChange={(e) => setFrom(e.target.value)} />
              <div className="input-group-text mx-1">to:</div>
              <input type="date" className="form-control" value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
          </div>
          <div className="col-6">
            <p className="mb-1">Grouping:</p>
            <div className="input-group">
              <Select
                className="form-control border-0 p-0"
                options={groupOptions}
                value={group}
                onChange={(value: string) => setGroup(value as GroupType)}
              />
              <div className="input-group-text ms-1">
                <label className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={accumulate}
                    onChange={(e) => setAccumulate(e.target.checked)}
                  />
                  <span className="form-check-label ms-1">Accumulate</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="main-area">
        <div className="overflow-hidden p-1">
          {chartData.length ? (
            <>
              <div className="mb-2">
                <Chart type="line" options={chartOption as ApexOptions} series={[{ data: chartData }]} />
              </div>
              <div>
                <Chart type="bar" options={chartOption as ApexOptions} series={[{ data: chartData }]} />
              </div>
            </>
          ) : (
            <p className="py-5"></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChartTime;
