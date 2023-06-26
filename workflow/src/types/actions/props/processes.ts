import { IValueType } from '../..';

interface IProcessesStartProcessProps {
  displayName?: string;
  fileName?: string;
  arguments?: string;
  [key: string]: IValueType;
}

interface IProcessesCloseProcessProps {
  displayName?: string;
  processName?: string;
  [key: string]: IValueType;
}

export { type IProcessesStartProcessProps, type IProcessesCloseProcessProps };
