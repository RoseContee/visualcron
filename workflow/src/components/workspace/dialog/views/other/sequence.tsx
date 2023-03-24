import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import { BaseClass } from '../../../../../lib/control'

interface Props {
    control: BaseClass
}

const Sequence: FC<Props> = ({ control }: Props): ReactElement => {
    const data = control.data,
        [activities, setActivites] = useState(data.activities)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activities])

    const resetLayout = () => {
        setActivites(data.activities)
    }

    const onAddActivity = (index: number, activity: BaseClass) => {
        control.AddActivity(index, null, activity)
    }

    return (
        <>
            <DropActivity control={control}
                hover={true}
                label={!activities.length}
                onAdd={(activity: BaseClass) => onAddActivity(0, activity)}
            />
            {
                activities.map((el: BaseClass, index: number) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog control={el} />
                        </div>
                        <DropActivity control={control}
                            hover={true}
                            onAdd={(activity: BaseClass) => onAddActivity(index + 1, activity)}
                        />
                    </React.Fragment>
                ))
            }
        </>
    )
}
export default Sequence