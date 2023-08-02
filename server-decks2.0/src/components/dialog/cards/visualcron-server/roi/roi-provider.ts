import { dateCompare, pad } from '../../../../../providers/utils-provider';
import { ILineChartItem } from '../../../../../providers/chart-option-provider';

interface IRoiData {
  date: string;
}

export const getMinDate = (roiAmount: IRoiData[]): string => {
  const minDate = roiAmount.reduce((date, item) => {
    return dateCompare(date, item.date) <= 0 ? date : item.date;
  }, roiAmount[0]?.date);
  const date = new Date(minDate);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${date.getDate()}`;
};

export const getMaxDate = (roiAmount: IRoiData[]): string => {
  const maxDate = roiAmount.reduce((date, item) => {
    return dateCompare(date, item.date) >= 0 ? date : item.date;
  }, roiAmount[0]?.date);
  const date = new Date(maxDate);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${date.getDate()}`;
};

export enum GroupType {
  None = '',
  Job = 'job',
  Day = 'day',
  Week = 'week',
  Month = 'month',
  Year = 'year',
}
export const groupOptions = [
  { text: 'None', value: GroupType.None },
  { text: 'Job', value: GroupType.Job },
  { text: 'Day', value: GroupType.Day },
  { text: 'Week', value: GroupType.Week },
  { text: 'Month', value: GroupType.Month },
  { text: 'Year', value: GroupType.Year },
];

interface IRoiChartData {
  job: string;
  date: string;
  amount: number;
}

export const getGroupChartData = (roi: IRoiChartData[], group: GroupType): ILineChartItem[] => {
  const getGroupField = groupFields.get(group);
  return roi.reduce((arr: ILineChartItem[], item) => {
    const x = getGroupField ? getGroupField(item) : item.date;
    const groupItem = arr.find((item) => item.x === x);
    const y = (groupItem?.y ?? 0) + item.amount;
    return [...arr.filter((item) => item.x !== x), { x: x, y: y }];
  }, []);
};

export const getAccumulateChartData = (chartData: ILineChartItem[], accumulate: boolean): ILineChartItem[] => {
  if (!accumulate) return chartData;
  return chartData.reduce((arr: ILineChartItem[], item) => {
    const [lastItem] = arr.slice(-1);
    return [...arr, { x: item.x, y: (lastItem?.y ?? 0) + item.y }];
  }, []);
};

const groupFields = new Map<GroupType, (item: IRoiChartData) => string>([
  [GroupType.None, (item) => item.date],
  [GroupType.Job, (item) => item.job],
  [GroupType.Day, (item) => getDay(item.date)],
  [GroupType.Week, (item) => getWeek(item.date)],
  [GroupType.Month, (item) => getMonth(item.date)],
  [GroupType.Year, (item) => getYear(item.date)],
]);

const getDay = (date: string): string => {
  const newDate = new Date(date);
  return `${newDate.getMonth() + 1}/${newDate.getDate()}/${newDate.getFullYear()}`;
};

const getWeek = (date: string): string => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const days = Math.floor((newDate.getTime() - new Date(year, 0, 1).getTime()) / (24 * 60 * 60 * 1000));
  return `Week ${Math.ceil(days / 7)}'${year.toString().slice(-2)}`;
};

const getMonth = (date: string): string => {
  const newDate = new Date(date);
  return `${newDate.getFullYear()}/${pad(newDate.getMonth() + 1)}`;
};

const getYear = (date: string): string => {
  return new Date(date).getFullYear().toString();
};
