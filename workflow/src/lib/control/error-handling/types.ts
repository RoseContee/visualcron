import { Base } from '../base'
import { IBlockAreaIndex } from '../index'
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
        this.type = 'TryCatch'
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
        this.ForceRedering()
    }
    UpdateExceptionName(index: number, name: string) {
        this.data.catches[index].name = name
    }
    AddActivity(which: number, where: IBlockAreaIndex, control: Base) {
        const activity = !which ? this.data.try
                    : which === this.data.catches.length + 1 ? this.data.finally
                    : this.data.catches[which - 1].activity
        const newActivity = super.GetNewActivity(control, where, activity)
        if (!which) this.data.try = newActivity
        else if (which === this.data.catches.length + 1) this.data.finally = newActivity
        else {
            this.data.catches = this.data.catches.map((el: IErrorHandlingTryCatchItem, index: number) => {
                if (index === which - 1) el.activity = newActivity
                return el
            })
        }
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.try?.index === index) this.data.try = null
        else if (this.data.finally?.index === index) this.data.finally = null
        else this.RemoveChildFromCatches(index)
    }
    RemoveChildFromCatches(index: number) {
        this.data.catches = this.data.catches.map((el: IErrorHandlingTryCatchItem) => {
            if (el.activity?.index === index) el.activity = null
            return el
        })
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.try?.Search(index)
            ?? this.data.finally?.Search(index) ?? this.SearchFromCatches(index)
    }
    SearchFromCatches(index: number): Base | undefined {
        let control: Base | undefined
        for (let i = 0; i < this.data.catches.length; i++) {
            if ((control = this.data.catches[i].activity?.Search(index))) return control
        }
        return undefined
    }
    CheckError() {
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
        this.type = 'Rethrow'
        this.data = null
    }
    GetError(): string {
        let node = this.parent, noError = false
        while (node && !(node instanceof ErrorHandlingTryCatch)) {
            node = node.parent
        }
        if (node) {
            for (let i = 0; i < node.data.catches.length; i++) {
                if ((noError = !!node.data.catches[i].activity?.Search(this.index))) break
            }
        }
        return noError ? ''
            : `Rethrow activity '${this.title}' must be the child of a Catch handler of a TryCatch activity.`
    }
}


interface IErrorHandlingThrowData {}

class ErrorHandlingThrow extends ErrorHandling {
    data: IErrorHandlingThrowData
    constructor(index: number) {
        super(index)
        this.type = 'Throw'
        this.emptyBody = true
        this.data = {}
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
    type IErrorHandlingThrowData
}