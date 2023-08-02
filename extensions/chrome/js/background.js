const VERSION      = '1.0.0'
const APPDATE      = '2022-05-23'
const HOMEPAGE     = 'https://www.visualcron.com/'
const DOCUMENT_URL = 'https://www.visualcron.com/documentation.aspx'

const WINAPPNAME        = 'com.visualcron.chrome_automation'
const ENCRYPTION_SEED   = 'VISUALCRON'
const PLAYBACK_INTERVAL = 500, TIMEOUT_LIMIT = 10000, WAITTIMEBEFORE = 500, WAITTIMEAFTER = 500

/** ----- Status Constants Start ----- **/
const RECORDING   = 'recording',   RECORDPAUSED      = 'recordPaused'
const PLAYING     = 'playing',     PLAYPAUSED        = 'playPaused'
const AUTOPLAYING = 'autoplaying', AUTOPLAYPAUSED    = 'autoplayPaused'
const RUNNING     = 'running',     PLAYPAUSEDRUNNING = 'playPausedRunning', AUTOPLAYPAUSEDRUNNING = 'autoplayPausedRunning'
const STOPPED     = 'stopped'
/** ----- Status Constants End ----- **/

/** ----- Command Constants Start ----- **/
const STARTRECORD   = 'startRecord',   PAUSERECORD   = 'pauseRecord',   RESUMERECORD        = 'resumeRecord',       STOPRECORD = 'stopRecord'
const STARTPLAY     = 'startPlay',     PAUSEPLAY     = 'pausePlay',     RESUMEPLAY          = 'resumePlay',         STOPPLAY   = 'stopPlay'
const CLICKELEMENT  = 'clickElement',  CHECKELEMENT  = 'checkElement',  EXTRACTDATA         = 'extractData'
const POPULATEFIELD = 'populateField', SELECTELEMENT = 'selectElement', EXTRACTTABLE        = 'extractTable'
const WAITELEMENT   = 'waitElement',   ELEMENTEXISTS = 'elementExists', WAITATTRIBUTECHANGE = 'waitAttributeChange'
const PRINTPAGE     = 'printPage',     PAGESOURCE    = 'pageSource',    DOWNLOADFILE        = 'downloadFile'
const NAVIGATETOURL = 'navigateToURL', NEWTAB        = 'newTab',        CHANGETAB           = 'changeTab'
const CLOSETAB      = 'closeTab',      SCREENSHOT    = 'screenshot',    PROXYSETTING        = 'proxySetting'
/** ----- Command Constants End ----- **/

/** ----- Download Status Constants Start ----- **/
const DOWNLOADNONE = 0, DOWNLOADRECEIVED = 1, DOWNLOADPROGRESSING = 2, DOWNLOADCOMPLETE = 3
/** ----- Download Status Constants End ----- **/

const PROXY_RETRY_ATTEMPTS = 5, PROXY_NOTIFICATION_ID = 'proxyauthnotification'

let APPPort = null, APPDisconnected = false

let command = {}, logs = [], actions = [], openedTabs = []
let appStatus = STOPPED, appLocked = false, scriptLoaded = false, proxyAttempts = {}
let lastNewTab = null, lastRedirected = null, lastNavigated = null, lastClicked = null, lastBackForward = null
let sendMessageTimeout = -1, downloadTimeout = -1, autoplayTimeout = -1
let downloadStatus = {
    flag: DOWNLOADNONE,
    waitTime: 5000,
    id: -1,
    filename: ''
}


/** ----- Init Application ----- **/
// Init extension storage and inject content scripts when install extension or start browser
chrome.runtime.onInstalled.addListener(() => {
    initEnv()
})
chrome.management.onEnabled.addListener(() => {
    initEnv()
})
chrome.runtime.onStartup.addListener(() => {
    initEnv()
})
const getTab = async (queryOptions = {active: true, currentWindow: true}, allTabs = false) => {
    const tabs = await chrome.tabs.query(queryOptions)
    if (allTabs) return tabs
    return tabs[0]
}
const initEnv = async () => {
    openedTabs = []
    const tabs = await getTab({}, true)
    tabs.forEach(tab => openedTabs[tab.id] = {title: tab.title, index: tab.index})
    chrome.storage.local.set({
        appStatus: appStatus = STOPPED,
        actions  : actions = [], playback: -1
    })
    !APPPort && connectApp()
}

const connectApp = () => {
    APPPort = chrome.runtime.connectNative(WINAPPNAME)
    APPPort.onMessage.addListener(message => {
        if (message.type == 'CheckedConnection') {
            APPDisconnected = false
            message.seed && chrome.storage.local.set({seed: message.seed})
        } else if (['command', 'newAction'].includes(message.type)) {
            messageHandler(message)
        }
    })
    APPPort.onDisconnect.addListener(() => {
        console.log(`Disconnected App: ${chrome.runtime.lastError.message}`)
        APPDisconnected = true
        APPPort = null
    })
    checkAppConnection()
}

const checkAppConnection = () => {
    if (!APPPort) return
    APPDisconnected = true
    APPPort.postMessage({type: 'CheckConnection'})
    setTimeout(() => APPPort && APPDisconnected && connectApp(), 1000)
    setTimeout(() => checkAppConnection(), 5 * 60 * 1000)
}

const getConfig = () => {
    return {
        VERSION          : VERSION,           APPDATE          : APPDATE,           HOMEPAGE             : HOMEPAGE,              DOCUMENT_URL : DOCUMENT_URL,
        PLAYBACK_INTERVAL: PLAYBACK_INTERVAL, TIMEOUT_LIMIT    : TIMEOUT_LIMIT,     WAITTIMEBEFORE       : WAITTIMEBEFORE,        WAITTIMEAFTER: WAITTIMEAFTER,
        //Status constants
        RECORDING        : RECORDING,         RECORDPAUSED     : RECORDPAUSED,
        PLAYING          : PLAYING,           PLAYPAUSED       : PLAYPAUSED,
        AUTOPLAYING      : AUTOPLAYING,       AUTOPLAYPAUSED   : AUTOPLAYPAUSED,
        RUNNING          : RUNNING,           PLAYPAUSEDRUNNING: PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING: AUTOPLAYPAUSEDRUNNING,
        STOPPED          : STOPPED,
        //Command constants
        STARTRECORD      : STARTRECORD,       PAUSERECORD      : PAUSERECORD,       RESUMERECORD         : RESUMERECORD,          STOPRECORD: STOPRECORD,
        STARTPLAY        : STARTPLAY,         PAUSEPLAY        : PAUSEPLAY,         RESUMEPLAY           : RESUMEPLAY,            STOPPLAY  : STOPPLAY,
        CLICKELEMENT     : CLICKELEMENT,      CHECKELEMENT     : CHECKELEMENT,      EXTRACTDATA          : EXTRACTDATA,
        POPULATEFIELD    : POPULATEFIELD,     SELECTELEMENT    : SELECTELEMENT,     EXTRACTTABLE         : EXTRACTTABLE,
        WAITELEMENT      : WAITELEMENT,       ELEMENTEXISTS    : ELEMENTEXISTS,     WAITATTRIBUTECHANGE  : WAITATTRIBUTECHANGE,
        PRINTPAGE        : PRINTPAGE,         PAGESOURCE       : PAGESOURCE,        DOWNLOADFILE         : DOWNLOADFILE,
        NAVIGATETOURL    : NAVIGATETOURL,     NEWTAB           : NEWTAB,            CHANGETAB            : CHANGETAB,
        CLOSETAB         : CLOSETAB,          SCREENSHOT       : SCREENSHOT,        PROXYSETTING         : PROXYSETTING
    }
}
/** ----- End Init Application ----- **/


