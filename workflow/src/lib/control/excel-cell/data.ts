import IconActivateCell from '../../../assets/icons/controls/excel-cell/activate-cell.png'
import IconSelectAddress from '../../../assets/icons/controls/excel-cell/select-address.png'
import IconSelectAllCells from '../../../assets/icons/controls/excel-cell/select-all-cells.png'
import IconSetCellValue from '../../../assets/icons/controls/excel-cell/set-cell-value.png'
import IconGetCellValue from '../../../assets/icons/controls/excel-cell/get-cell-value.png'
import IconClearCell from '../../../assets/icons/controls/excel-cell/clear-cell.png'
import IconDeleteCell from '../../../assets/icons/controls/excel-cell/delete-cell.png'
import IconInsertCell from '../../../assets/icons/controls/excel-cell/insert-cell.png'
import IconCopyCell from '../../../assets/icons/controls/excel-cell/copy-cell.png'
import IconCutCell from '../../../assets/icons/controls/excel-cell/cut-cell.png'
import IconMergeCells from '../../../assets/icons/controls/excel-cell/merge-cells.png'
import IconUnmergeCells from '../../../assets/icons/controls/excel-cell/unmerge-cells.png'
import IconPasteToCell from '../../../assets/icons/controls/excel-cell/paste-to-cell.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    ExcelCellActivateCell: {
        icon: IconActivateCell,
        title: 'Activate Cell',
        tooltip: 'Activate the specified cell.'
    },
    ExcelCellSelectAddress: {
        icon: IconSelectAddress,
        title: 'Select Address',
        tooltip: 'Select the specified address.'
    },
    ExcelCellSelectAllCells: {
        icon: IconSelectAllCells,
        title: 'Select All Cells',
        tooltip: 'Select all cells in the current worksheet.'
    },
    ExcelCellSetCellValue: {
        icon: IconSetCellValue,
        title: 'Set Cell Value',
        tooltip: 'Set the value to the specified address.'
    },
    ExcelCellGetCellValue: {
        icon: IconGetCellValue,
        title: 'Get Cell Value',
        tooltip: 'Get the value of the specified cell, and save to the specified variable.'
    },
    ExcelCellClearCell: {
        icon: IconClearCell,
        title: 'Clear Cell',
        tooltip: 'Clear the specified cell.'
    },
    ExcelCellDeleteCell: {
        icon: IconDeleteCell,
        title: 'Delete Cell',
        tooltip: 'Delete the specified cell.'
    },
    ExcelCellInsertCell: {
        icon: IconInsertCell,
        title: 'Insert Cell',
        tooltip: 'Insert cell to the specified address.'
    },
    ExcelCellCopyCell: {
        icon: IconCopyCell,
        title: 'Copy Cell',
        tooltip: 'Copy the specified cell.'
    },
    ExcelCellCutCell: {
        icon: IconCutCell,
        title: 'Cut Cell',
        tooltip: 'Cut the specified cell.'
    },
    ExcelCellMergeCells: {
        icon: IconMergeCells,
        title: 'Merge Cells',
        tooltip: 'Merge the specified cells.'
    },
    ExcelCellUnmergeCells: {
        icon: IconUnmergeCells,
        title: 'Unmerge Cells',
        tooltip: 'Unmerge the specified cells.'
    },
    ExcelCellPasteToCell: {
        icon: IconPasteToCell,
        title: 'Paste To Cell',
        tooltip: 'Paste value from Clipboard to the specified cell.'
    }
}

export default Data