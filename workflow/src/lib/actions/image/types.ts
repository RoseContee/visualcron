import { Base } from '../base'

class Image extends Base {
    constructor(guid: string) {
        super(guid)
    }
}


interface IImageTakeScreenshotProps {
    displayName?: string
    [key: string]: any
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
export { type IImageTakeScreenshotProps }