import { Base } from '../base'
import Data from './data'

class Folder extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}
class FolderCopyFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FolderCreateFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FolderDeleteFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            recursive: true
        }
    }
}
class FolderEmptyFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FolderFolderExists extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FolderMoveFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FolderOpenFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FolderRenameFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}
class FolderTouchFolder extends Folder {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FolderGetFolders extends Folder {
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
class FolderWaitForFolder extends Folder {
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
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder,
    FolderEmptyFolder, FolderFolderExists, FolderMoveFolder,
    FolderOpenFolder, FolderRenameFolder, FolderTouchFolder,
    FolderGetFolders, FolderWaitForFolder
}