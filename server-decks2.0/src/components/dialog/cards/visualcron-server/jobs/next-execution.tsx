import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  jobs: {
    nextExecution: string;
    name: string;
  }[];
}

interface IProps {
  card: ICard;
}

const NextExecution: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="main-area">
      <table className="table-bordered w-100">
        <thead>
          <tr>
            <th>Next execution</th>
            <th>Job name</th>
          </tr>
        </thead>
        <tbody>
          {data?.jobs?.map((job, index) => (
            <tr key={index}>
              <td>{job.nextExecution}</td>
              <td>{job.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default NextExecution;
