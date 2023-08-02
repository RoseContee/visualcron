let env = {}, appStatus = 'stopped', running = true

browser.runtime.onMessage.addListener((message, sender, response) => {
    if (message.type == 'setEnv') {
        env = message.env || {}
        env.VERSION && $('#version').text(env.VERSION)
        env.APPDATE && $('#date').text(env.APPDATE)
    }
    if (message.appStatus) {
        appStatus = message.appStatus
        running = !!message.appLocked
    }
})
const getEnv = () => {
    if (!Object.keys(env).length) {
        browser.runtime.sendMessage({type: 'getEnv'}, () => browser.runtime.lastError)
        setTimeout(getEnv, 100)
    }
}
getEnv()

$(async () => {
    env.VERSION && $('#version').text(env.VERSION)
    env.APPDATE && $('#date').text(env.APPDATE)

    const logfile = browser.runtime.getURL('/pages/logs/logs.html')
    let {config} = await browser.storage.local.get({
        config: {
            webclientURL: 'localhost',
            webclientPORT: '9000',
            extendedDebug: false,
            logMax: 1000
        }
    })
    $('#webclient-url').val(config.webclientURL)
    $('#webclient-port').val(config.webclientPORT)
    $('#extended-debug').prop('checked', config.extendedDebug)
    $('#max-log').val(config.logMax)

    $(document).on('click', '#homepage-btn', () => {
        env.HOMEPAGE && browser.tabs.create({url: env.HOMEPAGE})
    }).on('click', '#document-btn', () => {
        env.DOCUMENT_URL && browser.tabs.create({url: env.DOCUMENT_URL})
    }).on('click', '#webclient-btn', () => {
        let url = `${config.webclientURL}:${config.webclientPORT}`
        if (/^([0-9]+)\.([0-9]+)\.([0-9]+)/.test(config.webclientURL)) {
            url = 'http://' + url
        }
        browser.tabs.create({url: url})
    }).on('click', '#webclient-save-btn', async () => {
        const url = $('#webclient-url').val()
        if (!url) return $('#webclient-url-error').show()
        $('#webclient-url-error').hide()
        const port = $('#webclient-port').val()
        if (!port) return $('#webclient-port-error').show()
        $('#webclient-port-error').hide()
        config.webclientURL = url
        config.webclientPORT = port
        await browser.storage.local.set({config: config})
        $('#webclient-container').collapse('hide')
    }).on('click', '#logs-save-btn', async () => {
        const logMax = parseInt($('#max-log').val())
        if (!logMax || logMax <= 0) return $('#max-log-error').show()
        $('#max-log-error').hide()
        if (config.logMax > logMax) {
            const {logs} = await browser.storage.local.get({logs: []})
            await browser.storage.local.set({logs: logs.slice(0, logMax)})
        }
        config.extendedDebug = $('#extended-debug').prop('checked')
        config.logMax = logMax
        await browser.storage.local.set({config: config})
        $('#logs-container').collapse('hide')
    }).on('click', '#logs-btn', async () => {
        if (!running && ![env.RECORDING, env.PLAYING, env.AUTOPLAYING, env.RUNNING,
            env.PLAYPAUSEDRUNNING, env.AUTOPLAYPAUSEDRUNNING].includes(appStatus)
        ) {
            const [tab] = await browser.tabs.query({url: logfile})
            if (tab) {
                browser.tabs.reload(tab.id)
                browser.tabs.update(tab.id, {active: true})
            } else {
                browser.tabs.create({url: logfile})
            }
        }
    })
})





const sendMessage = command => {
    running = true
    browser.runtime.sendMessage({
        type: 'command',
        command: {
            jobId: 'INTERNAL',
            serverVersion: env.VERSION,
            buildDate: env.APPDATE,
            ...command
        }
    }, () => browser.runtime.lastError)
}

