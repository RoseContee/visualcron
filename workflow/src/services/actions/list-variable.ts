import Action from './_action'
import {
    IListCreateProps, IListUpdateProps, IListDeleteProps,
    IListClearProps, IListSetValueProps, IListExistsProps,
    IListDuplicateProps, IListMergeProps, IListRenameProps,
    IListReverseProps, IListShuffleProps, IListSortProps,
    IListSubtractProps, IListDistinctProps, IListSaveProps,
    IListGetInfoProps, IListColumnCreateProps, IListColumnDeleteProps,
    IListColumnDuplicateProps, IListColumnClearProps,
    IListColumnExistsProps, IListColumnMoveProps,
    IListColumnRenameProps, IListRowAddProps, IListRowInsertProps,
    IListRowUpdateProps, IListRowDeleteProps, IListRowClearProps,
    IListRowMoveProps
} from '../../types'


class List extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class ListCreate extends List {
    props: IListCreateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListUpdate extends List {
    props: IListUpdateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListDelete extends List {
    props: IListDeleteProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListClear extends List {
    props: IListClearProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListSetValue extends List {
    props: IListSetValueProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListExists extends List {
    props: IListExistsProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListDuplicate extends List {
    props: IListDuplicateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListMerge extends List {
    props: IListMergeProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRename extends List {
    props: IListRenameProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListReverse extends List {
    props: IListReverseProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListShuffle extends List {
    props: IListShuffleProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListSort extends List {
    props: IListSortProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListSubtract extends List {
    props: IListSubtractProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListDistinct extends List {
    props: IListDistinctProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListSave extends List {
    props: IListSaveProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListGetInfo extends List {
    props: IListGetInfoProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnCreate extends List {
    props: IListColumnCreateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnDelete extends List {
    props: IListColumnDeleteProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnDuplicate extends List {
    props: IListColumnDuplicateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnClear extends List {
    props: IListColumnClearProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnExists extends List {
    props: IListColumnExistsProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnMove extends List {
    props: IListColumnMoveProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListColumnRename extends List {
    props: IListColumnRenameProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRowAdd extends List {
    props: IListRowAddProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRowInsert extends List {
    props: IListRowInsertProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRowUpdate extends List {
    props: IListRowUpdateProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRowDelete extends List {
    props: IListRowDeleteProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRowClear extends List {
    props: IListRowClearProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}

class ListRowMove extends List {
    props: IListRowMoveProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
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