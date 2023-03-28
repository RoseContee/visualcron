import IconSelectColumn from '../../../assets/icons/controls/excel-column/select-column.png'
import IconSetColumnValue from '../../../assets/icons/controls/excel-column/set-column-value.png'
import IconClearColumn from '../../../assets/icons/controls/excel-column/clear-column.png'
import IconDeleteColumn from '../../../assets/icons/controls/excel-column/delete-column.png'
import IconInsertColumn from '../../../assets/icons/controls/excel-column/insert-column.png'
import IconCopyColumn from '../../../assets/icons/controls/excel-column/copy-column.png'
import IconCutColumn from '../../../assets/icons/controls/excel-column/cut-column.png'
import IconMergeColumns from '../../../assets/icons/controls/excel-column/merge-columns.png'
import IconUnmergeColumns from '../../../assets/icons/controls/excel-column/unmerge-columns.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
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

export default Data