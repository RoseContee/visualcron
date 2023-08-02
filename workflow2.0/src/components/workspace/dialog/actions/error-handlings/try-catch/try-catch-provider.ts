export interface ICatchValue {
  exception: string;
  name: string;
}

export const EXCEPTIONS = [
  'System.ArgumentException',
  'System.NullReferenceException',
  'System.IO.IOException',
  'System.InvalidOperationException',
  'System.Exception',
  'Browse for Types...',
];
