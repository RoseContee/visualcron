import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  connections: {
    type: string;
    userName: string;
    windowsUser: string;
    sid: string;
    date: string;
    address: string;
  }[];
}

interface IProps {
  card: ICard;
}

const ClientsList: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="main-area">
      <table className="table-bordered w-100">
        <thead>
          <tr>
            <th>Type</th>
            <th>UserName</th>
            <th>WindowsUser</th>
            <th>SID</th>
            <th>DateOfConnection</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {data?.connections?.map((connection, index) => (
            <tr key={index}>
              <td>{connection.type}</td>
              <td>{connection.userName}</td>
              <td>{connection.windowsUser}</td>
              <td>{connection.sid}</td>
              <td>{connection.date}</td>
              <td>{connection.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientsList;
