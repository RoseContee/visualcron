import React, { FC, ReactElement, useEffect, useState } from 'react'
import Workspace from './components/workspace'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'


type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'
interface Props {}

const App: FC<Props> = (): ReactElement => {
    // eslint-disable-next-line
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
            <Workspace />
        </div>
	)
}

export default App