import Action from './_action'
import { IImageTakeScreenshotProps } from '../../types'


class Image extends Action {
}


class ImageTakeScreenshot extends Image {
    props: IImageTakeScreenshotProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
    GetError(): string {
        return `The 'FilePath' property must be filled.`
    }
}

export { ImageTakeScreenshot }