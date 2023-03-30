import { Base } from '../base'
import Data from './data'

class ErrorHandling extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IErrorHandlingTryCatchItem {
    exception: string,
    name: string,
    activity: Base | null
}
interface IErrorHandlingTryCatchData {
    try: Base | null,
    catches: Array<IErrorHandlingTryCatchItem>,
    finally: Base | null
}

class ErrorHandlingTryCatch extends ErrorHandling {
    data: IErrorHandlingTryCatchData
    constructor(index: number) {
        super(index)
        this.width = 400
        this.data = {
            try: null,
            catches: [],
            finally: null
        }
    }
    GetError(): string {
        return this.data.finally || this.data.catches.length ? ''
            : `Catch or Finally excepted for TryCatch activity '${this.title}'.`
    }
    AddNewCatch(exception: string) {
        this.data.catches.push({exception: exception, name: 'exception', activity: null})
        this.data.catches = Array.from(this.data.catches)
    }
    UpdateExceptionName(index: number, name: string) {
        this.data.catches[index].name = name
    }
    AddActivity(which: number, where: number, control: Base) {
        const activity = !which ? this.data.try
                    : which === this.data.catches.length + 1 ? this.data.finally
                    : this.data.catches[which - 1].activity
        super.AddActivity(which, where, control, activity)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        if (!which) this.data.try = activity
        else if (which === this.data.catches.length + 1) this.data.finally = activity
        else {
            this.data.catches = this.data.catches.map((el: {exception: string, name: string, activity: Base | null}, index: number) => {
                if (index === which as number - 1) el.activity = activity
                return el
            })
        }
    }
    RemoveChild(index: number): void {
        if (this.data.try?.index === index) this.data.try = null
        else if (this.data.finally?.index === index) this.data.finally = null
        else this.RemoveChildFromCatches(index)
    }
    RemoveChildFromCatches(index: number): void {
        this.data.catches = this.data.catches.map((el: {exception: string, name: string, activity: Base | null}) => {
            el.activity && el.activity.index === index && (el.activity = null)
            return el
        })
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.try?.Search(index)
            ?? this.data.finally?.Search(index) ?? this.SearchFromCatches(index)
    }
    SearchFromCatches(index: number) {
        let control
        for (let i = 0; i < this.data.catches.length; i++) {
            if ((control = this.data.catches[i].activity?.Search(index))) return control
        }
        return undefined
    }
    CheckError(): void {
        super.CheckError()
        this.data.try?.CheckError()
        this.data.finally?.CheckError()
        for (let i = 0; i < this.data.catches.length; i++) {
            this.data.catches[i].activity?.CheckError()
        }
    }
}


type IErrorHandlingRethrowData = null

class ErrorHandlingRethrow extends ErrorHandling {
    data: IErrorHandlingRethrowData
    constructor(index: number) {
        super(index)
        this.data = null
    }
    GetError(): string {
        let node = this.parent, notError = false
        while (node && !(node instanceof ErrorHandlingTryCatch)) {
            node = node.parent
        }
        if (node) {
            for (let i = 0; i < node.data.catches.length; i++) {
                if ((notError = !!node.data.catches[i].activity?.Search(this.index))) break
            }
        }
        return notError ? ''
            : `Rethrow activity '${this.title}' must be the child of a Catch handler of a TryCatch activity.`
    }
}


interface IErrorHandlingThrowData {
    exception: string
}
type IErrorHandlingThrowValueField = 'exception'

class ErrorHandlingThrow extends ErrorHandling {
    data: IErrorHandlingThrowData
    constructor(index: number) {
        super(index)
        this.data = {
            exception: ''
        }
    }
    GetError(): string {
        return `Value for a required activity argument 'Exception' was not supplied.`
    }
}


export {
    ErrorHandlingTryCatch, ErrorHandlingRethrow, ErrorHandlingThrow
}
export {
    type IErrorHandlingTryCatchData, type IErrorHandlingRethrowData,
    type IErrorHandlingThrowData,
    type IErrorHandlingTryCatchItem
}
export {
    type IErrorHandlingThrowValueField
}