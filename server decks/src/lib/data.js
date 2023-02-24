class Base {
    constructor() {
        //this.width = this.height = 0
        //this.arrange = 1
    }
}

export default {
    /* Server Computer */
    ServerOSInfo: class extends Base {
        constructor() {
            super()
            this.title = 'Operating system info'
        }
    },
    ServerNetworkInfo: class extends Base {
        constructor() {
            super()
            this.title = 'Network info'
        }
    },
    ServerCPUUsage: class extends Base {
        constructor() {
            super()
            this.title = 'Operating system CPU usage'
        }
    },
    ServerMemoryUsage: class extends Base {
        constructor() {
            super()
            this.title = 'Computer memory usage'
        }
    },
    ServerUptime: class extends Base {
        constructor() {
            super()
            this.title = 'Operating system uptime'
        }
    },
    ServerComputerInfo: class extends Base {
        constructor() {
            super()
            this.title = 'Computer info'
        }
    },
    /* End Server Computer */

    /* VisualCron Server */
    VisualCronClientsList: class extends Base {
        constructor() {
            super()
            this.title = 'Client connections'
            this.height = 90
        }
    },
    VisualCronClientsCount: class extends Base {
        constructor() {
            super()
            this.title = 'Client connections'
        }
    },
    VisualCronVersion: class extends Base {
        constructor() {
            super()
            this.title = 'Server version'
        }
    },
    VisualCronServerEvents: class extends Base {
        constructor() {
            super()
            this.title = 'Server events'
            this.height = 90
        }
    },
    VisualCronRunningJobs: class extends Base {
        constructor() {
            super()
            this.title = 'Running jobs'
        }
    },
    VisualCronNextRunJob: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'Next run of Job'
        }
    },
    VisualCronJobRuns: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'Job runs'
        }
    },
    VisualCronJobsRunning: class extends Base {
        constructor() {
            super()
            this.title = 'Jobs running'
        }
    },
    VisualCronJobCount: class extends Base {
        constructor() {
            super()
            this.title = 'Jobs count'
        }
    },
    VisualCronJobSuccessRatio: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'Job success ratio'
        }
    },
    VisualCronNextExecution: class extends Base {
        constructor() {
            super()
            this.title = 'Next execution'
            this.height = 90
        }
    },
    VisualCronMFTServers: class extends Base {
        constructor() {
            super()
            this.title = 'Number of MFT Servers'
        }
    },
    VisualCronMFTUsers: class extends Base {
        constructor() {
            super()
            this.title = 'Number of Connnected users'
        }
    },
    VisualCronServerHealth: class extends Base {
        constructor() {
            super()
            this.title = 'Server health'
        }
    },
    VisualCronServerHealthChart: class extends Base {
        constructor() {
            super()
            this.title = 'Server health chart'
        }
    },
    VisualCronServerHealthLog: class extends Base {
        constructor() {
            super()
            this.title = 'Server health log history'
            this.height = 90
        }
    },
    VisualCronROIAmount: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'ROI Total amount'
        }
    },
    VisualCronROITime: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'ROI Total time'
        }
    },
    VisualCronROIChartAmount: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'ROI Amount chart'
        }
    },
    VisualCronROIChartTime: class extends Base {
        constructor() {
            super()
            this.setting = true
            this.title = 'ROI Time chart'
        }
    },
    VisualCronCPUUsage: class extends Base {
        constructor() {
            super()
            this.title = 'VisualCron CPU usage'
        }
    },
    VisualCronMemoryUsage: class extends Base {
        constructor() {
            super()
            this.title = 'VisualCron memory usage'
        }
    },
    VisualCronUptime: class extends Base {
        constructor() {
            super()
            this.title = 'VisualCron uptime'
        }
    },
    VisualCronDatabase: class extends Base {
        constructor() {
            super()
            this.title = 'Database statistics'
        }
    },
    VisualCronMessages: class extends Base {
        constructor() {
            super()
            this.title = 'Message sent/received'
        }
    },
    VisualCronData: class extends Base {
        constructor() {
            super()
            this.title = 'Data sent/received'
        }
    },
    VisualCronRoles: class extends Base {
        constructor() {
            super()
            this.title = 'Roles'
        }
    },
    VisualCronLicense: class extends Base {
        constructor() {
            super()
            this.title = 'Server license'
        }
    }
    /* End VisualCron Server */
}