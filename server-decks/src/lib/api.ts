import store from '../store'
import {
    IServerOSInfoData, IServerNetworkInfoData, IServerCPUUsageData,
    IServerMemoryUsageData, IServerUptimeData, IServerComputerInfoData,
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
} from './cards'
import { ITheme } from './utils'


window['setTheme'] = (theme: ITheme) => {
    store.dispatch({
        type: 'settings/setTheme',
        payload: theme
    })
}

window['updateServerOSInfo'] = (data: IServerOSInfoData) => {
    data = {
        os: 'Microsoft Windows 10 Enterprise 64-bit',
        installed_at: '9/16/2021',
    }
    store.dispatch({
        type: 'cards/UpdateServerOSInfo',
        payload: data
    })
}

window['updateServerNetworkInfo'] = (data: IServerNetworkInfoData) => {
    data = {
        address: 'localhost (192.168.1.30)',
        domain: 'WORKGROUP',
    }
    store.dispatch({
        type: 'cards/UpdateServerNetworkInfo',
        payload: data
    })
}

window['updateServerCPUUsage'] = (data: IServerCPUUsageData) => {
    data = 30.33
    store.dispatch({
        type: 'cards/UpdateServerCPUUsage',
        payload: data
    })
}

window['updateServerMemoryUsage'] = (data: IServerMemoryUsageData) => {
    data = {
        used: 6.00,
        total: 11.89
    }
    store.dispatch({
        type: 'cards/UpdateServerMemoryUsage',
        payload: data
    })
}

window['updateServerUptime'] = (data: IServerUptimeData) => {
    data = '03:58:00:0'
    store.dispatch({
        type: 'cards/UpdateServerUptime',
        payload: data
    })
}

window['updateServerComputerInfo'] = (data: IServerComputerInfoData) => {
    data = {
        processor: 'Intel(R) Core(TM) i5-3470 CPU @ 3.20GHz 2.7GHz',
        ram: '12.00 GB'
    }
    store.dispatch({
        type: 'cards/UpdateServerComputerInfo',
        payload: data
    })
}

window['updateVisualcronClientsList'] = (data: IVisualcronClientsListData) => {
    data = [{
        type: 'VCClient',
        userName: 'admin',
        windowsUser: 'MyCom',
        sid: '2',
        date: '12/24/2022 10:35:26AM',
        address: '192.168.1.30',
    }, {
        type: 'TrayClient',
        userName: 'VCTray Client',
        windowsUser: 'MyCom',
        sid: '2',
        date: '12/24/2022 10:35:26AM',
        address: '192.168.1.30',
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronClientsList',
        payload: data
    })
}

window['updateVisualcronClientsCount'] = (data: IVisualcronClientsCountData) => {
    data = {
        clients: 2,
        users: 1,
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronClientsCount',
        payload: data
    })
}

window['updateVisualcronVersion'] = (data: IVisualcronVersionData) => {
    data = {
        version: '9.9.12',
        date: '2022-11-02',
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronVersion',
        payload: data
    })
}

window['updateVisualcronServerEvents'] = (data: IVisualcronServerEventsData) => {
    data = [{
        date: '12/24/2022 10:30AM',
        server: 'localhost',
        type: 'User Logon',
        message: "User 'Visualcron Default Admin' logged in successfully through Windows Client from DESKTOP-PV06J73",
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronServerEvents',
        payload: data
    })
}

window['updateVisualcronRunningJobs'] = (data: IVisualcronRunningJobsData) => {
    data = {
        running: 0,
        total: 728,
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronRunningJobs',
        payload: data
    })
}

window['updateVisualcronNextRunJob'] = (data: IVisualcronNextRunJobData) => {
    data = [{
        job: 'Backup settings',
        nextRun: 'Server off',
    }, {
        job: 'Delete old log files',
        nextRun: 'Server off',
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronNextRunJob',
        payload: data
    })
}

window['updateVisualcronJobRuns'] = (data: IVisualcronJobRunsData) => {
    data = [{
        job: 'Backup settings',
        today: 0,
        lastWeek: 0,
        lastMonth: 0,
    }, {
        job: 'Delete old log files',
        today: 0,
        lastWeek: 0,
        lastMonth: 0,
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronJobRuns',
        payload: data
    })
}

window['updateVisualcronJobsRunning'] = (data: IVisualcronJobsRunningData) => {
    data = {
        running: 0,
        total: 0,
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronJobsRunning',
        payload: data
    })
}

window['updateVisualcronJobCount'] = (data: IVisualcronJobCountData) => {
    data = 0
    store.dispatch({
        type: 'cards/UpdateVisualcronJobCount',
        payload: data
    })
}

window['updateVisualcronJobSuccessRatio'] = (data: IVisualcronJobSuccessRatioData) => {
    data = [{
        job: 'Backup settings',
        today: {success: 0, total: 0},
        week: {success: 1, total: 2},
        month: {success: 1, total: 1},
        year: {success: 1, total: 1},
        all: {success: 1, total: 1},
    }, {
        job: 'Delete old log files',
        today: {success: 0, total: 0},
        week: {success: 0, total: 0},
        month: {success: 0, total: 0},
        year: {success: 0, total: 0},
        all: {success: 0, total: 0},
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronJobSuccessRatio',
        payload: data
    })
}

