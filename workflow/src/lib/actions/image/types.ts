import { Base } from '../base'
import Data from './data'

class Image extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
    }
}


interface IImageTakeScreenshotData {}

class ImageTakeScreenshot extends Image {
    data: IImageTakeScreenshotData
    constructor(index: number) {
        super(index)
        this.data = {}
    }
    GetError(): string {
        return `The 'FilePath' property must be filled.`
    }
}


export { ImageTakeScreenshot }
export { type IImageTakeScreenshotData }