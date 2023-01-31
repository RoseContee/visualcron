import React, { useEffect, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { Dropdown } from 'bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faThumbTack, faXmark, faPlus } from '@fortawesome/free-solid-svg-icons'
import Submenu from './components/Submenu'
import { ServerComputerMenu, VisualCronServerMenu } from './lib/menu'

import {
    iconFixedWidth, iconFixedWidthActive,
    iconAutoWidth, iconAutoWidthActive,
    iconFreeResize, iconFreeResizeActive
} from './lib/utils'
import ServerComputerIcon from './assets/images/icons/server-computer.png'
import VisualCronServerIcon from './assets/images/icons/visualcron-server.png'

import './App.css'

export default () => {
    const [arrange, setArrange] = useState(1)
    const [pinnedWidgets, updatePinnedWidgets] = useState([])
    const [widgets, updateWidgets] = useState([])

    useEffect(() => {
        init()
    }, [])

    const init = () => {
        Dropdown.prototype.toggle = function (_original) {
            return function (e) {
                if (e) return _original.call(this)
            }
        }(Dropdown.prototype.toggle)

        document.querySelectorAll('.dropdown-hover').forEach(function (dd) {
            dd.addEventListener('mouseenter', function (e) {
                e.target.parentNode.querySelectorAll(':scope [data-bs-toggle="dropdown"]').forEach(toggle => {
                    if (toggle && toggle.classList.contains('show')) {
                        Dropdown.getOrCreateInstance(toggle).toggle('hover')
                    }
                })
                let toggle = e.target.querySelector(':scope > [data-bs-toggle="dropdown"]')
                if (toggle && !toggle.classList.contains('show')) {
                    Dropdown.getOrCreateInstance(toggle).toggle('hover')
                }
            })
        })
    }

    const handlePinnedWidgetsOnDragEnd = result => {
        if (!result.destination) return

        const items = Array.from(pinnedWidgets)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        updatePinnedWidgets(items)
    }

    const unpinWidget = index => {
        const items = Array.from(pinnedWidgets)
        const newUnpinned = items.splice(index, 1)
        updatePinnedWidgets(items)

        const unpinnedItems = Array.from(widgets).concat(newUnpinned)
        updateWidgets(unpinnedItems)
    }

    const removePinnedWidget = index => {
        const items = Array.from(pinnedWidgets)
        items.splice(index, 1)
        updatePinnedWidgets(items)
    }

    const handleWidgetsOnDragEnd = result => {
        if (!result.destination) return

        const items = Array.from(widgets)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        updateWidgets(items)
    }

    const pinWidget = index => {
        const items = Array.from(widgets)
        const newPinned = items.splice(index, 1)
        updateWidgets(items)

        const pinnedItems = Array.from(pinnedWidgets).concat(newPinned)
        updatePinnedWidgets(pinnedItems)
    }

    const removeWidget = index => {
        const items = Array.from(widgets)
        items.splice(index, 1)
        updateWidgets(items)
    }

    return (
        <div className="container my-5">
            <div className="card deck mx-auto">
                <div className="card-header">
                    <p className="card-title">DESKTOP-PV06J73-9.9.12</p>
                </div>
                <div className="card-body">
                    <DragDropContext onDragEnd={handlePinnedWidgetsOnDragEnd}>
                        <Droppable droppableId="pinnedWidgets">
                        {(provided) => (
                            <ul className="widgets-container" {...provided.droppableProps} ref={provided.innerRef}>
                            {pinnedWidgets.map((widget, index) => {
                                return (
                                <Draggable key={index} draggableId={index.toString()} index={index}>
                                    {(provided) => (
                                    <li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                        <div className="widget">
                                        <div className="widget-title">
                                            { widget.title }
                                            <div className="widget-controls">
                                            <span className="control" onClick={() => unpinWidget(index)}>
                                                <FontAwesomeIcon icon={faThumbTack} rotation={90}/>
                                            </span>
                                            <span className="control" onClick={() => removePinnedWidget(index)}>
                                                <FontAwesomeIcon icon={faXmark} />
                                            </span>
                                            </div>
                                        </div>
                                        <div className="widget-container">
                                            <widget.content />
                                        </div>
                                        </div>
                                    </li>
                                    )}
                                </Draggable>
                                )
                            })}
                            {provided.placeholder}
                            </ul>
                        )}
                        </Droppable>
                    </DragDropContext>
                    <DragDropContext onDragEnd={handleWidgetsOnDragEnd}>
                        <Droppable droppableId="widgets">
                        {(provided) => (
                            <ul className="widgets-container" {...provided.droppableProps} ref={provided.innerRef}>
                            {widgets.map((widget, index) => {
                                return (
                                <Draggable key={index} draggableId={index.toString()} index={index}>
                                    {(provided) => (
                                    <li ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                                        <div className="widget">
                                        <div className="widget-title">
                                            { widget.title }
                                            <div className="widget-controls">
                                            <span className="control" onClick={() => pinWidget(index)}>
                                                <FontAwesomeIcon icon={faThumbTack} transform={{ rotate: 45 }}/>
                                            </span>
                                            <span className="control" onClick={() => removeWidget(index)}>
                                                <FontAwesomeIcon icon={faXmark} />
                                            </span>
                                            </div>
                                        </div>
                                        <div className="widget-container">
                                            <widget.content />
                                        </div>
                                        </div>
                                    </li>
                                    )}
                                </Draggable>
                                )
                            })}
                            {provided.placeholder}
                            </ul>
                        )}
                        </Droppable>
                    </DragDropContext>
                </div>
                <div className="card-footer d-flex justify-content-between align-items-center">
                    <div style={{width: '16px', height: '16px'}} />
                    <div className="text-center arrange-controls">
                        <span className={"text-white control" + (arrange === 0 ? " active" : "")}
                            onClick={() => setArrange(0)}
                        >
                            <img src={arrange === 0 ? iconFixedWidthActive : iconFixedWidth} alt="Fixed Width" />
                        </span>
                        <span className={"text-white control" + (arrange === 1 ? " active" : "")}
                            onClick={() => setArrange(1)}
                        >
                            <img src={arrange === 1 ? iconAutoWidthActive : iconAutoWidth} alt="Auto Width" />
                        </span>
                        <span className={"text-white control" + (arrange === 2 ? " active" : "")}
                            onClick={() => setArrange(2)}
                        >
                            <img src={arrange === 2 ? iconFreeResizeActive : iconFreeResize} alt="Free Resize" />
                        </span>
                    </div>
                    <div className="dropdown dropend">
                        <span className="text-warning control dropdown-toggle" data-bs-toggle="dropdown">
                            <FontAwesomeIcon icon={faPlus} className="fs-16" />
                        </span>
                        <ul className="dropdown-menu">
                            <li className="dropdown dropdown-hover dropend">
                                <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                                    <img src={ServerComputerIcon} alt="Server Computer" className="me-3" /> Server Computer
                                </span>
                                <Submenu menuItems={ServerComputerMenu} />
                            </li>
                            <li className="dropdown dropdown-hover dropend">
                                <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                                    <img src={VisualCronServerIcon} alt="VisualCron Server" className="me-3" /> VisualCron Server
                                </span>
                                <Submenu menuItems={VisualCronServerMenu} />
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
