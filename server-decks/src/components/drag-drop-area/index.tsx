import React, { FC, ReactElement, useEffect, useState } from 'react'
import { DragDropContext, Draggable, DropResult } from 'react-beautiful-dnd'
import Droppable from './droppable'
import Dialog from '../dialog'
import { IDeck, IDecks } from '../../lib/decks'


interface Props {
    pinned: boolean
    decks: IDecks,
    onUpdate?: Function,
    onTogglePin?: Function
}

const DragDropArea: FC<Props> = (
    { pinned, decks, onUpdate, onTogglePin }: Props
): ReactElement => {
    const [_decks, _setDecks] = useState(decks)

    useEffect(() => {
        _setDecks(decks)
    }, [decks])

    useEffect(() => {
        onUpdate && onUpdate(_decks, pinned)
        // eslint-disable-next-line
    }, [_decks])

    const onDialogDragEnd = (result: DropResult) => {
        if (!result.destination) return
        const [deck] = _decks.splice(result.source.index, 1)
        _decks.splice(result.destination.index, 0, deck)
        _setDecks(Array.from(_decks))
    }

    const onToggleDialogPin = (index: number) => {
        const deck = onDialogClose(index)
        onTogglePin && onTogglePin(deck, pinned)
    }

    const onDialogClose = (index: number): IDeck => {
        const [deck] = _decks.splice(index, 1)
        _setDecks(Array.from(_decks))
        return deck
    }

    return (
        <DragDropContext onDragEnd={result => onDialogDragEnd(result)}>
            <Droppable droppableId="decks">
                {
                    provided => (
                        <div className="drag-drop-context"
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                        >
                            {
                                _decks.map((deck, index) => {
                                    return (
                                        <Draggable key={index} draggableId={index.toString()} index={index}>
                                            {
                                                provided => (
                                                    <div ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className="mb-2"
                                                    >
                                                        <Dialog pinned={pinned}
                                                            deck={deck}
                                                            onTogglePin={() => onToggleDialogPin(index)}
                                                            onClose={() => onDialogClose(index)}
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