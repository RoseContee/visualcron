import React, { FC, ReactElement, useEffect, useState } from 'react'
import ActionsBox from './components/actions-box'
import Workspace from './components/workspace'
import PropertiesBox from './components/properties-box'
import {
    OtherSequence, IActionType
} from './lib/actions'
import store, {
	resetActionsFlow, selectAction
} from './store/index'
import { ITheme, newAction } from './lib/utils'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'


import { initProperties } from './lib/utils'
initProperties()


interface Props {}

window.root = newAction(OtherSequence.name as IActionType)
selectAction(window.root.guid)

const App: FC<Props> = (): ReactElement => {
    const [root, setRoot] = useState(window.root),
		[showActions, setShowActions] = useState(store.getState().settings.showActions),
		[showProperties, setShowProperties] = useState(store.getState().settings.showProperties)

	useEffect(() => {
		resetTheme(store.getState().settings.theme as ITheme)
		const unsubscribe = store.subscribe(() => {
			resetTheme(store.getState().settings.theme as ITheme)
			setShowActions(store.getState().settings.showActions)
			setShowProperties(store.getState().settings.showProperties)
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
		selectAction(root.guid)
		root.ForceRendering()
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

	return (
		<div className="main-container">
			{
				showActions &&
				<ActionsBox />
			}
			<Workspace root={root} />
			{
				showProperties &&
				<PropertiesBox root={root} />
			}
		</div>
	)
}
export default App