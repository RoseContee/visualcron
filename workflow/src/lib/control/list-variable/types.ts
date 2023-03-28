import { Base } from '../index'
import Data from './data'

class List extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class Create extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Update extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Delete extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Clear extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class SetValue extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Set Value'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Exists extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Exists'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Duplicate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Merge extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Merge'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Rename extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Reverse extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Reverse'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Shuffle extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Shuffle'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Sort extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Sort'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Subtract extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Subtract'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Distinct extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Distinct'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class Save extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Save'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class GetInfo extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Get Info'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnCreate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnDelete extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnDuplicate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnClear extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnExists extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Column Exists'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnMove extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Move Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ColumnRename extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class RowAdd extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Add Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class RowInsert extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Insert Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class RowUpdate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class RowDelete extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class RowClear extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class RowMove extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Move Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

export {
    Create, Update, Delete, Clear, SetValue, Exists, Duplicate, Merge, Rename,
    Reverse, Shuffle, Sort, Subtract, Distinct, Save, GetInfo, ColumnCreate,
    ColumnDelete, ColumnDuplicate, ColumnClear, ColumnExists, ColumnMove,
    ColumnRename, RowAdd, RowInsert, RowUpdate, RowDelete, RowClear, RowMove
}