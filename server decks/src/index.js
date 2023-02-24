import React from 'react'
import ReactDOM from 'react-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
import './index.scss'

import './lib/api'
import 'bootstrap/dist/js/bootstrap.bundle'

import App from './App'
import * as serviceWorker from './serviceWorker'

import { Dropdown } from 'bootstrap'
Dropdown.prototype.toggle = function (_original) {
    return function (e) {
        if (e) return _original.call(this)
    }
}(Dropdown.prototype.toggle)

ReactDOM.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
    document.getElementById('root')
)

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister()
