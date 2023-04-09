import React, { FC, ReactElement, useEffect, useState } from 'react'
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd'
import Deck from './decks'
import { IDeck, IDecks } from '../lib/decks'


interface Props {
    pinned: boolean
    decks: IDecks,
    onUpdate?: Function,
    onPin?: Function
}

const DragDropArea: FC<Props> = (
    { pinned, decks, onUpdate, onPin }: Props
): ReactElement => {
    const [_decks, _setDecks] = useState(decks)

    useEffect(() => {
        onUpdate && onUpdate(_decks, pinned)
    }, [_decks])

    const handleWidgetsOnDragEnd = (result: DropResult) => {
        if (!result.destination) return
        const [deck] = _decks.splice(result.source.index, 1)
        _decks.splice(result.destination.index, 0, deck)
        _setDecks(Array.from(_decks))
    }

    const pinWidget = (index: number) => {
        const deck = removeWidget(index)
        onPin && onPin(deck, pinned)
    }

    const removeWidget = (index: number): IDeck => {
        const [deck] = _decks.splice(index, 1)
        _setDecks(Array.from(_decks))
        return deck
    }

    return (
        <DragDropContext onDragEnd={result => handleWidgetsOnDragEnd(result)}>
            <Droppable droppableId="pinnedWidgets">
                {
                    provided => (
                        <div className="drag-drop-context"
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                        >
                            {
                                decks.map((deck, index) => {
                                    return (
                                        <Draggable key={index} draggableId={index.toString()} index={index}>
                                            {
                                                provided => (
                                                    <div ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className="mb-2"
                                                    >
                                                        <Deck pinned={pinned}
                                                            deck={deck}
                                                            onPin={() => pinWidget(index)}
                                                            onClose={() => removeWidget(index)}
                                                        />
                                                    </div>
                                                )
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