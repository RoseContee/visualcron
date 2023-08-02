import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';

interface IData {
  servers: {
    serverName: string;
    ports: string;
    type: string;
    state: string;
    connections: string;
    status: string;
  }[];
}

interface IProps {
  card: ICard;
}

const MFTServers: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const servers = data?.servers ?? [];

  return (
    <div className="main-area">
      <p className="p-1 m-0">Servers count: {servers.length}</p>
      {servers.length ? (
        <table className="table-bordered w-100">
          <thead>
            <tr>
              <th>Server name</th>
              <th>Ports</th>
              <th>Type</th>
              <th>State</th>
              <th>Connections</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {servers.map((server, index) => (
              <tr key={index}>
                <td>{server.serverName}</td>
                <td>{server.ports}</td>
                <td>{server.type}</td>
                <td>{server.state}</td>
                <td>{server.connections}</td>
                <td>{server.status}</td>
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

export default MFTServers;
