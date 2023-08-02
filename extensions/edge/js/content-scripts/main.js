let env = {}

/** ----- Start Receive Command ----- **/
chrome.runtime.onMessage.addListener(async (message, sender, response) => {
    let res = {}
    if (message.type == 'setEnv') {
        return env = message.env || {}
    } else if (message.type == 'checkLoaded') {
        res = {type: 'scriptLoaded'}
    } else if (['command', 'newAction'].includes(message.type)) {
        let result = {status: 'ok'}, error = null, details, appLog
        let logs = []
        try {
            const {command, extendedDebug} = message, {action, params} = command
            if (message.type == 'command' && 
                [
                    env.PRINTPAGE, env.PAGESOURCE, env.CLICKELEMENT, env.CHECKELEMENT,
                    env.DOWNLOADFILE, env.EXTRACTDATA, env.POPULATEFIELD, env.SELECTELEMENT,
                    env.EXTRACTTABLE, env.WAITELEMENT, env.ELEMENTEXISTS, env.WAITATTRIBUTECHANGE
                ].includes(action)
            ) {
                if (action == env.PRINTPAGE) {
                    window.print()
                } else if (action == env.PAGESOURCE) {
                    result.source = getPageSource()
                } else {
                    let elem = getElement(params.selector), timeout = Number(params.waitElement)
                    if (action != env.ELEMENTEXISTS && !elem && !isNaN(timeout)) {
                        details = appLog = `Waiting element (${timeout}ms) '${params.selector}'`
                        extendedDebug && logs.unshift(logDetail(details, command))
                        addAppLog(appLog)
                        let step = 0
                        while (!(elem = getElement(params.selector)) && step < timeout) {
                            await sleep(100), step += 100
                        }
                    }
                    if (!elem) {
                        if (action == env.ELEMENTEXISTS) result.exists = false
                        else if (isNaN(timeout)) error = `Wait time '${params.waitElement}' invalid`
                        else if (action == env.WAITELEMENT) error = `Timeout exception`
                        else error = `Element '${params.selector}' not found`
                    } else if (action == env.CLICKELEMENT) {
                        clickElement(elem)
                    } else if (action == env.CHECKELEMENT) {
                        elem.checked = !!params.checked
                    } else if (action == env.DOWNLOADFILE) {
                        chrome.runtime.sendMessage({type: 'downloadReceived'}, () => chrome.runtime.lastError)
                        clickElement(elem)
                    } else if (action == env.EXTRACTDATA) {
                        result.data = getAttributValue(elem, params.attribute)
                    } else if (action == env.POPULATEFIELD) {
                        const typingSpeed = Number(params.typingSpeed)
                        if (params.typingSpeed && isNaN(typingSpeed)) {
                            error = `Typing speed '${params.typingSpeed}' invalid`
                        } else {
                            const value = (params.value || '').toString()
                            for (let i = typingSpeed ? 1 : value.length; i <= value.length; i++) {
                                setValueWithEvent(elem, value.substring(0, i))
                                i < value.length && await sleep(typingSpeed)
                            }
                        }
                    } else if (action == env.SELECTELEMENT) {
                        let outline, priority
                        if (params.select) {
                            if (!elem.getAttribute('visualcron-outline')) {
                                outline = elem.style.getPropertyValue('outline')
                                priority = elem.style.getPropertyPriority('outline')
                                elem.setAttribute('visualcron-outline', outline)
                                elem.setAttribute('visualcron-outline-priority', priority)
                            }
                            elem.style.setProperty('outline', '#21C2F8 solid 3px', 'important')
                        } else {
                            outline = elem.getAttribute('visualcron-outline')
                            priority = elem.getAttribute('visualcron-outline-priority')
                            elem.style.setProperty('outline', outline, priority)
                        }
                        params.selfFocus && elem.focus()
                    } else if (action == env.EXTRACTTABLE) {
                        while(elem && elem.nodeName != 'TABLE') elem = elem.parentElement
                        if (elem) result.table = extractTableValue(elem, params)
                        else error = `Table '${params.selector}' not found`
                    } else if (action == env.WAITELEMENT) {
                    } else if (action == env.ELEMENTEXISTS) {
                        result.exists = true
                    } else if (action == env.WAITATTRIBUTECHANGE) {
                        if (isNaN(timeout = Number(params.timeout))) {
                            error = `Timeout '${params.timeout}' invalid`
                        } else {
                            details = appLog = `Waiting for changing (${timeout}ms) '${params.attribute}' of element '${params.selector}'`
                            extendedDebug && logs.unshift(logDetail(details, command))
                            addAppLog(appLog)
    
                            let oldValue = getAttributValue(elem, params.attribute), newValue = oldValue
                            let step = 0
                            while (oldValue == newValue && step < timeout) {
                                await sleep(100), step += 100
                                newValue = getAttributValue(elem, params.attribute)
                            }
                            if (oldValue != newValue) {
                                result.oldValue = oldValue
                                result.newValue = newValue
                            } else {
                                error = `Attribute '${params.attribute}' of element '${params.selector}' not changed`
                            }
                        }
                    }
                }
            } else if (message.type == 'newAction' &&
                [
                    env.CLICKELEMENT, env.POPULATEFIELD
                ].includes(action)
            ) {
                let elem, step = 0, timeout = env.TIMEOUT_LIMIT
                while (!(elem = getElement(params.selector)) && step < timeout) {
                    await sleep(100), step += 100
                }
                if (!elem) error = `Element '${params.selector}' not found`
                else if (action == env.CLICKELEMENT) clickElement(elem)
                else setValueWithEvent(elem, (params.value || '').toString())
            } else {
                error = `Unknown command`
            }
        } catch (err) {
            error = `Something went wrong. Message: '${err.name}: ${err.message}'`
        }
        error && (result = {status: 'error', message: error})
        res = {
            type   : 'commandResponse',
            cmdType: message.type,
            result : result,
            logs   : logs
        }
    }
    chrome.runtime.sendMessage(res, () => chrome.runtime.lastError)
})
const getEnvOnMain = () => {
    if (!Object.keys(env).length) {
        chrome.runtime.sendMessage({type: 'getEnv'}, () => chrome.runtime.lastError)
        setTimeout(getEnvOnMain, 100)
    }
}
getEnvOnMain()
/** ----- End Receive Command ----- **/


