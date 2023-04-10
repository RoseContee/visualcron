export const CPUUsageChartOption = {
    colors: ['var(--chart-cpu-bg)'],
    fill: {
        type: 'solid',
        colors: ['var(--chart-cpu-bg)']
    },
    plotOptions: {
        radialBar: {
            startAngle: -90,
            endAngle: 90,
            track: {
                background: 'var(--chart-cpu-track-bg)',
                startAngle: -90,
                endAngle: 90
            },
            dataLabels: {
                name: { show: false },
                value: { show: false }
            }
        }
    }
}

export const HealtChartOption = {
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
                reset: false
            }
        },
        zoom: { type: 'x' as 'x' }
    },
    colors: ['var(--chart-health-bg)'],
    grid: {
        borderColor: 'var(--chart-health-label)',
        yaxis: {
            lines: { show: true }
        }
    },
    legend: { show: false },
    markers: {
        size: 3,
        colors: 'var(--chart-health-marker-bg)',
        strokeColors: ['var(--chart-health-bg)'],
        strokeWidth: 2,
        shape: ['circle'],
        hover: { size: 5 }
    },
    stroke: { width: 2 },
    tooltip: {
        y: {
            formatter: (value: number) => {
                let color = '#38b879', text = 'Excellent'
                if (value === 1) {
                    color = '#ef4b4d'
                    text = 'Very bad'
                } else if (value === 2) {
                    color = '#f89b24'
                    text = 'Bad'
                } else if (value === 3) {
                    color = '#f8ef2d'
                    text = 'Ok'
                } else if (value === 4) {
                    text = 'Good'
                }
                return `<span style="margin-left: -5px; color: ${color}">Health: ${text}</span>`
            },
            title: {
                formatter: () => ''
            }
        },
        marker: { show: false }
    },
    xaxis: {
        labels: {
            style: { colors: 'var(--chart-health-label)' }
        },
        tooltip: { enabled: false }
    },
    yaxis: {
        labels: {
            style: { colors: 'var(--chart-health-label)' },
            formatter: (value: number) => {
                let text = 'Excellent'
                if (value === 1) text = 'Very bad'
                else if (value === 2) text = 'Bad'
                else if (value === 3) text = 'Ok'
                else if (value === 4) text = 'Good'
                return text
            },
        },
        tooltip: { enabled: false }
    }
}

export const RatioChartOption = {
    colors: ['var(--chart-success-ratio-bg)', 'var(--chart-failed-ratio-bg)'],
    dataLabels: {
        style: {
            colors: ['var(--chart-ratio-label)'],
        },
        formatter: (val: number, opts: any) => {
            const name = opts.w.globals.labels[opts.seriesIndex]
            return `${name} (${val.toFixed(1)}%)`
        }
    },
    fill: {
        type: 'solid',
        colors: ['var(--chart-success-ratio-bg)', 'var(--chart-failed-ratio-bg)']
    },
    labels: ['success', 'failed'],
    legend: { show: false },
    plotOptions: {
        pie: {
            dataLabels: { offset: -5 }
        }
    },
    stroke: { show: false }
}