/** ----- Start Receive Command ----- **/
// Execute command from APP & Internal
const messageHandler = async (message, sender, response) => {
    if (appLocked) return
    appLocked = true
    await chrome.action.setIcon({path: '/img/icons/running.png'})
    let result = {status: 'ok'}, error = null, details, appLog
    try {
        const {action, params} = (command = message.command)
        const storage = await chrome.storage.local.get({config: {}, logs: [], appStatus: STOPPED})
        const {extendedDebug} = storage.config
        appStatus = storage.appStatus, logs = storage.logs
        if (message.type == 'command' && sender != AUTOPLAYING &&
            [
                STARTRECORD, PAUSERECORD, RESUMERECORD, STOPRECORD, STARTPLAY, PAUSEPLAY, RESUMEPLAY, STOPPLAY,
                CLICKELEMENT, CHECKELEMENT, EXTRACTDATA, POPULATEFIELD, SELECTELEMENT, EXTRACTTABLE,
                WAITELEMENT, ELEMENTEXISTS, WAITATTRIBUTECHANGE, PRINTPAGE, PAGESOURCE, DOWNLOADFILE,
                NAVIGATETOURL, NEWTAB, CHANGETAB, CLOSETAB, SCREENSHOT, PROXYSETTING
            ].includes(action)
        ) {
            appLog = `Received request: '${JSON.stringify(command)}'`
            extendedDebug && addInternalLog('info', details = appLog), addAppLog('info', appLog)
            if ([RECORDING, RECORDPAUSED, PLAYING, AUTOPLAYING, RUNNING, PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING].includes(appStatus) ||
                [STARTRECORD, PAUSERECORD, RESUMERECORD, STOPRECORD, STARTPLAY, PAUSEPLAY, RESUMEPLAY, STOPPLAY].includes(action)
            ) {
                if (
                    (appStatus == STOPPED && [STARTRECORD, STARTPLAY].includes(action)) ||
                    (appStatus == RECORDING && [PAUSERECORD, STOPRECORD].includes(action)) ||
                    (appStatus == RECORDPAUSED && [RESUMERECORD, STOPRECORD].includes(action)) ||
                    ([PLAYING, AUTOPLAYING].includes(appStatus) && [PAUSEPLAY, STOPPLAY].includes(action)) ||
                    ([PLAYPAUSED, AUTOPLAYPAUSED].includes(appStatus) && [RESUMEPLAY, STOPPLAY].includes(action))
                ) {
                    if (action == STARTRECORD) {
                        await chrome.storage.local.set({actions: actions = []})
                        lastNewTab = lastRedirected = lastNavigated = lastClicked = lastBackForward = null
                        appStatus = RECORDING, details = `Start Recording`
                    } else if (action == PAUSERECORD) {
                        appStatus = RECORDPAUSED, details = `Pause Recording`
                    } else if (action == RESUMERECORD) {
                        appStatus = RECORDING, details = `Resume Recording`
                    } else if (action == STOPRECORD) {
                        appStatus = STOPPED, details = `Stop Recording`
                    } else if (action == STARTPLAY) {
                        if (params && params.newActions && Array.isArray(params.newActions) && params.newActions.length) {
                            await chrome.storage.local.set({actions: actions = params.newActions, playback: -1})
                            appStatus = AUTOPLAYING, details = `Start Playback`
                        } else {
                            appStatus = PLAYING, details = `Start Playing`
                        }
                    } else if (action == PAUSEPLAY) {
                        if (appStatus == AUTOPLAYING) {
                            clearTimeout(autoplayTimeout)
                            appStatus = AUTOPLAYPAUSED, details = `Pause Playback`
                        } else {
                            appStatus = PLAYPAUSED, details = `Pause Playing`
                        }
                    } else if (action == RESUMEPLAY) {
                        if (appStatus == AUTOPLAYPAUSED) {
                            appStatus = AUTOPLAYING, details = `Resume Playback`
                        } else {
                            appStatus = PLAYING, details = `Resume Playing`
                        }
                    } else if (action == STOPPLAY) {
                        appStatus == AUTOPLAYING && clearTimeout(autoplayTimeout)
                        appStatus = STOPPED, details = `Stop Playing`
                    }
                    addInternalLog('info', details), addAppLog('info', appLog = details)
                    if (appStatus == AUTOPLAYING) setTimeout(playbackActions, PLAYBACK_INTERVAL)
                } else if (appStatus == RECORDING) {
                    error = `Recording in progress. 'Pause Record', 'Stop Record' can be accepted.`
                } else if (appStatus == RECORDPAUSED) {
                    error = `Recording paused. 'Resume Record', 'Stop Record' can be accepted.`
                } else if ([PLAYING, AUTOPLAYING].includes(appStatus)) {
                    error = `Playback in progress. 'Pause Play', 'Stop Play' can be accepted.`
                } else if ([PLAYPAUSED, AUTOPLAYPAUSED].includes(appStatus)) {
                    error = `Playback paused. 'Resume Play' and 'Stop Play' can be accepted.`
                } else if ([RUNNING, PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING].includes(appStatus)) {
                    error = `System running. Please try again later.`
                } else {
                    error = `Command '${action}' cannot be accepted.`
                }
            } else if ([STOPPED, PLAYPAUSED, AUTOPLAYPAUSED].includes(appStatus)) {
                appStatus = appStatus == PLAYPAUSED ? PLAYPAUSEDRUNNING : (appStatus == AUTOPLAYPAUSED ? AUTOPLAYPAUSEDRUNNING : RUNNING)
                details = appLog = `Start command with type '${action}'`
                if (params && Object.keys(params).length) {
                    appLog += `, '${JSON.stringify(params)}'`
                    extendedDebug && (details = appLog)
                }
                addInternalLog('info', details), addAppLog('info', appLog)
                if (
                    [CLICKELEMENT, CHECKELEMENT, EXTRACTDATA, POPULATEFIELD, SELECTELEMENT, EXTRACTTABLE,
                        WAITELEMENT, ELEMENTEXISTS, WAITATTRIBUTECHANGE, PRINTPAGE, PAGESOURCE].includes(action) ||
                    (action == DOWNLOADFILE && params.downloadBy == 'byClick')
                ) {
                    if (!(error = await sendMessage(message))) return
                } else if (action == DOWNLOADFILE) {
                    downloadStatus.flag = DOWNLOADRECEIVED
                    error = await new Promise(resolve => {
                        chrome.downloads.download({url: params.url}, () => resolve(chrome.runtime.lastError))
                    })
                } else if ([NAVIGATETOURL, NEWTAB, CHANGETAB, CLOSETAB].includes(action)) {
                    error = await modifyTab(message)
                } else if (action == SCREENSHOT) {
                    let data = await new Promise(async resolve => {
                        if (params.type == 'window') return resolve(await capture())
                        const tab = await getTab()
                        if (tab) return resolve(await captureWholeScreen(tab))
                        resolve({success: false, error: 'Tab not found'})
                    })
                    if (data.success) result.image = data.image
                    else error = data.error
                } else if (action == PROXYSETTING) {
                    let proxy_config = {}
                    if (params.direct) {
                        chrome.storage.local.set({
                            proxy_user: '',
                            proxy_pass: ''
                        })
                        proxy_config = {
                            mode: 'direct'
                        }
                    } else {
                        chrome.storage.local.set({
                            proxy_user: params.username,
                            proxy_pass: params.password
                        })
                        proxy_config = {
                            mode : 'fixed_servers',
                            rules: {
                                singleProxy: {
                                    scheme: params.scheme,
                                    host  : params.host,
                                    port  : parseInt(params.port)
                                }
                            }
                        }
                    }
                    chrome.proxy.settings.set({value: proxy_config, scope: 'regular'})
                }
            }
        } else if (message.type == 'newAction' && [PLAYING, AUTOPLAYING].includes(appStatus) &&
            [
                CLICKELEMENT, POPULATEFIELD, NAVIGATETOURL, NEWTAB, CHANGETAB, CLOSETAB
            ].includes(action)
        ) {
            details = appLog = `Start new action with type '${action}'`
            if (params && Object.keys(params).length) {
                appLog += `, '${JSON.stringify(params)}'`
                extendedDebug && (details = appLog)
            }
            addInternalLog('info', details), addAppLog('info', appLog), console.log(details)
            if ([CLICKELEMENT, POPULATEFIELD].includes(action)) {
                if (!(error = await sendMessage(message))) return
            } else {
                error = await modifyTab(message)
            }
        } else {
            error = 'Unknown command or command cannot be accepted.'
        }
    } catch(err) {
        error = {message: `${err.name}: ${err.message}`}
    }
    if (error) {
        error.message && (error = `Something went wrong. Message: '${error.message}'`)
        result = {status: 'error', message: error}
    }
    finalizeCommand({
        cmdType: message.type,
        result : result
    })
}

// Receive command from Internal
chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    try {
        if (message.type == 'getEnv') {
            const res = {
                type     : 'setEnv',
                env      : getConfig(),
                appStatus: appStatus,
                appLocked: appLocked
            }
            if (sender.tab) chrome.tabs.sendMessage(sender.tab.id, res, () => chrome.runtime.lastError)
            else chrome.runtime.sendMessage(res, () => chrome.runtime.lastError)
        } else if (message.type == 'scriptLoaded') {
            scriptLoaded = true
        } else if (message.type == 'command') {
            if (message.command.action == PROXYSETTING) {
                message.command.params.password = await encrypt(message.command.params.password)
            }
            messageHandler(message)
        } else if (message.type == 'downloadReceived' &&
            [RUNNING, PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING].includes(appStatus)
        ) {
            downloadStatus.flag = DOWNLOADRECEIVED
        } else if (message.type == 'commandResponse' &&
            [RUNNING, PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING, PLAYING, AUTOPLAYING].includes(appStatus)
        ) {
            clearTimeout(sendMessageTimeout)
            message.logs && addLog(message.logs)
            finalizeCommand({
                cmdType: message.cmdType,
                result : message.result
            })
        } else if (message.type == 'recordedEvent' && sender.tab && appStatus == RECORDING &&
            [CLICKELEMENT, POPULATEFIELD, 'backForward'].includes(message.action)
        ) {
            const time = new Date().getTime(), tabId = sender.tab.id
            lastNewTab = lastRedirected = lastNavigated = lastClicked = null
            if ([CLICKELEMENT, POPULATEFIELD].includes(message.action)) {
                lastClicked = {id: tabId, time: time}
            } else {
                const tabURL = message.url
                if (!lastBackForward || lastBackForward.id != tabId || lastBackForward.url != tabURL) {
                    lastBackForward = {id: tabId, url: tabURL}
                    addNewRecoredAction(NAVIGATETOURL, {url: tabURL})
                }
            }
        } else if (message.type == 'recordingAction' && sender.tab && appStatus == RECORDING &&
            [CLICKELEMENT, POPULATEFIELD].includes(message.command.action)
        ) {
            if (message.command.params.isEncrypted) {
                message.command.params.value = await encrypt(message.command.params.value)
            }
            addNewRecoredAction(message.command.action, message.command.params)
        } else if (message.type == 'logResponse') {
            addAppLog('info', message.details)
        }
    } catch (err) {
    }
})
/** ----- End Receive Command ----- **/


