import store, { useAppDispatch, useAppSelector } from '../store'
import {
    getSelectedAction,
    setDragSource, setSelectingAction, setSelectedAction,
    setOpenContextMenu, setSelectedParent, setCopyingAction, setPastingAction
} from '../store/action'
import ActionClasses, { Action } from './actions'
import { IActionType, ISelectedParent, IFlowType } from '../types'
import AppService from './app'

class ActionService {
    static DRAG_DATA_FORMAT = 'dragging'
    static ACTIONS_BOX = 'actions_box'
    static DIALOG = 'dialog'

    static selectedAction() {
        return AppService.root()
        // const guid = useAppSelector(getSelectedAction)
        // return AppService.root().Search(guid)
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
        // const dispatch = useAppDispatch()
        // dispatch({
        //     type: 'action/setDragSource',
        //     payload: source
        // })
        //dispatch(setDragSource(source))
        event.dataTransfer.setData(this.DRAG_DATA_FORMAT, type)
        event.dataTransfer.effectAllowed = 'copy'
    }

    static dragEnd(event: React.DragEvent<HTMLElement>) {
        // const dispatch = useAppDispatch()
        // dispatch(setDragSource(null))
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
            activity = AppService.root().Search(guid)
        }
        return activity
    }

    static selectingAction(guid: string) {
        store.dispatch({
            type: 'action/setSelectingAction',
            payload: !!guid
        })
        store.dispatch({
            type: 'action/setSelectedAction',
            payload: guid
        })
        // const dispatch = useAppDispatch()
        // dispatch(setSelectingAction(!!guid))
        // if (guid) dispatch(setSelectedAction(guid))
    }

    static selectAction(guid: string) {
        // const dispatch = useAppDispatch()
        // dispatch(setSelectedAction(guid))
    }

    static openContextMenu(open: boolean) {
        // const dispatch = useAppDispatch()
        // dispatch(setOpenContextMenu(open))
        // if (!open) dispatch(setSelectedParent(null))
    }

    static selectParent(parent: ISelectedParent) {
        // const dispatch = useAppDispatch()
        // dispatch(setSelectedParent(parent))
    }

    static copyAction(action: Action) {
        // const dispatch = useAppDispatch()
        // dispatch(setCopyingAction(action.ToJSON(true)))
    }

    static pasteAction(pasting: boolean) {
        // const dispatch = useAppDispatch()
        // dispatch(setPastingAction(pasting))
    }
}

export default ActionService