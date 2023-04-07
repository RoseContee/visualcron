import { dragStart, dragEnd } from '../store'
import { IActionType } from './actions'
import { DRAG_DATA_FORMAT } from './constants'

export const setDragStart = (event: React.DragEvent<HTMLParagraphElement>, source: string, type: IActionType | number) => {
    dragStart(source)
    event.dataTransfer.setData(DRAG_DATA_FORMAT, type.toString())
    event.dataTransfer.effectAllowed = 'copy'
}

export const setDragEnd = (event: React.DragEvent<HTMLParagraphElement>) => {
    dragEnd()
    event.dataTransfer.clearData(DRAG_DATA_FORMAT)
    event.dataTransfer.effectAllowed = 'none'
    event.dataTransfer.dropEffect = 'none'
}