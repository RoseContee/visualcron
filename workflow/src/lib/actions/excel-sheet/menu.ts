import { IActionGroup } from '../index'

import IconActivateSheet from '../../../assets/icons/actions/excel-sheet/activate-sheet.png'
import IconSelectAllSheets from '../../../assets/icons/actions/excel-sheet/select-all-sheets.png'
import IconSelectSheet from '../../../assets/icons/actions/excel-sheet/select-sheet.png'
import IconCreateSheet from '../../../assets/icons/actions/excel-sheet/create-sheet.png'
import IconDeleteSheet from '../../../assets/icons/actions/excel-sheet/delete-sheet.png'
import IconHideSheet from '../../../assets/icons/actions/excel-sheet/hide-sheet.png'
import IconShowSheet from '../../../assets/icons/actions/excel-sheet/show-sheet.png'
import IconCopySheet from '../../../assets/icons/actions/excel-sheet/copy-sheet.png'
import IconMoveSheet from '../../../assets/icons/actions/excel-sheet/move-sheet.png'
import IconRenameSheet from '../../../assets/icons/actions/excel-sheet/rename-sheet.png'
import IconProtectSheet from '../../../assets/icons/actions/excel-sheet/protect-sheet.png'
import IconUnprotectSheet from '../../../assets/icons/actions/excel-sheet/unprotect-sheet.png'
import IconSetPageOrientation from '../../../assets/icons/actions/excel-sheet/set-page-orientation.png'

const Menu: IActionGroup = {
    title: 'Excel Sheet',
    actions: {
        ExcelSheetActivateSheet: {
            icon: IconActivateSheet,
            title: 'Activate Sheet',
            tooltip: 'Activate the specified sheet.'
        },
        ExcelSheetSelectAllSheets: {
            icon: IconSelectAllSheets,
            title: 'Select All Sheets',
            tooltip: 'Selete all sheets in the current workbook.'
        },
        ExcelSheetSelectSheet: {
            icon: IconSelectSheet,
            title: 'Select Sheet',
            tooltip: 'Select the specified sheet.'
        },
        ExcelSheetCreateSheet: {
            icon: IconCreateSheet,
            title: 'Create Sheet',
            tooltip: 'Create a new sheet.'
        },
        ExcelSheetDeleteSheet: {
            icon: IconDeleteSheet,
            title: 'Delete Sheet',
            tooltip: 'Delete the specified sheet.'
        },
        ExcelSheetHideSheet: {
            icon: IconHideSheet,
            title: 'Hide Sheet',
            tooltip: 'Hide the specified sheet.'
        },
        ExcelSheetShowSheet: {
            icon: IconShowSheet,
            title: 'Show Sheet',
            tooltip: 'Show the specified sheet.'
        },
        ExcelSheetCopySheet: {
            icon: IconCopySheet,
            title: 'Copy Sheet',
            tooltip: 'Copy the specified sheet.'
        },
        ExcelSheetMoveSheet: {
            icon: IconMoveSheet,
            title: 'Move Sheet',
            tooltip: 'Move the specified sheet to the specified position.'
        },
        ExcelSheetRenameSheet: {
            icon: IconRenameSheet,
            title: 'Rename Sheet',
            tooltip: 'Rename the specified sheet.'
        },
        ExcelSheetProtectSheet: {
            icon: IconProtectSheet,
            title: 'Protect Sheet',
            tooltip: 'Protect the specified sheet with password.'
        },
        ExcelSheetUnprotectSheet: {
            icon: IconUnprotectSheet,
            title: 'Unprotect Sheet',
            tooltip: 'Unprotect the specified sheet with password.'
        },
        ExcelSheetSetPageOrientation: {
            icon: IconSetPageOrientation,
            title: 'Set Page Orientation',
            tooltip: 'Set the page orientation of the specified sheet.'
        }
    }
}

export default Menu