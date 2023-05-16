import { Base } from '../base'
import { IBlockAreaIndex } from '../index'

class File extends Base {
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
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


interface IFileArchiveCompressProps {
    displayName?: string
    compressedFilePath?: string
    [key: string]: any
}

class FileArchiveCompress extends File {
    props: IFileArchiveCompressProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFileArchiveExtractProps {
    displayName?: string
    fileToExtract?: string
    destinationFolder?: string
    [key: string]: any
}

class FileArchiveExtract extends File {
    props: IFileArchiveExtractProps
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFileWaitForFileProps {
    displayName?: string
    filePath?: string
    waitForFile?: number
    throwException?: boolean
    [key: string]: any
}

class FileWaitForFile extends File {
    props: IFileWaitForFileProps
    constructor(activityId: string) {
        super(activityId)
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
    constructor(activityId: string) {
        super(activityId)
        this.props = {}
    }
}


interface IFileEmptyRecycleBinProps {
    displayName?: string
    [key: string]: any
}

class FileEmptyRecycleBin extends File {
    props: IFileEmptyRecycleBinProps
    constructor(activityId: string) {
        super(activityId)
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