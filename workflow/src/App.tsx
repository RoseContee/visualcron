import React, { useEffect, useState } from 'react'
import ControlBox from './components/controlbox'
import Workspace from './components/workspace'

type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'

function App() {
    const [theme, setTheme] = useState<ITheme>('darkgrey')
	//darkblue, darkgrey, lightgrey

	return (
		<div className={`main-container ${theme}`}>
			<ControlBox />
			<Workspace />
		</div>
	)
}
export default App