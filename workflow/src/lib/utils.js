import controls from './control-types'
import store, { dragStart, dragEnd, generateControlIndex } from '../store'
import { DRAG_DATA_FORMAT } from './constants'

export const newControl = type => {
    const control = new controls[type](store.getState().control.index)
    generateControlIndex()
    return control
}

export const setDragStart = (event, source, type) => {
    dragStart(source)
    event.dataTransfer.setData(DRAG_DATA_FORMAT, type)
    event.dataTransfer.effectAllowed = 'copy'
}

export const setDragEnd = event => {
    dragEnd()
    event.dataTransfer.clearData(DRAG_DATA_FORMAT)
    event.dataTransfer.effectAllowed = 'none'
    event.dataTransfer.dropEffect = 'none'
}