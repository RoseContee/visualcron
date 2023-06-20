import { IActionGroup } from '../index'

import IconCreate from '../../../assets/icons/actions/list-variable/list-create.png'
import IconUpdate from '../../../assets/icons/actions/list-variable/list-update.png'
import IconDelete from '../../../assets/icons/actions/list-variable/list-delete.png'
import IconClear from '../../../assets/icons/actions/list-variable/list-clear.png'
import IconSetValue from '../../../assets/icons/actions/list-variable/list-set-value.png'
import IconExists from '../../../assets/icons/actions/list-variable/list-exists.png'
import IconDuplicate from '../../../assets/icons/actions/list-variable/list-duplicate.png'
import IconMerge from '../../../assets/icons/actions/list-variable/list-merge.png'
import IconRename from '../../../assets/icons/actions/list-variable/list-rename.png'
import IconReverse from '../../../assets/icons/actions/list-variable/list-reverse.png'
import IconShuffle from '../../../assets/icons/actions/list-variable/list-shuffle.png'
import IconSort from '../../../assets/icons/actions/list-variable/list-sort.png'
import IconSubtract from '../../../assets/icons/actions/list-variable/list-subtract.png'
import IconDistinct from '../../../assets/icons/actions/list-variable/list-distinct.png'
import IconSave from '../../../assets/icons/actions/list-variable/list-save.png'
import IconGetInfo from '../../../assets/icons/actions/list-variable/list-get-info.png'
import IconColumnCreate from '../../../assets/icons/actions/list-variable/column-create.png'
import IconColumnDelete from '../../../assets/icons/actions/list-variable/column-delete.png'
import IconColumnDuplicate from '../../../assets/icons/actions/list-variable/column-duplicate.png'
import IconColumnClear from '../../../assets/icons/actions/list-variable/column-clear.png'
import IconColumnExists from '../../../assets/icons/actions/list-variable/column-exists.png'
import IconColumnMove from '../../../assets/icons/actions/list-variable/column-move.png'
import IconColumnRename from '../../../assets/icons/actions/list-variable/column-rename.png'
import IconRowAdd from '../../../assets/icons/actions/list-variable/row-add.png'
import IconRowInsert from '../../../assets/icons/actions/list-variable/row-insert.png'
import IconRowUpdate from '../../../assets/icons/actions/list-variable/row-update.png'
import IconRowDelete from '../../../assets/icons/actions/list-variable/row-delete.png'
import IconRowClear from '../../../assets/icons/actions/list-variable/row-clear.png'
import IconRowMove from '../../../assets/icons/actions/list-variable/row-move.png'

const Menu: IActionGroup = {
    title: 'List Variable',
    actions: {
        ListCreate: {
            icon: IconCreate,
            title: 'List - Create',
            tooltip: 'Create a new list variable.'
        },
        ListUpdate: {
            icon: IconUpdate,
            title: 'List - Update',
            tooltip: 'Update the list variable.'
        },
        ListDelete: {
            icon: IconDelete,
            title: 'List - Delete',
            tooltip: 'Delete the list variable.'
        },
        ListClear: {
            icon: IconClear,
            title: 'List - Clear',
            tooltip: 'Clear the list variable.'
        },
        ListSetValue: {
            icon: IconSetValue,
            title: 'List - Set Value',
            tooltip: 'Set the value to the specified cell of the list variable.'
        },
        ListExists: {
            icon: IconExists,
            title: 'List - Exists',
            tooltip: 'Check if the list variable exists, and save the action result to the result variable.'
        },
        ListDuplicate: {
            icon: IconDuplicate,
            title: 'List - Duplicate',
            tooltip: 'Duplicate the list variable.'
        },
        ListMerge: {
            icon: IconMerge,
            title: 'List - Merge',
            tooltip: 'Merge the list variables.'
        },
        ListRename: {
            icon: IconRename,
            title: 'List - Rename',
            tooltip: 'Rename the list variable.'
        },
        ListReverse: {
            icon: IconReverse,
            title: 'List - Reverse',
            tooltip: 'Reverse the list variable.'
        },
        ListShuffle: {
            icon: IconShuffle,
            title: 'List - Shuffle',
            tooltip: 'Shuffle the list variable.'
        },
        ListSort: {
            icon: IconSort,
            title: 'List - Sort',
            tooltip: 'Sort the list variable.'
        },
        ListSubtract: {
            icon: IconSubtract,
            title: 'List - Subtract',
            tooltip: 'Subtract the list variables.'
        },
        ListDistinct: {
            icon: IconDistinct,
            title: 'List - Distinct',
            tooltip: 'Distinct the list variable.'
        },
        ListSave: {
            icon: IconSave,
            title: 'List - Save',
            tooltip: 'Save the list variable to Clipboard or File.'
        },
        ListGetInfo: {
            icon: IconGetInfo,
            title: 'List - Get Info',
            tooltip: 'Get the Information of the list variable.'
        },
        ListColumnCreate: {
            icon: IconColumnCreate,
            title: 'Column - Create',
            tooltip: 'Create a new column in the list variable.'
        },
        ListColumnDelete: {
            icon: IconColumnDelete,
            title: 'Column - Delete',
            tooltip: 'Delete the specified column of the list variable.'
        },
        ListColumnDuplicate: {
            icon: IconColumnDuplicate,
            title: 'Column - Duplicate',
            tooltip: 'Duplicate the specified column of the list variable.'
        },
        ListColumnClear: {
            icon: IconColumnClear,
            title: 'Column - Clear',
            tooltip: 'Clear the specified column of the list variable.'
        },
        ListColumnExists: {
            icon: IconColumnExists,
            title: 'Column - Exists',
            tooltip: 'Check if the specified column exists in the list variable, and save the action result to the result variable.'
        },
        ListColumnMove: {
            icon: IconColumnMove,
            title: 'Column - Move',
            tooltip: 'Move the specified column to the specified position of the list variable.'
        },
        ListColumnRename: {
            icon: IconColumnRename,
            title: 'Column - Rename',
            tooltip: 'Rename the specified column of the list variable.'
        },
        ListRowAdd: {
            icon: IconRowAdd,
            title: 'Row - Add',
            tooltip: 'Add a new row to the list variable.'
        },
        ListRowInsert: {
            icon: IconRowInsert,
            title: 'Row - Insert',
            tooltip: 'Insert a new row to the specified position of the list variable.'
        },
        ListRowUpdate: {
            icon: IconRowUpdate,
            title: 'Row - Update',
            tooltip: 'Update the specified row of the list variable.'
        },
        ListRowDelete: {
            icon: IconRowDelete,
            title: 'Row - Delete',
            tooltip: 'Delete the specified row of the list variable.'
        },
        ListRowClear: {
            icon: IconRowClear,
            title: 'Row - Clear',
            tooltip: 'Clear the specified row of the list variable.'
        },
        ListRowMove: {
            icon: IconRowMove,
            title: 'Row - Move',
            tooltip: 'Move the specified row to the specified position of the list variable.'
        }
    }
}

export default Menu