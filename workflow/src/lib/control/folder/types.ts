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


interface IFolderCopyFolderData {
    source: string,
    destination: string
}
type IFolderCopyFolderValueField = 'source' | 'destination'

class FolderCopyFolder extends Folder {
    data: IFolderCopyFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}


interface IFolderCreateFolderData {
    path: string
}
type IFolderCreateFolderValueField = 'path'

class FolderCreateFolder extends Folder {
    data: IFolderCreateFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFolderDeleteFolderData {
    path: string,
    recursive: boolean
}
type IFolderDeleteFolderValueField = 'path' | 'recursive'

class FolderDeleteFolder extends Folder {
    data: IFolderDeleteFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            recursive: true
        }
    }
}


interface IFolderEmptyFolderData {
    path: string
}
type IFolderEmptyFolderValueField = 'path'

class FolderEmptyFolder extends Folder {
    data: IFolderEmptyFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFolderFolderExistsData {
    path: string
}
type IFolderFolderExistsValueField = 'path'

class FolderFolderExists extends Folder {
    data: IFolderFolderExistsData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFolderMoveFolderData {
    source: string,
    destination: string
}
type IFolderMoveFolderValueField = 'source' | 'destination'

class FolderMoveFolder extends Folder {
    data: IFolderMoveFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}


interface IFolderOpenFolderData {
    path: string
}
type IFolderOpenFolderValueField = 'path'

class FolderOpenFolder extends Folder {
    data: IFolderOpenFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFolderRenameFolderData {
    path: string,
    newName: string
}
type IFolderRenameFolderValueField = 'path' | 'newName'

class FolderRenameFolder extends Folder {
    data: IFolderRenameFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}


interface IFolderTouchFolderData {
    path: string
}
type IFolderTouchFolderValueField = 'path'

class FolderTouchFolder extends Folder {
    data: IFolderTouchFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFolderGetFoldersData {
    name: string,
    body: Base | null
}
type IFolderGetFoldersValueField = 'name'

class FolderGetFolders extends Folder {
    data: IFolderGetFoldersData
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
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}


interface IFolderWaitForFolderData {
    path: string,
    wait: number,
    throwException: boolean
}
type IFolderWaitForFolderValueField = 'path' | 'wait' | 'throwException'

class FolderWaitForFolder extends Folder {
    data: IFolderWaitForFolderData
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
export {
    type IFolderCopyFolderData, type IFolderCreateFolderData,
    type IFolderDeleteFolderData, type IFolderEmptyFolderData,
    type IFolderFolderExistsData, type IFolderMoveFolderData,
    type IFolderOpenFolderData, type IFolderRenameFolderData,
    type IFolderTouchFolderData, type IFolderGetFoldersData,
    type IFolderWaitForFolderData
}
export {
    type IFolderCopyFolderValueField, type IFolderCreateFolderValueField,
    type IFolderDeleteFolderValueField, type IFolderEmptyFolderValueField,
    type IFolderFolderExistsValueField, type IFolderMoveFolderValueField,
    type IFolderOpenFolderValueField, type IFolderRenameFolderValueField,
    type IFolderTouchFolderValueField, type IFolderGetFoldersValueField,
    type IFolderWaitForFolderValueField
}