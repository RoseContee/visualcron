import React from 'react'
import ReactDOM from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import './index.scss'

// import './lib/api'
import 'bootstrap/dist/js/bootstrap.bundle'

import App from './App'
import reportWebVitals from './reportWebVitals'

// import { Dropdown } from 'react-bootstrap'
// Dropdown.prototype.toggle = function (_original) {
//     return function (e) {
//         if (e) return _original.call(this)
//     }
// }(Dropdown.prototype.toggle)

const root = ReactDOM.createRoot(
  	document.getElementById('root') as HTMLElement
)
root.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
)

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
