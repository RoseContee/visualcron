import React, { FC, ReactElement } from 'react'


interface Props {
    className?: string
}

const Additional: FC<Props> = (
    { className }: Props
): ReactElement => {
    return (
        <div className="d-flex justify-content-end">
            <span className="form-button">...</span>
        </div>
    )
}

export default Additional