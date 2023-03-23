import React, { useEffect, useState } from 'react'

function App() {
    const [theme, setTheme] = useState('darkblue')

	useEffect(() => {
		// if (theme === 'darkblue') {
		// 	import ('./assets/scss/scrollbar/darkblue.scss')
		// } else if (theme === 'darkgrey') {
		// 	import ('./assets/scss/scrollbar/darkgrey.scss')
		// } else { // lightgrey
		// 	import ('./assets/scss/scrollbar/lightgrey.scss')
		// }
	}, [theme])

	return (
		<div className="main-container">
			{/* <ControlBox /> */}
			{/* <Workspace /> */}
		</div>
	)
}
export default App
