export {}

import { Action } from '../../services/actions'

declare global {
    interface Window {
        rootAction: Action
    }
}