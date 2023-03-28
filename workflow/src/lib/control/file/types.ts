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
class FileWriteFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}
class FileAppendFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}
class FileDeleteFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FileCopyFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FileMoveFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FileFileExists extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FileDownloadFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            url: '',
            path: ''
        }
    }
}
class FileReadFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FileOpenFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FileRenameFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}
class FileTouchFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FileGetFiles extends File {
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
    Search(index: number): Base | null {
        return super.Search(index) ?? this.data.body?.Search(index)
    }
    CheckError(): void {
        super.CheckError()
        this.data.body?.CheckError()
    }
}
class FileArchiveCompress extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class FileArchiveExtract extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FileWaitForFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            wait: 10000,
            throwException: true
        }
    }
}
class FileCreateShortcut extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FileEmptyRecycleBin extends File {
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