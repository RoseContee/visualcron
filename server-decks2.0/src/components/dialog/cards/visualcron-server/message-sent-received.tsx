import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';
import { numberFormat } from '../../../../providers/utils-provider';

interface IData {
  sent: { month: number; day: number; hour: number; minute: number; second: number };
  received: { month: number; day: number; hour: number; minute: number; second: number };
}

interface IProps {
  card: ICard;
}

const MessageSetReceived: FC<IProps> = ({ card }): ReactElement => {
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
            <td>{numberFormat(sent?.month + sent?.day + sent?.hour + sent?.minute + sent?.second)}</td>
            <td>{numberFormat(sent?.month)}</td>
            <td>{numberFormat(sent?.day)}</td>
            <td>{numberFormat(sent?.hour)}</td>
            <td>{numberFormat(sent?.minute)}</td>
            <td>{numberFormat(sent?.second)}</td>
          </tr>
          <tr>
            <td>Received</td>
            <td>
              {numberFormat(received?.month + received?.day + received?.hour + received?.minute + received?.second)}
            </td>
            <td>{numberFormat(received?.month)}</td>
            <td>{numberFormat(received?.day)}</td>
            <td>{numberFormat(received?.hour)}</td>
            <td>{numberFormat(received?.minute)}</td>
            <td>{numberFormat(received?.second)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default MessageSetReceived;
