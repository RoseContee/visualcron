import { Action } from '../../../services'


interface IFileWriteFileProps {
    displayName?: string
    filePath?: string
    text?: string
    [key: string]: any
}

interface IFileAppendFileProps {
    displayName?: string
    filePath?: string
    text?: string
    [key: string]: any
}

interface IFileDeleteFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

interface IFileCopyFileProps {
    displayName?: string
    sourceFilePath?: string,
    destinationFilePath?: string
    [key: string]: any
}

interface IFileMoveFileProps {
    displayName?: string
    sourceFilePath?: string,
    destinationFilePath?: string
    [key: string]: any
}

interface IFileFileExistsProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

interface IFileDownloadFileProps {
    displayName?: string
    url?: string,
    filePath?: string
    [key: string]: any
}

interface IFileReadFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

interface IFileOpenFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

interface IFileRenameFileProps {
    displayName?: string
    filePath?: string
    newName?: string
    [key: string]: any
}

interface IFileTouchFileProps {
    displayName?: string
    filePath?: string
    [key: string]: any
}

interface IFileGetFilesProps {
    displayName?: string
    filePath?: string,
    body: Action | null
    [key: string]: any
}

interface IFileArchiveCompressProps {
    displayName?: string
    compressedFilePath?: string
    [key: string]: any
}

interface IFileArchiveExtractProps {
    displayName?: string
    sourceFilePath?: string
    destinationFolderPath?: string
    [key: string]: any
}

interface IFileWaitForFileProps {
    displayName?: string
    filePath?: string
    waitForFileTime?: number
    throwException?: boolean
    [key: string]: any
}

interface IFileCreateShortcutProps {
    displayName?: string
    sourceFilePath?: string
    destinationFilePath?: string
    [key: string]: any
}

interface IFileEmptyRecycleBinProps {
    displayName?: string
    [key: string]: any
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