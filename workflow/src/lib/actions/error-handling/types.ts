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
    constructor(index: number) {
        super(index)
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
    RemoveChild(index: number) {
        if (this.props.try?.index === index) this.props.try = null
        else if (this.props.finally?.index === index) this.props.finally = null
        else this.RemoveChildFromCatches(index)
    }
    RemoveChildFromCatches(index: number) {
        this.props.catches = this.props.catches.map((el: IErrorHandlingTryCatchItem) => {
            if (el.activity?.index === index) el.activity = null
            return el
        })
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.props.try?.Search(index)
            ?? this.props.finally?.Search(index) ?? this.SearchFromCatches(index)
    }
    SearchFromCatches(index: number): Base | undefined {
        let action: Base | undefined
        for (let i = 0; i < this.props.catches.length; i++) {
            if ((action = this.props.catches[i].activity?.Search(index))) return action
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
    constructor(index: number) {
        super(index)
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
                if ((noError = !!node.props.catches[i].activity?.Search(this.index))) break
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
    constructor(index: number) {
        super(index)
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