// Test controls
$(async () => {
    $(document).on('click', '#start-record-btn', async () => {
        if (!running && appStatus == env.STOPPED) {
            sendMessage({action: env.STARTRECORD})
        }
    }).on('click', '#pause-record-btn', async () => {
        if (!running && appStatus == env.RECORDING) {
            sendMessage({action: env.PAUSERECORD})
        }
    }).on('click', '#resume-record-btn', async () => {
        if (!running && appStatus == env.RECORDPAUSED) {
            sendMessage({action: env.RESUMERECORD})
        }
    }).on('click', '#stop-record-btn', async () => {
        if (!running && [env.RECORDING, env.RECORDPAUSED].includes(appStatus)) {
            sendMessage({action: env.STOPRECORD})
        }
    }).on('click', '#start-play-btn', async () => {
        if (!running && appStatus == env.STOPPED) {
            const {actions} = await browser.storage.local.get({actions: []})
            if (actions.length) {
                sendMessage({
                    action: env.STARTPLAY,
                    params: {
                        newActions: actions
                    }
                })
            }
        }
    }).on('click', '#pause-play-btn', async () => {
        if (!running && [env.PLAYING, env.AUTOPLAYING].includes(appStatus)) {
            sendMessage({action: env.PAUSEPLAY})
        }
    }).on('click', '#resume-play-btn', async () => {
        if (!running && [env.PLAYPAUSED, env.AUTOPLAYPAUSED].includes(appStatus)) {
            sendMessage({action: env.RESUMEPLAY})
        }
    }).on('click', '#stop-play-btn', async () => {
        if (!running && [env.PLAYING, env.PLAYPAUSED,
                env.AUTOPLAYING, env.AUTOPLAYPAUSED].includes(appStatus)
        ) {
            sendMessage({action: env.STOPPLAY})
        }
    })
    resetButtons()
})

const resetButtons = async () => {
    if (!running && appStatus == env.RECORDING) {
        $('#start-record-btn').hide()
        $('#pause-record-btn').show()
        $('#resume-record-btn').hide()
        $('#stop-record-btn').show()

        $('#start-play-btn').hide()
        $('#pause-play-btn').hide()
        $('#resume-play-btn').hide()
        $('#stop-play-btn').hide()
    } else if (!running && appStatus == env.RECORDPAUSED) {
        $('#start-record-btn').hide()
        $('#pause-record-btn').hide()
        $('#resume-record-btn').show()
        $('#stop-record-btn').show()

        $('#start-play-btn').hide()
        $('#pause-play-btn').hide()
        $('#resume-play-btn').hide()
        $('#stop-play-btn').hide()
    } else if (!running && [env.PLAYING, env.AUTOPLAYING].includes(appStatus)) {
        $('#start-record-btn').hide()
        $('#pause-record-btn').hide()
        $('#resume-record-btn').hide()
        $('#stop-record-btn').hide()

        $('#start-play-btn').hide()
        $('#pause-play-btn').show()
        $('#resume-play-btn').hide()
        $('#stop-play-btn').show()
    } else if (!running && [env.PLAYPAUSED, env.AUTOPLAYPAUSED].includes(appStatus)) {
        $('#start-record-btn').hide()
        $('#pause-record-btn').hide()
        $('#resume-record-btn').hide()
        $('#stop-record-btn').hide()

        $('#start-play-btn').hide()
        $('#pause-play-btn').hide()
        $('#resume-play-btn').show()
        $('#stop-play-btn').show()
    } else if (!running && appStatus == env.STOPPED) {
        $('#start-record-btn').show()
        $('#pause-record-btn').hide()
        $('#resume-record-btn').hide()
        $('#stop-record-btn').hide()

        const {actions} = await browser.storage.local.get({actions: []})
        if (actions.length) $('#start-play-btn').show()
        else $('#start-play-btn').hide()
        $('#pause-play-btn').hide()
        $('#resume-play-btn').hide()
        $('#stop-play-btn').hide()
    } else {
        $('#start-record-btn').hide()
        $('#pause-record-btn').hide()
        $('#resume-record-btn').hide()
        $('#stop-record-btn').hide()

        $('#start-play-btn').hide()
        $('#pause-play-btn').hide()
        $('#resume-play-btn').hide()
        $('#stop-play-btn').hide()
    }
    setTimeout(resetButtons, 100)
}


