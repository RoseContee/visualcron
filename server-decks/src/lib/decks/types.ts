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

const DeckClasses = {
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

const newDeck = (type: IDeckType): IDeck => {
    store.dispatch({
        type: 'decks/increaseIndex'
    })
    const index = store.getState().decks.index,
        control = new DeckClasses[type](index)
    return control
}

type IDeckType = 'ServerOSInfo' | 'ServerNetworkInfo' | 'ServerCPUUsage'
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
type IDeckData = IServerOSInfoData | IServerNetworkInfoData | IServerCPUUsageData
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

type IDeckSettings = IVisualcronNextRunJobSettings | IVisualcronJobRunsSettings
        | IVisualcronJobSuccessRatioSettings | IVisualcronROIAmountSettings
        | IVisualcronROITimeSettings | IVisualcronROIChartAmountSettings
        | IVisualcronROIChartTimeSettings

interface IViewProps {
    deck: Base,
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
    type?: IDeckType,
    items?: Array<IMenuItem>
}

export { DeckClasses, newDeck }
export { type IDeckType, type IDeckData, type IDeckSettings }
export { type IViewProps }
export { type IDeck, type IDecks, type ICard, type ICards }
export { type IMenuItem }