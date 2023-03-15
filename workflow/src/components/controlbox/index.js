import React from 'react'
import Group from './group'
import { controlbox as menu } from '../../lib/menu'

export default function App() {
    return (
        <div className="controlbox">
            <ul>
                {
                    menu.map((el, index) => (
                        <Group key={index} title={el.title} controls={el.controls} />
                    ))
                }
            </ul>
        </div>
    )
}