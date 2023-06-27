import { IPropertyValue } from '../..';

interface IOCRSearchTextAndClickProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IPropertyValue;
}

interface IOCRSearchTextAndHoverProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IPropertyValue;
}

interface IOCRRecognizeAndGetTextProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IPropertyValue;
}

interface IOCRWaitForTextProps {
  displayName?: string;
  searchString?: string;
  ocrLang?: string;
  isCaseSensitive?: boolean;
  [key: string]: IPropertyValue;
}

export {
  type IOCRSearchTextAndClickProps,
  type IOCRSearchTextAndHoverProps,
  type IOCRRecognizeAndGetTextProps,
  type IOCRWaitForTextProps,
};
