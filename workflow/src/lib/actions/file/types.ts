import { Base } from '../base'
import { IBlockAreaIndex } from '../index'

class File extends Base {
    constructor(guid: string) {
        super(guid)
        this.width = 320
    }
}


interface IFileWriteFileProps {
    displayName?: string
    filePath?: string
    text?: string
    [key: string]: any
}

class FileWriteFile extends File {
    props: IFileWriteFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileAppendFileProps {
    displayName?: string
    filePath?: string
    text?: string
    [key: string]: any
}

class FileAppendFile extends File {
    props: IFileAppendFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileDeleteFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

class FileDeleteFile extends File {
    props: IFileDeleteFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileCopyFileProps {
    displayName?: string
    sourceFilePath?: string,
    destinationFilePath?: string
    [key: string]: any
}

class FileCopyFile extends File {
    props: IFileCopyFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileMoveFileProps {
    displayName?: string
    sourceFilePath?: string,
    destinationFilePath?: string
    [key: string]: any
}

class FileMoveFile extends File {
    props: IFileMoveFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileFileExistsProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

class FileFileExists extends File {
    props: IFileFileExistsProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileDownloadFileProps {
    displayName?: string
    url?: string,
    filePath?: string
    [key: string]: any
}

class FileDownloadFile extends File {
    props: IFileDownloadFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileReadFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

class FileReadFile extends File {
    props: IFileReadFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileOpenFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

class FileOpenFile extends File {
    props: IFileOpenFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileRenameFileProps {
    displayName?: string
    filePath?: string
    newName?: string
    [key: string]: any
}

class FileRenameFile extends File {
    props: IFileRenameFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileTouchFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

class FileTouchFile extends File {
    props: IFileTouchFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileGetFilesProps {
    displayName?: string
    filePath?: string,
    body: Base | null
    [key: string]: any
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
    AddActivity(where: IBlockAreaIndex, action: Base) {
        this.props.body = super.GetNewActivity(action, where, this.props.body)
    }
    RemoveChild(guid: string) {
        if (this.props.body?.guid === guid) this.props.body = null
    }
    Search(guid: string): Base | undefined {
        return super.Search(guid) ?? this.props.body?.Search(guid)
    }
    CheckError() {
        super.CheckError()
        this.props.body?.CheckError()
    }
}


interface IFileArchiveCompressProps {
    displayName?: string
    compressedFilePath?: string
    [key: string]: any
}

class FileArchiveCompress extends File {
    props: IFileArchiveCompressProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileArchiveExtractProps {
    displayName?: string
    sourceFilePath?: string
    destinationFolderPath?: string
    [key: string]: any
}

class FileArchiveExtract extends File {
    props: IFileArchiveExtractProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileWaitForFileProps {
    displayName?: string
    filePath?: string
    waitForFileTime?: number
    throwException?: boolean
    [key: string]: any
}

class FileWaitForFile extends File {
    props: IFileWaitForFileProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileCreateShortcutProps {
    displayName?: string
    sourceFilePath?: string
    destinationFilePath?: string
    [key: string]: any
}

class FileCreateShortcut extends File {
    props: IFileCreateShortcutProps
    constructor(guid: string) {
        super(guid)
        this.props = {}
    }
}


interface IFileEmptyRecycleBinProps {
    displayName?: string
    [key: string]: any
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
export {
    type IFileWriteFileProps, type IFileAppendFileProps, type IFileDeleteFileProps,
    type IFileCopyFileProps, type IFileMoveFileProps, type IFileFileExistsProps,
    type IFileDownloadFileProps, type IFileReadFileProps, type IFileOpenFileProps,
    type IFileRenameFileProps, type IFileTouchFileProps, type IFileGetFilesProps,
    type IFileArchiveCompressProps, type IFileArchiveExtractProps,
    type IFileWaitForFileProps, type IFileCreateShortcutProps,
    type IFileEmptyRecycleBinProps
}