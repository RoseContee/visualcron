let startDate = null, endDate = null, search = '', logType = 'all', lastLogs = ''

$(() => {
    $('#date-range').daterangepicker({
        autoUpdateInput: false,
        timePicker: true,
        timePickerSeconds: true,
        locale: { cancelLabel: 'Clear' }
    }).on('apply.daterangepicker', (event, picker) => {
        startDate = picker.startDate._d.getTime(), endDate = picker.endDate._d.getTime()
        $(event.target).val(picker.startDate.format('DD/MM/YYYY hh:mm:ss A') + ' - ' + picker.endDate.format('DD/MM/YYYY hh:mm:ss A'))
    }).on('cancel.daterangepicker', event => {
        startDate = endDate = null
        $(event.target).val('')
    })

    $(document).on('click', '#clear-btn', async () => {
        await browser.storage.local.set({logs: []})
        location.reload()
    }).on('click', '#filter-btn', () => {
        search = $('#search').val(), logType = $('#log-type').val(), lastLogs = $('#last-logs').val()
        showLogs()
    })

    showLogs()
})

const showLogs = async () => {
    let {logs} = await browser.storage.local.get({logs: []})
    let index = 0, html = ''
    for (let i = 0; index < (lastLogs || logs.length) && i < logs.length; i++) {
        const log = logs[i]
        if (
            (logType == 'all' || log.type == logType) && (!search || log.details.toLowerCase().includes(search.toLowerCase())) &&
            (!startDate || log.time >= startDate) && (!endDate || log.time <= endDate)
        ) {
            const logTime = new Date(log.time)
            const date = `${pad(logTime.getDate())}/${pad(logTime.getMonth() + 1)}/${logTime.getFullYear()}`
            const time = `${getHour(logTime.getHours())}:${pad(logTime.getMinutes())}:${pad(logTime.getSeconds())} ${getHour(logTime.getHours(), 'A')}`
            html +=
                `<tr>
                    <td>${++index}</td>
                    <td>${date}</td>
                    <td>${time}</td>
                    <td>${log.type}</td>
                    <td class="word-break-all">${log.details}</td>
                    <td>${log.jobId || ''}</td>
                    <td>${log.taskId || ''}</td>
                    <td>${log.serverVersion || ''}</td>
                    <td>${log.buildDate || ''}</td>
                </tr>`
        }
    }
    if (html == '') html = '<tr><td colspan="9" class="text-center">Not found logs</td></tr>'
    $('#logs-data').html(html)
}

const pad = num => ('0' + num.toString()).slice(-2)

const getHour = (hour, type) => {
    if (type == 'A') return hour < 12 ? 'AM' : 'PM'
    if (hour >= 12) hour -= 12
    return pad(hour ? hour : 12)
}