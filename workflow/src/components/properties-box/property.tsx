import React, { FC, ReactElement, useState } from 'react'


interface Props {}

const Property: FC<Props> = (): ReactElement => {
    const [value, setValue] = useState('Sequence')

    return (
        <div className="row">
            <div className="col-6">Display name</div>
            <div className="col-6">
                <input type="text" className="form-control"
                    value={value}
                    onChange={e => setValue(e.target.value)}
                />
            </div>
        </div>
    )
}

export default Property