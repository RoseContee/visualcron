import React, { FC, ReactElement, useEffect, useState } from 'react'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
// import { Dropdown } from 'bootstrap'
// import Widget from './widgets/template'
import Menu from './menu'
// import WidgetsData from '../lib/data'


interface Props {
    cardIndex: number,
    card?: {},
    updateCard?: Function
}

const Card: FC<Props> = (
    { cardIndex, card, updateCard }: Props
): ReactElement => {
    // const [widgets, SetWidgets] = useState(card)

    // useEffect(() => {
    //     const openMenuEvent = e => {
    //         e.target.parentNode.querySelectorAll(':scope [data-bs-toggle="dropdown"]').forEach(toggle => {
    //             if (toggle && toggle.classList.contains('show')) {
    //                 Dropdown.getOrCreateInstance(toggle).toggle('hover')
    //             }
    //         })
    //         let toggle = e.target.querySelector(':scope > [data-bs-toggle="dropdown"]')
    //         if (toggle && !toggle.classList.contains('show')) {
    //             Dropdown.getOrCreateInstance(toggle).toggle('hover')
    //         }
    //     }
    //     document.querySelectorAll(`.card-deck-${cardIndex} .dropdown-hover`).forEach(menu => {
    //         menu.addEventListener('mouseenter', openMenuEvent)
    //     })
    //     return () => {
    //         document.querySelectorAll(`.card-deck-${cardIndex} .dropdown-hover`).forEach(menu => {
    //             menu.removeEventListener('mouseenter', openMenuEvent)
    //         })
    //     }
    // }, [cardIndex])

    // const handleWidgetsOnDragEnd = (result, pin) => {
    //     if (!result.destination) return
    //     const items = {...widgets}
    //     if (pin) {
    //         const [item] = items.pinned.splice(result.source.index, 1)
    //         items.pinned.splice(result.destination.index, 0, item)
    //     } else {
    //         const [item] = items.unpinned.splice(result.source.index, 1)
    //         items.unpinned.splice(result.destination.index, 0, item)
    //     }
    //     SetWidgets(items)
    //     updateCard(items)
    // }

    // const pinWidget = (index, pin) => {
    //     const items = {...widgets}
    //     if (pin) {
    //         items.unpinned.push(items.pinned[index])
    //         items.pinned.splice(index, 1)
    //     } else {
    //         items.pinned.push(items.unpinned[index])
    //         items.unpinned.splice(index, 1)
    //     }
    //     SetWidgets(items)
    //     updateCard(items)
    // }

    // const removeWidget = (index, pin) => {
    //     const items = {...widgets}
    //     if (pin) items.pinned.splice(index, 1)
    //     else items.unpinned.splice(index, 1)
    //     SetWidgets(items)
    //     updateCard(items)
    // }

    // const addWidget = type => {
    //     const items = {...widgets},
    //         item = new WidgetsData[type]()
    //     items.unpinned.push(item)
    //     SetWidgets(items)
    //     updateCard(items)
    // }

    return (
        <div className={`card ${'card-deck-' + cardIndex}`}>
            <div className="card-header">
                <p className="card-title">Server Decks</p>
            </div>
            <div className="card-body">
                {/* <DragDropContext onDragEnd={result => handleWidgetsOnDragEnd(result, true)}>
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
                </DragDropContext> */}
            </div>
            <div className="card-footer">
                <Menu onClick={() => {}} />
            </div>
        </div>
    )
}
export default Card