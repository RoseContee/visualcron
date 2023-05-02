import { IActionGroup } from '../index'

import IconCopyFolder from '../../../assets/icons/actions/folder/copy-folder.png'
import IconCreateFolder from '../../../assets/icons/actions/folder/create-folder.png'
import IconDeleteFolder from '../../../assets/icons/actions/folder/delete-folder.png'
import IconEmptyFolder from '../../../assets/icons/actions/folder/empty-folder.png'
import IconFolderExists from '../../../assets/icons/actions/folder/folder-exists.png'
import IconMoveFolder from '../../../assets/icons/actions/folder/move-folder.png'
import IconOpenFolder from '../../../assets/icons/actions/folder/open-folder.png'
import IconRenameFolder from '../../../assets/icons/actions/folder/rename-folder.png'
import IconTouchFolder from '../../../assets/icons/actions/folder/touch-folder.png'
import IconGetFolders from '../../../assets/icons/actions/folder/get-folders.png'
import IconWaitForFolder from '../../../assets/icons/actions/folder/wait-for-folder.png'

const Menu: IActionGroup = {
    title: 'Folder',
    actions: {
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
}

export default Menu