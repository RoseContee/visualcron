import { Base } from '../base'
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
    path: string,
    text: string
}
type IFileWriteFileValueField = 'path' | 'text'

class FileWriteFile extends File {
    data: IFileWriteFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}


interface IFileAppendFileData {
    path: string,
    text: string
}
type IFileAppendFileValueField = 'path' | 'text'

class FileAppendFile extends File {
    data: IFileAppendFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}


interface IFileDeleteFileData {
    path: string
}
type IFileDeleteFileValueField = 'path'

class FileDeleteFile extends File {
    data: IFileDeleteFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFileCopyFileData {
    source: string,
    destination: string
}
type IFileCopyFileValueField = 'source' | 'destination'

class FileCopyFile extends File {
    data: IFileCopyFileData
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}


interface IFileMoveFileData {
    source: string,
    destination: string
}
type IFileMoveFileValueField = 'source' | 'destination'

class FileMoveFile extends File {
    data: IFileMoveFileData
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}


interface IFileFileExistsData {
    path: string
}
type IFileFileExistsValueField = 'path'

class FileFileExists extends File {
    data: IFileFileExistsData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFileDownloadFileData {
    url: string,
    path: string
}
type IFileDownloadFileValueField = 'url' | 'path'

class FileDownloadFile extends File {
    data: IFileDownloadFileData
    constructor(index: number) {
        super(index)
        this.data = {
            url: '',
            path: ''
        }
    }
}


interface IFileReadFileData {
    path: string
}
type IFileReadFileValueField = 'path'

class FileReadFile extends File {
    data: IFileReadFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFileOpenFileData {
    path: string
}
type IFileOpenFileValueField = 'path'

class FileOpenFile extends File {
    data: IFileOpenFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFileRenameFileData {
    path: string,
    newName: string
}
type IFileRenameFileValueField = 'path' | 'newName'

class FileRenameFile extends File {
    data: IFileRenameFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}


interface IFileTouchFileData {
    path: string
}
type IFileTouchFileValueField = 'path'

class FileTouchFile extends File {
    data: IFileTouchFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFileGetFilesData {
    name: string,
    body: Base | null
}
type IFileGetFilesValueField = 'name'

class FileGetFiles extends File {
    data: IFileGetFilesData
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


interface IFileArchiveCompressData {
    path: string
}
type IFileArchiveCompressValueField = 'path'

class FileArchiveCompress extends File {
    data: IFileArchiveCompressData
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}


interface IFileArchiveExtractData {
    source: string,
    destination: string
}
type IFileArchiveExtractValueField = 'source' | 'destination'

class FileArchiveExtract extends File {
    data: IFileArchiveExtractData
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}


interface IFileWaitForFileData {
    path: string,
    wait: number,
    throwException: boolean
}
type IFileWaitForFileValueField = 'path' | 'wait' | 'throwException'

class FileWaitForFile extends File {
    data: IFileWaitForFileData
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            wait: 10000,
            throwException: true
        }
    }
}


interface IFileCreateShortcutData {
    source: string,
    destination: string
}
type IFileCreateShortcutValueField = 'source' | 'destination'

class FileCreateShortcut extends File {
    data: IFileCreateShortcutData
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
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
export {
    type IFileWriteFileValueField, type IFileAppendFileValueField,
    type IFileDeleteFileValueField, type IFileCopyFileValueField,
    type IFileMoveFileValueField, type IFileFileExistsValueField,
    type IFileDownloadFileValueField, type IFileReadFileValueField,
    type IFileOpenFileValueField, type IFileRenameFileValueField,
    type IFileTouchFileValueField, type IFileGetFilesValueField,
    type IFileArchiveCompressValueField, type IFileArchiveExtractValueField,
    type IFileWaitForFileValueField, type IFileCreateShortcutValueField
}