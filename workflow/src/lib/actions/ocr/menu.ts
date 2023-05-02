import { IActionGroup } from '../index'

import IconSearchTextAndClick from '../../../assets/icons/actions/ocr/search-text-and-click.png'
import IconSearchTextAndHover from '../../../assets/icons/actions/ocr/search-text-and-hover.png'
import IconRecognizeAndGetText from '../../../assets/icons/actions/ocr/recognize-and-get-text.png'
import IconWaitForText from '../../../assets/icons/actions/ocr/wait-for-text.png'

const Menu: IActionGroup = {
    title: 'OCR',
    actions: {
        OCRSearchTextAndClick: {
            icon: IconSearchTextAndClick,
            title: 'Search Text and Click',
            tooltip: 'Find the position of the specified text from the screen, and simulate a mouse click by founded position.'
        },
        OCRSearchTextAndHover: {
            icon: IconSearchTextAndHover,
            title: 'Search Text and Hover',
            tooltip: 'Find the position of the specified text from the screen, and simulate a mouse move to founded position.'
        },
        OCRRecognizeAndGetText: {
            icon: IconRecognizeAndGetText,
            title: 'Recognize and Get Text',
            tooltip: 'Extract text from the specified position of screen, and save to specified variable.'
        },
        OCRWaitForText: {
            icon: IconWaitForText,
            title: 'Wait For Text',
            tooltip: 'Waits for the specific text to appears in the specified area of screen.'
        }
    }
}

export default Menu