import { IActionGroup } from '../index'

import IconSelectColumn from '../../../assets/icons/actions/excel-column/select-column.png'
import IconSetColumnValue from '../../../assets/icons/actions/excel-column/set-column-value.png'
import IconClearColumn from '../../../assets/icons/actions/excel-column/clear-column.png'
import IconDeleteColumn from '../../../assets/icons/actions/excel-column/delete-column.png'
import IconInsertColumn from '../../../assets/icons/actions/excel-column/insert-column.png'
import IconCopyColumn from '../../../assets/icons/actions/excel-column/copy-column.png'
import IconCutColumn from '../../../assets/icons/actions/excel-column/cut-column.png'
import IconMergeColumns from '../../../assets/icons/actions/excel-column/merge-columns.png'
import IconUnmergeColumns from '../../../assets/icons/actions/excel-column/unmerge-columns.png'

const Menu: IActionGroup = {
    title: 'Excel Column',
    actions: {
        ExcelColumnSelectColumn: {
            icon: IconSelectColumn,
            title: 'Select Column',
            tooltip: 'Select the specified column.'
        },
        ExcelColumnSetColumnValue: {
            icon: IconSetColumnValue,
            title: 'Set Column Value',
            tooltip: 'Set the value to the specified column.'
        },
        ExcelColumnClearColumn: {
            icon: IconClearColumn,
            title: 'Clear Column',
            tooltip: 'Clear the specified column.'
        },
        ExcelColumnDeleteColumn: {
            icon: IconDeleteColumn,
            title: 'Delete Column',
            tooltip: 'Delete the specified column.'
        },
        ExcelColumnInsertColumn: {
            icon: IconInsertColumn,
            title: 'Insert Column',
            tooltip: 'Insert column to specified address'
        },
        ExcelColumnCopyColumn: {
            icon: IconCopyColumn,
            title: 'Copy Column',
            tooltip: 'Copy the specified column.'
        },
        ExcelColumnCutColumn: {
            icon: IconCutColumn,
            title: 'Cut Column',
            tooltip: 'Cut the specified column.'
        },
        ExcelColumnMergeColumns: {
            icon: IconMergeColumns,
            title: 'Merge Columns',
            tooltip: 'Merge the specified columns.'
        },
        ExcelColumnUnmergeColumns: {
            icon: IconUnmergeColumns,
            title: 'Unmerge Columns',
            tooltip: 'Unmerge the specified columns.'
        }
    }
}

export default Menu