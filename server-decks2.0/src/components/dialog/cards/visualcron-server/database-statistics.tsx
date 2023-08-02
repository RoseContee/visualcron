import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';

interface IData {
  insert: { second: number; minute: number; hour: number; day: number };
  select: { second: number; minute: number; hour: number; day: number };
  update: { second: number; minute: number; hour: number; day: number };
  delete: { second: number; minute: number; hour: number; day: number };
}

interface IProps {
  card: ICard;
}

const DatabaseStatistics: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const insert = data?.insert;
  const select = data?.select;
  const update = data?.update;
  const del = data?.delete;

  return (
    <div className="main-area">
      <table className="table-bordered w-100">
        <thead>
          <tr>
            <th>Query</th>
            <th>Second</th>
            <th>Minute</th>
            <th>Hour</th>
            <th>Day</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>INSERT</td>
            <td>{insert?.second ?? 0}</td>
            <td>{insert?.minute ?? 0}</td>
            <td>{insert?.hour ?? 0}</td>
            <td>{insert?.day ?? 0}</td>
          </tr>
          <tr>
            <td>SELECT</td>
            <td>{select?.second ?? 0}</td>
            <td>{select?.minute ?? 0}</td>
            <td>{select?.hour ?? 0}</td>
            <td>{select?.day ?? 0}</td>
          </tr>
          <tr>
            <td>UPDATE</td>
            <td>{update?.second ?? 0}</td>
            <td>{update?.minute ?? 0}</td>
            <td>{update?.hour ?? 0}</td>
            <td>{update?.day ?? 0}</td>
          </tr>
          <tr>
            <td>DELETE</td>
            <td>{del?.second ?? 0}</td>
            <td>{del?.minute ?? 0}</td>
            <td>{del?.hour ?? 0}</td>
            <td>{del?.day ?? 0}</td>
          </tr>
          <tr>
            <td>Total</td>
            <td>{insert?.second + select?.second + update?.second + del?.second || 0}</td>
            <td>{insert?.minute + select?.minute + update?.minute + del?.minute || 0}</td>
            <td>{insert?.hour + select?.hour + update?.hour + del?.hour || 0}</td>
            <td>{insert?.day + select?.day + update?.day + del?.day || 0}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DatabaseStatistics;
