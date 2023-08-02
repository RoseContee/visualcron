import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  users: {
    email: string;
    username: string;
    name: string;
    lastAccess: string;
  }[];
}

interface IProps {
  card: ICard;
}

const MFTUsers: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const users = data?.users ?? [];

  return (
    <div className="main-area">
      <p className="p-1 mb-0">Users count: {users.length}</p>
      {users.length ? (
        <table className="table-bordered w-100">
          <thead>
            <tr>
              <th>Email</th>
              <th>Username</th>
              <th>Name</th>
              <th>Last access</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.email}</td>
                <td>{user.username}</td>
                <td>{user.name}</td>
                <td>{user.lastAccess}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <></>
      )}
    </div>
  );
};

export default MFTUsers;
