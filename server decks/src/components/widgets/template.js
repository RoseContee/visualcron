import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear, faThumbTack, faXmark } from '@fortawesome/free-solid-svg-icons'
import ServerOSInfo from './server computer/operating system/operating-system-info'
import ServerNetworkInfo from './server computer/network/network-info'
import ServerCPUUsage from './server computer/cpu-usage'
import ServerMemoryUsage from './server computer/memory-usage'
import ServerUptime from './server computer/uptime'
import ServerComputerInfo from './server computer/computer-info'
import VisualCronClientsList from './visualcron server/clients/clients-connections-list'
import VisualCronClientsCount from './visualcron server/clients/clients-connections-count'
import VisualCronVersion from './visualcron server/version/current-version'
import VisualCronServerEvents from './visualcron server/events/server-events'
import VisualCronRunningJobs from './visualcron server/jobs/running-jobs'
import VisualCronNextRunJob from './visualcron server/jobs/next-run-of-job'
import VisualCronJobRuns from './visualcron server/jobs/job-runs'
import VisualCronJobsRunning from './visualcron server/jobs/jobs-running'
import VisualCronJobCount from './visualcron server/jobs/job-count'
import VisualCronJobSuccessRatio from './visualcron server/jobs/job-success-ratio'
import VisualCronNextExecution from './visualcron server/jobs/next-execution'
import VisualCronMFTServers from './visualcron server/mft/number-of-mft-servers'
import VisualCronMFTUsers from './visualcron server/mft/number-of-connected-users'
import VisualCronServerHealth from './visualcron server/health/server-health'
import VisualCronServerHealthChart from './visualcron server/health/server-health-chart'
import VisualCronServerHealthLog from './visualcron server/health/server-health-log-history'
import VisualCronROIAmount from './visualcron server/roi/total-amount'
import VisualCronROITime from './visualcron server/roi/total-time'
import VisualCronROIChartAmount from './visualcron server/roi/chart/amount'
import VisualCronROIChartTime from './visualcron server/roi/chart/time'
import VisualCronCPUUsage from './visualcron server/cpu-usage'
import VisualCronMemoryUsage from './visualcron server/memory-usage'
import VisualCronUptime from './visualcron server/uptime'
import VisualCronDatabase from './visualcron server/database-statistics'
import VisualCronMessages from './visualcron server/message-sent-received'
import VisualCronData from './visualcron server/data-sent-received'
import VisualCronRoles from './visualcron server/roles'
import VisualCronLicense from './visualcron server/server-license'


const components = {
    ServerOSInfo, ServerNetworkInfo, ServerCPUUsage, ServerMemoryUsage, ServerUptime, ServerComputerInfo,
    VisualCronClientsList, VisualCronClientsCount, VisualCronVersion, VisualCronServerEvents,
    VisualCronRunningJobs, VisualCronNextRunJob, VisualCronJobRuns, VisualCronJobsRunning, VisualCronJobCount, VisualCronJobSuccessRatio, VisualCronNextExecution,
    VisualCronMFTServers, VisualCronMFTUsers, VisualCronServerHealth, VisualCronServerHealthChart, VisualCronServerHealthLog,
    VisualCronROIAmount, VisualCronROITime, VisualCronROIChartAmount, VisualCronROIChartTime,
    VisualCronCPUUsage, VisualCronMemoryUsage, VisualCronUptime, VisualCronDatabase, VisualCronMessages, VisualCronData, VisualCronRoles, VisualCronLicense
}

export default ({ widget, className, pinned, onPin, onClose }) => {
    const type = widget.constructor.name,
        Widget = components[type]

    const [title, SetTitle] = useState(widget.title),
        [openSetting, SetOpenSetting] = useState(false)

    return (
        <div className="widget">
            <div className={`widget-title ${className || ''}`}>
                { title }
                <div className="widget-controls">
                    {
                        widget.setting &&
                        <span className={`control ${openSetting ? 'active' : ''}`}
                            onClick={() => SetOpenSetting(!openSetting)}
                        >
                            <FontAwesomeIcon icon={faGear} transform={!openSetting ? {} : { rotate: 30 }} />
                        </span>
                    }
                    <span className="control" onClick={onPin}>
                        <FontAwesomeIcon icon={faThumbTack} transform={pinned ? {} : { rotate: 45 }} />
                    </span>
                    <span className="control close" onClick={onClose}>
                        <FontAwesomeIcon icon={faXmark} />
                    </span>
                </div>
            </div>
            <div className="widget-content" style={widget.height ? {height: widget.height} : {}}>
                <Widget openSetting={openSetting} SetTitle={title => SetTitle(title)} />
            </div>
        </div>
    )
}