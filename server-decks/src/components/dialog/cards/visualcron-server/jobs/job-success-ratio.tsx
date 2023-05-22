import React, { FC, ReactElement, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear } from '@fortawesome/free-solid-svg-icons'
import Chart from 'react-apexcharts'
import Select from '../../../components/select'
import store from '../../../../../store'
import {
    IViewProps, VisualcronJobSuccessRatio,
    IVisualcronJobSuccessRatioField
} from '../../../../../lib/cards'
import { RatioChartOption } from '../../../../../lib/chart-options'


const JobSuccessRatio: FC<IViewProps> = (
    { card }: IViewProps
): ReactElement => {
    const _card = card as VisualcronJobSuccessRatio,
        [data, setData] = useState(_card.data),
        [job, setJob] = useState(_card.settings.job),
        [selectedJob, setSelectedJob] = useState(_card.data.find(el => el.job === _card.settings.job)),
        [interval, _setInterval] = useState(_card.settings.interval)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            _card.data = store.getState().cards.VisualcronJobSuccessRatio
            resetLayout()
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    const resetLayout = () => {
        setData(_card.data)
        let job = _card.settings.job
        if (!_card.data.find(el => el.job === job)) {
            job = _card.settings.job = _card.data[0]?.job
        }
        setJob(job)
        setSelectedJob(_card.data.find(el => el.job === job))
        _setInterval(_card.settings.interval)
    }

    const onJobChange = (value: string) => {
        _card.settings.job = value
        resetLayout()
    }

    const onIntervalChange = (value: string) => {
        _card.settings.interval = value as IVisualcronJobSuccessRatioField
        resetLayout()
    }

    const successRatio = (total: number, success: number) => {
        return total ? Math.floor(success / total * 100) : 0
    }

    const failedRatio = (total: number, success: number) => {
        return total ? 100 - successRatio(total, success) : 0
    }

    return (
        <div className="p-1">
            <div id={`card-setting-${card.index}`} className="collapse">
                <div className="input-group w-50 mb-1">
                    <div className="input-group-text me-1">
                        Selected job:
                    </div>
                    <Select className="form-control border-0 p-0"
                        options={data.map(option => option.job)}
                        value={job}
                        onChange={(value: string) => onJobChange(value)}
                    />
                </div>
                <div className="input-group w-50">
                    <div className="input-group-text me-1">
                        Interval:
                    </div>
                    <Select className="form-control border-0 p-0"
                        options={_card.settings.intervalOptions}
                        value={interval}
                        onChange={(value: string) => onIntervalChange(value)}
                    />
                </div>
            </div>
            <div className="main-area">
                {
                    selectedJob ?
                    <div className="d-flex align-items-center">
                        <div className="me-2">
                            <h6 className="fw-light">
                                <span className="me-2">
                                    { selectedJob[interval].success } / { selectedJob[interval].total } successful.
                                </span>
                                { successRatio(selectedJob[interval].total, selectedJob[interval].success) }%
                            </h6>
                            <h6 className="fw-light mb-0">
                                <span className="me-2">
                                    { selectedJob[interval].total - selectedJob[interval].success } / { selectedJob[interval].total } failed.
                                </span>
                                { failedRatio(selectedJob[interval].total, selectedJob[interval].success) }%
                            </h6>
                        </div>
                        <Chart type="pie" width={200}
                            options={RatioChartOption}
                            series={[
                                successRatio(selectedJob[interval].total, selectedJob[interval].success),
                                failedRatio(selectedJob[interval].total, selectedJob[interval].success)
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