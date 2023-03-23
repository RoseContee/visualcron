import controls from './control-types'
import store, { dragStart, dragEnd, generateControlIndex } from '../store'
import { DRAG_DATA_FORMAT } from './constants'

export const newControl = (type: string) => {
    generateControlIndex()
    const index = store.getState().control.index,
        control = new controls[type as keyof typeof controls](index)
    return control
}

export const setDragStart = (event: React.DragEvent<HTMLParagraphElement>, source: string, type: string) => {
    dragStart(source)
    event.dataTransfer.setData(DRAG_DATA_FORMAT, type)
    event.dataTransfer.effectAllowed = 'copy'
}

export const setDragEnd = (event: React.DragEvent<HTMLParagraphElement>) => {
    dragEnd()
    event.dataTransfer.clearData(DRAG_DATA_FORMAT)
    event.dataTransfer.effectAllowed = 'none'
    event.dataTransfer.dropEffect = 'none'
}