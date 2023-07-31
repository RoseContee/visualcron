import { Action } from '../../../services';
import { IPropertyValue } from '../..';

interface IFolderCopyFolderProps {
  displayName?: string;
  sourceFolder?: string;
  destinationFolder?: string;
  [key: string]: IPropertyValue;
}

interface IFolderCreateFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IPropertyValue;
}

interface IFolderDeleteFolderProps {
  displayName?: string;
  folderPath?: string;
  recursive?: boolean;
  [key: string]: IPropertyValue;
}

interface IFolderEmptyFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IPropertyValue;
}

interface IFolderFolderExistsProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IPropertyValue;
}

interface IFolderMoveFolderProps {
  displayName?: string;
  sourceFolder?: string;
  destinationFolder?: string;
  [key: string]: IPropertyValue;
}

interface IFolderOpenFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IPropertyValue;
}

interface IFolderRenameFolderProps {
  displayName?: string;
  folderPath?: string;
  newName?: string;
  [key: string]: IPropertyValue;
}

interface IFolderTouchFolderProps {
  displayName?: string;
  folderPath?: string;
  [key: string]: IPropertyValue;
}

interface IFolderGetFoldersProps {
  displayName?: string;
  folderPath?: string;
  body: Action | null;
  [key: string]: IPropertyValue;
}

interface IFolderWaitForFolderProps {
  displayName?: string;
  folderPath?: string;
  waitForFolderTime?: number;
  throwException?: boolean;
  [key: string]: IPropertyValue;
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
