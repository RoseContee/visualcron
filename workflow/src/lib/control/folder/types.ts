import { Base } from '../index'
import Data from './data'

class Folder extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class CopyFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class CreateFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class DeleteFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            recursive: true
        }
    }
}
class EmptyFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FolderExists extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class MoveFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class OpenFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class RenameFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}
class TouchFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class GetFolders extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            name: '',
            body: null
        }
    }
    AddActivity(which: null, where: number, control: Base) {
        super.AddActivity(which, where, control, this.data.body)
    }
    AddNewActivity(which: string | number | null, activity: Base) {
        this.data.body = activity
    }
    RemoveChild(index: number): void {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}
class WaitForFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            wait: 10000,
            throwException: true
        }
    }
}

export {
    CopyFolder, CreateFolder, DeleteFolder, EmptyFolder, FolderExists,
    MoveFolder, OpenFolder, RenameFolder, TouchFolder, GetFolders,
    WaitForFolder
}