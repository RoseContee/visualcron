import { dispatch } from '../store'
import { IPropertiesType, ITheme } from '../types'

class AppService {
    static setTheme(theme: ITheme) {
        dispatch({
            type: 'settings/SetTheme',
            payload: theme
        })
    }

    static playback() {
        dispatch({
            type: 'settings/setPlayback',
            payload: true
        })
    }

    static stopPlayback() {
        dispatch({
            type: 'settings/setPlayback',
            payload: false
        })
    }

    static loadProperites(properties: IPropertiesType) {
        dispatch({
            type: 'settings/setProperties',
            payload: properties
        })
    }

    static root() {
        return window.rootAction
    }

    static resetRootAction() {
        dispatch({
            type: 'settings/setResetRoot'
        })
    }

    static render() {
        dispatch({
            type: 'settings/setRendering'
        })
    }
}

export default AppService