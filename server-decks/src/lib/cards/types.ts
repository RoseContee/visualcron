import Card from './base'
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
    card: Card,
    onTitleUpdate?: Function
}


interface IMenuItem {
    icon?: string,
    title: string,
    type?: ICardType,
    items?: Array<IMenuItem>
}

export { Card, CardClasses }
export { type ICardType, type ICardData, type ICardSettings }
export { type IViewProps }
export { type IMenuItem }