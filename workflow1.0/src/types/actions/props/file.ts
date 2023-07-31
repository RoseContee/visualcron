import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IFileWriteFileProps {
  displayName?: string;
  filePath?: string;
  text?: string;
  [key: string]: IPropertyValue;
}

interface IFileAppendFileProps {
  displayName?: string;
  filePath?: string;
  text?: string;
  [key: string]: IPropertyValue;
}

interface IFileDeleteFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileCopyFileProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFilePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileMoveFileProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFilePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileFileExistsProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileDownloadFileProps {
  displayName?: string;
  url?: string;
  filePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileReadFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileOpenFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileRenameFileProps {
  displayName?: string;
  filePath?: string;
  newName?: string;
  [key: string]: IPropertyValue;
}

interface IFileTouchFileProps {
  displayName?: string;
  filePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileGetFilesProps {
  displayName?: string;
  filePath?: string;
  body: Action | null;
  [key: string]: IPropertyValue;
}

interface IFileArchiveCompressProps {
  displayName?: string;
  compressedFilePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileArchiveExtractProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFolderPath?: string;
  [key: string]: IPropertyValue;
}

interface IFileWaitForFileProps {
  displayName?: string;
  filePath?: string;
  waitForFileTime?: number;
  throwException?: boolean;
  [key: string]: IPropertyValue;
}

interface IFileCreateShortcutProps {
  displayName?: string;
  sourceFilePath?: string;
  destinationFilePath?: string;
  [key: string]: IPropertyValue;
}

interface IFileEmptyRecycleBinProps {
  displayName?: string;
  [key: string]: IPropertyValue;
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
