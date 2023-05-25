import React, { FC, ReactElement, useEffect, useState } from 'react'
import { DragDropContext, Draggable, DropResult } from 'react-beautiful-dnd'
import Droppable from './droppable'
import Dialog from '../../dialog'
import { Card } from '../../../lib/cards'


interface Props {
    pinned: boolean
    cards: Array<Card>
    onTogglePin?: Function
}

const DragDropArea: FC<Props> = (
    { pinned, cards, onTogglePin }: Props
): ReactElement => {
    const [_cards, _setCards] = useState(cards)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [cards])

    const resetLayout = () => {
        _setCards(Array.from(cards))
    }

    const onDialogDragEnd = (result: DropResult) => {
        if (!result.destination) return
        const [card] = cards.splice(result.source.index, 1)
        cards.splice(result.destination.index, 0, card)
        resetLayout()
    }

    const onToggleDialogPin = (index: number) => {
        const card = onDialogClose(index)
        onTogglePin && onTogglePin(card)
    }

    const onDialogClose = (index: number): Card => {
        const [deck] = cards.splice(index, 1)
        resetLayout()
        return deck
    }

    return (
        <DragDropContext onDragEnd={result => onDialogDragEnd(result)}>
            <Droppable droppableId="decks">
                {
                    provided => (
                        <div className="drag-drop-context position-relative"
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                        >
                            {
                                _cards.map((card, index) => {
                                    return (
                                        <Draggable key={index}
                                            draggableId={index.toString()}
                                            index={index}
                                        >
                                            {
                                                (provided, snapshot) => {
                                                    return <div ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className="mb-2"
                                                        style={{
                                                            ...provided.draggableProps.style,
                                                            ...(snapshot.isDragging ? {position: 'absolute', left: 0, top: 'auto'} : {})
                                                        }}
                                                    >
                                                        <Dialog pinned={pinned}
                                                            card={card}
                                                            onTogglePin={() => onToggleDialogPin(index)}
                                                            onClose={() => onDialogClose(index)}
                                                        />
                                                    </div>
                                                }
                                            }
                                        </Draggable>
                                    )
                                })
                            }
                            { provided.placeholder }
                        </div>
                    )
                }
            </Droppable>
        </DragDropContext>
    )
}

export default DragDropArea