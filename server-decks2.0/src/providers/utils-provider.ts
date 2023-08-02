export const numberFormat = (num: number): string => {
  if (!num) return '0';
  if (num < 1000) return num.toString();
  num /= 1000;
  if (num < 1000) return `${num.toFixed(2)} K`;
  num /= 1000;
  if (num < 1000) return `${num.toFixed(2)} M`;
  num /= 1000;
  if (num < 1000) return `${num.toFixed(2)} G`;
  num /= 1000;
  return `${num.toFixed(2)} T`;
};

export const currencyFormat = (num: number): string => {
  if (num < 1000) return `$${num.toFixed(2)}`;
  return `$${numberFormat(num)}`;
};

export const byteFormat = (byte: number): string => {
  if (!byte) return '0.00 B';
  if (byte < 1024) return `${byte.toFixed(2)} B`;
  byte /= 1024;
  if (byte < 1024) return `${byte.toFixed(2)} Kb`;
  byte /= 1024;
  if (byte < 1024) return `${byte.toFixed(2)} Mb`;
  byte /= 1024;
  if (byte < 1024) return `${byte.toFixed(2)} Gb`;
  byte /= 1024;
  return `${byte.toFixed(2)} Tb`;
};

export const convertMilisecondsToTimeFormat = (num: number): string => {
  if (!num) return `0:00:00.0`;
  const ms = Math.floor((num % 1000) / 100);
  num = Math.floor(num / 1000);
  const s = num % 60;
  num = Math.floor(num / 60);
  const m = num % 60;
  const h = Math.floor(num / 60);
  return `${h}:${pad(m)}:${pad(s)}.${ms}`;
};

export const pad = (num: number, width?: number, ch?: string, right?: true): string => {
  let str = num.toString();
  width = width || 2;
  ch = ch || '0';
  while (str.length < width) {
    str = (right ? '' : ch) + str + (right ? ch : '');
  }
  return str;
};

export const dateCompare = (date1: string, date2: string): number => {
  return new Date(date1).getTime() - new Date(date2).getTime();
};
