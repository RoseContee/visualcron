export const ServerComputerMenu = [{
    title: 'Operating system',
    submenu: [{
        title: 'Operating system info',
        type: 'ServerOSInfo',
    }]
}, {
    title: 'Network',
    submenu: [{
        title: 'Network info',
        type: 'ServerNetworkInfo',
    }]
}, {
    title: 'CPU usage',
    type: 'ServerCPUUsage',
}, {
    title: 'Memory usage',
    type: 'ServerMemoryUsage',
}, {
    title: 'Uptime',
    type: 'ServerUptime',
}, {
    title: 'Computer info',
    type: 'ServerComputerInfo',
}]

export const VisualCronServerMenu = [{
    title: 'Clients',
    submenu: [{
        title: 'Clients connections list',
        type: 'VisualCronClientsList',
    }, {
        title: 'Clients connections count',
        type: 'VisualCronClientsCount',
    }]
}, {
    title: 'Version',
    submenu: [{
        title: 'Current version',
        type: 'VisualCronVersion',
    }]
}, {
    title: 'Events',
    submenu: [{
        title: 'Server event',
        type: 'VisualCronServerEvents',
    }]
}, {
    title: 'Jobs',
    submenu: [{
        title: 'Running jobs',
        type: 'VisualCronRunningJobs',
    }, {
        title: 'Next run of job',
        type: 'VisualCronNextRunJob',
    }, {
        title: 'Job runs',
        type: 'VisualCronJobRuns',
    }, {
        title: 'Jobs runing',
        type: 'VisualCronJobsRunning',
    }, {
        title: 'Job count',
        type: 'VisualCronJobCount',
    }, {
        title: 'Job success ratio',
        type: 'VisualCronJobSuccessRatio',
    }, {
        title: 'Next execution',
        type: 'VisualCronNextExecution',
    }]
}, {
    title: 'MFT',
    submenu: [{
        title: 'Number of MFT servers',
        type: 'VisualCronMFTServers',
    }, {
        title: 'Number of connected users',
        type: 'VisualCronMFTUsers',
    }]
}, {
    title: 'Health',
    submenu: [{
        title: 'Server health',
        type: 'VisualCronServerHealth',
    }, {
        title: 'Server health chart',
        type: 'VisualCronServerHealthChart',
    }, {
        title: 'Server health log history',
        type: 'VisualCronServerHealthLog',
    }]
}, {
    title: 'ROI',
    submenu: [{
        title: 'Total amount',
        type: 'VisualCronROIAmount',
    }, {
        title: 'Total time',
        type: 'VisualCronROITime',
    }, {
        title: 'Chart',
        submenu: [{
            title: 'Amount',
            type: 'VisualCronROIChartAmount',
        }, {
            title: 'Time',
            type: 'VisualCronROIChartTime',
        }]
    }]
}, {
    title: 'CPU usage',
    type: 'VisualCronCPUUsage',
}, {
    title: 'Memory usage',
    type: 'VisualCronMemoryUsage',
}, {
    title: 'Uptime',
    type: 'VisualCronUptime',
}, {
    title: 'Database statistics',
    type: 'VisualCronDatabase',
}, {
    title: 'Messages sent/received',
    type: 'VisualCronMessages',
}, {
    title: 'Data sent/received',
    type: 'VisualCronData',
}, {
    title: 'Roles',
    type: 'VisualCronRoles',
}, {
    title: 'Server license',
    type: 'VisualCronLicense',
}]