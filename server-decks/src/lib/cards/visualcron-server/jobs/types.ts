import Base from '../../base'


interface IVisualcronRunningJobsData {
    running: number,
    total: number
}

class VisualcronRunningJobs extends Base {
    data: IVisualcronRunningJobsData
    constructor(index: number) {
        super(index)
        this.title = 'Running jobs'
        this.data = {
            running: 0,
            total: 0
        }
    }
}


type IVisualcronNextRunJobItem = {
    job: string,
    nextRun: string
}
type IVisualcronNextRunJobData = Array<IVisualcronNextRunJobItem>
interface IVisualcronNextRunJobSettings {
    job: string | undefined
}

class VisualcronNextRunJob extends Base {
    data: IVisualcronNextRunJobData
    settings: IVisualcronNextRunJobSettings
    constructor(index: number) {
        super(index)
        this.title = 'Next run of Job'
        this.data = []
        this.settings = {
            job: undefined
        }
    }
}


type IVisualcronJobRunsItem = {
    job: string,
    today: number,
    lastWeek: number,
    lastMonth: number
}
type IVisualcronJobRunsData = Array<IVisualcronJobRunsItem>
interface IVisualcronJobRunsSettings {
    job: string | undefined
}

class VisualcronJobRuns extends Base {
    data: IVisualcronJobRunsData
    settings: IVisualcronJobRunsSettings
    constructor(index: number) {
        super(index)
        this.title = 'Job runs'
        this.data = []
        this.settings = {
            job: undefined
        }
    }
}


interface IVisualcronJobsRunningData {
    running: number,
    total: number
}

class VisualcronJobsRunning extends Base {
    data: IVisualcronJobsRunningData
    constructor(index: number) {
        super(index)
        this.title = 'Jobs running'
        this.data = {
            running: 0,
            total: 0
        }
    }
}


type IVisualcronJobCountData = number

class VisualcronJobCount extends Base {
    data: IVisualcronJobCountData
    constructor(index: number) {
        super(index)
        this.title = 'Jobs count'
        this.data = 0
    }
}


type IVisualcronJobSuccessRatioField = 'today' | 'week' | 'month' | 'year' | 'all'
type IVisualcronJobSuccessRatioDataItem = {
    job: string,
    today: {success: number, total: number},
    week: {success: number, total: number},
    month: {success: number, total: number},
    year: {success: number, total: number},
    all: {success: number, total: number}
}
type IVisualcronJobSuccessRatioData = Array<IVisualcronJobSuccessRatioDataItem>
interface IVisualcronJobSuccessRatioSettings {
    job: string | undefined,
    intervalOptions: Array<IVisualcronJobSuccessRatioField>,
    interval: IVisualcronJobSuccessRatioField
}

class VisualcronJobSuccessRatio extends Base {
    data: IVisualcronJobSuccessRatioData
    settings: IVisualcronJobSuccessRatioSettings
    constructor(index: number) {
        super(index)
        this.title = 'Job success ratio'
        this.data = []
        this.settings = {
            job: undefined,
            intervalOptions: ['today', 'week', 'month', 'year', 'all'],
            interval: 'today'
        }
    }
}


type IVisualcronNextExecutionData = Array<{
    name: string,
    nextExecution: string
}>

class VisualcronNextExecution extends Base {
    data: IVisualcronNextExecutionData
    constructor(index: number) {
        super(index)
        this.title = 'Next execution'
        this.height = 90
        this.data = []
    }
}


export {
    VisualcronRunningJobs, VisualcronNextRunJob, VisualcronJobRuns,
    VisualcronJobsRunning, VisualcronJobCount, VisualcronJobSuccessRatio,
    VisualcronNextExecution
}
export {
    type IVisualcronRunningJobsData, type IVisualcronNextRunJobData,
    type IVisualcronJobRunsData, type IVisualcronJobsRunningData,
    type IVisualcronJobCountData, type IVisualcronJobSuccessRatioData,
    type IVisualcronNextExecutionData
}
export {
    type IVisualcronNextRunJobSettings, type IVisualcronJobRunsSettings,
    type IVisualcronJobSuccessRatioSettings
}
export {
    type IVisualcronNextRunJobItem, type IVisualcronJobRunsItem,
    type IVisualcronJobSuccessRatioField, type IVisualcronJobSuccessRatioDataItem
}