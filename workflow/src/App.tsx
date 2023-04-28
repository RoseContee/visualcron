import React, { FC, ReactElement, useEffect, useState } from 'react'
import ActionsBox from './components/actions-box'
import Workspace from './components/workspace'
import PropertiesBox from './components/properties-box'
import {
    OtherSequence, IActionType, newAction
} from './lib/actions'
import store, { selectAction } from './store'
import { ITheme } from './lib/utils'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'

import IconLeft from './assets/icons/side-panel/left.png'
import IconRight from './assets/icons/side-panel/right.png'


interface Props {}

const App: FC<Props> = (): ReactElement => {
    const action = newAction(OtherSequence.name as IActionType)
    selectAction(action.index)

    const [openActions, setOpenActions] = useState(true),
		[openProperties, setOpenProperties] = useState(true)

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			resetTheme(store.getState().settings.theme as ITheme)
		})
		return () => {
			unsubscribe()
		}
		// eslint-disable-next-line
	}, [])

	const resetTheme = (theme: ITheme) => {
		let themeStyle = document.querySelector('#theme')
		if (!themeStyle) {
			themeStyle = document.createElement('style')
			themeStyle.id = 'theme'
			document.head.appendChild(themeStyle)
		}
		themeStyle.innerHTML = theme === 'darkblue' ? DarkblueScrollTheme
						: theme === 'darkgrey' ? DarkgreyScrollTheme
						: LightgreyScrollTheme
		// const mainContainer = document.querySelector('.main-container')
		// if (mainContainer) {
		// 	mainContainer.className = `main-container ${theme}`
		// }
		const body = document.body
		body.classList.remove('darkblue', 'darkgrey', 'lightgrey')
		body.classList.add(theme)
	}
	resetTheme(store.getState().settings.theme as ITheme)

	return (
		<div className="main-container">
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
			<Workspace action={action} />
			{
				openProperties &&
				<PropertiesBox action={action} />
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