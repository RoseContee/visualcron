export const CPUUsageChartOption = {
    colors: ['#14ACED'],
    fill: {
        type: 'solid',
        colors: ['#14ACED']
    },
    plotOptions: {
        radialBar: {
            startAngle: -90,
            endAngle: 90,
            track: {
                background: '#FFF',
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
        // zoom: { type: 'x' }
    },
    colors: ['#14ACED'],
    grid: {
        borderColor: '#fff',
        yaxis: {
            lines: { show: true }
        }
    },
    legend: { show: false },
    markers: {
        size: 3,
        colors: '#1c3146',
        strokeColors: '#14ACED',
        strokeWidth: 2,
        // shape: 'circle',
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
                return `<span style="color: ${color}">${text}</span>`
            },
            title: {
                formatter: (name: string) => {
                    console.log('name = ' + name)
                    // const value = series[0][dataPointIndex]
                    let color = '#38b879'
                    // if (value === 1) color = '#ef4b4d'
                    // else if (value === 2) color = '#f89b24'
                    // else if (value === 3) color = '#f8ef2d'
                    return `<span style="color: ${color}">Health:</span>`
                }
            }
        },
        marker: { show: false }
    },
    xaxis: {
        labels: {
            style: { colors: '#fff' }
        },
        tooltip: { enabled: false }
    },
    yaxis: {
        labels: {
            style: { colors: '#fff' },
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
    colors: ['#38b879', '#ef4b4d'],
    dataLabels: {
        formatter: (val: number, opts: any) => {
            const name = opts.w.globals.labels[opts.seriesIndex]
            //return [name, val.toFixed(1) + '%']
            return val.toFixed(1) + '%'
        }
    },
    fill: {
        type: 'solid',
        colors: ['#38b879', '#ef4b4d']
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