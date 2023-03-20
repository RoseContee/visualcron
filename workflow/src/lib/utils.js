import controls from './control-types'
import store from '../store'

export const newControl = type => {
    const control = new controls[type](store.getState().control.index)
    store.dispatch({
        type: 'control/IncreaseIndex'
    })
    return control
}