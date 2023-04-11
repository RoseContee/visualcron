import store from '../store'
import { ITheme } from './utils'

window['setTheme'] = (theme: ITheme) => {
    store.dispatch({
        type: 'settings/setTheme',
        payload: theme
    })
}