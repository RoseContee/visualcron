import React, { FC, ReactElement, useEffect } from 'react'
import Workspace from './components/workspace'
import store from './store'
import { ITheme } from './lib/utils'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'


interface Props {}

const App: FC<Props> = (): ReactElement => {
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
		const mainContainer = document.querySelector('.main-container')
		if (mainContainer) {
			mainContainer.className = `main-container ${theme}`
		}
	}
	resetTheme(store.getState().settings.theme as ITheme)

	return (
		<div className="main-container">
            <Workspace />
        </div>
	)
}

export default App