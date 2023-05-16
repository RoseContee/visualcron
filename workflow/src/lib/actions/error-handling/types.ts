import { Base } from '../base'
import { IBlockAreaIndex } from '../index'

class ErrorHandling extends Base {
}


interface IErrorHandlingTryCatchItem {
    exception: string
    name: string
    activity: Base | null
}
interface IErrorHandlingTryCatchProps {
    displayName?: string
    try: Base | null
    catches: Array<IErrorHandlingTryCatchItem>
    finally: Base | null
    [key: string]: any
}

class ErrorHandlingTryCatch extends ErrorHandling {
    props: IErrorHandlingTryCatchProps
    constructor(activityId: string) {
        super(activityId)
        this.width = 400
        this.type = 'TryCatch'
        this.props = {
            try: null,
            catches: [],
            finally: null
        }
    }
    SetProps(props: IErrorHandlingTryCatchProps) {
        for (const key in props) {
            if (['try', 'finally'].includes(key)) {
                props[key] = this.NewAction(props[key])
            } else if (['catches'].includes(key)) {
                props[key] = props.catches.map((el: any) => {
                    return {
                        exception: el.exception,
                        name: el.name,
                        activity: this.NewAction(el.activity)
                    }
                })
            }
            this.props[key] = props[key]
        }
    }
    GetError(): string {
        return this.props.finally || this.props.catches.length ? ''
            : `Catch or Finally excepted for TryCatch activity '${this.props.displayName}'.`
    }
    AddNewCatch(exception: string) {
        this.props.catches.push({exception: exception, name: 'exception', activity: null})
        this.props.catches = Array.from(this.props.catches)
        this.ForceRedering()
    }
    UpdateExceptionName(index: number, name: string) {
        this.props.catches[index].name = name
    }
    AddActivity(which: number, where: IBlockAreaIndex, action: Base) {
        const activity = !which ? this.props.try
                    : which === this.props.catches.length + 1 ? this.props.finally
                    : this.props.catches[which - 1].activity
        const newActivity = super.GetNewActivity(action, where, activity)
        if (!which) this.props.try = newActivity
        else if (which === this.props.catches.length + 1) this.props.finally = newActivity
        else {
            this.props.catches = this.props.catches.map((el: IErrorHandlingTryCatchItem, index: number) => {
                if (index === which - 1) el.activity = newActivity
                return el
            })
        }
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.try?.activityId === activityId) this.props.try = null
        else if (this.props.finally?.activityId === activityId) this.props.finally = null
        else this.RemoveChildFromCatches(activityId)
    }
    RemoveChildFromCatches(activityId: string) {
        this.props.catches = this.props.catches.map((el: IErrorHandlingTryCatchItem) => {
            if (el.activity?.activityId === activityId) el.activity = null
            return el
        })
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.try?.Search(activityId)
            ?? this.props.finally?.Search(activityId) ?? this.SearchFromCatches(activityId)
    }
    SearchFromCatches(activityId: string): Base | undefined {
        let action: Base | undefined
        for (let i = 0; i < this.props.catches.length; i++) {
            if ((action = this.props.catches[i].activity?.Search(activityId))) return action
        }
        return undefined
    }
    CheckError() {
        super.CheckError()
        this.props.try?.CheckError()
        this.props.finally?.CheckError()
        for (let i = 0; i < this.props.catches.length; i++) {
            this.props.catches[i].activity?.CheckError()
        }
    }
}


interface IErrorHandlingRethrowProps {
    displayName?: string
    [key: string]: any
}

class ErrorHandlingRethrow extends ErrorHandling {
    props: IErrorHandlingRethrowProps
    constructor(activityId: string) {
        super(activityId)
        this.type = 'Rethrow'
        this.emptyBody = true
        this.props = {}
    }
    GetError(): string {
        let node = this.parent, noError = false
        while (node && !(node instanceof ErrorHandlingTryCatch)) {
            node = node.parent
        }
        if (node) {
            for (let i = 0; i < node.props.catches.length; i++) {
                if ((noError = !!node.props.catches[i].activity?.Search(this.activityId))) break
            }
        }
        return noError ? ''
            : `Rethrow activity '${this.props}' must be the child of a Catch handler of a TryCatch activity.`
    }
}


interface IErrorHandlingThrowProps {
    displayName?: string
    [key: string]: any
}

class ErrorHandlingThrow extends ErrorHandling {
    props: IErrorHandlingThrowProps
    constructor(activityId: string) {
        super(activityId)
        this.type = 'Throw'
        this.emptyBody = true
        this.props = {}
    }
    GetError(): string {
        return `Value for a required activity argument 'Exception' was not supplied.`
    }
}


export {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow
}
export {
    type IErrorHandlingTryCatchProps, type IErrorHandlingRethrowProps,
    type IErrorHandlingThrowProps
}