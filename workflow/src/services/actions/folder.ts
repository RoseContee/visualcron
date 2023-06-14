import Action from './_action'
import {
    IFolderCopyFolderProps, IFolderCreateFolderProps,
    IFolderDeleteFolderProps, IFolderEmptyFolderProps,
    IFolderFolderExistsProps, IFolderMoveFolderProps,
    IFolderOpenFolderProps, IFolderRenameFolderProps,
    IFolderTouchFolderProps, IFolderGetFoldersProps,
    IFolderWaitForFolderProps,
    IBlockAreaIndex
} from '../../types'


class Folder extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class FolderCopyFolder extends Folder {
    props: IFolderCopyFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderCreateFolder extends Folder {
    props: IFolderCreateFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderDeleteFolder extends Folder {
    props: IFolderDeleteFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderEmptyFolder extends Folder {
    props: IFolderEmptyFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderFolderExists extends Folder {
    props: IFolderFolderExistsProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderMoveFolder extends Folder {
    props: IFolderMoveFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderOpenFolder extends Folder {
    props: IFolderOpenFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderRenameFolder extends Folder {
    props: IFolderRenameFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderTouchFolder extends Folder {
    props: IFolderTouchFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FolderGetFolders extends Folder {
    props: IFolderGetFoldersProps
    constructor(guid: string) {
        super(guid)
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
    AddActivity(where: IBlockAreaIndex, action: Action) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
        this.ForceRendering()
    }
    RemoveChild(guid: string) {
        if (this.props.body?.guid === guid) this.props.body = null
    }
    Search(guid: string): Action | undefined {
        return super.Search(guid) ?? this.props.body?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}

class FolderWaitForFolder extends Folder {
    props: IFolderWaitForFolderProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

export {
    FolderCopyFolder, FolderCreateFolder, FolderDeleteFolder,
    FolderEmptyFolder, FolderFolderExists, FolderMoveFolder,
    FolderOpenFolder, FolderRenameFolder, FolderTouchFolder,
    FolderGetFolders, FolderWaitForFolder
}