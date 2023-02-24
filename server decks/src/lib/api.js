window['updateServerOSInfo'] = data => {
    data = {
        os: 'Microsoft Windows 10 Enterprise 64-bit',
        installed_at: '9/16/2021',
    }
    window['ServerOSInfo'] = data
}
window['updateServerNetworkInfo'] = data => {
    data = {
        address: 'localhost (192.168.1.30)',
        domain: 'WORKGROUP',
    }
    window['ServerNetworkInfo'] = data
}
window['updateServerCPUUsage'] = data => {
    data = 30.33
    window['ServerCPUUsage'] = data
}
window['updateServerMemoryUsage'] = data => {
    data = {
        used: 6.00,
        total: 11.89
    }
    window['ServerMemoryUsage'] = data
}
window['updateServerUptime'] = data => {
    data = '03:58:00:0'
    window['ServerUptime'] = data
}
window['updateServerComputerInfo'] = data => {
    data = {
        processor: 'Intel(R) Core(TM) i5-3470 CPU @ 3.20GHz 2.7GHz',
        ram: '12.00 GB'
    }
    window['ServerComputerInfo'] = data
}

window['updateVisualCronClientsList'] = data => {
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
    window['VisualCronClientsList'] = data
}
window['updateVisualCronClientsCount'] = data => {
    data = {
        clients: 2,
        users: 1,
    }
    window['VisualCronClientsCount'] = data
}
window['updateVisualCronVersion'] = data => {
    data = {
        version: '9.9.12',
        date: '2022-11-02',
    }
    window['VisualCronVersion'] = data
}
window['updateVisualCronServerEvents'] = data => {
    data = [{
        date: '12/24/2022 10:30AM',
        server: 'localhost',
        type: 'User Logon',
        message: "User 'VisualCron Default Admin' logged in successfully through Windows Client from DESKTOP-PV06J73",
    }]
    window['VisualCronServerEvents'] = data
}
window['updateVisualCronRunningJobs'] = data => {
    data = {
        running: 0,
        total: 728,
    }
    window['VisualCronRunningJobs'] = data
}
window['updateVisualCronNextRunJob'] = data => {
    data = [{
            job: 'Backup settings',
            nextRun: 'Server off',
        }, {
            job: 'Delete old log files',
            nextRun: 'Server off',
        }]
    window['VisualCronNextRunJob'] = data
}
window['updateVisualCronJobRuns'] = data => {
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
    window['VisualCronJobRuns'] = data
}
window['updateVisualCronJobsRunning'] = data => {
    data = {
        running: 0,
        total: 0,
    }
    window['VisualCronJobsRunning'] = data
}
window['updateVisualCronJobCount'] = data => {
    data = 0
    window['VisualCronJobCount'] = data
}
window['updateVisualCronJobSuccessRatio'] = data => {
    data = [{
        job: 'Backup settings',
        today: {success: 0, total: 0},
        week: {success: 1, total: 1},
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
    window['VisualCronJobSuccessRatio'] = data
}
window['updateVisualCronNextExecution'] = data => {
    data = [{
        name: 'Backup settings',
        nextExecution: 'Server off',
    }, {
        name: 'Delete old log files',
        nextExecution: 'Server off',
    }]
    window['VisualCronNextExecution'] = data
}
window['updateVisualCronMFTServers'] = data => {
    data = [{
        server: 'localhost',
        ports: '',
        type: '',
        state: '',
        connections: '',
        status: '',
    }]
    window['VisualCronMFTServers'] = data
}
window['updateVisualCronMFTUsers'] = data => {
    data = [{
        email: '',
        username: '',
        name: '',
        lastAccess: '',
    }]
    window['VisualCronMFTUsers'] = data
}
window['updateVisualCronServerHealth'] = data => {
    data = 5
    window['VisualCronServerHealth'] = data
}
window['updateVisualCronServerHealthChart'] = data => {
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
    window['VisualCronServerHealthChart'] = data
}
window['updateVisualCronServerHealthLog'] = data => {
    data = [{
        date: '12/24/2022 10:30:00AM',
        health: 5,
        server: 'DESKTOP-PV06J73',
        reason: 'Default Condition (Root Condition): (10.49 <= 25 AND 10.49 >= 0)'
    }]
    window['VisualCronServerHealthLog'] = data
}
window['updateVisualCronROIAmount'] = data => {
    window['VisualCronROIAmount'] = data
}
window['updateVisualCronROITime'] = data => {
    window['VisualCronROITime'] = data
}
window['updateVisualCronROIChartAmount'] = data => {
    window['VisualCronROIChartAmount'] = data
}
window['updateVisualCronROIChartTime'] = data => {
    window['VisualCronROIChartTime'] = data
}
window['updateVisualCronCPUUsage'] = data => {
    data = 1.12
    window['VisualCronCPUUsage'] = data
}
window['updateVisualCronMemoryUsage'] = data => {
    data = {
        used: 6.00,
        total: 11.89
    }
    window['VisualCronMemoryUsage'] = data
}
window['updateVisualCronUptime'] = data => {
    data = '03:58:00:0'
    window['VisualCronUptime'] = data
}
window['updateVisualCronDatabase'] = data => {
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
    window['VisualCronDatabase'] = data
}
window['updateVisualCronMessages'] = data => {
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
    window['VisualCronMessages'] = data
}
window['updateVisualCronData'] = data => {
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
    window['VisualCronData'] = data
}
window['updateVisualCronRoles'] = data => {
    data = ['SCHEDULER']
    window['VisualCronRoles'] = data
}
window['updateVisualCronLicense'] = data => {
    data = {
        product: 'Site License (Pro) - 1 year subscription',
        status: 'Activated',
        code: '0000-0000-0000-0000',
        expires: '3/2/2025 8:11:25 AM'
    }
    window['VisualCronLicense'] = data
}