import { Base } from '../base'

class Image extends Base {
    constructor(activityId: string) {
        super(activityId)
    }
}


interface IImageTakeScreenshotProps {
    displayName?: string
    [key: string]: any
}

class ImageTakeScreenshot extends Image {
    props: IImageTakeScreenshotProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
    GetError(): string {
        return `The 'FilePath' property must be filled.`
    }
}


export { ImageTakeScreenshot }
export { type IImageTakeScreenshotProps }