import Action from './_action'
import {
    IFileWriteFileProps, IFileAppendFileProps, IFileDeleteFileProps,
    IFileCopyFileProps, IFileMoveFileProps, IFileFileExistsProps,
    IFileDownloadFileProps, IFileReadFileProps, IFileOpenFileProps,
    IFileRenameFileProps, IFileTouchFileProps, IFileGetFilesProps,
    IFileArchiveCompressProps, IFileArchiveExtractProps,
    IFileWaitForFileProps, IFileCreateShortcutProps,
    IFileEmptyRecycleBinProps,
    IBlockAreaIndex
} from '../../types'


class File extends Action {
    constructor(guid: string) {
        super(guid)
        this.minWidth = 320
    }
}


class FileWriteFile extends File {
    props: IFileWriteFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileAppendFile extends File {
    props: IFileAppendFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileDeleteFile extends File {
    props: IFileDeleteFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileCopyFile extends File {
    props: IFileCopyFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileMoveFile extends File {
    props: IFileMoveFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileFileExists extends File {
    props: IFileFileExistsProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileDownloadFile extends File {
    props: IFileDownloadFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileReadFile extends File {
    props: IFileReadFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileOpenFile extends File {
    props: IFileOpenFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileRenameFile extends File {
    props: IFileRenameFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileTouchFile extends File {
    props: IFileTouchFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileGetFiles extends File {
    props: IFileGetFilesProps
    constructor(guid: string) {
        super(guid)
        this.props = {
            body: null
        }
    }
    SetProps(props: IFileGetFilesProps) {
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

class FileArchiveCompress extends File {
    props: IFileArchiveCompressProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileArchiveExtract extends File {
    props: IFileArchiveExtractProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileWaitForFile extends File {
    props: IFileWaitForFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileCreateShortcut extends File {
    props: IFileCreateShortcutProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}

class FileEmptyRecycleBin extends File {
    props: IFileEmptyRecycleBinProps
    constructor(guid: string) {
        super(guid)
        this.emptyBody = true
        this.props = {}
    }
}

export {
    FileWriteFile, FileAppendFile, FileDeleteFile,
    FileCopyFile, FileMoveFile, FileFileExists,
    FileDownloadFile, FileReadFile, FileOpenFile,
    FileRenameFile, FileTouchFile, FileGetFiles,
    FileArchiveCompress, FileArchiveExtract,
    FileWaitForFile, FileCreateShortcut,
    FileEmptyRecycleBin
}