/** ----- Start Record Actions ----- **/
// New Tab
chrome.tabs.onCreated.addListener(async ({id, url, pendingUrl, incognito, title, index}) => {
    if (appStatus == RECORDING) {
        const time = new Date().getTime(), tabId = id, tabURL = url || pendingUrl
        lastNewTab = {id: tabId, url: tabURL, time: time}
        lastRedirected = lastNavigated = lastClicked = lastBackForward = null
        if (!tabURL) return
        addNewRecoredAction(NEWTAB, {isIncognito: incognito})
    }
    openedTabs[id] = {title: title, index: index}
})

// Change Tab
chrome.tabs.onActivated.addListener(async ({tabId}) => {
    if (appStatus == RECORDING) {
        const time = new Date().getTime()
        let tab = null, exit = false
        if (lastNewTab && lastNewTab.id == tabId) {
            tab = await chrome.tabs.get(tabId)
            const {url, pendingUrl} = tab, tabURL = url || pendingUrl
            lastNewTab.url = tabURL, lastNewTab.time = time
            exit = true
        }
        lastBackForward = null
        if (exit) return
        lastNewTab = lastRedirected = lastNavigated = lastClicked = null
        if (!tab) tab = await chrome.tabs.get(tabId)
        const {title, index} = tab
        addNewRecoredAction(CHANGETAB, {tabName: title, tabIndex: index})
    }
})

// Close Tab
chrome.tabs.onRemoved.addListener(async tabId => {
    if (appStatus == RECORDING) {
        lastNewTab = lastRedirected = lastNavigated = lastClicked = lastBackForward = null
        const tab = openedTabs[tabId]
        if (tab) {
            addNewRecoredAction(CLOSETAB, {tabName: tab.title, tabIndex: tab.index})
        }
    }
    delete openedTabs[tabId]
})

// Navigate URL
chrome.webRequest.onBeforeRequest.addListener(async ({tabId, url, method}) => {
    if (appStatus == RECORDING) {
        const time = new Date().getTime(), tabURL = url
        if (lastNewTab && lastNewTab.id == tabId) {
            if (lastNewTab.url == tabURL || time - lastNewTab.time < 1000) {
                lastNewTab.url = tabURL, lastNewTab.time = time
            } else {
                lastNewTab = null
            }
        } else if (lastNavigated && lastNavigated.id == tabId) {
            if (time - lastNavigated.time < 1000) {
                lastNavigated.url = tabURL, lastNavigated.time = time
            } else {
                lastNavigated = null
            }
        } else if (lastClicked && (lastClicked.id != tabId || time - lastClicked.time > 1000)) {
            lastClicked = null
        } else if (method == 'POST') {
            lastNavigated = {id: tabId, url: tabURL, time: time}
        }
        lastBackForward = null
    }
}, {urls: ["<all_urls>"], types: ["main_frame"]})

chrome.webRequest.onBeforeRedirect.addListener(async ({tabId, url, redirectUrl}) => {
    if (appStatus == RECORDING) {
        const time = new Date().getTime(), tabURL = url
        let exit = false
        if (lastNewTab && lastNewTab.id == tabId) {
            lastNewTab.url = redirectUrl, lastNewTab.time = time
            exit = true
        } else if (lastRedirected && lastRedirected.id == tabId && lastRedirected.redirectUrl == tabURL) {
            lastRedirected.redirectUrl = redirectUrl
            exit = true
        } else if (lastNavigated && lastNavigated.id == tabId &&
            (lastNavigated.url == tabURL || time - lastNavigated.time < 1000)
        ) {
            lastRedirected = {id: tabId, redirectUrl: redirectUrl}
            lastNavigated = null
            exit = true
        }
        lastBackForward = null
        if (exit) return
        lastRedirected = {id: tabId, redirectUrl: redirectUrl}
        lastNewTab = lastNavigated = null
        addNewRecoredAction(NAVIGATETOURL, {url: tabURL})
    }
}, {urls: ["<all_urls>"], types: ["main_frame"]})

chrome.tabs.onUpdated.addListener(async (tabId, {status, url}, tab) => {
    const tabURL = url || tab.url
    if (status == 'loading' && tabURL && appStatus == RECORDING) {
        const time = new Date().getTime()
        let exit = false
        if (lastNewTab && lastNewTab.id == tabId) {
            lastNewTab.url = tabURL, lastNewTab.time = time
            exit = true
        } else if ((lastNavigated && lastNavigated.id == tabId) ||
            (lastRedirected && lastRedirected.id == tabId && lastRedirected.redirectUrl == tabURL) ||
            (lastClicked && lastClicked.id == tabId)
        ) {
            lastNavigated = {id: tabId, url: url, time: time}
            exit = true
        }
        lastRedirected = lastClicked = null
        if (exit) return
        lastNavigated = {id: tabId, url: url, time: time}
        lastBackForward = {id: tabId, url: url}
        lastNewTab = null
        addNewRecoredAction(NAVIGATETOURL, {url: tabURL})
    }
    openedTabs[tab.id] = {title: tab.title, index: tab.index}
})
/** ----- End Record Actions ----- **/


/** ----- Start Download Actions ----- **/
chrome.downloads.onCreated.addListener(downloadItem => {
    if ([RUNNING, PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING].includes(appStatus)
        && downloadStatus.flag == DOWNLOADRECEIVED
    ) {
        clearTimeout(downloadTimeout)
        downloadStatus.flag = DOWNLOADPROGRESSING
        downloadStatus.id = downloadItem.id
        downloadStatus.filename = downloadItem.filename
    }
})

chrome.downloads.onChanged.addListener(downloadDelta => {
    if ([RUNNING, PLAYPAUSEDRUNNING, AUTOPLAYPAUSEDRUNNING].includes(appStatus)
        && downloadStatus.flag == DOWNLOADPROGRESSING
        && downloadStatus.id == downloadDelta.id
    ) {
        if ((downloadDelta.filename || {}).current && !downloadStatus.filename) {
            downloadStatus.filename = downloadDelta.filename.current
        }
        if (
            downloadDelta.error ||
            ((downloadDelta.state || {}).current == 'complete' && (downloadStatus.flag = DOWNLOADCOMPLETE))
        ) {
            let result = {status: 'ok'}
            downloadDelta.error && (result = {status: 'error', message: `Something went wrong. Message: '${downloadDelta.error.current}'`})
            finalizeCommand({
                cmdType: 'command',
                result : result
            })
        }
    }
})
/** ----- End Download Actions ----- **/


/** ----- Start Proxy Auth Actions ----- **/
chrome.proxy.onProxyError.addListener(details => {
})

chrome.webRequest.onAuthRequired.addListener(async details => {
    if (details.isProxy) {
        const idstr = details.requestId
        if (!(idstr in proxyAttempts)) proxyAttempts[idstr] = 0
        proxyAttempts[idstr]++
        if (calls[idstr] >= PROXY_RETRY_ATTEMPTS) {
            chrome.notifications.create(PROXY_NOTIFICATION_ID, {
                'type'    : 'basic',
                'iconUrl' : 'img/icons/128.png',
                'title'   : 'Proxy Auth error',
                'message' : 'A lot of Proxy Authentication requests have been detected. There is probably a mistake in your credentials.',
                'priority': 2
            })
            proxyAttempts = {}
            return({
                cancel: true
            })
        }
        let {proxy_user, proxy_pass} = await chrome.storage.local.get({proxy_user: '', proxy_pass: ''})
        if (proxy_user && proxy_pass) {
            try {
                proxy_pass = await decrypt(proxy_pass)
                return({
                    authCredentials : {
                        'username': proxy_user,
                        'password': proxy_pass
                    }
                })
            } catch (err) {}
        }
    }
}, {urls: ["<all_urls>"]})
/** ----- End Proxy Auth Actions ----- **/


