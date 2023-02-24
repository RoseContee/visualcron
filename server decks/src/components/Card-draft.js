import React, { useEffect, useState } from 'react'
import Draggable from 'react-draggable'
import { Dropdown } from 'bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faPlus } from '@fortawesome/free-solid-svg-icons'
import Submenu from './Submenu'
import Widget from './widgets/template'
import { ServerComputerMenu, VisualCronServerMenu } from '../lib/menu'

import ServerComputerIcon from '../assets/images/icons/server-computer.png'
import VisualCronServerIcon from '../assets/images/icons/visualcron-server.png'
import { useRef } from 'react'

export default ({ index, card }) => {
    const cardIndex = index
    let indexs = [0, 1, 2, 3, 4, 5]

    const [dragRefs, SetDragRefs] = useState([
        useRef(null), useRef(null), useRef(null), useRef(null), useRef(null), useRef(null),
    ])
    const [widgets, SetWidgets] = useState([
        new (eval('ServerOSInfo'))(),
        new (eval('ServerNetworkInfo'))(),
        new (eval('ServerCPUUsage'))(),
        new (eval('ServerMemoryUsage'))(),
        new (eval('ServerUptime'))(),
        new (eval('ServerComputerInfo'))(),
    ])
    const [virtualWidget, SetVirtualWidget] = useState(null)

    useEffect(() => {
        const openMenuEvent = e => {
            e.target.parentNode.querySelectorAll(':scope [data-bs-toggle="dropdown"]').forEach(toggle => {
                if (toggle && toggle.classList.contains('show')) {
                    Dropdown.getOrCreateInstance(toggle).toggle('hover')
                }
            })
            let toggle = e.target.querySelector(':scope > [data-bs-toggle="dropdown"]')
            if (toggle && !toggle.classList.contains('show')) {
                Dropdown.getOrCreateInstance(toggle).toggle('hover')
            }
        }
        document.querySelectorAll(`.card-deck-${cardIndex} .dropdown-hover`).forEach(menu => {
            menu.addEventListener('mouseenter', openMenuEvent)
        })
        return () => {
            document.querySelectorAll(`.card-deck-${cardIndex} .dropdown-hover`).forEach(menu => {
                menu.removeEventListener('mouseenter', openMenuEvent)
            })
        }
    }, [])

    const addWidget = type => {
        const item = new (eval(type))()
        const items = Array.from(widgets)
        items.push(item)
        SetWidgets(items)
    }

    const handleWidgetsOnDragEnd = result => {
        if (!result.destination) return

        const items = Array.from(widgets)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        SetWidgets(items)
    }

    const pinWidget = index => {
    }

    const removeWidget = index => {
        const items = Array.from(widgets)
        items.splice(index, 1)
        SetWidgets(items)
    }

    const onDragStart = (e, index) => {
        let widget = e.target.parentNode.parentNode
        const w = widget.clientWidth, h = widget.clientHeight
        widget.style.width = `${w}px`
        widget.style.height = `${h}px`
        do {
            widget = widget.nextSibling
            if (widget) {
                widget.style.transform = `translate(0px, ${h}px)`
            }
        } while(widget)
        SetVirtualWidget(React.createElement('div', {
            style: {width: w, height: h, transform: `translate(0px, ${h}px)`, paddingBottom: '.5rem'}
        }))
    }

    const onDrag = (e, index) => {
        if (e.target.classList.contains(`card-${cardIndex}-widget`)) {
            const currentIndex = indexs.findIndex(el => el == index),
                eIndex = e.target.getAttribute('index'),
                target = dragRefs[eIndex].current,
                targetIndex = indexs.findIndex(el => el == eIndex)
            target.style.transition = `transform 0.2s cubic-bezier(0.2, 0, 0, 1)`
            if (currentIndex < targetIndex) {
                target.style.transform = `translateY(0px)`
            } else {
                const h = dragRefs[index].current.clientHeight
                target.style.transform = `translateY(${h}px)`
            }
            indexs.splice(currentIndex, 1)
            indexs.splice(targetIndex, 0, index)
        }
    }

    const onDragStop = (e, index) => {
        const currentIndex = indexs.findIndex(el => el == index),
            dragRefsTemp = Array.from(dragRefs),
            widgetsTemp = Array.from(widgets)
        for (let i = 0; i < dragRefs.length; i ++) {
            const w = dragRefs[i].current
            w.style = null
            w.style.transform = `translate(0px, 0px)`
        }
        let dragRef = dragRefs[index], widget = widgets[index]
        dragRefsTemp.splice(index, 1)
        dragRefsTemp.splice(currentIndex, 0, dragRef)
        widgetsTemp.splice(index, 1)
        widgetsTemp.splice(currentIndex, 0, widget)
        SetVirtualWidget(null)
        SetDragRefs(dragRefsTemp)
        SetWidgets(widgetsTemp)
        indexs = []
        for (let i = 0; i < widgets.length; i++) indexs.push(i)
        console.log(indexs)
    }

    return (
        <div className={`card deck ${'card-deck-' + cardIndex}`}>
            <div className="card-header">
                <div className="card-title">
                    DESKTOP-PV06J73-9.9.12
                    <div className="float-end">
                        <span className="control close">
                            <FontAwesomeIcon icon={faXmark} />
                        </span>
                    </div>
                </div>
            </div>
            <div className="card-body">
                <div className="drag-drop-context">
                    {widgets.map((widget, index) => {
                        return (
                            <Draggable key={index} nodeRef={dragRefs[index]}
                                bounds="parent" handle=".widget-title" cancel=".control"
                                onStart={e => onDragStart(e, index)}
                                onDrag={e => onDrag(e, index)}
                                onStop={e => onDragStop(e, index)}
                            >
                                <div ref={dragRefs[index]}>
                                    <Widget data={widget}
                                        index={index} className={`card-${cardIndex}-widget`}
                                        onPin={() => pinWidget(index)}
                                        onClose={() => removeWidget(index)}
                                    />
                                </div>
                            </Draggable>
                        )
                    })}
                    { virtualWidget }
                </div>
            </div>
            <div className="card-footer d-flex justify-content-end align-items-center">
                <div className="dropdown dropend">
                    <span className="text-warning control dropdown-toggle" data-bs-toggle="dropdown">
                        <FontAwesomeIcon icon={faPlus} className="fs-16" />
                    </span>
                    <ul className="dropdown-menu">
                        <li className="dropdown dropdown-hover dropend">
                            <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                                <img src={ServerComputerIcon} alt="Server Computer" className="me-3" /> Server Computer
                            </span>
                            <Submenu menuItems={ServerComputerMenu} onMenuClick={addWidget} />
                        </li>
                        <li className="dropdown dropdown-hover dropend">
                            <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                                <img src={VisualCronServerIcon} alt="VisualCron Server" className="me-3" /> VisualCron Server
                            </span>
                            <Submenu menuItems={VisualCronServerMenu} onMenuClick={addWidget} />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
