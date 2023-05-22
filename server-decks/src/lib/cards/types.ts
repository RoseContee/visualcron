import Base from './base'
import {
    ServerOSInfo, ServerNetworkInfo, ServerCPUUsage, ServerMemoryUsage,
    ServerUptime, ServerComputerInfo,
    IServerOSInfoData, IServerNetworkInfoData, IServerCPUUsageData,
    IServerMemoryUsageData, IServerUptimeData, IServerComputerInfoData
} from './server-computer'
import {
    VisualcronClientsList, VisualcronClientsCount, VisualcronVersion,
    VisualcronServerEvents, VisualcronRunningJobs, VisualcronNextRunJob,
    VisualcronJobRuns, VisualcronJobsRunning, VisualcronJobCount,
    VisualcronJobSuccessRatio, VisualcronNextExecution, VisualcronMFTServers,
    VisualcronMFTUsers, VisualcronServerHealth, VisualcronServerHealthChart,
    VisualcronServerHealthLog, VisualcronROIAmount, VisualcronROITime,
    VisualcronROIChartAmount, VisualcronROIChartTime, VisualcronCPUUsage,
    VisualcronMemoryUsage, VisualcronUptime, VisualcronDatabase,
    VisualcronMessages, VisualcronData, VisualcronRoles, VisualcronLicense,
    IVisualcronClientsListData, IVisualcronClientsCountData,
    IVisualcronVersionData, IVisualcronServerEventsData,
    IVisualcronRunningJobsData, IVisualcronNextRunJobData, IVisualcronJobRunsData,
    IVisualcronJobsRunningData, IVisualcronJobCountData,
    IVisualcronJobSuccessRatioData, IVisualcronNextExecutionData,
    IVisualcronMFTServersData, IVisualcronMFTUsersData,
    IVisualcronServerHealthData, IVisualcronServerHealthChartData,
    IVisualcronServerHealthLogData, IVisualcronROIAmountData,
    IVisualcronROITimeData, IVisualcronROIChartAmountData,
    IVisualcronROIChartTimeData, IVisualcronCPUUsageData,
    IVisualcronMemoryUsageData, IVisualcronUptimeData,
    IVisualcronDatabaseData, IVisualcronMessagesData, IVisualcronDataData,
    IVisualcronRolesData, IVisualcronLicenseData
} from './visualcron-server'
import {
    IVisualcronNextRunJobSettings, IVisualcronJobRunsSettings,
    IVisualcronJobSuccessRatioSettings, IVisualcronROIAmountSettings,
    IVisualcronROITimeSettings, IVisualcronROIChartAmountSettings,
    IVisualcronROIChartTimeSettings
} from './visualcron-server'
import store from '../../store'

const CardClasses = {
    ServerOSInfo, ServerNetworkInfo, ServerCPUUsage, ServerMemoryUsage,
        ServerUptime, ServerComputerInfo,
    VisualcronClientsList, VisualcronClientsCount, VisualcronVersion,
        VisualcronServerEvents, VisualcronRunningJobs, VisualcronNextRunJob,
        VisualcronJobRuns, VisualcronJobsRunning, VisualcronJobCount,
        VisualcronJobSuccessRatio, VisualcronNextExecution, VisualcronMFTServers,
        VisualcronMFTUsers, VisualcronServerHealth, VisualcronServerHealthChart,
        VisualcronServerHealthLog, VisualcronROIAmount, VisualcronROITime,
        VisualcronROIChartAmount, VisualcronROIChartTime, VisualcronCPUUsage,
        VisualcronMemoryUsage, VisualcronUptime, VisualcronDatabase,
        VisualcronMessages, VisualcronData, VisualcronRoles, VisualcronLicense
}

const newCard = (type: ICardType): IDeck => {
    store.dispatch({
        type: 'decks/increaseIndex'
    })
    const index = store.getState().cards.index,
        control = new CardClasses[type](index)
    return control
}

type ICardType = 'ServerOSInfo' | 'ServerNetworkInfo' | 'ServerCPUUsage'
        | 'ServerMemoryUsage' | 'ServerUptime' | 'ServerComputerInfo'
    | 'VisualcronClientsList' | 'VisualcronClientsCount' | 'VisualcronVersion'
        | 'VisualcronServerEvents' | 'VisualcronRunningJobs'
        | 'VisualcronNextRunJob' | 'VisualcronJobRuns' | 'VisualcronJobsRunning'
        | 'VisualcronJobCount' | 'VisualcronJobSuccessRatio'
        | 'VisualcronNextExecution' | 'VisualcronMFTServers' | 'VisualcronMFTUsers'
        | 'VisualcronServerHealth' | 'VisualcronServerHealthChart'
        | 'VisualcronServerHealthLog' | 'VisualcronROIAmount'
        | 'VisualcronROITime' | 'VisualcronROIChartAmount'
        | 'VisualcronROIChartTime' | 'VisualcronCPUUsage'
        | 'VisualcronMemoryUsage' | 'VisualcronUptime' | 'VisualcronDatabase'
        | 'VisualcronMessages' | 'VisualcronData' | 'VisualcronRoles'
        | 'VisualcronLicense'
type ICardData = IServerOSInfoData | IServerNetworkInfoData | IServerCPUUsageData
        | IServerMemoryUsageData | IServerUptimeData | IServerComputerInfoData
    | IVisualcronClientsListData | IVisualcronClientsCountData
        | IVisualcronVersionData | IVisualcronServerEventsData
        | IVisualcronRunningJobsData | IVisualcronNextRunJobData
        | IVisualcronJobRunsData | IVisualcronJobsRunningData
        | IVisualcronJobCountData | IVisualcronJobSuccessRatioData
        | IVisualcronNextExecutionData | IVisualcronMFTServersData
        | IVisualcronMFTUsersData | IVisualcronServerHealthData
        | IVisualcronServerHealthChartData | IVisualcronServerHealthLogData
        | IVisualcronROIAmountData | IVisualcronROITimeData
        | IVisualcronROIChartAmountData | IVisualcronROIChartTimeData
        | IVisualcronCPUUsageData | IVisualcronMemoryUsageData
        | IVisualcronUptimeData | IVisualcronDatabaseData
        | IVisualcronMessagesData | IVisualcronDataData | IVisualcronRolesData
        | IVisualcronLicenseData

type ICardSettings = IVisualcronNextRunJobSettings | IVisualcronJobRunsSettings
        | IVisualcronJobSuccessRatioSettings | IVisualcronROIAmountSettings
        | IVisualcronROITimeSettings | IVisualcronROIChartAmountSettings
        | IVisualcronROIChartTimeSettings

interface IViewProps {
    card: Base,
    onTitleUpdate?: Function
}

type IDeck = Base
type IDecks = Array<IDeck>
interface ICard {
    pinned: IDecks,
    unpinned: IDecks
}
type ICards = Array<ICard>

interface IMenuItem {
    icon?: string,
    title: string,
    type?: ICardType,
    items?: Array<IMenuItem>
}

export { CardClasses, newCard }
export { type ICardType, type ICardData, type ICardSettings }
export { type IViewProps }
export { type IDeck, type IDecks, type ICard, type ICards }
export { type IMenuItem }