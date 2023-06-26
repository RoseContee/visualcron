import { Action } from '../../../services';
import { IValueType } from '../..';

interface IFileWriteFileProps {
  displayName?: string;
  filePath?: string;
  text?: string;
  [key: string]: IValueType;
}

interface IFileAppendFileProps {
  displayName?: string;
  filePath?: string;
  text?: string;
  [key: string]: IValueType;
}

interface IFileDeleteFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IValueType;
}

interface IFileCopyFileProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFilePath?: string;
  [key: string]: IValueType;
}

interface IFileMoveFileProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFilePath?: string;
  [key: string]: IValueType;
}

interface IFileFileExistsProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IValueType;
}

interface IFileDownloadFileProps {
  displayName?: string;
  url?: string;
  filePath?: string;
  [key: string]: IValueType;
}

interface IFileReadFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IValueType;
}

interface IFileOpenFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IValueType;
}

interface IFileRenameFileProps {
  displayName?: string;
  filePath?: string;
  newName?: string;
  [key: string]: IValueType;
}

interface IFileTouchFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IValueType;
}

interface IFileGetFilesProps {
  displayName?: string;
  filePath?: string;
  body: Action | null;
  [key: string]: IValueType;
}

interface IFileArchiveCompressProps {
  displayName?: string;
  compressedFilePath?: string;
  [key: string]: IValueType;
}

interface IFileArchiveExtractProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFolderPath?: string;
  [key: string]: IValueType;
}

interface IFileWaitForFileProps {
  displayName?: string;
  filePath?: string;
  waitForFileTime?: number;
  throwException?: boolean;
  [key: string]: IValueType;
}

interface IFileCreateShortcutProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFilePath?: string;
  [key: string]: IValueType;
}

interface IFileEmptyRecycleBinProps {
  displayName?: string;
  [key: string]: IValueType;
}

export {
  type IFileWriteFileProps,
  type IFileAppendFileProps,
  type IFileDeleteFileProps,
  type IFileCopyFileProps,
  type IFileMoveFileProps,
  type IFileFileExistsProps,
  type IFileDownloadFileProps,
  type IFileReadFileProps,
  type IFileOpenFileProps,
  type IFileRenameFileProps,
  type IFileTouchFileProps,
  type IFileGetFilesProps,
  type IFileArchiveCompressProps,
  type IFileArchiveExtractProps,
  type IFileWaitForFileProps,
  type IFileCreateShortcutProps,
  type IFileEmptyRecycleBinProps,
};