/** ----- Functions ----- **/
const addAppLog = (type, details) => {
    if (!details) return
    sendResponse({
        type   : type,
        details: details
    })
}

const addInternalLog = (type, details) => {
    if (!details) return
    addLog({
        time         : new Date().getTime(),
        type         : type,
        details      : details,
        jobId        : command.jobId,
        taskId       : command.taskId,
        serverVersion: command.serverVersion,
        buildDate    : command.buildDate
    })
}

const addLog = log => {
    if (Array.isArray(log)) logs = logs.concat(log)
    else logs.unshift(log)
}

const addNewRecoredAction = async (action, params) => {
    const newRecordedAction = {
        type   : 'recordingAction',
        command: {
            action: action,
            params: {
                ...params,
                waitBefore: WAITTIMEBEFORE,
                waitAfter : WAITTIMEAFTER
            }
        }
    }
    sendResponse(newRecordedAction)
    
    const {extendedDebug} = (await chrome.storage.local.get({config: {}})).config
    let details = `Added new action with type '${action}'`
    extendedDebug && (details += `, '${JSON.stringify(params)}'`)
    addInternalLog('info', details)
    actions.push({...newRecordedAction, type: 'newAction'})
    chrome.storage.local.set({logs: logs = await getLogs(), actions: actions})
}

const blobToBase64 = blob => {
    return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.readAsDataURL(blob)
    })
}

const capture = (isBlob = false) => {
    return new Promise(resolve => {
        chrome.tabs.captureVisibleTab(null, {format: 'png'}, dataUrl => {
            const lastError = chrome.runtime.lastError
            if (lastError) {
                return resolve({
                    success: false,
                    error  : lastError
                })
            }
            if (!isBlob) return resolve({
                success: true,
                image  : dataUrl
            })
            return fetch(dataUrl).then(r => resolve(r.blob()))
        })
    })
}

const captureWholeScreen = async tab => {
    const tabId = tab.id, offset = 50, quality = 0.95
    const delay = Math.max(600, 1000 / chrome.tabs.MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND || 2)

    let r = await chrome.scripting.executeScript({
        target: {tabId},
        func: () => {
            return {
                width : Math.max(document.body.scrollWidth, document.documentElement.scrollWidth),
                height: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight),
                w     : document.documentElement.clientWidth,
                h     : document.documentElement.clientHeight,
                ratio : window.devicePixelRatio
            }
        }
    })
    const {ratio, width, height, w, h} = r[0].result
    const canvas = new OffscreenCanvas(width * ratio, height * ratio)
    const ctx = canvas.getContext('2d')
    let p = 0, blob
    for (let x = 0; x < width - offset; x += w - offset) {
        for (let y = 0; y < height - offset; y += h - offset) {
            p += 1
            const [{
                result: [i, j]
            }] = await chrome.scripting.executeScript({
                target: {tabId},
                func: (x, y) => {
                    window.scroll(x, y)
                    return [
                        document.body.scrollLeft || document.documentElement.scrollLeft,
                        document.body.scrollTop || document.documentElement.scrollTop
                    ]
                },
                args: [x, y]
            })
            await chrome.windows.update(tab.windowId, {focused: true})
            await chrome.tabs.update(tabId, {highlighted: true})
            await sleep(delay)
            if ((blob = await capture(true)).success === false) return blob
            const img = await createImageBitmap(blob)
            ctx.drawImage(
                img,
                0, 0, img.width, img.height,
                i * ratio, j * ratio, img.width, img.height
            )
        }
    }
    blob = await canvas.convertToBlob({
        type   : 'image/png',
        quality: quality
    })
    return {
        success: true,
        image  : await blobToBase64(blob)
    }
}

const finalizeCommand = async message => {
    const {cmdType, result} = message
    const {extendedDebug} = (await chrome.storage.local.get({config: {}})).config
    let details = '', appLog = ''
    if (result.status == 'ok') {
        switch(command.action) {
            case DOWNLOADFILE:
                switch (downloadStatus.flag) {
                    case DOWNLOADRECEIVED:
                        downloadTimeout = setTimeout(() => {
                            if (downloadStatus.flag == DOWNLOADRECEIVED) {
                                finalizeCommand({
                                    cmdType: cmdType,
                                    result : {status: 'error', message: `Timeout exception`}
                                })
                            }
                        }, downloadStatus.waitTime)
                    case DOWNLOADNONE: case DOWNLOADPROGRESSING:
                        return
                }
                result.filename = downloadStatus.filename
            case POPULATEFIELD:
                if (command.params && command.params.isEncrypted && command.params.encrypted) {
                    command.params.value = command.params.encrypted
                    delete command.params.encrypted
                }
            case CLICKELEMENT:  case CHECKELEMENT:        case EXTRACTDATA:
            case SELECTELEMENT: case EXTRACTTABLE:        case WAITELEMENT:
            case ELEMENTEXISTS: case WAITATTRIBUTECHANGE:
            case PRINTPAGE:     case PAGESOURCE:
            case NAVIGATETOURL: case NEWTAB:              case CHANGETAB:
            case CLOSETAB:      case SCREENSHOT:          case PROXYSETTING:
                if (cmdType == 'command') details = appLog = `Finished command with type '${command.action}'`
                else details = appLog = `Finished new action with type '${command.action}'`
                if (command.params && Object.keys(command.params).length) {
                    appLog += `, '${JSON.stringify(command.params)}'`
                    extendedDebug && (details = appLog)
                }
                addInternalLog('info', details), addAppLog('info', appLog)
        }
    } else {
        details = appLog = result.message
        addInternalLog('error', details), addAppLog('error', appLog)
    }
    if (cmdType == 'command') {
        if (command.action == DOWNLOADFILE) {
            downloadStatus.flag = DOWNLOADNONE
            downloadStatus.id = -1
            downloadStatus.filename = ''
        }
        delete command.params
        if (extendedDebug) {
            const res = {
                ...command,
                result: {...result}
            }
            if (command.action == SCREENSHOT && res.result.image) res.result.image = '&lt;image&gt;'
            if (command.action == PAGESOURCE && res.result.source) res.result.source = '&lt;sourcecode&gt;'
            addInternalLog('info', `Send response: '${JSON.stringify(res)}'`)
        }
        if (appStatus == PLAYPAUSEDRUNNING) appStatus = PLAYPAUSED
        else if (appStatus == AUTOPLAYPAUSEDRUNNING) appStatus = AUTOPLAYPAUSED
        else if (appStatus == RUNNING) appStatus = STOPPED
    } else if (cmdType == 'newAction') {
        console.log(details)
        if (appStatus == AUTOPLAYING) {
            if (result.status == 'ok') {
                autoplayTimeout = setTimeout(playbackActions, Number(command.params.waitAfter) || PLAYBACK_INTERVAL)
            } else {
                appStatus = STOPPED
                details = appLog = `Playback has stopped due to an error.`
                addInternalLog('info', details), addAppLog('info', appLog)
            }
        }
    }
    if (cmdType == 'command' || (cmdType == 'newAction' && appStatus == PLAYING)) {
        sendResponse({
            type  : cmdType,
            result: result
        })
    }
    const icon = [RECORDING, PLAYING, AUTOPLAYING].includes(appStatus) ? 'running' : 'default'
    await chrome.storage.local.set({appStatus: appStatus, logs: logs = await getLogs()})
    await chrome.action.setIcon({path: `/img/icons/${icon}.png`})
    const tabs = await getTab({}, true)
    tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, {
            type     : 'setAppStatus',
            appStatus: appStatus
        }, () => chrome.runtime.lastError)
    })
    chrome.runtime.sendMessage({
        type     : 'setAppStatus',
        appStatus: appStatus
    }, () => chrome.runtime.lastError)
    appLocked = false
}

const getLogs = async () => {
    const {logMax} = (await chrome.storage.local.get({config: {}})).config
    return logs.slice(0, Number(logMax) || 1000)
}

const modifyTab = async (message) => {
    const {action, params} = command
    let error = 'Invalid parameters', tab
    if (action == NAVIGATETOURL) {
        error = await new Promise(async resolve => {
            if (!(tab = await getTab())) return resolve('Cannot navigate url')
            chrome.tabs.update(tab.id, {url: params.url}, () => resolve(chrome.runtime.lastError))
        })
    } else if (action == NEWTAB) {
        let createData = params.url ? {url: params.url} : {}
        error = await new Promise(resolve => {
            if (params.isIncognito) {
                chrome.windows.create({...createData, incognito: true}, () => resolve(chrome.runtime.lastError))
            } else {
                chrome.tabs.create(createData, () => resolve(chrome.runtime.lastError))
            }
        })
    } else { //changeTab, closeTab
        let step = 0, timeout = params.timeout || TIMEOUT_LIMIT
        while (error) {
            let queryOptions = {currentWindow: true}
            if (((message.type == 'command' && params.searchType == 'byName') || message.type == 'newAction') && params.tabName) {
                queryOptions.title = params.tabName
            } else if (((message.type == 'command' && params.searchType == 'byIndex') || message.type == 'newAction') && params.tabIndex) {
                queryOptions.index = parseInt(params.tabIndex)
            } else if (message.type == 'command' && action == CLOSETAB && params.searchType == 'current') {
                queryOptions.active = true
            } else {
                break
            }
            if (!(tab = await getTab(queryOptions))) {
                error = 'Tab not found'
            } else if (action == CHANGETAB) {
                error = await new Promise(resolve => {
                    chrome.tabs.update(tab.id, {active: true}, () => resolve(chrome.runtime.lastError))
                })
            } else { //closeTab
                error = await new Promise(resolve => {
                    chrome.tabs.remove(tab.id, () => resolve(chrome.runtime.lastError))
                })
            }
            if (!error || (message.type == 'command' && action == CLOSETAB && params.searchType == 'current') || step >= timeout) break
            await sleep(100), step += 100
        }
    }
    return error
}

