import { Action } from '../../../services'


interface IFolderCopyFolderProps {
    displayName?: string
    sourceFolder?: string
    destinationFolder?: string
    [key: string]: any
}

interface IFolderCreateFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

interface IFolderDeleteFolderProps {
    displayName?: string
    folderPath?: string
    recursive?: boolean
    [key: string]: any
}

interface IFolderEmptyFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

interface IFolderFolderExistsProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

interface IFolderMoveFolderProps {
    displayName?: string
    sourceFolder?: string
    destinationFolder?: string
    [key: string]: any
}

interface IFolderOpenFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

interface IFolderRenameFolderProps {
    displayName?: string
    folderPath?: string
    newName?: string
    [key: string]: any
}

interface IFolderTouchFolderProps {
    displayName?: string
    folderPath?: string
    [key: string]: any
}

interface IFolderGetFoldersProps {
    displayName?: string
    folderPath?: string
    body: Action | null
    [key: string]: any
}

interface IFolderWaitForFolderProps {
    displayName?: string
    folderPath?: string
    waitForFolderTime?: number
    throwException?: boolean
    [key: string]: any
}


export {
    type IFolderCopyFolderProps, type IFolderCreateFolderProps,
    type IFolderDeleteFolderProps, type IFolderEmptyFolderProps,
    type IFolderFolderExistsProps, type IFolderMoveFolderProps,
    type IFolderOpenFolderProps, type IFolderRenameFolderProps,
    type IFolderTouchFolderProps, type IFolderGetFoldersProps,
    type IFolderWaitForFolderProps
}