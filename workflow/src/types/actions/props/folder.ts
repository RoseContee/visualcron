import { Action } from '../../../services';
import { IValueType } from '../..';

interface IFolderCopyFolderProps {
  displayName?: string;
  sourceFolder?: string;
  destinationFolder?: string;
  [key: string]: IValueType;
}

interface IFolderCreateFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IValueType;
}

interface IFolderDeleteFolderProps {
  displayName?: string;
  folderPath?: string;
  recursive?: boolean;
  [key: string]: IValueType;
}

interface IFolderEmptyFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IValueType;
}

interface IFolderFolderExistsProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IValueType;
}

interface IFolderMoveFolderProps {
  displayName?: string;
  sourceFolder?: string;
  destinationFolder?: string;
  [key: string]: IValueType;
}

interface IFolderOpenFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IValueType;
}

interface IFolderRenameFolderProps {
  displayName?: string;
  folderPath?: string;
  newName?: string;
  [key: string]: IValueType;
}

interface IFolderTouchFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IValueType;
}

interface IFolderGetFoldersProps {
  displayName?: string;
  folderPath?: string;
  body: Action | null;
  [key: string]: IValueType;
}

interface IFolderWaitForFolderProps {
  displayName?: string;
  folderPath?: string;
  waitForFolderTime?: number;
  throwException?: boolean;
  [key: string]: IValueType;
}

export {
  type IFolderCopyFolderProps,
  type IFolderCreateFolderProps,
  type IFolderDeleteFolderProps,
  type IFolderEmptyFolderProps,
  type IFolderFolderExistsProps,
  type IFolderMoveFolderProps,
  type IFolderOpenFolderProps,
  type IFolderRenameFolderProps,
  type IFolderTouchFolderProps,
  type IFolderGetFoldersProps,
  type IFolderWaitForFolderProps,
};
