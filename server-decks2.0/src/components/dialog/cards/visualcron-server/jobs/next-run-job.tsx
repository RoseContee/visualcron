import React, { FC, ReactElement, useEffect, useState } from 'react';
import Select from '../../../components/select';
import NoJobSelected from './components/no-job-selected';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IJob {
  name: string;
  time: string;
  nextRun: string;
}
interface IData {
  jobs: IJob[];
}

interface IProps {
  card: ICard;
  updateTitle: (title: string) => void;
}

const NextRunJob: FC<IProps> = ({ card, updateTitle }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const [job, setJob] = useState('');
  const [selectedJob, setSelectedJob] = useState<IJob>();

  useEffect(() => {
    const selectedJob = data?.jobs?.find((item) => item.name === job);
    setSelectedJob(selectedJob);
    updateTitle(`Next run of Job ${selectedJob?.name || ''}`);
  }, [job]);

  return (
    <div className="p-1">
      <div id={`card-setting-${card.id}`} className="collapse">
        <Select
          className="form-control border-0 p-0"
          options={data?.jobs?.map((job) => job.name) ?? []}
          value={job}
          onChange={(value: string) => setJob(value)}
        />
      </div>
      <div className="main-area">
        {selectedJob ? (
          <div className="text-center">
            <h5 className="fw-light">{selectedJob.name}</h5>
            <h5 className="fw-light">{selectedJob.time || 'N/A'}</h5>
            <p className="m-0">Next run: {selectedJob.nextRun}</p>
          </div>
        ) : (
          <NoJobSelected />
        )}
      </div>
    </div>
  );
};

export default NextRunJob;
