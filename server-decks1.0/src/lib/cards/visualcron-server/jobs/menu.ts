import { IMenuItem } from '../../index'

const Menu: IMenuItem = {
    title: 'Jobs',
    items: [
        {
            title: 'Running jobs',
            type: 'VisualcronRunningJobs'
        },
        {
            title: 'Next run of job',
            type: 'VisualcronNextRunJob'
        },
        {
            title: 'Job runs',
            type: 'VisualcronJobRuns'
        },
        {
            title: 'Jobs runing',
            type: 'VisualcronJobsRunning'
        },
        {
            title: 'Job count',
            type: 'VisualcronJobCount'
        },
        {
            title: 'Job success ratio',
            type: 'VisualcronJobSuccessRatio'
        },
        {
            title: 'Next execution',
            type: 'VisualcronNextExecution'
        }
    ]
}
export default Menu