//Test page
$(() => {
    $(document).on('click', '#testpage-btn', () => {
        $.ajax({
            url: browser.runtime.getURL('/pages/popup/test.html'),
            method: 'GET',
            async success(html) {
                $('#main').html(html)
                checkRunning()
            }
        })
    })
    .on('change', 'input', () => $('.errors').text(''))
    .on('change', 'textarea', () => $('.errors').text(''))
    .on('click', '#run', async () => {
        $('.msg').hide()
        const action = $('[name="action"]:checked').val()
        if (!action) return $('#action-error').text('Please select action')
        const downloadBy = $(`[name="downloadBy"]:checked`).val()
        const searchType = $(`[name="searchType"]:checked`).val()
        const direct = $('#direct').prop('checked'), username = $('#username').val(), password = $('#password').val()
        let params = {}, error = false
        $(`.${action} input`).each(function() {
            if (this.type == 'radio') {
                if (!(params[this.name] = $(`[name="${this.name}"]:checked`).val())) {
                    $(`#${this.id}-error`).text(`Please select ${this.name}.`)
                    return error = true
                }
            } else if (this.type == 'checkbox') {
                params[this.name] = $(`#${this.id}`).prop('checked')
            } else {
                if (
                    (env.DOWNLOADFILE == action &&
                        ((this.name == 'url' && downloadBy == 'byClick') || (this.name != 'url' && downloadBy == 'byURL'))
                    ) ||
                    ([env.CHANGETAB, env.CLOSETAB].includes(action) &&
                        (searchType == 'current' || (searchType == 'byName' && this.name == 'tabIndex') || (searchType == 'byIndex' && this.name == 'tabName'))
                    ) ||
                    (env.PROXYSETTING == action && (direct || (['username', 'password'].includes(this.name) && !username && !password)))
                ) {
                    return
                }
                if (!$(this).val() && !['waitElement', 'typingSpeed', 'rowSeparator', 'columnSeparator', 'textQualifierChar'].includes(this.name)) {
                    $(`#${this.id}-error`).text(`Please input ${this.name}.`)
                    return error = true
                }
                params[this.name] = $(this).val()
            }
        })
        $(`.${action} textarea`).each(function() {
            if (!(action == env.POPULATEFIELD && this.name == 'value') && !$(this).val()) {
                $(`#${this.id}-error`).text(`Please input ${this.name}.`)
                return error = true
            }
            params[this.name] = $(this).val()
        })
        if (error) return
        sendMessage({
            action: action,
            params: params
        })
    })
})

const checkRunning = async () => {
    if (running || [env.RECORDING, env.RECORDPAUSED, env.PLAYING,
            env.RUNNING, env.PLAYPAUSEDRUNNING].includes(appStatus)
    ) {
        $('#error-message').show()
        $('#commands').hide()
        $('.params').hide()
        $('#run').hide()
    } else {
        $('#error-message').hide()
        $('#commands').show()
        const selectedAction = $('[name="action"]:checked').val()
        if (selectedAction) {
            $(`.params:not(.${selectedAction})`).hide()
            $(`.${selectedAction}`).show()
            let value = null
            if (selectedAction == env.DOWNLOADFILE) {
                value = $('[name="downloadBy"]:checked').val()
            } else if ([env.CHANGETAB, env.CLOSETAB].includes(selectedAction)) {
                value = $('[name="searchType"]:checked').val()
                if (selectedAction == env.CHANGETAB && value == 'current') {
                    $('#searchType1').prop('checked', true)
                    value = 'byName'
                }
            } else if (selectedAction == env.PROXYSETTING) {
                if ($('#direct').prop('checked')) value = 'direct'
            }
            value && $(`.subparams.${selectedAction}:not(.${value})`).hide()
            $('#run').show()
        }
    }
    setTimeout(checkRunning, 100)
}