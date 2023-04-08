import React, { FC, ReactElement, useEffect, useState } from 'react'
import ActionsBox from './components/actions-box'
import Workspace from './components/workspace'
import PropertiesBox from './components/properties-box'

import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'

import IconLeft from './assets/icons/side-panel/left.png'
import IconRight from './assets/icons/side-panel/right.png'


type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'
interface Props {}

const App: FC<Props> = (): ReactElement => {
    const [theme, setTheme] = useState<ITheme>('darkblue'),
		[openActions, setOpenActions] = useState(true),
		[openProperties, setOpenProperties] = useState(true)

	useEffect(() => {
		let head = document.head, style = document.createElement('style')
		style.innerHTML = theme === 'darkblue' ? DarkblueScrollTheme
					: theme === 'darkgrey' ? DarkgreyScrollTheme
					: LightgreyScrollTheme
		head.appendChild(style)

		return () => {
			head.removeChild(style)
		}
	}, [theme])

	return (
		<div className={`main-container ${theme}`}>
			<div className="side-panel left-panel">
				<div className="panel-area">
					<p className="side-button"
						onClick={() => setOpenActions(!openActions)}
					>
						<img src={openActions ? IconLeft : IconRight} alt="Actions" />
						Actions
					</p>
				</div>
			</div>
			{
				openActions &&
				<ActionsBox />
			}
			<Workspace />
			{
				openProperties &&
				<PropertiesBox />
			}
			<div className="side-panel right-panel">
				<div className="panel-area">
					<p className="side-button"
						onClick={() => setOpenProperties(!openProperties)}
					>
						<img src={openProperties ? IconRight : IconLeft} alt="Properties" />
						Properties
					</p>
				</div>
			</div>
		</div>
	)
}
export default App