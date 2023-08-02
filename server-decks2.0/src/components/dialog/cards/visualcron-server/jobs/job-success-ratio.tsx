import React, { FC, ReactElement, useEffect, useState } from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import Select from '../../../components/select';
import NoJobSelected from './components/no-job-selected';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';
import { ChartOptionType, ChartOptionProvider } from '../../../../../providers/chart-option-provider';

type IntervalType = 'today' | 'week' | 'month' | 'year' | 'all';
interface IJob {
  name: string;
  today: { success: number; total: number };
  week: { success: number; total: number };
  month: { success: number; total: number };
  year: { success: number; total: number };
  all: { success: number; total: number };
}
interface IData {
  jobs: IJob[];
}

interface IProps {
  card: ICard;
}

const JobSuccessRatio: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const chartOption = ChartOptionProvider.GetOption(ChartOptionType.Ratio);
  const intervalOptions: { text: string; value: IntervalType }[] = [
    { text: 'Today', value: 'today' },
    { text: 'Week', value: 'week' },
    { text: 'Month', value: 'month' },
    { text: 'Year', value: 'year' },
    { text: 'All', value: 'all' },
  ];
  const [job, setJob] = useState('');
  const [interval, setInterval] = useState<IntervalType>('today');
  const [selectedJob, setSelectedJob] = useState<IJob>();
  const [total, setTotal] = useState(0);
  const [success, setSuccess] = useState(0);

  useEffect(() => {
    const selectedJob = data?.jobs?.find((item) => item.name === job);
    setSelectedJob(selectedJob);
    setTotal(selectedJob ? selectedJob[interval]?.total ?? 0 : 0);
    setSuccess(selectedJob ? selectedJob[interval]?.success ?? 0 : 0);
  }, [job, interval]);

  const successRatio = (total: number, success: number) => {
    return total ? Math.floor((success / total) * 100) : 0;
  };

  const failedRatio = (total: number, success: number) => {
    return total ? 100 - successRatio(total, success) : 0;
  };

  return (
    <div className="p-1">
      <div id={`card-setting-${card.id}`} className="collapse">
        <div className="input-group w-50 mb-1">
          <div className="input-group-text me-1">Selected job:</div>
          <Select
            className="form-control border-0 p-0"
            options={data?.jobs?.map((job) => job.name) ?? []}
            value={job}
            onChange={(value: string) => setJob(value)}
          />
        </div>
        <div className="input-group w-50">
          <div className="input-group-text me-1">Interval:</div>
          <Select
            className="form-control border-0 p-0"
            options={intervalOptions}
            value={interval}
            onChange={(value: string) => setInterval(value as IntervalType)}
          />
        </div>
      </div>
      <div className="main-area">
        {selectedJob ? (
          <div className="d-flex align-items-center">
            <div className="me-2">
              <h6 className="fw-light">
                <span className="me-2">
                  {success} / {total} successful.
                </span>
                {successRatio(total, success)}%
              </h6>
              <h6 className="fw-light mb-0">
                <span className="me-2">
                  {total - success} / {total} failed.
                </span>
                {failedRatio(total, success)}%
              </h6>
            </div>
            <Chart
              type="pie"
              width={200}
              options={chartOption as ApexOptions}
              series={[successRatio(total, success), failedRatio(total, success)]}
            />
          </div>
        ) : (
          <NoJobSelected />
        )}
      </div>
    </div>
  );
};

export default JobSuccessRatio;