const playbackActions = async () => {
    if (appStatus != AUTOPLAYING) return
    let details, appLog
    try {
        let {playback} = await chrome.storage.local.get({playback: -1})
        if (++playback < actions.length) {
            await chrome.storage.local.set({playback: playback})
            const message = actions[playback]
            autoplayTimeout = setTimeout(() => {
                if (appStatus == AUTOPLAYING) messageHandler(message, AUTOPLAYING)
            }, Number(message.command.params.waitBefore) || PLAYBACK_INTERVAL)
            return
        }
        details = appLog = `Finished Playing`
    } catch (err) {
        details = appLog = `Something went wrong. Message: '${err.name}: ${err.message}'`
        addInternalLog('error', details), addAppLog('error', appLog)
        details = appLog = `Playback has stopped due to an error.`
    }
    appStatus = STOPPED
    addInternalLog('info', details), addAppLog('info', appLog)
    await chrome.storage.local.set({appStatus: appStatus, logs: logs = await getLogs()})
    await chrome.action.setIcon({path: '/img/icons/default.png'})
}

//Send message to content script
const sendMessage = async message => {
    let tab = await getTab(), error = `Tab not found`
    if (tab) {
        const {protocol} = new URL(tab.url || tab.pendingUrl)
        error = `Content script could not be loaded on '${protocol}//'`
        if (['http:', 'https:', 'file:', 'ftp:'].includes(protocol)) {
            error = `Content script not loaded on active tab`
            let step = 0, timeout = TIMEOUT_LIMIT
            const {action, params} = message.command
            if (params &&
                [CLICKELEMENT, CHECKELEMENT, DOWNLOADFILE, EXTRACTDATA, POPULATEFIELD, SELECTELEMENT,
                    EXTRACTTABLE, WAITELEMENT, ELEMENTEXISTS, WAITATTRIBUTECHANGE].includes(action)
            ) {
                if (message.type == 'command') {
                    timeout += Number(params.waitElement) || 0
                    timeout += Number(params.timeout) || 0
                    if (action == POPULATEFIELD && params.isEncrypted && params.value) {
                        message.command.params.encryted = params.value
                        if (message.command.params.value = await decrypt(params.value)) {
                            timeout += (Number(params.typingSpeed) || 0) * message.command.params.value.length
                        }
                    }
                } else {
                    timeout += TIMEOUT_LIMIT
                }
            }
            scriptLoaded = false
            do {
                if (scriptLoaded) {
                    chrome.tabs.sendMessage(tab.id, message, () => chrome.runtime.lastError)
                    sendMessageTimeout = setTimeout(() => {
                        if (appLocked) {
                            finalizeCommand({
                                cmdType: message.type,
                                result : {status: 'error', message: `Content script not responding`}
                            })
                        }
                    }, timeout)
                    error = null
                    break
                }
                chrome.tabs.sendMessage(tab.id, {type: 'checkLoaded'}, () => chrome.runtime.lastError)
                await sleep(100), step += 100
            } while (step < TIMEOUT_LIMIT)
        }
    }
    return error
}

//Send response to APP
const sendResponse = response => {
    let result
    if (['command', 'newAction'].includes(response.type)) {
        result = {
            id           : command.id,
            jobId        : command.jobId,
            taskId       : command.taskId,
            serverVersion: command.serverVersion,
            buildDate    : command.buildDate,
            type         : response.type,
            action       : command.action,
            result       : response.result,
            status       : appStatus
        }
    } else if (response.type == 'recordingAction') {
        result = response
    } else { //info, error
        result = {
            type   : response.type,
            details: response.details,
            status : appStatus
        }
    }

    if (APPPort) {
        try {
            APPPort.postMessage(result)
        } catch (err) {
            console.log(`Communication error: '${err.name}: ${err.message}'`)
        }
    }

    console.log(result)
}

const sleep = delay => new Promise(resolve => setTimeout(resolve, delay))


//AES
const encrypt = async message => {
    const salt = CryptoJS.lib.WordArray.random(256 / 8),
        key = await createKey(salt),
        iv = CryptoJS.lib.WordArray.random(128 / 8),
        encrypted = CryptoJS.AES.encrypt(message, key, {
            iv     : iv,
            padding: CryptoJS.pad.Pkcs7,
            mode   : CryptoJS.mode.CBC
        }),
        encryptedHex = base64ToHex(encrypted.toString())
    return hexToBase64(salt + iv + encryptedHex)
}

const decrypt = async encryptedMessage => {
    const hexResult = base64ToHex(encryptedMessage),
        salt = CryptoJS.enc.Hex.parse(hexResult.substr(0, 64)),
        key = await createKey(salt),
        iv = CryptoJS.enc.Hex.parse(hexResult.substr(64, 32)),
        encrypted = hexToBase64(hexResult.substring(96)),
        decrypted = CryptoJS.AES.decrypt(encrypted, key, {
            iv     : iv,
            padding: CryptoJS.pad.Pkcs7,
            mode   : CryptoJS.mode.CBC
        })
    return decrypted.toString(CryptoJS.enc.Utf8)
}

const createKey = async salt => {
    const {seed} = await chrome.storage.local.get({seed: ENCRYPTION_SEED})
    return CryptoJS.PBKDF2(seed, salt, {
        keySize   : 256 / 32,
        iterations: 1000
    })
}

const hexToBase64 = str => {
    str = str.replace(/\r|\n/g, '').replace(/([\da-fA-F]{2}) ?/g, '0x$1 ').replace(/ +$/, '').split(' ')
    return btoa(String.fromCharCode.apply(null, str))
}

const base64ToHex = str => {
    let bin = atob(str.replace(/[ \r\n]+$/, '')), hex = []
    for (let i = 0; i < bin.length; i++) {
        let tmp = bin.charCodeAt(i).toString(16)
        if (tmp.length == 1) tmp = '0' + tmp
        hex[hex.length] = tmp
    }
    return hex.join('')
}

