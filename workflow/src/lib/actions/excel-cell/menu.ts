import { IActionGroup } from '../index'

import IconActivateCell from '../../../assets/icons/actions/excel-cell/activate-cell.png'
import IconSelectAddress from '../../../assets/icons/actions/excel-cell/select-address.png'
import IconSelectAllCells from '../../../assets/icons/actions/excel-cell/select-all-cells.png'
import IconSetCellValue from '../../../assets/icons/actions/excel-cell/set-cell-value.png'
import IconGetCellValue from '../../../assets/icons/actions/excel-cell/get-cell-value.png'
import IconClearCell from '../../../assets/icons/actions/excel-cell/clear-cell.png'
import IconDeleteCell from '../../../assets/icons/actions/excel-cell/delete-cell.png'
import IconInsertCell from '../../../assets/icons/actions/excel-cell/insert-cell.png'
import IconCopyCell from '../../../assets/icons/actions/excel-cell/copy-cell.png'
import IconCutCell from '../../../assets/icons/actions/excel-cell/cut-cell.png'
import IconMergeCells from '../../../assets/icons/actions/excel-cell/merge-cells.png'
import IconUnmergeCells from '../../../assets/icons/actions/excel-cell/unmerge-cells.png'
import IconPasteToCell from '../../../assets/icons/actions/excel-cell/paste-to-cell.png'

const Menu: IActionGroup = {
    title: 'Excel Cell',
    actions: {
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
}

export default Menu