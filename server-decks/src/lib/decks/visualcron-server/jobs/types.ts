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

class VisualcronNextRunJob extends Base {
    data: IVisualcronNextRunJobData
    constructor(index: number) {
        super(index)
        this.title = 'Next run of Job'
        this.setting = true
        this.data = []
    }
}


type IVisualcronJobRunsItem = {
    job: string,
    today: number,
    lastWeek: number,
    lastMonth: number
}
type IVisualcronJobRunsData = Array<IVisualcronJobRunsItem>

class VisualcronJobRuns extends Base {
    data: IVisualcronJobRunsData
    constructor(index: number) {
        super(index)
        this.title = 'Job runs'
        this.setting = true
        this.data = []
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

class VisualcronJobSuccessRatio extends Base {
    data: IVisualcronJobSuccessRatioData
    constructor(index: number) {
        super(index)
        this.title = 'Job success ratio'
        this.setting = true
        this.data = []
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
    type IVisualcronNextRunJobItem, type IVisualcronJobRunsItem,
    type IVisualcronJobSuccessRatioField, type IVisualcronJobSuccessRatioDataItem
}