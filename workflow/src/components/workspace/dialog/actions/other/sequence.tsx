import React, { FC, ReactElement, useEffect, useState } from 'react'
import Dialog from '../../index'
import DropActivity from '../../components/drop-activity'
import {
    Base, OtherSequence,
    IViewProps
} from '../../../../../lib/actions'


const Sequence: FC<IViewProps> = (
    { action }: IViewProps
): ReactElement => {
    const act = action as OtherSequence,
        data = act.data,
        [activities, setActivites] = useState(data.activities)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [data, data.activities])

    const resetLayout = () => {
        setActivites(data.activities)
    }

    const onAddActivity = (index: number, activity: Base) => {
        act.AddActivity(index, activity)
    }

    return (
        <>
            <DropActivity action={act}
                hover={true}
                label={!activities.length}
                onAdd={(activity: Base) => onAddActivity(0, activity)}
            />
            {
                activities.map((el: Base, index: number) => (
                    <React.Fragment key={index}>
                        <div className="d-flex align-items-center justify-content-center">
                            <Dialog action={el} />
                        </div>
                        <DropActivity action={act}
                            hover={true}
                            onAdd={(activity: Base) => onAddActivity(index + 1, activity)}
                        />
                    </React.Fragment>
                ))
            }
        </>
    )
}

export default Sequence