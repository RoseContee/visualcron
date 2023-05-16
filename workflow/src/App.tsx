import React, { FC, ReactElement, useEffect, useState } from 'react'
import ActionsBox from './components/actions-box'
import Workspace from './components/workspace'
import PropertiesBox from './components/properties-box'
import {
    OtherSequence, IActionType, newAction
} from './lib/actions'
import store, {
	resetActionsFlow, selectAction
} from './store'
import { ITheme } from './lib/utils'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'

import IconLeft from './assets/icons/side-panel/left.png'
import IconRight from './assets/icons/side-panel/right.png'


import { initProperties } from './lib/utils'
initProperties()


interface Props {}

window.root = newAction(OtherSequence.name as IActionType)
selectAction(window.root.activityId)

const App: FC<Props> = (): ReactElement => {
    const [root, setRoot] = useState(window.root),
		[openActions, setOpenActions] = useState(true),
		[openPropertiesBox, setOpenPropertiesBox] = useState(true)

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			resetTheme(store.getState().settings.theme as ITheme)
			if (store.getState().actions.reset) {
				setRoot(window.root)
				resetActionsFlow(false)
			}
		})
		return () => {
			unsubscribe()
		}
		// eslint-disable-next-line
	}, [])

	useEffect(() => {
		selectAction(root.activityId)
	}, [root])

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
						<img src={openActions ? IconLeft : IconRight} alt="" />
						Actions
					</p>
				</div>
			</div>
			{
				openActions &&
				<ActionsBox />
			}
			<Workspace root={root} />
			{
				openPropertiesBox &&
				<PropertiesBox root={root} />
			}
			<div className="side-panel right-panel">
				<div className="panel-area">
					<p className="side-button"
						onClick={() => setOpenPropertiesBox(!openPropertiesBox)}
					>
						<img src={openPropertiesBox ? IconRight : IconLeft} alt="" />
						Properties
					</p>
				</div>
			</div>
		</div>
	)
}
export default App