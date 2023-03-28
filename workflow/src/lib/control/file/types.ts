import { Base } from '../index'
import Data from './data'

class File extends Base {
    constructor(index: number) {
        super(index)
        const type = this.constructor.name,
            data = Data[type as keyof typeof Data]
        this.icon = data.icon
        this.title = data.title
    }
}
class WriteFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}
class AppendFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            text: ''
        }
    }
}
class DeleteFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class CopyFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class MoveFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class FileExists extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class DownloadFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            url: '',
            path: ''
        }
    }
}
class ReadFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class OpenFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class RenameFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            newName: '',
        }
    }
}
class TouchFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class GetFiles extends File {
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
class ArchiveCompress extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: ''
        }
    }
}
class ArchiveExtract extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class WaitForFile extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            path: '',
            wait: 10000,
            throwException: true
        }
    }
}
class CreateShortcut extends File {
    constructor(index: number) {
        super(index)
        this.data = {
            source: '',
            destination: ''
        }
    }
}
class EmptyRecycleBin extends File {
}

export {
    WriteFile, AppendFile, DeleteFile, CopyFile, MoveFile, FileExists,
    DownloadFile, ReadFile, OpenFile, RenameFile, TouchFile, GetFiles,
    ArchiveCompress, ArchiveExtract, WaitForFile, CreateShortcut,
    EmptyRecycleBin
}