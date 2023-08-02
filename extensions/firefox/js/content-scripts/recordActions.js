let conf = {}, appStatus = 'stopped'

browser.runtime.onMessage.addListener((message, sender, response) => {
    if (message.type == 'setEnv') conf = message.env || {}
    message.appStatus && (appStatus = message.appStatus)
})
const getEnvOnFrame = () => {
    if (!Object.keys(conf).length) {
        browser.runtime.sendMessage({type: 'getEnv'}, () => browser.runtime.lastError)
        setTimeout(getEnvOnFrame, 100)
    }
}
getEnvOnFrame()

window.addEventListener('mouseover', event => {
    try {
        if (appStatus == conf.RECORDING) {
            const elem = event.target
            if (!elem.getAttribute('visualcron-outline')) {
                outline = elem.style.getPropertyValue('outline')
                priority = elem.style.getPropertyPriority('outline')
                elem.setAttribute('visualcron-outline', outline)
                elem.setAttribute('visualcron-outline-priority', priority)
            }
            elem.style.setProperty('outline', '#21C2F8 solid 3px', 'important')
        }
    } catch (err) {}
})

window.addEventListener('mouseout', event => {
    try {
        if (appStatus == conf.RECORDING) {
            const elem = event.target
            outline = elem.getAttribute('visualcron-outline')
            priority = elem.getAttribute('visualcron-outline-priority')
            elem.style.setProperty('outline', outline, priority)
        }
    } catch (err) {}
})


// History back and forward
window.addEventListener('popstate', event => {
    if (appStatus == conf.RECORDING) {
        browser.runtime.sendMessage({
            type  : 'recordedEvent',
            action: 'backForward',
            url   : location.href
        })
    }
})

// Click Element
window.addEventListener('click', async event => {
    try {
        if (appStatus == conf.RECORDING) {
            browser.runtime.sendMessage({
                type  : 'recordedEvent',
                action: conf.CLICKELEMENT
            }, () => browser.runtime.lastError)

            let elem = event.target, selector = getSelector(elem)
            while (elem && elem.nodeName != 'A') elem = elem.parentElement
            sendMessage({
                action: conf.CLICKELEMENT,
                params: {
                    selector: selector,
                    link: (elem && elem.getAttribute('href')) || null
                }
            })
        }
    } catch (err) {}
}, true)

// Populate Field
window.addEventListener('change', event => {
    try {
        if (appStatus == conf.RECORDING) {
            const elem = event.target
            if (
                (elem.nodeName.toLowerCase() == 'input' &&
                    ['color', 'date', 'datetime-local', 'email',
                        'hidden', 'month', 'number', 'password', 'range',
                        'search', 'tel', 'text', 'time', 'url', 'week'].includes(elem.type)
                ) ||
                elem.nodeName.toLowerCase() == 'textarea'
            ) {
                browser.runtime.sendMessage({
                    type  : 'recordedEvent',
                    action: conf.POPULATEFIELD
                }, () => browser.runtime.lastError)

                sendMessage({
                    action: conf.POPULATEFIELD,
                    params: {
                        selector   : getSelector(elem),
                        value      : elem.value,
                        isEncrypted: elem.type == 'password'
                    }
                })
            }
        }
    } catch (err) {}
})

const getSelector = elem => {
    if (elem.id) return `#${elem.id}`
    let tagName = elem.nodeName.toLowerCase()
    if (['body', 'html'].includes(tagName)) return tagName
    let parent = elem.parentElement, children = parent.children, i
    for (i = 0; i < children.length; i++) {
        if (children[i] == elem) break
    }
    let selector = `${tagName}:nth-child(${i + 1})`
    return `${getSelector(parent)} > ${selector}`
}

const sendMessage = command => {
    browser.runtime.sendMessage({
        type: 'recordingAction',
        command: command
    }, () => browser.runtime.lastError)
}