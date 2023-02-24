import React, { useEffect, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { Dropdown } from 'bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import Submenu from './Submenu'
import Widget from './widgets/template'
import { ServerComputerMenu, VisualCronServerMenu } from '../lib/menu'
import WidgetsData from '../lib/data'

import ServerComputerIcon from '../assets/images/icons/server-computer.png'
import VisualCronServerIcon from '../assets/images/icons/visualcron-server.png'

export default ({ cardIndex, card, updateCard }) => {
    const [widgets, SetWidgets] = useState(card)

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
    }, [cardIndex])

    const handleWidgetsOnDragEnd = (result, pin) => {
        if (!result.destination) return
        const items = {...widgets}
        if (pin) {
            const [item] = items.pinned.splice(result.source.index, 1)
            items.pinned.splice(result.destination.index, 0, item)
        } else {
            const [item] = items.unpinned.splice(result.source.index, 1)
            items.unpinned.splice(result.destination.index, 0, item)
        }
        SetWidgets(items)
        updateCard(items)
    }

    const pinWidget = (index, pin) => {
        const items = {...widgets}
        if (pin) {
            items.unpinned.push(items.pinned[index])
            items.pinned.splice(index, 1)
        } else {
            items.pinned.push(items.unpinned[index])
            items.unpinned.splice(index, 1)
        }
        SetWidgets(items)
        updateCard(items)
    }

    const removeWidget = (index, pin) => {
        const items = {...widgets}
        if (pin) items.pinned.splice(index, 1)
        else items.unpinned.splice(index, 1)
        SetWidgets(items)
        updateCard(items)
    }

    const addWidget = type => {
        const items = {...widgets},
            item = new WidgetsData[type]()
        items.unpinned.push(item)
        SetWidgets(items)
        updateCard(items)
    }

    return (
        <div className={`card deck ${'card-deck-' + cardIndex}`}>
            <div className="card-header">
                <p className="card-title">Server Decks</p>
            </div>
            <div className="card-body">
                <DragDropContext onDragEnd={result => handleWidgetsOnDragEnd(result, true)}>
                    <Droppable droppableId="pinnedWidgets">
                        {(provided) => (
                            <div className="drag-drop-context"
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                            >
                                {widgets.pinned.map((widget, index) => {
                                    return (
                                        <Draggable key={index} draggableId={index.toString()} index={index}>
                                            {(provided) => (
                                                <div ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    className="mb-2"
                                                >
                                                    <Widget widget={widget} pinned={true}
                                                        onPin={() => pinWidget(index, true)}
                                                        onClose={() => removeWidget(index, true)}
                                                    />
                                                </div>
                                            )}
                                        </Draggable>
                                    )
                                })}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </DragDropContext>
                <DragDropContext onDragEnd={result => handleWidgetsOnDragEnd(result)}>
                    <Droppable droppableId="widgets">
                        {(provided) => (
                            <div className="drag-drop-context"
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                            >
                                {widgets.unpinned.map((widget, index) => {
                                    return (
                                        <Draggable key={index} draggableId={index.toString()} index={index}>
                                            {(provided) => (
                                                <div ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    className="mb-2"
                                                >
                                                    <Widget widget={widget}
                                                        onPin={() => pinWidget(index)}
                                                        onClose={() => removeWidget(index)}
                                                    />
                                                </div>
                                            )}
                                        </Draggable>
                                    )
                                })}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </DragDropContext>
            </div>
            <div className="card-footer d-flex justify-content-end align-items-center">
                <div className="dropdown dropend">
                    <span className="text-warning control dropdown-toggle" data-bs-toggle="dropdown">
                        <FontAwesomeIcon icon={faPlus} className="fs-16" />
                    </span>
                    <ul className="dropdown-menu">
                        <li className="dropdown dropdown-hover dropend">
                            <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                                <img src={ServerComputerIcon} alt="Server Computer" className="me-3" />
                                Server Computer
                            </span>
                            <Submenu menuItems={ServerComputerMenu} onMenuClick={addWidget} />
                        </li>
                        <li className="dropdown dropdown-hover dropend">
                            <span className="dropdown-item dropdown-toggle" data-bs-toggle="dropdown">
                                <img src={VisualCronServerIcon} alt="VisualCron Server" className="me-3" />
                                VisualCron Server
                            </span>
                            <Submenu menuItems={VisualCronServerMenu} onMenuClick={addWidget} />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
