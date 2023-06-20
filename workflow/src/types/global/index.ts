import { Action } from '../../services/actions'

declare global {
    interface Window {
        rootAction: Action,
        setTheme: Function,
        loadProperties: Function,
        exportFlow: Function,
        importFlow: Function,
        playbackActions: Function,
        stopPlaybackActions: Function,
        highlightAction: Function
    }
}


export {}