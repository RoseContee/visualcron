import controls from './control-types'
import store, { generateControlIndex } from '../store'

export const newControl = type => {
    const control = new controls[type](store.getState().control.index)
    generateControlIndex()
    return control
}