import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear } from '@fortawesome/free-solid-svg-icons'
import Chart from 'react-apexcharts'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobSuccessRatio, IVisualcronJobSuccessRatioData,
    IVisualcronJobSuccessRatioField, IVisualcronJobSuccessRatioDataItem
} from '../../../../../lib/decks'
import { RatioChartOption } from '../../../../../lib/chart-options'


const JobSuccessRatio: FC<IViewProps> = (
    { deck }: IViewProps
): ReactElement => {
    const _deck = deck as VisualcronJobSuccessRatio,
        [data, setData] = useState(_deck.data),
        [job, setJob] = useState<IVisualcronJobSuccessRatioDataItem | undefined>(_deck.data[0]),
        [jobOptions, setJobOptions] = useState<Array<string>>([]),
        [selectedJob, setSelectedJob] = useState<string | null>(null),
        intervalOptions: Array<IVisualcronJobSuccessRatioField> = ['today', 'week', 'month', 'year', 'all'],
        [interval, _setInterval] = useState<IVisualcronJobSuccessRatioField>('today')

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            const data = store.getState().decks.VisualcronJobSuccessRatio as IVisualcronJobSuccessRatioData
            setData(data)
            setJobOptions(data.map(option => option.job))
            setJob(job => {
                if (!job || !data.find(el => el.job === job?.job)) {
                    job = data[0]
                    setSelectedJob(job?.job)
                }
                return job
            })
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onJobChange = (value: string) => {
        setJob(data.find(el => el.job === value))
    }

    const onIntervalChange = (value: string) => {
        _setInterval(value as IVisualcronJobSuccessRatioField)
    }

    return (
        <div className="p-1">
            <div id={`deck-setting-${deck.index}`} className="collapse pb-1">
                <div className="input-group w-50 mb-1">
                    <div className="input-group-text me-1">
                        Selected job:
                    </div>
                    <Select className="form-control border-0 p-0"
                        options={jobOptions}
                        value={selectedJob}
                        onChange={(value: string) => onJobChange(value)}
                    />
                </div>
                <div className="input-group w-50">
                    <div className="input-group-text me-1">
                        Interval:
                    </div>
                    <Select className="form-control border-0 p-0"
                        options={intervalOptions}
                        value={interval}
                        onChange={(value: string) => onIntervalChange(value)}
                    />
                </div>
            </div>
            <div className="main-area">
                {
                    job ?
                    <div className="d-flex align-items-center">
                        <div className="me-2">
                            <h6 className="fw-light">
                                <span className="me-2">{ job[interval].success } / { job[interval].total } successful.</span>
                                { job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0 }%
                            </h6>
                            <h6 className="fw-light mb-0">
                                <span className="me-2">{ job[interval].total - job[interval].success } / { job[interval].total } failed.</span>
                                { job[interval].total ? 100 - (job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0) : 0 }%
                            </h6>
                        </div>
                        <Chart type="pie" width={200}
                            options={RatioChartOption}
                            series={[
                                job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0,
                                job[interval].total ? 100 - (job[interval].total ? Math.floor(job[interval].success / job[interval].total * 100) : 0) : 0
                            ]}
                        />
                    </div>
                    :
                    <p className="text-center py-3 m-0">
                        Please select job in settings <FontAwesomeIcon icon={faGear} />
                    </p>
                }
            </div>
        </div>
    )
}
export default JobSuccessRatio