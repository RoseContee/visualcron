import React, { FC, ReactElement } from 'react';
import {
  ServerOSInfo,
  ServerNetworkInfo,
  ServerCPUUsage,
  ServerMemoryUsage,
  ServerUptime,
  ServerComputerInfo,
} from './server-computer';
import {
  VisualcronClientsList,
  VisualcronClientsCount,
  VisualcronVersion,
  VisualcronServerEvents,
  VisualcronRunningJobs,
  VisualcronNextRunJob,
  VisualcronJobRuns,
  VisualcronJobsRunning,
  VisualcronJobCount,
  VisualcronJobSuccessRatio,
  VisualcronNextExecution,
  VisualcronMFTServers,
  VisualcronMFTUsers,
  VisualcronServerHealth,
  VisualcronServerHealthChart,
  VisualcronServerHealthLog,
  VisualcronROIAmount,
  VisualcronROITime,
  VisualcronROIChartAmount,
  VisualcronROIChartTime,
  VisualcronCPUUsage,
  VisualcronMemoryUsage,
  VisualcronUptime,
  VisualcronDatabase,
  VisualcronMessages,
  VisualcronData,
  VisualcronRoles,
  VisualcronLicense,
} from './visualcron-server';
import { ICard } from '../../../store/workspace-reducer';
import { CardType } from '../../../workspace/card-type';

interface IProps {
  card: ICard;
  updateTitle: (title: string) => void;
}

export const GetComponent: FC<IProps> = ({ card, updateTitle }): ReactElement => {
  const newComponent = components.get(card.type);
  return newComponent ? newComponent(card, updateTitle) : <></>;
};

const components: Map<CardType, (card: ICard, updateTitle: (title: string) => void) => ReactElement> = new Map([
  [CardType.ServerOSInfo, (card) => <ServerOSInfo card={card} />],
  [CardType.ServerNetworkInfo, (card) => <ServerNetworkInfo card={card} />],
  [CardType.ServerCPUUsage, (card) => <ServerCPUUsage card={card} />],
  [CardType.ServerMemoryUsage, (card) => <ServerMemoryUsage card={card} />],
  [CardType.ServerUptime, (card) => <ServerUptime card={card} />],
  [CardType.ServerComputerInfo, (card) => <ServerComputerInfo card={card} />],
  [CardType.VisualcronClientsList, (card) => <VisualcronClientsList card={card} />],
  [CardType.VisualcronClientsCount, (card) => <VisualcronClientsCount card={card} />],
  [CardType.VisualcronVersion, (card) => <VisualcronVersion card={card} />],
  [CardType.VisualcronServerEvents, (card) => <VisualcronServerEvents card={card} />],
  [CardType.VisualcronRunningJobs, (card) => <VisualcronRunningJobs card={card} />],
  [
    CardType.VisualcronNextRunJob,
    (card, updateTitle) => <VisualcronNextRunJob card={card} updateTitle={updateTitle} />,
  ],
  [CardType.VisualcronJobRuns, (card) => <VisualcronJobRuns card={card} />],
  [CardType.VisualcronJobsRunning, (card) => <VisualcronJobsRunning card={card} />],
  [CardType.VisualcronJobCount, (card) => <VisualcronJobCount card={card} />],
  [CardType.VisualcronJobSuccessRatio, (card) => <VisualcronJobSuccessRatio card={card} />],
  [CardType.VisualcronNextExecution, (card) => <VisualcronNextExecution card={card} />],
  [CardType.VisualcronMFTServers, (card) => <VisualcronMFTServers card={card} />],
  [CardType.VisualcronMFTUsers, (card) => <VisualcronMFTUsers card={card} />],
  [CardType.VisualcronServerHealth, (card) => <VisualcronServerHealth card={card} />],
  [CardType.VisualcronServerHealthChart, (card) => <VisualcronServerHealthChart card={card} />],
  [CardType.VisualcronServerHealthLog, (card) => <VisualcronServerHealthLog card={card} />],
  [CardType.VisualcronROIAmount, (card) => <VisualcronROIAmount card={card} />],
  [CardType.VisualcronROITime, (card) => <VisualcronROITime card={card} />],
  [CardType.VisualcronROIChartAmount, (card) => <VisualcronROIChartAmount card={card} />],
  [CardType.VisualcronROIChartTime, (card) => <VisualcronROIChartTime card={card} />],
  [CardType.VisualcronCPUUsage, (card) => <VisualcronCPUUsage card={card} />],
  [CardType.VisualcronMemoryUsage, (card) => <VisualcronMemoryUsage card={card} />],
  [CardType.VisualcronUptime, (card) => <VisualcronUptime card={card} />],
  [CardType.VisualcronDatabase, (card) => <VisualcronDatabase card={card} />],
  [CardType.VisualcronMessages, (card) => <VisualcronMessages card={card} />],
  [CardType.VisualcronData, (card) => <VisualcronData card={card} />],
  [CardType.VisualcronRoles, (card) => <VisualcronRoles card={card} />],
  [CardType.VisualcronLicense, (card) => <VisualcronLicense card={card} />],
]);