/*
CryptoJS v3.1.2
code.google.com/p/crypto-js
(c) 2009-2013 by Jeff Mott. All rights reserved.
code.google.com/p/crypto-js/wiki/License
*/
//aes.js
var CryptoJS=CryptoJS||function(u,p){var d={},l=d.lib={},s=function(){},t=l.Base={extend:function(a){s.prototype=this;var c=new s;a&&c.mixIn(a);c.hasOwnProperty("init")||(c.init=function(){c.$super.init.apply(this,arguments)});c.init.prototype=c;c.$super=this;return c},create:function(){var a=this.extend();a.init.apply(a,arguments);return a},init:function(){},mixIn:function(a){for(var c in a)a.hasOwnProperty(c)&&(this[c]=a[c]);a.hasOwnProperty("toString")&&(this.toString=a.toString)},clone:function(){return this.init.prototype.extend(this)}},
r=l.WordArray=t.extend({init:function(a,c){a=this.words=a||[];this.sigBytes=c!=p?c:4*a.length},toString:function(a){return(a||v).stringify(this)},concat:function(a){var c=this.words,e=a.words,j=this.sigBytes;a=a.sigBytes;this.clamp();if(j%4)for(var k=0;k<a;k++)c[j+k>>>2]|=(e[k>>>2]>>>24-8*(k%4)&255)<<24-8*((j+k)%4);else if(65535<e.length)for(k=0;k<a;k+=4)c[j+k>>>2]=e[k>>>2];else c.push.apply(c,e);this.sigBytes+=a;return this},clamp:function(){var a=this.words,c=this.sigBytes;a[c>>>2]&=4294967295<<
32-8*(c%4);a.length=u.ceil(c/4)},clone:function(){var a=t.clone.call(this);a.words=this.words.slice(0);return a},random:function(a){for(var c=[],e=0;e<a;e+=4)c.push(4294967296*u.random()|0);return new r.init(c,a)}}),w=d.enc={},v=w.Hex={stringify:function(a){var c=a.words;a=a.sigBytes;for(var e=[],j=0;j<a;j++){var k=c[j>>>2]>>>24-8*(j%4)&255;e.push((k>>>4).toString(16));e.push((k&15).toString(16))}return e.join("")},parse:function(a){for(var c=a.length,e=[],j=0;j<c;j+=2)e[j>>>3]|=parseInt(a.substr(j,
2),16)<<24-4*(j%8);return new r.init(e,c/2)}},b=w.Latin1={stringify:function(a){var c=a.words;a=a.sigBytes;for(var e=[],j=0;j<a;j++)e.push(String.fromCharCode(c[j>>>2]>>>24-8*(j%4)&255));return e.join("")},parse:function(a){for(var c=a.length,e=[],j=0;j<c;j++)e[j>>>2]|=(a.charCodeAt(j)&255)<<24-8*(j%4);return new r.init(e,c)}},x=w.Utf8={stringify:function(a){try{return decodeURIComponent(escape(b.stringify(a)))}catch(c){throw Error("Malformed UTF-8 data");}},parse:function(a){return b.parse(unescape(encodeURIComponent(a)))}},
q=l.BufferedBlockAlgorithm=t.extend({reset:function(){this._data=new r.init;this._nDataBytes=0},_append:function(a){"string"==typeof a&&(a=x.parse(a));this._data.concat(a);this._nDataBytes+=a.sigBytes},_process:function(a){var c=this._data,e=c.words,j=c.sigBytes,k=this.blockSize,b=j/(4*k),b=a?u.ceil(b):u.max((b|0)-this._minBufferSize,0);a=b*k;j=u.min(4*a,j);if(a){for(var q=0;q<a;q+=k)this._doProcessBlock(e,q);q=e.splice(0,a);c.sigBytes-=j}return new r.init(q,j)},clone:function(){var a=t.clone.call(this);
a._data=this._data.clone();return a},_minBufferSize:0});l.Hasher=q.extend({cfg:t.extend(),init:function(a){this.cfg=this.cfg.extend(a);this.reset()},reset:function(){q.reset.call(this);this._doReset()},update:function(a){this._append(a);this._process();return this},finalize:function(a){a&&this._append(a);return this._doFinalize()},blockSize:16,_createHelper:function(a){return function(b,e){return(new a.init(e)).finalize(b)}},_createHmacHelper:function(a){return function(b,e){return(new n.HMAC.init(a,
e)).finalize(b)}}});var n=d.algo={};return d}(Math);
(function(){var u=CryptoJS,p=u.lib.WordArray;u.enc.Base64={stringify:function(d){var l=d.words,p=d.sigBytes,t=this._map;d.clamp();d=[];for(var r=0;r<p;r+=3)for(var w=(l[r>>>2]>>>24-8*(r%4)&255)<<16|(l[r+1>>>2]>>>24-8*((r+1)%4)&255)<<8|l[r+2>>>2]>>>24-8*((r+2)%4)&255,v=0;4>v&&r+0.75*v<p;v++)d.push(t.charAt(w>>>6*(3-v)&63));if(l=t.charAt(64))for(;d.length%4;)d.push(l);return d.join("")},parse:function(d){var l=d.length,s=this._map,t=s.charAt(64);t&&(t=d.indexOf(t),-1!=t&&(l=t));for(var t=[],r=0,w=0;w<
l;w++)if(w%4){var v=s.indexOf(d.charAt(w-1))<<2*(w%4),b=s.indexOf(d.charAt(w))>>>6-2*(w%4);t[r>>>2]|=(v|b)<<24-8*(r%4);r++}return p.create(t,r)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}})();
(function(u){function p(b,n,a,c,e,j,k){b=b+(n&a|~n&c)+e+k;return(b<<j|b>>>32-j)+n}function d(b,n,a,c,e,j,k){b=b+(n&c|a&~c)+e+k;return(b<<j|b>>>32-j)+n}function l(b,n,a,c,e,j,k){b=b+(n^a^c)+e+k;return(b<<j|b>>>32-j)+n}function s(b,n,a,c,e,j,k){b=b+(a^(n|~c))+e+k;return(b<<j|b>>>32-j)+n}for(var t=CryptoJS,r=t.lib,w=r.WordArray,v=r.Hasher,r=t.algo,b=[],x=0;64>x;x++)b[x]=4294967296*u.abs(u.sin(x+1))|0;r=r.MD5=v.extend({_doReset:function(){this._hash=new w.init([1732584193,4023233417,2562383102,271733878])},
_doProcessBlock:function(q,n){for(var a=0;16>a;a++){var c=n+a,e=q[c];q[c]=(e<<8|e>>>24)&16711935|(e<<24|e>>>8)&4278255360}var a=this._hash.words,c=q[n+0],e=q[n+1],j=q[n+2],k=q[n+3],z=q[n+4],r=q[n+5],t=q[n+6],w=q[n+7],v=q[n+8],A=q[n+9],B=q[n+10],C=q[n+11],u=q[n+12],D=q[n+13],E=q[n+14],x=q[n+15],f=a[0],m=a[1],g=a[2],h=a[3],f=p(f,m,g,h,c,7,b[0]),h=p(h,f,m,g,e,12,b[1]),g=p(g,h,f,m,j,17,b[2]),m=p(m,g,h,f,k,22,b[3]),f=p(f,m,g,h,z,7,b[4]),h=p(h,f,m,g,r,12,b[5]),g=p(g,h,f,m,t,17,b[6]),m=p(m,g,h,f,w,22,b[7]),
f=p(f,m,g,h,v,7,b[8]),h=p(h,f,m,g,A,12,b[9]),g=p(g,h,f,m,B,17,b[10]),m=p(m,g,h,f,C,22,b[11]),f=p(f,m,g,h,u,7,b[12]),h=p(h,f,m,g,D,12,b[13]),g=p(g,h,f,m,E,17,b[14]),m=p(m,g,h,f,x,22,b[15]),f=d(f,m,g,h,e,5,b[16]),h=d(h,f,m,g,t,9,b[17]),g=d(g,h,f,m,C,14,b[18]),m=d(m,g,h,f,c,20,b[19]),f=d(f,m,g,h,r,5,b[20]),h=d(h,f,m,g,B,9,b[21]),g=d(g,h,f,m,x,14,b[22]),m=d(m,g,h,f,z,20,b[23]),f=d(f,m,g,h,A,5,b[24]),h=d(h,f,m,g,E,9,b[25]),g=d(g,h,f,m,k,14,b[26]),m=d(m,g,h,f,v,20,b[27]),f=d(f,m,g,h,D,5,b[28]),h=d(h,f,
m,g,j,9,b[29]),g=d(g,h,f,m,w,14,b[30]),m=d(m,g,h,f,u,20,b[31]),f=l(f,m,g,h,r,4,b[32]),h=l(h,f,m,g,v,11,b[33]),g=l(g,h,f,m,C,16,b[34]),m=l(m,g,h,f,E,23,b[35]),f=l(f,m,g,h,e,4,b[36]),h=l(h,f,m,g,z,11,b[37]),g=l(g,h,f,m,w,16,b[38]),m=l(m,g,h,f,B,23,b[39]),f=l(f,m,g,h,D,4,b[40]),h=l(h,f,m,g,c,11,b[41]),g=l(g,h,f,m,k,16,b[42]),m=l(m,g,h,f,t,23,b[43]),f=l(f,m,g,h,A,4,b[44]),h=l(h,f,m,g,u,11,b[45]),g=l(g,h,f,m,x,16,b[46]),m=l(m,g,h,f,j,23,b[47]),f=s(f,m,g,h,c,6,b[48]),h=s(h,f,m,g,w,10,b[49]),g=s(g,h,f,m,
E,15,b[50]),m=s(m,g,h,f,r,21,b[51]),f=s(f,m,g,h,u,6,b[52]),h=s(h,f,m,g,k,10,b[53]),g=s(g,h,f,m,B,15,b[54]),m=s(m,g,h,f,e,21,b[55]),f=s(f,m,g,h,v,6,b[56]),h=s(h,f,m,g,x,10,b[57]),g=s(g,h,f,m,t,15,b[58]),m=s(m,g,h,f,D,21,b[59]),f=s(f,m,g,h,z,6,b[60]),h=s(h,f,m,g,C,10,b[61]),g=s(g,h,f,m,j,15,b[62]),m=s(m,g,h,f,A,21,b[63]);a[0]=a[0]+f|0;a[1]=a[1]+m|0;a[2]=a[2]+g|0;a[3]=a[3]+h|0},_doFinalize:function(){var b=this._data,n=b.words,a=8*this._nDataBytes,c=8*b.sigBytes;n[c>>>5]|=128<<24-c%32;var e=u.floor(a/
4294967296);n[(c+64>>>9<<4)+15]=(e<<8|e>>>24)&16711935|(e<<24|e>>>8)&4278255360;n[(c+64>>>9<<4)+14]=(a<<8|a>>>24)&16711935|(a<<24|a>>>8)&4278255360;b.sigBytes=4*(n.length+1);this._process();b=this._hash;n=b.words;for(a=0;4>a;a++)c=n[a],n[a]=(c<<8|c>>>24)&16711935|(c<<24|c>>>8)&4278255360;return b},clone:function(){var b=v.clone.call(this);b._hash=this._hash.clone();return b}});t.MD5=v._createHelper(r);t.HmacMD5=v._createHmacHelper(r)})(Math);
(function(){var u=CryptoJS,p=u.lib,d=p.Base,l=p.WordArray,p=u.algo,s=p.EvpKDF=d.extend({cfg:d.extend({keySize:4,hasher:p.MD5,iterations:1}),init:function(d){this.cfg=this.cfg.extend(d)},compute:function(d,r){for(var p=this.cfg,s=p.hasher.create(),b=l.create(),u=b.words,q=p.keySize,p=p.iterations;u.length<q;){n&&s.update(n);var n=s.update(d).finalize(r);s.reset();for(var a=1;a<p;a++)n=s.finalize(n),s.reset();b.concat(n)}b.sigBytes=4*q;return b}});u.EvpKDF=function(d,l,p){return s.create(p).compute(d,l)}})();
CryptoJS.lib.Cipher||function(u){var p=CryptoJS,d=p.lib,l=d.Base,s=d.WordArray,t=d.BufferedBlockAlgorithm,r=p.enc.Base64,w=p.algo.EvpKDF,v=d.Cipher=t.extend({cfg:l.extend(),createEncryptor:function(e,a){return this.create(this._ENC_XFORM_MODE,e,a)},createDecryptor:function(e,a){return this.create(this._DEC_XFORM_MODE,e,a)},init:function(e,a,b){this.cfg=this.cfg.extend(b);this._xformMode=e;this._key=a;this.reset()},reset:function(){t.reset.call(this);this._doReset()},process:function(e){this._append(e);return this._process()},
finalize:function(e){e&&this._append(e);return this._doFinalize()},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(e){return{encrypt:function(b,k,d){return("string"==typeof k?c:a).encrypt(e,b,k,d)},decrypt:function(b,k,d){return("string"==typeof k?c:a).decrypt(e,b,k,d)}}}});d.StreamCipher=v.extend({_doFinalize:function(){return this._process(!0)},blockSize:1});var b=p.mode={},x=function(e,a,b){var c=this._iv;c?this._iv=u:c=this._prevBlock;for(var d=0;d<b;d++)e[a+d]^=
c[d]},q=(d.BlockCipherMode=l.extend({createEncryptor:function(e,a){return this.Encryptor.create(e,a)},createDecryptor:function(e,a){return this.Decryptor.create(e,a)},init:function(e,a){this._cipher=e;this._iv=a}})).extend();q.Encryptor=q.extend({processBlock:function(e,a){var b=this._cipher,c=b.blockSize;x.call(this,e,a,c);b.encryptBlock(e,a);this._prevBlock=e.slice(a,a+c)}});q.Decryptor=q.extend({processBlock:function(e,a){var b=this._cipher,c=b.blockSize,d=e.slice(a,a+c);b.decryptBlock(e,a);x.call(this,
e,a,c);this._prevBlock=d}});b=b.CBC=q;q=(p.pad={}).Pkcs7={pad:function(a,b){for(var c=4*b,c=c-a.sigBytes%c,d=c<<24|c<<16|c<<8|c,l=[],n=0;n<c;n+=4)l.push(d);c=s.create(l,c);a.concat(c)},unpad:function(a){a.sigBytes-=a.words[a.sigBytes-1>>>2]&255}};d.BlockCipher=v.extend({cfg:v.cfg.extend({mode:b,padding:q}),reset:function(){v.reset.call(this);var a=this.cfg,b=a.iv,a=a.mode;if(this._xformMode==this._ENC_XFORM_MODE)var c=a.createEncryptor;else c=a.createDecryptor,this._minBufferSize=1;this._mode=c.call(a,
this,b&&b.words)},_doProcessBlock:function(a,b){this._mode.processBlock(a,b)},_doFinalize:function(){var a=this.cfg.padding;if(this._xformMode==this._ENC_XFORM_MODE){a.pad(this._data,this.blockSize);var b=this._process(!0)}else b=this._process(!0),a.unpad(b);return b},blockSize:4});var n=d.CipherParams=l.extend({init:function(a){this.mixIn(a)},toString:function(a){return(a||this.formatter).stringify(this)}}),b=(p.format={}).OpenSSL={stringify:function(a){var b=a.ciphertext;a=a.salt;return(a?s.create([1398893684,
1701076831]).concat(a).concat(b):b).toString(r)},parse:function(a){a=r.parse(a);var b=a.words;if(1398893684==b[0]&&1701076831==b[1]){var c=s.create(b.slice(2,4));b.splice(0,4);a.sigBytes-=16}return n.create({ciphertext:a,salt:c})}},a=d.SerializableCipher=l.extend({cfg:l.extend({format:b}),encrypt:function(a,b,c,d){d=this.cfg.extend(d);var l=a.createEncryptor(c,d);b=l.finalize(b);l=l.cfg;return n.create({ciphertext:b,key:c,iv:l.iv,algorithm:a,mode:l.mode,padding:l.padding,blockSize:a.blockSize,formatter:d.format})},
decrypt:function(a,b,c,d){d=this.cfg.extend(d);b=this._parse(b,d.format);return a.createDecryptor(c,d).finalize(b.ciphertext)},_parse:function(a,b){return"string"==typeof a?b.parse(a,this):a}}),p=(p.kdf={}).OpenSSL={execute:function(a,b,c,d){d||(d=s.random(8));a=w.create({keySize:b+c}).compute(a,d);c=s.create(a.words.slice(b),4*c);a.sigBytes=4*b;return n.create({key:a,iv:c,salt:d})}},c=d.PasswordBasedCipher=a.extend({cfg:a.cfg.extend({kdf:p}),encrypt:function(b,c,d,l){l=this.cfg.extend(l);d=l.kdf.execute(d,
b.keySize,b.ivSize);l.iv=d.iv;b=a.encrypt.call(this,b,c,d.key,l);b.mixIn(d);return b},decrypt:function(b,c,d,l){l=this.cfg.extend(l);c=this._parse(c,l.format);d=l.kdf.execute(d,b.keySize,b.ivSize,c.salt);l.iv=d.iv;return a.decrypt.call(this,b,c,d.key,l)}})}();
(function(){for(var u=CryptoJS,p=u.lib.BlockCipher,d=u.algo,l=[],s=[],t=[],r=[],w=[],v=[],b=[],x=[],q=[],n=[],a=[],c=0;256>c;c++)a[c]=128>c?c<<1:c<<1^283;for(var e=0,j=0,c=0;256>c;c++){var k=j^j<<1^j<<2^j<<3^j<<4,k=k>>>8^k&255^99;l[e]=k;s[k]=e;var z=a[e],F=a[z],G=a[F],y=257*a[k]^16843008*k;t[e]=y<<24|y>>>8;r[e]=y<<16|y>>>16;w[e]=y<<8|y>>>24;v[e]=y;y=16843009*G^65537*F^257*z^16843008*e;b[k]=y<<24|y>>>8;x[k]=y<<16|y>>>16;q[k]=y<<8|y>>>24;n[k]=y;e?(e=z^a[a[a[G^z]]],j^=a[a[j]]):e=j=1}var H=[0,1,2,4,8,
16,32,64,128,27,54],d=d.AES=p.extend({_doReset:function(){for(var a=this._key,c=a.words,d=a.sigBytes/4,a=4*((this._nRounds=d+6)+1),e=this._keySchedule=[],j=0;j<a;j++)if(j<d)e[j]=c[j];else{var k=e[j-1];j%d?6<d&&4==j%d&&(k=l[k>>>24]<<24|l[k>>>16&255]<<16|l[k>>>8&255]<<8|l[k&255]):(k=k<<8|k>>>24,k=l[k>>>24]<<24|l[k>>>16&255]<<16|l[k>>>8&255]<<8|l[k&255],k^=H[j/d|0]<<24);e[j]=e[j-d]^k}c=this._invKeySchedule=[];for(d=0;d<a;d++)j=a-d,k=d%4?e[j]:e[j-4],c[d]=4>d||4>=j?k:b[l[k>>>24]]^x[l[k>>>16&255]]^q[l[k>>>
8&255]]^n[l[k&255]]},encryptBlock:function(a,b){this._doCryptBlock(a,b,this._keySchedule,t,r,w,v,l)},decryptBlock:function(a,c){var d=a[c+1];a[c+1]=a[c+3];a[c+3]=d;this._doCryptBlock(a,c,this._invKeySchedule,b,x,q,n,s);d=a[c+1];a[c+1]=a[c+3];a[c+3]=d},_doCryptBlock:function(a,b,c,d,e,j,l,f){for(var m=this._nRounds,g=a[b]^c[0],h=a[b+1]^c[1],k=a[b+2]^c[2],n=a[b+3]^c[3],p=4,r=1;r<m;r++)var q=d[g>>>24]^e[h>>>16&255]^j[k>>>8&255]^l[n&255]^c[p++],s=d[h>>>24]^e[k>>>16&255]^j[n>>>8&255]^l[g&255]^c[p++],t=
d[k>>>24]^e[n>>>16&255]^j[g>>>8&255]^l[h&255]^c[p++],n=d[n>>>24]^e[g>>>16&255]^j[h>>>8&255]^l[k&255]^c[p++],g=q,h=s,k=t;q=(f[g>>>24]<<24|f[h>>>16&255]<<16|f[k>>>8&255]<<8|f[n&255])^c[p++];s=(f[h>>>24]<<24|f[k>>>16&255]<<16|f[n>>>8&255]<<8|f[g&255])^c[p++];t=(f[k>>>24]<<24|f[n>>>16&255]<<16|f[g>>>8&255]<<8|f[h&255])^c[p++];n=(f[n>>>24]<<24|f[g>>>16&255]<<16|f[h>>>8&255]<<8|f[k&255])^c[p++];a[b]=q;a[b+1]=s;a[b+2]=t;a[b+3]=n},keySize:8});u.AES=p._createHelper(d)})();

/*
CryptoJS v3.1.2
*/
//pbkdf2.js
var CryptoJS=CryptoJS||function(g,j){var e={},d=e.lib={},m=function(){},n=d.Base={extend:function(a){m.prototype=this;var c=new m;a&&c.mixIn(a);c.hasOwnProperty("init")||(c.init=function(){c.$super.init.apply(this,arguments)});c.init.prototype=c;c.$super=this;return c},create:function(){var a=this.extend();a.init.apply(a,arguments);return a},init:function(){},mixIn:function(a){for(var c in a)a.hasOwnProperty(c)&&(this[c]=a[c]);a.hasOwnProperty("toString")&&(this.toString=a.toString)},clone:function(){return this.init.prototype.extend(this)}},
q=d.WordArray=n.extend({init:function(a,c){a=this.words=a||[];this.sigBytes=c!=j?c:4*a.length},toString:function(a){return(a||l).stringify(this)},concat:function(a){var c=this.words,p=a.words,f=this.sigBytes;a=a.sigBytes;this.clamp();if(f%4)for(var b=0;b<a;b++)c[f+b>>>2]|=(p[b>>>2]>>>24-8*(b%4)&255)<<24-8*((f+b)%4);else if(65535<p.length)for(b=0;b<a;b+=4)c[f+b>>>2]=p[b>>>2];else c.push.apply(c,p);this.sigBytes+=a;return this},clamp:function(){var a=this.words,c=this.sigBytes;a[c>>>2]&=4294967295<<
32-8*(c%4);a.length=g.ceil(c/4)},clone:function(){var a=n.clone.call(this);a.words=this.words.slice(0);return a},random:function(a){for(var c=[],b=0;b<a;b+=4)c.push(4294967296*g.random()|0);return new q.init(c,a)}}),b=e.enc={},l=b.Hex={stringify:function(a){var c=a.words;a=a.sigBytes;for(var b=[],f=0;f<a;f++){var d=c[f>>>2]>>>24-8*(f%4)&255;b.push((d>>>4).toString(16));b.push((d&15).toString(16))}return b.join("")},parse:function(a){for(var c=a.length,b=[],f=0;f<c;f+=2)b[f>>>3]|=parseInt(a.substr(f,
2),16)<<24-4*(f%8);return new q.init(b,c/2)}},k=b.Latin1={stringify:function(a){var c=a.words;a=a.sigBytes;for(var b=[],f=0;f<a;f++)b.push(String.fromCharCode(c[f>>>2]>>>24-8*(f%4)&255));return b.join("")},parse:function(a){for(var c=a.length,b=[],f=0;f<c;f++)b[f>>>2]|=(a.charCodeAt(f)&255)<<24-8*(f%4);return new q.init(b,c)}},h=b.Utf8={stringify:function(a){try{return decodeURIComponent(escape(k.stringify(a)))}catch(b){throw Error("Malformed UTF-8 data");}},parse:function(a){return k.parse(unescape(encodeURIComponent(a)))}},
u=d.BufferedBlockAlgorithm=n.extend({reset:function(){this._data=new q.init;this._nDataBytes=0},_append:function(a){"string"==typeof a&&(a=h.parse(a));this._data.concat(a);this._nDataBytes+=a.sigBytes},_process:function(a){var b=this._data,d=b.words,f=b.sigBytes,l=this.blockSize,e=f/(4*l),e=a?g.ceil(e):g.max((e|0)-this._minBufferSize,0);a=e*l;f=g.min(4*a,f);if(a){for(var h=0;h<a;h+=l)this._doProcessBlock(d,h);h=d.splice(0,a);b.sigBytes-=f}return new q.init(h,f)},clone:function(){var a=n.clone.call(this);
a._data=this._data.clone();return a},_minBufferSize:0});d.Hasher=u.extend({cfg:n.extend(),init:function(a){this.cfg=this.cfg.extend(a);this.reset()},reset:function(){u.reset.call(this);this._doReset()},update:function(a){this._append(a);this._process();return this},finalize:function(a){a&&this._append(a);return this._doFinalize()},blockSize:16,_createHelper:function(a){return function(b,d){return(new a.init(d)).finalize(b)}},_createHmacHelper:function(a){return function(b,d){return(new w.HMAC.init(a,
d)).finalize(b)}}});var w=e.algo={};return e}(Math);
(function(){var g=CryptoJS,j=g.lib,e=j.WordArray,d=j.Hasher,m=[],j=g.algo.SHA1=d.extend({_doReset:function(){this._hash=new e.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(d,e){for(var b=this._hash.words,l=b[0],k=b[1],h=b[2],g=b[3],j=b[4],a=0;80>a;a++){if(16>a)m[a]=d[e+a]|0;else{var c=m[a-3]^m[a-8]^m[a-14]^m[a-16];m[a]=c<<1|c>>>31}c=(l<<5|l>>>27)+j+m[a];c=20>a?c+((k&h|~k&g)+1518500249):40>a?c+((k^h^g)+1859775393):60>a?c+((k&h|k&g|h&g)-1894007588):c+((k^h^
g)-899497514);j=g;g=h;h=k<<30|k>>>2;k=l;l=c}b[0]=b[0]+l|0;b[1]=b[1]+k|0;b[2]=b[2]+h|0;b[3]=b[3]+g|0;b[4]=b[4]+j|0},_doFinalize:function(){var d=this._data,e=d.words,b=8*this._nDataBytes,l=8*d.sigBytes;e[l>>>5]|=128<<24-l%32;e[(l+64>>>9<<4)+14]=Math.floor(b/4294967296);e[(l+64>>>9<<4)+15]=b;d.sigBytes=4*e.length;this._process();return this._hash},clone:function(){var e=d.clone.call(this);e._hash=this._hash.clone();return e}});g.SHA1=d._createHelper(j);g.HmacSHA1=d._createHmacHelper(j)})();
(function(){var g=CryptoJS,j=g.enc.Utf8;g.algo.HMAC=g.lib.Base.extend({init:function(e,d){e=this._hasher=new e.init;"string"==typeof d&&(d=j.parse(d));var g=e.blockSize,n=4*g;d.sigBytes>n&&(d=e.finalize(d));d.clamp();for(var q=this._oKey=d.clone(),b=this._iKey=d.clone(),l=q.words,k=b.words,h=0;h<g;h++)l[h]^=1549556828,k[h]^=909522486;q.sigBytes=b.sigBytes=n;this.reset()},reset:function(){var e=this._hasher;e.reset();e.update(this._iKey)},update:function(e){this._hasher.update(e);return this},finalize:function(e){var d=
this._hasher;e=d.finalize(e);d.reset();return d.finalize(this._oKey.clone().concat(e))}})})();
(function(){var g=CryptoJS,j=g.lib,e=j.Base,d=j.WordArray,j=g.algo,m=j.HMAC,n=j.PBKDF2=e.extend({cfg:e.extend({keySize:4,hasher:j.SHA1,iterations:1}),init:function(d){this.cfg=this.cfg.extend(d)},compute:function(e,b){for(var g=this.cfg,k=m.create(g.hasher,e),h=d.create(),j=d.create([1]),n=h.words,a=j.words,c=g.keySize,g=g.iterations;n.length<c;){var p=k.update(b).finalize(j);k.reset();for(var f=p.words,v=f.length,s=p,t=1;t<g;t++){s=k.finalize(s);k.reset();for(var x=s.words,r=0;r<v;r++)f[r]^=x[r]}h.concat(p);
a[0]++}h.sigBytes=4*c;return h}});g.PBKDF2=function(d,b,e){return n.create(e).compute(d,b)}})();
