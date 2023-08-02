import React, { FC, ReactElement } from 'react';
import IconFlag from '../../../../../assets/icons/event.png';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  events: {
    date: string;
    server: string;
    type: string;
    message: string;
  }[];
}

interface IProps {
  card: ICard;
}

const ServerEvents: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="main-area">
      <table className="table-bordered w-100">
        <thead>
          <tr>
            <th></th>
            <th>Event Date</th>
            <th>Server</th>
            <th>Event Type</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {data?.events?.map((event, index) => (
            <tr key={index}>
              <td>
                <img src={IconFlag} alt="Event" className="icon" />
              </td>
              <td>{event.date}</td>
              <td>{event.server}</td>
              <td>{event.type}</td>
              <td>{event.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ServerEvents;
