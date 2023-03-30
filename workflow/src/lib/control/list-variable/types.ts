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


interface IListCreateData {}

class ListCreate extends List {
    data: IListCreateData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListUpdateData {}

class ListUpdate extends List {
    data: IListUpdateData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListDeleteData {}

class ListDelete extends List {
    data: IListDeleteData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListClearData {}

class ListClear extends List {
    data: IListClearData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSetValueData {}

class ListSetValue extends List {
    data: IListSetValueData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Set Value'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListExistsData {}

class ListExists extends List {
    data: IListExistsData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Exists'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListDuplicateData {}

class ListDuplicate extends List {
    data: IListDuplicateData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListMergeData {}

class ListMerge extends List {
    data: IListMergeData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Merge'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRenameData {}

class ListRename extends List {
    data: IListRenameData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListReverseData {}

class ListReverse extends List {
    data: IListReverseData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Reverse'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListShuffleData {}

class ListShuffle extends List {
    data: IListShuffleData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Shuffle'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSortData {}

class ListSort extends List {
    data: IListSortData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Sort'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSubtractData {}

class ListSubtract extends List {
    data: IListSubtractData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Subtract'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListDistinctData {}

class ListDistinct extends List {
    data: IListDistinctData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Distinct'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSaveData {}

class ListSave extends List {
    data: IListSaveData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Save'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListGetInfoData {}

class ListGetInfo extends List {
    data: IListGetInfoData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Get Info'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnCreateData {}

class ListColumnCreate extends List {
    data: IListColumnCreateData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Create Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnDeleteData {}

class ListColumnDelete extends List {
    data: IListColumnDeleteData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnDuplicateData {}

class ListColumnDuplicate extends List {
    data: IListColumnDuplicateData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Duplicate Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnClearData {}

class ListColumnClear extends List {
    data: IListColumnClearData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnExistsData {}

class ListColumnExists extends List {
    data: IListColumnExistsData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Column Exists'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnMoveData {}

class ListColumnMove extends List {
    data: IListColumnMoveData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Move Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnRenameData {}

class ListColumnRename extends List {
    data: IListColumnRenameData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Rename Column'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowAddData {}

class ListRowAdd extends List {
    data: IListRowAddData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Add Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowInsertData {}

class ListRowInsert extends List {
    data: IListRowInsertData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Insert Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowUpdateData {}

class ListRowUpdate extends List {
    data: IListRowUpdateData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Update Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowDeleteData {}

class ListRowDelete extends List {
    data: IListRowDeleteData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Delete Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowClearData {}

class ListRowClear extends List {
    data: IListRowClearData
    constructor(index: number) {
        super(index)
        this.title = 'List Variable Clear Row'
        this.data = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowMoveData {}

class ListRowMove extends List {
    data: IListRowMoveData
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
export {
    type IListCreateData, type IListUpdateData, type IListDeleteData,
    type IListClearData, type IListSetValueData, type IListExistsData,
    type IListDuplicateData, type IListMergeData, type IListRenameData,
    type IListReverseData, type IListShuffleData, type IListSortData,
    type IListSubtractData, type IListDistinctData, type IListSaveData,
    type IListGetInfoData, type IListColumnCreateData, type IListColumnDeleteData,
    type IListColumnDuplicateData, type IListColumnClearData,
    type IListColumnExistsData, type IListColumnMoveData,
    type IListColumnRenameData, type IListRowAddData, type IListRowInsertData,
    type IListRowUpdateData, type IListRowDeleteData, type IListRowClearData,
    type IListRowMoveData
}