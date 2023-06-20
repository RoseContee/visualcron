import { dispatch } from '../store'
import ActionClasses, { Action } from './actions'
import { IActionType, ISelectedParent, IFlowType } from '../types'
import AppService from './app'


class ActionService {
    static DRAG_DATA_FORMAT = 'dragging'
    static ACTIONS_BOX = 'actions_box'
    static DIALOG = 'dialog'

    static findAction(guid: string) {
        return AppService.root().Search(guid)
    }

    static newAction(type: IActionType): Action {
        const guid = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx".replace(/[x]/g, function() {
                return (16 * Math.random() | 0).toString(16)
            })
        return new ActionClasses[type](guid)
    }

    static newActionFromJSON = (flow: IFlowType) => {
        const action = this.newAction(flow.type)
        if (flow.activityId) {
            action.guid = flow.activityId
        }
        action.SetProps(flow.properties)
        return action
    }

    static dragStart(event: React.DragEvent<HTMLElement>, source: string, type: IActionType | string) {
        dispatch({
            type: 'action/setDragSource',
            payload: source
        })
        event.dataTransfer.setData(this.DRAG_DATA_FORMAT, type)
        event.dataTransfer.effectAllowed = 'copy'
    }

    static dragEnd(event: React.DragEvent<HTMLElement>) {
        dispatch({
            type: 'action/setDragSource',
            payload: null
        })
        event.dataTransfer.clearData(this.DRAG_DATA_FORMAT)
        event.dataTransfer.effectAllowed = 'none'
        event.dataTransfer.dropEffect = 'none'
    }

    static dropActivity(event: React.DragEvent<HTMLElement>, dragSource: string, guid: string) {
        const type = event.dataTransfer.getData(this.DRAG_DATA_FORMAT)
        let activity: Action | undefined
        if (dragSource === this.ACTIONS_BOX) {
            activity = this.newAction(type as IActionType)
        } else if (dragSource === this.DIALOG && type !== guid) {
            activity = this.findAction(type)
        }
        return activity
    }

    static selectingAction(guid: string) {
        dispatch({
            type: 'action/setIsActionSelecting',
            payload: guid
        })
    }

    static clearSelectingAction() {
        dispatch({
            type: 'action/setIsActionSelecting',
            payload: ''
        })
    }

    static selectAction(guid: string) {
        dispatch({
            type: 'action/setSelectedAction',
            payload: guid
        })
    }

    static openContextMenu() {
        dispatch({
            type: 'action/setOpenContextMenu',
            payload: true
        })
    }

    static closeContextMenu() {
        dispatch({
            type: 'action/setOpenContextMenu',
            payload: false
        })
    }

    static selectParent(parent: ISelectedParent) {
        dispatch({
            type: 'action/setSelectedParent',
            payload: parent
        })
    }

    static copyAction(action: Action) {
        dispatch({
            type: 'action/setCopyingAction',
            payload: action.ToJSON(true)
        })
    }

    static pasteAction() {
        dispatch({
            type: 'action/setIsActionPasting',
            payload: true
        })
    }

    static clearPastingAction() {
        dispatch({
            type: 'action/setIsActionPasting',
            payload: false
        })
    }
}

export default ActionService