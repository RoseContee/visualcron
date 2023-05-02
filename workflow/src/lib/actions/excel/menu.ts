import { IActionGroup } from '../index'

import IconNewExcel from '../../../assets/icons/actions/excel/new-excel.png'
import IconAttachToExcel from '../../../assets/icons/actions/excel/attach-to-excel.png'
import IconQuitExcel from '../../../assets/icons/actions/excel/quit-excel.png'
import IconSetExcelVisibility from '../../../assets/icons/actions/excel/set-excel-visibility.png'
import IconSetExcelInteractivity from '../../../assets/icons/actions/excel/set-excel-interactivity.png'
import IconSetDisplayAlerts from '../../../assets/icons/actions/excel/set-display-alerts.png'
import IconSetFullScreenMode from '../../../assets/icons/actions/excel/set-full-screen-mode.png'

const Menu: IActionGroup = {
    title: 'Excel',
    actions: {
        ExcelNewExcel: {
            icon: IconNewExcel,
            title: 'New Excel',
            tooltip: 'Create a new Excel application.'
        },
        ExcelAttachToExcel: {
            icon: IconAttachToExcel,
            title: 'Attach To Excel',
            tooltip: 'Attach to the Excel application.'
        },
        ExcelQuitExcel: {
            icon: IconQuitExcel,
            title: 'Quit Excel',
            tooltip: 'Quit the Excel application.'
        },
        ExcelSetExcelVisibility: {
            icon: IconSetExcelVisibility,
            title: 'Set Excel Visibility',
            tooltip: 'Set the visibility property of the Excel application.'
        },
        ExcelSetExcelInteractivity: {
            icon: IconSetExcelInteractivity,
            title: 'Set Excel Interactivity',
            tooltip: 'Set the interactivity property of the Excel application. True if Microsoft Excel is in interactive mode; this property is usually True. If you se this property to False, Excel blocks all input from the keyboard and mouse (except input to dialog boxes that are displayed by your code).'
        },
        ExcelSetDisplayAlerts: {
            icon: IconSetDisplayAlerts,
            title: 'Set Display Alerts',
            tooltip: 'Set the display alerts property of the Excel application. True if Microsoft Excel displays certain alerts and messages while a macro is running.'
        },
        ExcelSetFullScreenMode: {
            icon: IconSetFullScreenMode,
            title: 'Set Full Screen Mode',
            tooltip: 'Set the full screen mode property of the Excel application.'
        }
    }
}

export default Menu