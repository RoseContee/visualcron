import { convertMilisecondsToTimeFormat, currencyFormat } from './utils-provider';

export interface ILineChartItem {
  x: string;
  y: number;
}

export const enum ChartOptionType {
  CPUUsage = 'CPUUsage',
  Health = 'Health',
  Ratio = 'Ratio',
  RoiAmount = 'RoiAmount',
  RoiTime = 'RoiTime',
}

interface IServerHealth {
  color: string;
  text: string;
}

export const healthData = new Map<number, IServerHealth>([
  [1, { color: '#ef4b4d', text: 'Very bad' }],
  [2, { color: '#f89b24', text: 'Bad' }],
  [3, { color: '#f8ef2d', text: 'Ok' }],
  [4, { color: '#38b879', text: 'Good' }],
  [5, { color: '#38b879', text: 'Excellent' }],
]);

export class ChartOptionProvider {
  public static GetOption(type: ChartOptionType) {
    return this.chartOptions.get(type);
  }

  private static readonly CPUUsageChartOption = {
    colors: ['var(--chart-cpu-bg)'],
    fill: {
      type: 'solid',
      colors: ['var(--chart-cpu-bg)'],
    },
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        track: {
          background: 'var(--chart-cpu-track-bg)',
          startAngle: -90,
          endAngle: 90,
        },
        dataLabels: {
          name: { show: false },
          value: { show: false },
        },
      },
    },
  };

  private static readonly HealthChartOption = {
    chart: {
      animations: { enabled: false },
      toolbar: {
        show: false,
        tools: {
          zoomin: true,
          zoomout: true,
          download: false,
          selection: false,
          zoom: false,
          pan: false,
          reset: false,
        },
      },
      zoom: { type: 'x' as const },
    },
    colors: ['var(--chart-health-bg)'],
    grid: {
      borderColor: 'var(--chart-axis-label)',
      yaxis: {
        lines: { show: true },
      },
    },
    legend: { show: false },
    markers: {
      size: 3,
      colors: 'var(--chart-marker-bg)',
      strokeColors: ['var(--chart-health-bg)'],
      strokeWidth: 2,
      shape: ['circle'],
      hover: { size: 5 },
    },
    stroke: { width: 2 },
    tooltip: {
      y: {
        formatter: (value: number) => {
          const data = healthData.get(value) ?? healthData.get(1);
          return `<span style="margin-left: -5px; color: ${data?.color}">Health: ${data?.text}</span>`;
        },
        title: {
          formatter: () => '',
        },
      },
      marker: { show: false },
    },
    xaxis: {
      labels: {
        style: { colors: 'var(--chart-axis-label)' },
      },
      tooltip: { enabled: false },
    },
    yaxis: {
      labels: {
        style: { colors: 'var(--chart-axis-label)' },
        formatter: (value: number) => {
          const data = healthData.get(Math.floor(value)) ?? healthData.get(1);
          return data?.text;
        },
      },
      tooltip: { enabled: false },
    },
  };

  private static readonly RatioChartOption = {
    colors: ['var(--chart-success-ratio-bg)', 'var(--chart-failed-ratio-bg)'],
    dataLabels: {
      style: {
        colors: ['var(--chart-axis-label)'],
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      formatter: (val: number, opts: any) => {
        const name = opts.w.globals.labels[opts.seriesIndex];
        return `${name} (${val.toFixed(1)}%)`;
      },
    },
    fill: {
      type: 'solid',
      colors: ['var(--chart-success-ratio-bg)', 'var(--chart-failed-ratio-bg)'],
    },
    labels: ['success', 'failed'],
    legend: { show: false },
    plotOptions: {
      pie: {
        dataLabels: { offset: -5 },
      },
    },
    stroke: { show: false },
  };

  private static readonly GetRoiChartOption = (label: string) => {
    const yValueFormat = label === 'Amount' ? currencyFormat : convertMilisecondsToTimeFormat;
    return {
      chart: {
        animations: { enabled: false },
        toolbar: { show: false },
      },
      colors: ['var(--chart-roi-bg)'],
      dataLabels: { enabled: false },
      grid: {
        borderColor: 'var(--chart-axis-label)',
        yaxis: {
          lines: { show: true },
        },
      },
      legend: { show: false },
      markers: {
        size: 3,
        colors: 'var(--chart-marker-bg)',
        strokeColors: ['var(--chart-roi-bg)'],
        strokeWidth: 2,
        shape: ['circle'],
        hover: { size: 5 },
      },
      stroke: { width: 2 },
      tooltip: {
        y: {
          formatter: (value: number) => {
            return `<span style="margin-left: -5px; color: var(--chart-axis-label);">
<span style="color: var(--chart-roi-bg);">${label}:</span> <b>${yValueFormat(value)}</b>
</span>`;
          },
          title: {
            formatter: () => '',
          },
        },
        marker: { show: false },
      },
      xaxis: {
        labels: {
          style: { colors: 'var(--chart-axis-label)' },
        },
        tooltip: { enabled: false },
      },
      yaxis: {
        labels: {
          style: { colors: 'var(--chart-axis-label)' },
          formatter: (value: number) => yValueFormat(value),
        },
        tooltip: { enabled: false },
      },
    };
  };

  private static readonly chartOptions = new Map<ChartOptionType, unknown>([
    [ChartOptionType.CPUUsage, this.CPUUsageChartOption],
    [ChartOptionType.Health, this.HealthChartOption],
    [ChartOptionType.Ratio, this.RatioChartOption],
    [ChartOptionType.RoiAmount, this.GetRoiChartOption('Amount')],
    [ChartOptionType.RoiTime, this.GetRoiChartOption('Time')],
  ]);
}
