import { IValueType } from '../..';

interface IOCRSearchTextAndClickProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IValueType;
}

interface IOCRSearchTextAndHoverProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IValueType;
}

interface IOCRRecognizeAndGetTextProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IValueType;
}

interface IOCRWaitForTextProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IValueType;
}

export {
  type IOCRSearchTextAndClickProps,
  type IOCRSearchTextAndHoverProps,
  type IOCRRecognizeAndGetTextProps,
  type IOCRWaitForTextProps,
};
