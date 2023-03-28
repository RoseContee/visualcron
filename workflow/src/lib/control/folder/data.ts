import IconCopyFolder from '../../../assets/icons/controls/folder/copy-folder.png'
import IconCreateFolder from '../../../assets/icons/controls/folder/create-folder.png'
import IconDeleteFolder from '../../../assets/icons/controls/folder/delete-folder.png'
import IconEmptyFolder from '../../../assets/icons/controls/folder/empty-folder.png'
import IconFolderExists from '../../../assets/icons/controls/folder/folder-exists.png'
import IconMoveFolder from '../../../assets/icons/controls/folder/move-folder.png'
import IconOpenFolder from '../../../assets/icons/controls/folder/open-folder.png'
import IconRenameFolder from '../../../assets/icons/controls/folder/rename-folder.png'
import IconTouchFolder from '../../../assets/icons/controls/folder/touch-folder.png'
import IconGetFolders from '../../../assets/icons/controls/folder/get-folders.png'
import IconWaitForFolder from '../../../assets/icons/controls/folder/wait-for-folder.png'

import { ControlMenuType } from '../index'

const Data: ControlMenuType = {
    FolderCopyFolder: {
        icon: IconCopyFolder,
        title: 'Copy Folder',
        tooltip: 'Copies a folder and its contents to a new location.'
    },
    FolderCreateFolder: {
        icon: IconCreateFolder,
        title: 'Create Folder',
        tooltip: 'Creates a new folder.'
    },
    FolderDeleteFolder: {
        icon: IconDeleteFolder,
        title: 'Delete Folder',
        tooltip: `Deletes a folder. If the folder is not empty, check 'Recursive' and it will be deleted recurisvely.`
    },
    FolderEmptyFolder: {
        icon: IconEmptyFolder,
        title: 'Empty Folder',
        tooltip: 'Deletes all files and subfolders from the specified folder.'
    },
    FolderFolderExists: {
        icon: IconFolderExists,
        title: 'Folder Exists',
        tooltip: 'Gets a value indicating whether a folder exists, and save the action result to result variable. True if the folder exists; False if the folder does not exists.'
    },
    FolderMoveFolder: {
        icon: IconMoveFolder,
        title: 'Move Folder',
        tooltip: 'Moves a folder and its contents to a new locaiton.'
    },
    FolderOpenFolder: {
        icon: IconOpenFolder,
        title: 'Open Folder',
        tooltip: 'Opens a folder in the Windows Explorer.'
    },
    FolderRenameFolder: {
        icon: IconRenameFolder,
        title: 'Rename Folder',
        tooltip: 'Renames a folder in the specified path.'
    },
    FolderTouchFolder: {
        icon: IconTouchFolder,
        title: 'Touch Folder',
        tooltip: 'Creates a new folder, or updates the last write time of an existing folder.'
    },
    FolderGetFolders: {
        icon: IconGetFolders,
        title: 'Get Folders',
        tooltip: 'Gets the full names of folders that match the folder filter and execute the body of action for each one, providing the full folder name.'
    },
    FolderWaitForFolder: {
        icon: IconWaitForFolder,
        title: 'Wait For Folder',
        tooltip: 'Waits for the specified folder to exist, and save the action result to result variable. True if the folder is appears and timeout is not expired; False if the folder does not appear and timeout expired.'
    }
}

export default Data