window['updateVisualcronNextExecution'] = (data: IVisualcronNextExecutionData) => {
    data = [{
        name: 'Backup settings',
        nextExecution: 'Server off',
    }, {
        name: 'Delete old log files',
        nextExecution: 'Server off',
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronNextExecution',
        payload: data
    })
}

window['updateVisualcronMFTServers'] = (data: IVisualcronMFTServersData) => {
    data = [{
        server: 'localhost',
        ports: '',
        type: '',
        state: '',
        connections: '',
        status: '',
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronMFTServers',
        payload: data
    })
}

window['updateVisualcronMFTUsers'] = (data: IVisualcronMFTUsersData) => {
    data = [{
        email: '',
        username: '',
        name: '',
        lastAccess: '',
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronMFTUsers',
        payload: data
    })
}

window['updateVisualcronServerHealth'] = (data: IVisualcronServerHealthData) => {
    data = 5
    store.dispatch({
        type: 'cards/UpdateVisualcronServerHealth',
        payload: data
    })
}

window['updateVisualcronServerHealthChart'] = (data: IVisualcronServerHealthChartData) => {
    data = [{
        x: '02:24:00',
        y: 1
    }, {
        x: '02:24:10',
        y: 5
    }, {
        x: '02:24:20',
        y: 2
    }, {
        x: '02:24:30',
        y: 4
    }, {
        x: '02:24:40',
        y: 3
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronServerHealthChart',
        payload: data
    })
}

window['updateVisualcronServerHealthLog'] = (data: IVisualcronServerHealthLogData) => {
    data = [{
        date: '12/24/2022 10:30:00AM',
        health: 5,
        server: 'DESKTOP-PV06J73',
        reason: 'Default Condition (Root Condition): (10.49 <= 25 AND 10.49 >= 0)'
    }]
    store.dispatch({
        type: 'cards/UpdateVisualcronServerHealthLog',
        payload: data
    })
}

window['updateVisualcronROIAmount'] = (data: IVisualcronROIAmountData) => {
    data = 750
    store.dispatch({
        type: 'cards/UpdateVisualcronROIAmount',
        payload: data
    })
}

window['updateVisualcronROITime'] = (data: IVisualcronROITimeData) => {
    data = 54000000
    store.dispatch({
        type: 'cards/UpdateVisualcronROITime',
        payload: data
    })
}

window['updateVisualcronROIChartAmount'] = (data: IVisualcronROIChartAmountData) => {
    store.dispatch({
        type: 'cards/UpdateVisualcronROIChartAmount',
        payload: data
    })
}

window['updateVisualcronROIChartTime'] = (data: IVisualcronROIChartTimeData) => {
    store.dispatch({
        type: 'cards/UpdateVisualcronROIChartTime',
        payload: data
    })
}

window['updateVisualcronCPUUsage'] = (data: IVisualcronCPUUsageData) => {
    data = 1.12
    store.dispatch({
        type: 'cards/UpdateVisualcronCPUUsage',
        payload: data
    })
}

window['updateVisualcronMemoryUsage'] = (data: IVisualcronMemoryUsageData) => {
    data = {
        used: 6.00,
        total: 11.89
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronMemoryUsage',
        payload: data
    })
}

window['updateVisualcronUptime'] = (data: IVisualcronUptimeData) => {
    data = '03:58:00:0'
    store.dispatch({
        type: 'cards/UpdateVisualcronUptime',
        payload: data
    })
}

window['updateVisualcronDatabase'] = (data: IVisualcronDatabaseData) => {
    data = {
        insert: {
            second: 1,
            minute: 21,
            hour: 1371,
            day: 8638
        },
        select: {
            second: 0,
            minute: 2,
            hour: 23,
            day: 91
        },
        update: {
            second: 0,
            minute: 0,
            hour: 0,
            day: 0
        },
        delete: {
            second: 0,
            minute: 0,
            hour: 0,
            day: 19
        }
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronDatabase',
        payload: data
    })
}

window['updateVisualcronMessages'] = (data: IVisualcronMessagesData) => {
    data = {
        sent: {
            month: 1,
            day: 2,
            hour: 3,
            minute: 4,
            second: 5
        },
        received: {
            month: 1,
            day: 2,
            hour: 3,
            minute: 4,
            second: 5
        }
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronMessages',
        payload: data
    })
}

window['updateVisualcronData'] = (data: IVisualcronDataData) => {
    data = {
        sent: {
            month: 1,
            day: 2,
            hour: 3,
            minute: 4,
            second: 5
        },
        received: {
            month: 1,
            day: 2,
            hour: 3,
            minute: 4,
            second: 5
        }
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronData',
        payload: data
    })
}

window['updateVisualcronRoles'] = (data: IVisualcronRolesData) => {
    data = ['SCHEDULER']
    store.dispatch({
        type: 'cards/UpdateVisualcronRoles',
        payload: data
    })
}

window['updateVisualcronLicense'] = (data: IVisualcronLicenseData) => {
    data = {
        product: 'Site License (Pro) - 1 year subscription',
        status: 'Activated',
        code: '0000-0000-0000-0000',
        expires: '3/2/2025 8:11:25 AM'
    }
    store.dispatch({
        type: 'cards/UpdateVisualcronLicense',
        payload: data
    })
}