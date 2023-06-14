import { useAppDispatch } from '../store'
import { setRendering } from '../store/settings'

class AppService {
    static render() {
        const dispatch = useAppDispatch()
        dispatch(setRendering())
    }

    static root() {
        return window.rootAction
    }
}

export default AppService