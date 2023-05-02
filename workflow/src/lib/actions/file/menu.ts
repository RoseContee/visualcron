import { IActionGroup } from '../index'

import IconWriteFile from '../../../assets/icons/actions/file/write-file.png'
import IconAppendFile from '../../../assets/icons/actions/file/append-file.png'
import IconDeleteFile from '../../../assets/icons/actions/file/delete-file.png'
import IconCopyFile from '../../../assets/icons/actions/file/copy-file.png'
import IconMoveFile from '../../../assets/icons/actions/file/move-file.png'
import IconFileExists from '../../../assets/icons/actions/file/file-exists.png'
import IconDownloadFile from '../../../assets/icons/actions/file/download-file.png'
import IconReadFile from '../../../assets/icons/actions/file/read-file.png'
import IconOpenFile from '../../../assets/icons/actions/file/open-file.png'
import IconRenameFile from '../../../assets/icons/actions/file/rename-file.png'
import IconTouchFile from '../../../assets/icons/actions/file/touch-file.png'
import IconGetFiles from '../../../assets/icons/actions/file/get-files.png'
import IconArchiveCompress from '../../../assets/icons/actions/file/archive-compress.png'
import IconArchiveExtract from '../../../assets/icons/actions/file/archive-extract.png'
import IconWaitForFile from '../../../assets/icons/actions/file/wait-for-file.png'
import IconCreateShortcut from '../../../assets/icons/actions/file/create-shortcut.png'
import IconEmptyRecycleBin from '../../../assets/icons/actions/file/empty-recycle-bin.png'

const Menu: IActionGroup = {
    title: 'File',
    actions: {
        FileWriteFile: {
            icon: IconWriteFile,
            title: 'Write File',
            tooltip: 'Creates a new file, writes the specified string to the file, and then closes the file. If the target file already exists, it is overwritten.'
        },
        FileAppendFile: {
            icon: IconAppendFile,
            title: 'Append File',
            tooltip: 'Opens a file, appends the specified string to the file, and then close the file. If the file does not exists, this method creates a file, writes the specified string to the file, then closes the file.'
        },
        FileDeleteFile: {
            icon: IconDeleteFile,
            title: 'Delete File',
            tooltip: 'Permanently deletes a file.'
        },
        FileCopyFile: {
            icon: IconCopyFile,
            title: 'Copy File',
            tooltip: 'Copies an existing file to a new file, disallowing the overwriting of an existing file.'
        },
        FileMoveFile: {
            icon: IconMoveFile,
            title: 'Move File',
            tooltip: 'Moves a specified file to a new location, providing the option to specify a new file name.'
        },
        FileFileExists: {
            icon: IconFileExists,
            title: 'File Exists',
            tooltip: 'Gets a value indicating whether a file exists, and save the action result to result variable. True if the file exists; False if the file does not exist or if the file is a directory.'
        },
        FileDownloadFile: {
            icon: IconDownloadFile,
            title: 'Download File',
            tooltip: 'Downloads a file from the specified URL.'
        },
        FileReadFile: {
            icon: IconReadFile,
            title: 'Read File',
            tooltip: 'Opens a text file, reads all lines of the file, then closes the file, and save to result variable.'
        },
        FileOpenFile: {
            icon: IconOpenFile,
            title: 'Open File',
            tooltip: 'Starts a process resource by specifying the name of a document or application file and associates the resource with an new System.Diagnostics.Process component.'
        },
        FileRenameFile: {
            icon: IconRenameFile,
            title: 'Rename File',
            tooltip: 'Renames a file in the specified path.'
        },
        FileTouchFile: {
            icon: IconTouchFile,
            title: 'Touch File',
            tooltip: 'Creates a new file, or updates the last write time of an existing file.'
        },
        FileGetFiles: {
            icon: IconGetFiles,
            title: 'Get Files',
            tooltip: 'Gets the full names of files that match the file filter and execute the body of action for each one, providing the full file name.'
        },
        FileArchiveCompress: {
            icon: IconArchiveCompress,
            title: 'Archive - Compress',
            tooltip: 'Creates a compressed archive from the files that match the file filter.'
        },
        FileArchiveExtract: {
            icon: IconArchiveExtract,
            title: 'Archive - Extract',
            tooltip: 'Extract all files from the specified archive.'
        },
        FileWaitForFile: {
            icon: IconWaitForFile,
            title: 'WaitForFile',
            tooltip: 'Waits for the specified file to exist, and save the action result to result variable. True if the file is appears and timout is not expired; False if the file does not appear and timeout expired.'
        },
        FileCreateShortcut: {
            icon: IconCreateShortcut,
            title: 'Create Shortcut',
            tooltip: 'Creates a shortcut (.lnk) file on the specified location.'
        },
        FileEmptyRecycleBin: {
            icon: IconEmptyRecycleBin,
            title: 'Empty Recycle Bin',
            tooltip: 'Empties the recycle bin.'
        }
    }
}

export default Menu