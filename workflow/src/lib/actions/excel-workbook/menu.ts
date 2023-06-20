import { IActionGroup } from '../index'

import IconActivateWorkbook from '../../../assets/icons/actions/excel-workbook/activate-workbook.png'
import IconOpenWorkbook from '../../../assets/icons/actions/excel-workbook/open-workbook.png'
import IconCloseWorkbook from '../../../assets/icons/actions/excel-workbook/close-workbook.png'
import IconCloseWorkbooks from '../../../assets/icons/actions/excel-workbook/close-workbooks.png'
import IconCreateWorkbook from '../../../assets/icons/actions/excel-workbook/create-workbook.png'
import IconSaveWorkbook from '../../../assets/icons/actions/excel-workbook/save-workbook.png'
import IconSaveAsWorkbook from '../../../assets/icons/actions/excel-workbook/save-as-workbook.png'
import IconSaveCopyAsWorkbook from '../../../assets/icons/actions/excel-workbook/save-copy-as-workbook.png'
import IconProtectWorkbook from '../../../assets/icons/actions/excel-workbook/protect-workbook.png'
import IconUnprotectWorkbook from '../../../assets/icons/actions/excel-workbook/unprotect-workbook.png'
import IconPrintWorkbook from '../../../assets/icons/actions/excel-workbook/print-workbook.png'
import IconZoomWorkbook from '../../../assets/icons/actions/excel-workbook/zoom-workbook.png'
import IconFreezeWorkbookPanes from '../../../assets/icons/actions/excel-workbook/freeze-workbook-panes.png'
import IconUnfreezeWorkbookPanes from '../../../assets/icons/actions/excel-workbook/unfreeze-workbook-panes.png'
import IconGetInfoWorkbook from '../../../assets/icons/actions/excel-workbook/get-info-workbook.png'

const Menu: IActionGroup = {
    title: 'Excel Workbook',
    actions: {
        ExcelWorkbookActivateWorkbook: {
            icon: IconActivateWorkbook,
            title: 'Activate Workbook',
            tooltip: 'Activate the specified workbook'
        },
        ExcelWorkbookOpenWorkbook: {
            icon: IconOpenWorkbook,
            title: 'Open Workbook',
            tooltip: 'Open the specified workbook'
        },
        ExcelWorkbookCloseWorkbook: {
            icon: IconCloseWorkbook,
            title: 'Close Workbook',
            tooltip: 'Close the specified workbook'
        },
        ExcelWorkbookCloseWorkbooks: {
            icon: IconCloseWorkbooks,
            title: 'Close Workbooks',
            tooltip: 'Close all workbooks in the Excel application.'
        },
        ExcelWorkbookCreateWorkbook: {
            icon: IconCreateWorkbook,
            title: 'Create Workbook',
            tooltip: 'Create a new workbook.'
        },
        ExcelWorkbookSaveWorkbook: {
            icon: IconSaveWorkbook,
            title: 'Save Workbook',
            tooltip: 'Save the specified workbook'
        },
        ExcelWorkbookSaveAsWorkbook: {
            icon: IconSaveAsWorkbook,
            title: 'Save As Workbook',
            tooltip: 'Save as the specified workbook'
        },
        ExcelWorkbookSaveCopyAsWorkbook: {
            icon: IconSaveCopyAsWorkbook,
            title: 'Save Copy As Workbook',
            tooltip: 'Save as a copy of the specified workbook'
        },
        ExcelWorkbookProtectWorkbook: {
            icon: IconProtectWorkbook,
            title: 'Protect Workbook',
            tooltip: 'Protect the specified workbook with password.'
        },
        ExcelWorkbookUnprotectWorkbook: {
            icon: IconUnprotectWorkbook,
            title: 'Unprotect Workbook',
            tooltip: 'Unprotect the specified workbook with password.'
        },
        ExcelWorkbookPrintWorkbook: {
            icon: IconPrintWorkbook,
            title: 'Print Workbook',
            tooltip: 'Print the specified workbook'
        },
        ExcelWorkbookZoomWorkbook: {
            icon: IconZoomWorkbook,
            title: 'Zoom Workbook',
            tooltip: 'Zoom the specified workbook'
        },
        ExcelWorkbookFreezeWorkbookPanes: {
            icon: IconFreezeWorkbookPanes,
            title: 'Freeze Workbook Panes',
            tooltip: 'Freeze panes on the specified workbook.'
        },
        ExcelWorkbookUnfreezeWorkbookPanes: {
            icon: IconUnfreezeWorkbookPanes,
            title: 'Unfreeze Workbook Panes',
            tooltip: 'Unfreeze panes on the specified workbook.'
        },
        ExcelWorkbookGetInfoWorkbook: {
            icon: IconGetInfoWorkbook,
            title: 'Get Info Workbook',
            tooltip: 'Get the information of the specified workbook.'
        }
    }
}

export default Menu