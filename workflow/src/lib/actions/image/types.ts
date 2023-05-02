import { Base } from '../base'

class Image extends Base {
    constructor(index: number) {
        super(index)
    }
}


interface IImageTakeScreenshotProps {
    displayName?: string
    [key: string]: any
}

class ImageTakeScreenshot extends Image {
    props: IImageTakeScreenshotProps
    constructor(index: number) {
        super(index)
        this.props = {}
    }
    GetError(): string {
        return `The 'FilePath' property must be filled.`
    }
}


export { ImageTakeScreenshot }
export { type IImageTakeScreenshotProps }