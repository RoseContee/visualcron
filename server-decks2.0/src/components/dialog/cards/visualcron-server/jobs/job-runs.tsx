import React, { FC, ReactElement, useEffect, useState } from 'react';
import Select from '../../../components/select';
import NoJobSelected from './components/no-job-selected';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IJob {
  name: string;
  today: number;
  lastWeek: number;
  lastMonth: number;
}
interface IData {
  jobs: IJob[];
}

interface IProps {
  card: ICard;
}

const JobRuns: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const [job, setJob] = useState('');
  const [selectedJob, setSelectedJob] = useState<IJob>();

  useEffect(() => {
    setSelectedJob(data?.jobs?.find((item) => item.name === job));
  }, [job]);

  return (
    <div className="p-1">
      <div id={`card-setting-${card.id}`} className="collapse">
        <div className="input-group w-50">
          <div className="input-group-text me-1">Selected job:</div>
          <Select
            className="form-control border-0 p-0"
            options={data?.jobs?.map((job) => job.name) ?? []}
            value={job}
            onChange={(value: string) => setJob(value)}
          />
        </div>
      </div>
      <div className="main-area">
        {selectedJob ? (
          <>
            <h6 className="fw-light">Today: {selectedJob.today}</h6>
            <h6 className="fw-light">Last week: {selectedJob.lastWeek}</h6>
            <h6 className="fw-light m-0">Last month: {selectedJob.lastMonth}</h6>
          </>
        ) : (
          <NoJobSelected />
        )}
      </div>
    </div>
  );
};

export default JobRuns;
