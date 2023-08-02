import { CardType } from '../workspace/card-type';

export const enum ArrangeType {
  fixedWidth = 'fixedWidth',
  autoWidth = 'autoWidth',
  freeResize = 'freeResize',
}

export const SettingsCard = [
  CardType.VisualcronNextRunJob,
  CardType.VisualcronJobRuns,
  CardType.VisualcronJobSuccessRatio,
  CardType.VisualcronROIAmount,
  CardType.VisualcronROITime,
  CardType.VisualcronROIChartAmount,
  CardType.VisualcronROIChartTime,
];
