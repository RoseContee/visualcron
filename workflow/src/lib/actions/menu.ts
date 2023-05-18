import { Menu as Conditions } from './conditions'
import { Menu as Errorhandling } from './error-handling'
import { Menu as Loops } from './loops'
import { Menu as Other } from './other'
import { Menu as Processes } from './processes'
import { Menu as Windows } from './windows'
import { Menu as Text } from './text'
import { Menu as Image } from './image'
import { Menu as Controls } from './controls'
import { Menu as Mouse } from './mouse'
import { Menu as OCR } from './ocr'
import { Menu as Variables } from './variables'
import { Menu as Keyboard } from './keyboard'
import { Menu as Clipboard } from './clipboard'
import { Menu as File } from './file'
import { Menu as Folder } from './folder'
import { Menu as List } from './list-variable'
import { Menu as Excel } from './excel'
import { Menu as ExcelCell } from './excel-cell'
import { Menu as ExcelRow } from './excel-row'
import { Menu as ExcelColumn } from './excel-column'
import { Menu as ExcelSheet } from './excel-sheet'
import { Menu as ExcelWorkbook } from './excel-workbook'
import { Menu as ExcelMacros } from './excel-macros'
import { Menu as WebMacro } from './web-macro'
import { Menu as WebTrigger } from './web-trigger'
import { Menu as WebBrowser } from './web-browser'

import { IActionsBoxMenu } from './types'

const ActionsboxMenu: IActionsBoxMenu = [
    Conditions, Errorhandling, Loops, Other, Processes, Windows,
    Text, Image, Controls, Mouse, OCR, Variables, Keyboard,
    Clipboard, File, Folder, List, Excel, ExcelCell, ExcelRow,
    ExcelColumn, ExcelSheet, ExcelWorkbook, ExcelMacros, WebMacro,
    WebTrigger, WebBrowser
]

export default ActionsboxMenu