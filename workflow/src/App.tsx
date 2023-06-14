import React, { FC, ReactElement, useEffect } from 'react'
import ActionsBox from './components/actions-box'
import Workspace from './components/workspace'
import PropertiesBox from './components/properties-box'
import { useAppSelector } from './store'
import {
	getTheme, getShowActions, getShowProperties
} from './store/settings'
import { ThemeService } from './services'


interface Props {}

const App: FC<Props> = (): ReactElement => {
	const theme = useAppSelector(getTheme),
		showActions = useAppSelector(getShowActions),
		showProperties = useAppSelector(getShowProperties)

	useEffect(() => {
		ThemeService.resetTheme(theme)
		// eslint-disable-next-line
	}, [theme])

	return (
		<div className="main-container">
			{
				showActions &&
				<ActionsBox />
			}
			{/* <Workspace /> */}
			{/* {
				showProperties &&
				<PropertiesBox />
			} */}
		</div>
	)
}

export default App