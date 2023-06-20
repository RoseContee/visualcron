import { Base } from "../lib/actions"

export {}

declare global {
    interface Window {
        root: Base
        setTheme: Function
        loadProperties: Function
        exportFlow: Function
        importFlow: Function
        playbackActions: Function
        stopPlaybackActions: Function
        highlightAction: Function
    }
}