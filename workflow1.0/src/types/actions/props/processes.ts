import { IPropertyValue } from '../..';

interface IProcessesStartProcessProps {
  displayName?: string;
  fileName?: string;
  arguments?: string;
  [key: string]: IPropertyValue;
}

interface IProcessesCloseProcessProps {
  displayName?: string;
  processName?: string;
  [key: string]: IPropertyValue;
}

export { type IProcessesStartProcessProps, type IProcessesCloseProcessProps };
