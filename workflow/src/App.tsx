//import React, { useState } from 'react'
import { useEffect, useState } from 'react'
import ControlBox from './components/controlbox'
import Workspace from './components/workspace'
import Properties from './components/properties'

import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'

type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'

function App() {
    const [theme, setTheme] = useState<ITheme>('darkblue')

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
			<ControlBox />
			<Workspace />
			<Properties />
		</div>
	)
}
export default App