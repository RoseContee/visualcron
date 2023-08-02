import React, { FC, ReactElement } from 'react';
import IconHealth1 from '../../../../../assets/icons/health_116.png';
import IconHealth2 from '../../../../../assets/icons/health_216.png';
import IconHealth3 from '../../../../../assets/icons/health_316.png';
import IconHealth4 from '../../../../../assets/icons/health_416.png';
import IconHealth5 from '../../../../../assets/icons/health_516.png';
import { useAppSelector } from '../../../../../store';
import { getCardDataById } from '../../../../../store/cards-data-reducer';
import { ICard } from '../../../../../store/workspace-reducer';
import { healthData } from '../../../../../providers/chart-option-provider';

interface IData {
  logs: {
    eventDate: string;
    health: number;
    serverName: string;
    reasonForChange: string;
  }[];
}

const healthIcons = new Map<number, string>([
  [1, IconHealth1],
  [2, IconHealth2],
  [3, IconHealth3],
  [4, IconHealth4],
  [5, IconHealth5],
]);

interface IProps {
  card: ICard;
}

const ServerHealthLog: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;

  return (
    <div className="main-area">
      <table className="table-bordered w-100">
        <thead>
          <tr>
            <th>Event date</th>
            <th></th>
            <th>Health</th>
            <th>Server name</th>
            <th>Reason for change</th>
          </tr>
        </thead>
        <tbody>
          {data?.logs?.map((log, index) => {
            const serverHealth = healthData.get(log.health) ?? healthData.get(1);
            const healthIcon = healthIcons.get(log.health) ?? healthIcons.get(1);
            return (
              <tr key={index}>
                <td>{log.eventDate}</td>
                <td>
                  <img className="d-block icon" alt="Health" src={healthIcon} />
                </td>
                <td>{serverHealth?.text}</td>
                <td>{log.serverName}</td>
                <td>{log.reasonForChange}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ServerHealthLog;
