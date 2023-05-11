import { Base } from '../base'
import { IBlockAreaIndex } from '../index'

class File extends Base {
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    RemoveChild(index: number) {
        if (this.props.body?.index === index) this.props.body = null
    }
    Search(index: number): Base | undefined {
        return super.Search(index) ?? this.props.body?.Search(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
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
    constructor(index: number) {
        super(index)
        this.props = {}
    }
}


interface IFileEmptyRecycleBinProps {
    displayName?: string
    [key: string]: any
}

class FileEmptyRecycleBin extends File {
    props: IFileEmptyRecycleBinProps
    constructor(index: number) {
        super(index)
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