// History back and forward
if (performance.navigation.type == 2) {
    chrome.runtime.sendMessage({
        type  : 'recordedEvent',
        action: 'backForward',
        url   : location.href
    })
}


/** ----- Functions ----- **/
const addAppLog = details => {
    chrome.runtime.sendMessage({
        type: 'logResponse',
        details: details
    }, () => chrome.runtime.lastError)
}

const clickElement = elem => {
    const href = elem.getAttribute('href'), inlineScript = href && href.indexOf('javascript:') == 0
    inlineScript && elem.setAttribute('href', '#')
    elem.click()
    inlineScript && elem.setAttribute('href', href)
}

const extractTableValue = (table, params) => {
    const includeColumnNames = params.includeColumnNames || ''
    const textQualifierChar = params.textQualifierChar || ''
    const columnSeparator = params.columnSeparator || ''
    const rowSeparator = params.rowSeparator || ''
    let text = '', tr, td, i, j, k
    table = table.children
    for (i = 0; i < table.length; i++) {
        if (!includeColumnNames && (table[i].nodeName == 'THEAD' || table[i].nodeName == 'TFOOT')) continue
        tr = table[i].nodeName == 'TR' ? [table[i]] : table[i].children
        for (k = 0; k < tr.length; k++) {
            td = tr[k].children
            for (j = 0; j < td.length; j++) {
                if (!includeColumnNames && td[j].nodeName == 'TH') continue
                text += textQualifierChar + td[j].innerText + textQualifierChar
                if (j < td.length - 1) text += columnSeparator
            }
            if (i < table.length - 1 || k < tr.length - 1) text += rowSeparator
        }
    }
    return text
}

const getAttributValue = (elem, attribute) => {
    switch (attribute = attribute.toLowerCase()) {
        case 'async': case 'autofocus': case 'autoplay': case 'checked':
        case 'controls': case 'default': case 'defer': case 'disabled':
        case 'hidden': case 'loop': case 'multiple': case 'muted':
        case 'novalidate': case 'open': case 'readonly': case 'required':
        case 'reversed': case 'selected': case 'value':
            return elem[attribute]
        case 'innerhtml':
            return elem.innerHTML
        case 'innertext':
            return elem.innerText
        case 'tag': case 'tagname': case 'nodename':
            return elem.tagName.toLowerCase()
        default:
            return elem.getAttribute(attribute)
    }
}

const getElement = (selector, w = null) => {
    let elem = null
    try {
        w = w || window
        if (!(elem = w.document.querySelector(selector))) {
            for (let i = 0; i < w.frames.length; i++) {
                if (w.frames[i] && (elem = getElement(selector, w.frames[i]))) return elem
            }
        }
    } catch (err) {
        if (w == window) throw err
    }
    return elem
}

const getPageSource = () => {
    let html = '', node = document.firstChild
    while (node) {
        switch (node.nodeType) {
        case Node.ELEMENT_NODE:
            html += node.outerHTML
            break
        case Node.TEXT_NODE:
            html += node.nodeValue
            break
        case Node.CDATA_SECTION_NODE:
            html += '<![CDATA[' + node.nodeValue + ']]>'
            break
        case Node.COMMENT_NODE:
            html += '<!--' + node.nodeValue + '-->'
            break
        case Node.DOCUMENT_TYPE_NODE:
            html += "<!DOCTYPE " + node.name + (node.publicId ? ' PUBLIC "' + node.publicId + '"' : '') + (!node.publicId && node.systemId ? ' SYSTEM' : '') + (node.systemId ? ' "' + node.systemId + '"' : '') + '>\n'
            break
        }
        node = node.nextSibling
    }
    return html
}

const logDetail = (details, command) => {
    return {
        time: new Date().getTime(),
        type: 'info',
        details: details,
        jobId: command.jobId,
        taskId: command.taskId,
        serverVersion: command.serverVersion,
        buildDate: command.buildDate
    }
}

const setValueWithEvent = (elem, val) => {
    elem.value = val
    elem.dispatchEvent(new Event("change", {
        bubbles: true,
        cancelable: false
    }))
}

const sleep = delay => new Promise(resolve => setTimeout(resolve, delay))