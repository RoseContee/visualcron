import { Base } from '../base'
import { IBlockAreaIndex } from '../index'

class Folder extends Base {
    constructor(activityId: string) {
        super(activityId)
        this.width = 320
    }
}


interface IFolderCopyFolderProps {
    displayName?: string
    sourceFolder?: string
    destinationFolder?: string
    [key: string]: any
}

class FolderCopyFolder extends Folder {
    props: IFolderCopyFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderCreateFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

class FolderCreateFolder extends Folder {
    props: IFolderCreateFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderDeleteFolderProps {
    displayName?: string
    folderPath?: string
    recursive?: boolean
    [key: string]: any
}

class FolderDeleteFolder extends Folder {
    props: IFolderDeleteFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderEmptyFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

class FolderEmptyFolder extends Folder {
    props: IFolderEmptyFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderFolderExistsProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

class FolderFolderExists extends Folder {
    props: IFolderFolderExistsProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderMoveFolderProps {
    displayName?: string
    sourceFolder?: string
    destinationFolder?: string
    [key: string]: any
}

class FolderMoveFolder extends Folder {
    props: IFolderMoveFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderOpenFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

class FolderOpenFolder extends Folder {
    props: IFolderOpenFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderRenameFolderProps {
    displayName?: string
    folderPath?: string
    newName?: string
    [key: string]: any
}

class FolderRenameFolder extends Folder {
    props: IFolderRenameFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderTouchFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

class FolderTouchFolder extends Folder {
    props: IFolderTouchFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFolderGetFoldersProps {
    displayName?: string
    folderPath?: string
    body: Base | null
    [key: string]: any
}

class FolderGetFolders extends Folder {
    props: IFolderGetFoldersProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {
            body: null
        }
    }
    SetProps(props: IFolderGetFoldersProps) {
        for (const key in props) {
            if (['body'].includes(key)) {
                props[key] = this.NewAction(props[key])
            }
            this.props[key] = props[key]
        }
    }
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRedering()
    }
    RemoveChild(activityId: string) {
        if (this.props.body?.activityId === activityId) this.props.body = null
    }
    Search(activityId: string): Base | undefined {
        return super.Search(activityId) ?? this.props.body?.Search(activityId)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}


interface IFolderWaitForFolderProps {
    displayName?: string
    folderPath?: string
    waitForFolder?: number
    throwException?: boolean
    [key: string]: any
}

class FolderWaitForFolder extends Folder {
    props: IFolderWaitForFolderProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


export {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder,
    FolderEmptyFolder, FolderFolderExists, FolderMoveFolder,
    FolderOpenFolder, FolderRenameFolder, FolderTouchFolder,
    FolderGetFolders, FolderWaitForFolder
}
export {
    type IFolderCopyFolderProps, type IFolderCreateFolderProps,
    type IFolderDeleteFolderProps, type IFolderEmptyFolderProps,
    type IFolderFolderExistsProps, type IFolderMoveFolderProps,
    type IFolderOpenFolderProps, type IFolderRenameFolderProps,
    type IFolderTouchFolderProps, type IFolderGetFoldersProps,
    type IFolderWaitForFolderProps
}