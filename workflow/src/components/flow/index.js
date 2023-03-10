import React from 'react'
import Control from './controls/template'
import controls from '../../lib/data'

export default () => {
    return (
        <div className="main-flow">
            <Control control={controls['Sequence']} />
        </div>
    )
}