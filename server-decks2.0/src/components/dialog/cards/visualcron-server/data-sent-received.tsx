import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';
import { byteFormat } from '../../../../providers/utils-provider';

interface IData {
  sent: { month: number; day: number; hour: number; minute: number; second: number };
  received: { month: number; day: number; hour: number; minute: number; second: number };
}

interface IProps {
  card: ICard;
}

const DataSentReceived: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const sent = data?.sent;
  const received = data?.received;

  return (
    <div className="main-area">
      <table className="table-bordered w-100">
        <thead>
          <tr>
            <th></th>
            <th>Total</th>
            <th>Month</th>
            <th>Day</th>
            <th>Hour</th>
            <th>Minute</th>
            <th>Second</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sent</td>
            <td>{byteFormat(sent?.month + sent?.day + sent?.hour + sent?.minute + sent?.second)}</td>
            <td>{byteFormat(sent?.month)}</td>
            <td>{byteFormat(sent?.day)}</td>
            <td>{byteFormat(sent?.hour)}</td>
            <td>{byteFormat(sent?.minute)}</td>
            <td>{byteFormat(sent?.second)}</td>
          </tr>
          <tr>
            <td>Received</td>
            <td>
              {byteFormat(received?.month + received?.day + received?.hour + received?.minute + received?.second)}
            </td>
            <td>{byteFormat(received?.month)}</td>
            <td>{byteFormat(received?.day)}</td>
            <td>{byteFormat(received?.hour)}</td>
            <td>{byteFormat(received?.minute)}</td>
            <td>{byteFormat(received?.second)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DataSentReceived;
