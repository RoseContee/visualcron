import { Base } from '../base'

class List extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IListCreateProps {
    displayName?: string
    [key: string]: any
}

class ListCreate extends List {
    props: IListCreateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListUpdateProps {
    displayName?: string
    [key: string]: any
}

class ListUpdate extends List {
    props: IListUpdateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListDeleteProps {
    displayName?: string
    [key: string]: any
}

class ListDelete extends List {
    props: IListDeleteProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListClearProps {
    displayName?: string
    [key: string]: any
}

class ListClear extends List {
    props: IListClearProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSetValueProps {
    displayName?: string
    [key: string]: any
}

class ListSetValue extends List {
    props: IListSetValueProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListExistsProps {
    displayName?: string
    [key: string]: any
}

class ListExists extends List {
    props: IListExistsProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListDuplicateProps {
    displayName?: string
    [key: string]: any
}

class ListDuplicate extends List {
    props: IListDuplicateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListMergeProps {
    displayName?: string
    [key: string]: any
}

class ListMerge extends List {
    props: IListMergeProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRenameProps {
    displayName?: string
    [key: string]: any
}

class ListRename extends List {
    props: IListRenameProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListReverseProps {
    displayName?: string
    [key: string]: any
}

class ListReverse extends List {
    props: IListReverseProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListShuffleProps {
    displayName?: string
    [key: string]: any
}

class ListShuffle extends List {
    props: IListShuffleProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSortProps {
    displayName?: string
    [key: string]: any
}

class ListSort extends List {
    props: IListSortProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSubtractProps {
    displayName?: string
    [key: string]: any
}

class ListSubtract extends List {
    props: IListSubtractProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListDistinctProps {
    displayName?: string
    [key: string]: any
}

class ListDistinct extends List {
    props: IListDistinctProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListSaveProps {
    displayName?: string
    [key: string]: any
}

class ListSave extends List {
    props: IListSaveProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListGetInfoProps {
    displayName?: string
    [key: string]: any
}

class ListGetInfo extends List {
    props: IListGetInfoProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnCreateProps {
    displayName?: string
    [key: string]: any
}

class ListColumnCreate extends List {
    props: IListColumnCreateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnDeleteProps {
    displayName?: string
    [key: string]: any
}

class ListColumnDelete extends List {
    props: IListColumnDeleteProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnDuplicateProps {
    displayName?: string
    [key: string]: any
}

class ListColumnDuplicate extends List {
    props: IListColumnDuplicateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnClearProps {
    displayName?: string
    [key: string]: any
}

class ListColumnClear extends List {
    props: IListColumnClearProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnExistsProps {
    displayName?: string
    [key: string]: any
}

class ListColumnExists extends List {
    props: IListColumnExistsProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnMoveProps {
    displayName?: string
    [key: string]: any
}

class ListColumnMove extends List {
    props: IListColumnMoveProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListColumnRenameProps {
    displayName?: string
    [key: string]: any
}

class ListColumnRename extends List {
    props: IListColumnRenameProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowAddProps {
    displayName?: string
    [key: string]: any
}

class ListRowAdd extends List {
    props: IListRowAddProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowInsertProps {
    displayName?: string
    [key: string]: any
}

class ListRowInsert extends List {
    props: IListRowInsertProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowUpdateProps {
    displayName?: string
    [key: string]: any
}

class ListRowUpdate extends List {
    props: IListRowUpdateProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowDeleteProps {
    displayName?: string
    [key: string]: any
}

class ListRowDelete extends List {
    props: IListRowDeleteProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowClearProps {
    displayName?: string
    [key: string]: any
}

class ListRowClear extends List {
    props: IListRowClearProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return this.GetSettingsRequireError()
    }
}


interface IListRowMoveProps {
    displayName?: string
    [key: string]: any
}

class ListRowMove extends List {
    props: IListRowMoveProps
    constructor(activityId: string) {
        super(activityId)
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
export {
    type IListCreateProps, type IListUpdateProps, type IListDeleteProps,
    type IListClearProps, type IListSetValueProps, type IListExistsProps,
    type IListDuplicateProps, type IListMergeProps, type IListRenameProps,
    type IListReverseProps, type IListShuffleProps, type IListSortProps,
    type IListSubtractProps, type IListDistinctProps, type IListSaveProps,
    type IListGetInfoProps, type IListColumnCreateProps, type IListColumnDeleteProps,
    type IListColumnDuplicateProps, type IListColumnClearProps,
    type IListColumnExistsProps, type IListColumnMoveProps,
    type IListColumnRenameProps, type IListRowAddProps, type IListRowInsertProps,
    type IListRowUpdateProps, type IListRowDeleteProps, type IListRowClearProps,
    type IListRowMoveProps
}