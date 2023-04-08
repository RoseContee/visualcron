import { IMenuGroup } from '../../index'

const Menu: IMenuGroup = {
    title: 'Jobs',
    items: [
        {
            title: 'Running jobs',
            type: 'VisualCronRunningJobs'
        },
        {
            title: 'Next run of job',
            type: 'VisualCronNextRunJob'
        },
        {
            title: 'Job runs',
            type: 'VisualCronJobRuns'
        },
        {
            title: 'Jobs runing',
            type: 'VisualCronJobsRunning'
        },
        {
            title: 'Job count',
            type: 'VisualCronJobCount'
        },
        {
            title: 'Job success ratio',
            type: 'VisualCronJobSuccessRatio'
        },
        {
            title: 'Next execution',
            type: 'VisualCronNextExecution'
        }
    ]
}
export default Menu