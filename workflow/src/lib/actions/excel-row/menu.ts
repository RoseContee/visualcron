import { IActionGroup } from '../index'

import IconSelectRow from '../../../assets/icons/actions/excel-row/select-row.png'
import IconSetRowValue from '../../../assets/icons/actions/excel-row/set-row-value.png'
import IconClearRow from '../../../assets/icons/actions/excel-row/clear-row.png'
import IconDeleteRow from '../../../assets/icons/actions/excel-row/delete-row.png'
import IconInsertRow from '../../../assets/icons/actions/excel-row/insert-row.png'
import IconCopyRow from '../../../assets/icons/actions/excel-row/copy-row.png'
import IconCutRow from '../../../assets/icons/actions/excel-row/cut-row.png'
import IconMergeRows from '../../../assets/icons/actions/excel-row/merge-rows.png'
import IconUnmergeRows from '../../../assets/icons/actions/excel-row/unmerge-rows.png'

const Menu: IActionGroup = {
    title: 'Excel Row',
    actions: {
        ExcelRowSelectRow: {
            icon: IconSelectRow,
            title: 'Select Row',
            tooltip: 'Select the specified row.'
        },
        ExcelRowSetRowValue: {
            icon: IconSetRowValue,
            title: 'Set Row Value',
            tooltip: 'Set the value to the specified row.'
        },
        ExcelRowClearRow: {
            icon: IconClearRow,
            title: 'Clear Row',
            tooltip: 'Clear the specified row.'
        },
        ExcelRowDeleteRow: {
            icon: IconDeleteRow,
            title: 'Delete Row',
            tooltip: 'Delete the specified row.'
        },
        ExcelRowInsertRow: {
            icon: IconInsertRow,
            title: 'Insert Row',
            tooltip: 'Insert row to specified address'
        },
        ExcelRowCopyRow: {
            icon: IconCopyRow,
            title: 'Copy Row',
            tooltip: 'Copy the specified row.'
        },
        ExcelRowCutRow: {
            icon: IconCutRow,
            title: 'Cut Row',
            tooltip: 'Cut the specified row.'
        },
        ExcelRowMergeRows: {
            icon: IconMergeRows,
            title: 'Merge Rows',
            tooltip: 'Merge the specified rows.'
        },
        ExcelRowUnmergeRows: {
            icon: IconUnmergeRows,
            title: 'Unmerge Rows',
            tooltip: 'Unmerge the specified rows.'
        }
    }
}

export default Menu