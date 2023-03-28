import { Base } from '../base'
import Data from './data'

class List extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class ListCreate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListUpdate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListDelete extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListClear extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListSetValue extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Set Value'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListExists extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Exists'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListDuplicate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListMerge extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Merge'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRename extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListReverse extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Reverse'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListShuffle extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Shuffle'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListSort extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Sort'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListSubtract extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Subtract'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListDistinct extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Distinct'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListSave extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Save'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListGetInfo extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Get Info'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnCreate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnDelete extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnDuplicate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnClear extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnExists extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Column Exists'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnMove extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Move Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListColumnRename extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRowAdd extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Add Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRowInsert extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Insert Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRowUpdate extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRowDelete extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRowClear extends List {
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}
class ListRowMove extends List {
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
    ListCreate, ListUpdate, ListDelete, ListClear,
    ListSetValue, ListExists, ListDuplicate,
    ListMerge, ListRename, ListReverse, ListShuffle,
    ListSort, ListSubtract, ListDistinct, ListSave,
    ListGetInfo, ListColumnCreate, ListColumnDelete,
    ListColumnDuplicate, ListColumnClear,
    ListColumnExists, ListColumnMove, ListColumnRename,
    ListRowAdd, ListRowInsert, ListRowUpdate,
    ListRowDelete, ListRowClear, ListRowMove
}