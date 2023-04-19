import { Base } from '../base'
import { IBlockAreaIndex } from '../index'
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
    sourceFolder: string,
    destinationFolder: string
}

class FolderCopyFolder extends Folder {
    data: IFolderCopyFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            sourceFolder: '',
            destinationFolder: ''
        }
    }
}


interface IFolderCreateFolderData {
    folderPath: string
}

class FolderCreateFolder extends Folder {
    data: IFolderCreateFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: ''
        }
    }
}


interface IFolderDeleteFolderData {
    folderPath: string,
    recursive: boolean
}

class FolderDeleteFolder extends Folder {
    data: IFolderDeleteFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: '',
            recursive: true
        }
    }
}


interface IFolderEmptyFolderData {
    folderPath: string
}

class FolderEmptyFolder extends Folder {
    data: IFolderEmptyFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: ''
        }
    }
}


interface IFolderFolderExistsData {
    folderPath: string
}

class FolderFolderExists extends Folder {
    data: IFolderFolderExistsData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: ''
        }
    }
}


interface IFolderMoveFolderData {
    sourceFolder: string,
    destinationFolder: string
}

class FolderMoveFolder extends Folder {
    data: IFolderMoveFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            sourceFolder: '',
            destinationFolder: ''
        }
    }
}


interface IFolderOpenFolderData {
    folderPath: string
}

class FolderOpenFolder extends Folder {
    data: IFolderOpenFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: ''
        }
    }
}


interface IFolderRenameFolderData {
    folderPath: string,
    newName: string
}

class FolderRenameFolder extends Folder {
    data: IFolderRenameFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: '',
            newName: '',
        }
    }
}


interface IFolderTouchFolderData {
    folderPath: string
}

class FolderTouchFolder extends Folder {
    data: IFolderTouchFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: ''
        }
    }
}


interface IFolderGetFoldersData {
    folderPath: string,
    body: Base | null
}

class FolderGetFolders extends Folder {
    data: IFolderGetFoldersData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: '',
            body: null
        }
    }
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.data.body = super.GetNewActivity(action, where, this.data.body)
        this.ForceRedering()
    }
    RemoveChild(index: number) {
        if (this.data.body?.index === index) this.data.body = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError() {
        super.CheckError()
        this.data.body?.CheckError()
    }
}


interface IFolderWaitForFolderData {
    folderPath: string,
    waitForFolder: number,
    throwException: boolean
}

class FolderWaitForFolder extends Folder {
    data: IFolderWaitForFolderData
    constructor(index: number) {
        super(index)
        this.data = {
            folderPath: '',
            waitForFolder: 10000,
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