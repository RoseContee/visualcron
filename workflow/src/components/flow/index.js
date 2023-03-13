import React from 'react'
import Control from './controls/template'
import { cases } from '../../lib/data-type'
import controls from '../../lib/data'

export default function App() {
    const data = new controls['Sequence']()
    data.hideCollapse = true
    data.AddActivity(new controls['If']())
    data.AddActivity(new controls['Switch']())
    data.AddActivity(new controls['TryCatch']())
    data.AddActivity(new controls['Rethrow']())
    data.AddActivity(new controls['Throw']())
    data.AddActivity(new controls['While']())
    data.AddActivity(new controls['DoWhile']())
    data.AddActivity(new controls['For']())
    data.AddActivity(new controls['ForEach']())
    data.AddActivity(new controls['Flow']())
    data.AddActivity(new controls['Label']())
    data.AddActivity(new controls['GoTo']())
    data.AddActivity(new controls['EndLoop']())
    data.AddActivity(new controls['ContinueLoop']())
    data.AddActivity(new controls['Assign']())
    data.AddActivity(new controls['Sequence']())
    data.AddActivity(new controls['Wait']())

    return (
        <div className="main-flow">
            <Control control={data} disableDraggable={true} />
            <datalist id="cases-value">
                {
                    cases.map((c, index) => (
                        <option key={index}>{ c }</option>
                    ))
                }
            </datalist>
        </div>
    )
}