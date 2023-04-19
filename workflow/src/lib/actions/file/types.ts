import { Base } from '../base'
import { IBlockAreaIndex } from '../index'
import Data from './data'

class File extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data!.icon
        this.title = data!.title
        this.width = 320
    }
}


interface IFileWriteFileData {
    filePath: string,
    text: string
}

class FileWriteFile extends File {
    data: IFileWriteFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: '',
            text: ''
        }
    }
}


interface IFileAppendFileData {
    filePath: string,
    text: string
}

class FileAppendFile extends File {
    data: IFileAppendFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: '',
            text: ''
        }
    }
}


interface IFileDeleteFileData {
    filePath: string
}

class FileDeleteFile extends File {
    data: IFileDeleteFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: ''
        }
    }
}


interface IFileCopyFileData {
    sourceFilePath: string,
    destinationFilePath: string
}

class FileCopyFile extends File {
    data: IFileCopyFileData
    constructor(index: number) {
        super(index)
        this.data = {
            sourceFilePath: '',
            destinationFilePath: ''
        }
    }
}


interface IFileMoveFileData {
    sourceFilePath: string,
    destinationFilePath: string
}

class FileMoveFile extends File {
    data: IFileMoveFileData
    constructor(index: number) {
        super(index)
        this.data = {
            sourceFilePath: '',
            destinationFilePath: ''
        }
    }
}


interface IFileFileExistsData {
    filePath: string
}

class FileFileExists extends File {
    data: IFileFileExistsData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: ''
        }
    }
}


interface IFileDownloadFileData {
    url: string,
    filePath: string
}

class FileDownloadFile extends File {
    data: IFileDownloadFileData
    constructor(index: number) {
        super(index)
        this.data = {
            url: '',
            filePath: ''
        }
    }
}


interface IFileReadFileData {
    filePath: string
}

class FileReadFile extends File {
    data: IFileReadFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: ''
        }
    }
}


interface IFileOpenFileData {
    filePath: string
}

class FileOpenFile extends File {
    data: IFileOpenFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: ''
        }
    }
}


interface IFileRenameFileData {
    filePath: string,
    newName: string
}

class FileRenameFile extends File {
    data: IFileRenameFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: '',
            newName: '',
        }
    }
}


interface IFileTouchFileData {
    filePath: string
}

class FileTouchFile extends File {
    data: IFileTouchFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: ''
        }
    }
}


interface IFileGetFilesData {
    filePath: string,
    body: Base | null
}

class FileGetFiles extends File {
    data: IFileGetFilesData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: '',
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


interface IFileArchiveCompressData {
    compressedFilePath: string
}

class FileArchiveCompress extends File {
    data: IFileArchiveCompressData
    constructor(index: number) {
        super(index)
        this.data = {
            compressedFilePath: ''
        }
    }
}


interface IFileArchiveExtractData {
    fileToExtract: string,
    destinationFolder: string
}

class FileArchiveExtract extends File {
    data: IFileArchiveExtractData
    constructor(index: number) {
        super(index)
        this.data = {
            fileToExtract: '',
            destinationFolder: ''
        }
    }
}


interface IFileWaitForFileData {
    filePath: string,
    waitForFile: number,
    throwException: boolean
}

class FileWaitForFile extends File {
    data: IFileWaitForFileData
    constructor(index: number) {
        super(index)
        this.data = {
            filePath: '',
            waitForFile: 10000,
            throwException: true
        }
    }
}


interface IFileCreateShortcutData {
    sourceFilePath: string,
    destinationFilePath: string
}

class FileCreateShortcut extends File {
    data: IFileCreateShortcutData
    constructor(index: number) {
        super(index)
        this.data = {
            sourceFilePath: '',
            destinationFilePath: ''
        }
    }
}


type IFileEmptyRecycleBinData = null

class FileEmptyRecycleBin extends File {
    data: IFileEmptyRecycleBinData
    constructor(index: number) {
        super(index)
        this.data = null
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
    type IFileWriteFileData, type IFileAppendFileData, type IFileDeleteFileData,
    type IFileCopyFileData, type IFileMoveFileData, type IFileFileExistsData,
    type IFileDownloadFileData, type IFileReadFileData, type IFileOpenFileData,
    type IFileRenameFileData, type IFileTouchFileData, type IFileGetFilesData,
    type IFileArchiveCompressData, type IFileArchiveExtractData,
    type IFileWaitForFileData, type IFileCreateShortcutData,
    type IFileEmptyRecycleBinData
}