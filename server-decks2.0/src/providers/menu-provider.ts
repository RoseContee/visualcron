import IconServerComputer from '../assets/icons/server-computer.png';
import IconVisualcronServer from '../assets/icons/visualcron-server.png';
import { CardType } from '../workspace/card-type';

export interface IMenu {
  icon?: string;
  title: string;
  cardTitle?: string;
  type?: CardType;
  items?: IMenu[];
}

export class MenuProvider {
  private static readonly data: IMenu = {
    title: '',
    items: [
      {
        icon: IconServerComputer,
        title: 'Server Computer',
        items: [
          {
            title: 'Operating system',
            items: [
              {
                title: 'Operating system info',
                cardTitle: 'Operating system info',
                type: CardType.ServerOSInfo,
              },
            ],
          },
          {
            title: 'Network',
            items: [
              {
                title: 'Network info',
                type: CardType.ServerNetworkInfo,
              },
            ],
          },
          {
            title: 'CPU usage',
            cardTitle: 'Operating system CPU usage',
            type: CardType.ServerCPUUsage,
          },
          {
            title: 'Memory usage',
            cardTitle: 'Computer memory usage',
            type: CardType.ServerMemoryUsage,
          },
          {
            title: 'Uptime',
            cardTitle: 'Operating system uptime',
            type: CardType.ServerUptime,
          },
          {
            title: 'Computer info',
            type: CardType.ServerComputerInfo,
          },
        ],
      },
      {
        icon: IconVisualcronServer,
        title: 'Visualcron Server',
        items: [
          {
            title: 'Clients',
            items: [
              {
                title: 'Clients connections list',
                cardTitle: 'Client connections',
                type: CardType.VisualcronClientsList,
              },
              {
                title: 'Clients connections count',
                cardTitle: 'Client connections',
                type: CardType.VisualcronClientsCount,
              },
            ],
          },
          {
            title: 'Version',
            items: [
              {
                title: 'Current version',
                cardTitle: 'Server version',
                type: CardType.VisualcronVersion,
              },
            ],
          },
          {
            title: 'Events',
            items: [
              {
                title: 'Server event',
                type: CardType.VisualcronServerEvents,
              },
            ],
          },
          {
            title: 'Jobs',
            items: [
              {
                title: 'Running jobs',
                type: CardType.VisualcronRunningJobs,
              },
              {
                title: 'Next run of job',
                type: CardType.VisualcronNextRunJob,
              },
              {
                title: 'Job runs',
                type: CardType.VisualcronJobRuns,
              },
              {
                title: 'Jobs runing',
                type: CardType.VisualcronJobsRunning,
              },
              {
                title: 'Job count',
                type: CardType.VisualcronJobCount,
              },
              {
                title: 'Job success ratio',
                type: CardType.VisualcronJobSuccessRatio,
              },
              {
                title: 'Next execution',
                type: CardType.VisualcronNextExecution,
              },
            ],
          },
          {
            title: 'MFT',
            items: [
              {
                title: 'Number of MFT servers',
                type: CardType.VisualcronMFTServers,
              },
              {
                title: 'Number of connected users',
                type: CardType.VisualcronMFTUsers,
              },
            ],
          },
          {
            title: 'Health',
            items: [
              {
                title: 'Server health',
                type: CardType.VisualcronServerHealth,
              },
              {
                title: 'Server health chart',
                type: CardType.VisualcronServerHealthChart,
              },
              {
                title: 'Server health log history',
                type: CardType.VisualcronServerHealthLog,
              },
            ],
          },
          {
            title: 'ROI',
            items: [
              {
                title: 'Total amount',
                cardTitle: 'ROI Total amount',
                type: CardType.VisualcronROIAmount,
              },
              {
                title: 'Total time',
                cardTitle: 'ROI Total time',
                type: CardType.VisualcronROITime,
              },
              {
                title: 'Chart',
                items: [
                  {
                    title: 'Amount',
                    cardTitle: 'ROI Amount chart',
                    type: CardType.VisualcronROIChartAmount,
                  },
                  {
                    title: 'Time',
                    cardTitle: 'ROI Time chart',
                    type: CardType.VisualcronROIChartTime,
                  },
                ],
              },
            ],
          },
          {
            title: 'CPU usage',
            cardTitle: 'Visualcron CPU usage',
            type: CardType.VisualcronCPUUsage,
          },
          {
            title: 'Memory usage',
            cardTitle: 'Visualcron memory usage',
            type: CardType.VisualcronMemoryUsage,
          },
          {
            title: 'Uptime',
            cardTitle: 'Visualcron uptime',
            type: CardType.VisualcronUptime,
          },
          {
            title: 'Database statistics',
            type: CardType.VisualcronDatabase,
          },
          {
            title: 'Messages sent/received',
            type: CardType.VisualcronMessages,
          },
          {
            title: 'Data sent/received',
            type: CardType.VisualcronData,
          },
          {
            title: 'Roles',
            type: CardType.VisualcronRoles,
          },
          {
            title: 'Server license',
            type: CardType.VisualcronLicense,
          },
        ],
      },
    ],
  };

  public static GetMenu() {
    return this.data;
  }

  public static GetCardTitle(type: CardType): string {
    return this.GetTitle(this.data, type);
  }

  private static GetTitle(menu: IMenu, type: CardType): string {
    if (menu.type === type) return menu.cardTitle ?? menu.title;
    if (menu.items) {
      for (const item of menu.items) {
        const title = this.GetTitle(item, type);
        if (title) return title;
      }
    }
    return '';
  }
}
