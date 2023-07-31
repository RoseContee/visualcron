import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import {
    DragDropContext, DragStart, DragUpdate, DropResult,
    Direction
} from 'react-beautiful-dnd'
import Droppable from './droppable'
import Draggable from './draggable'
import { Deck } from '../../../lib/decks'
import store from '../../../store'


interface Props {
    deck: Deck
}

const DragDropArea: FC<Props> = (
    { deck }: Props
): ReactElement => {
    const thisRef = useRef<HTMLDivElement | null>(null),
        [rendering, setRendering] = useState(store.getState().settings.rendering),
        [direction, setDirection] = useState<Direction>(deck.arrange === 1 ? 'vertical' : 'horizontal'),
        [margin, setMargin] = useState<number | undefined>(),
        [blockDrag, setBlockDrag] = useState(''),
        [pinned, setPinned] = useState(deck.pinned),
        [unpinned, setUnpinned] = useState(deck.unpinned)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().settings.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering, deck])

    const resetLayout = () => {
        setDirection(deck.arrange === 1 ? 'vertical' : 'horizontal')
        setPinned(deck.pinned)
        setUnpinned(deck.unpinned)
    }

    const onDialogDragStart = (result: DragStart) => {
        if (result.source.index < deck.pinned.length) {
            const card = thisRef.current?.getElementsByClassName('draggable')[result.source.index]
            setMargin(card?.clientHeight)
        }
    }

    const onDialogDragUpdate = (result: DragUpdate) => {
        if (!result.destination) return
        if (result.source.index < deck.pinned.length
            && result.destination.index >= deck.pinned.length
        ) {
            setBlockDrag('down')
        } else if (result.source.index >= deck.pinned.length
            && result.destination.index < deck.pinned.length
        ) {
            setBlockDrag('up')
        } else {
            setBlockDrag('')
        }
    }

    const onDialogDragEnd = (result: DropResult) => {
        setBlockDrag('')
        if (!result.destination) return
        if (result.source.index < deck.pinned.length) {
            const [card] = deck.pinned.splice(result.source.index, 1)
            deck.pinned.splice(result.destination.index, 0, card)
        } else {
            const [card] = deck.unpinned.splice(result.source.index - deck.pinned.length, 1)
            deck.unpinned.splice(result.destination.index - deck.pinned.length, 0, card)
        }
        resetLayout()
    }

    const setRef = (ref: HTMLDivElement | null) => {
        thisRef.current = ref
    }

    const onToggleDialogPin = (index: number, pin: boolean) => {
        const card = deck.RemoveCard(index, pin)
        deck.AddCard(card, !pin)
        resetLayout()
    }

    const onDialogClose = (index: number, pin: boolean) => {
        deck.RemoveCard(index, pin)
        resetLayout()
    }

    return (
        <DragDropContext
            onDragStart={onDialogDragStart}
            onDragUpdate={onDialogDragUpdate}
            onDragEnd={onDialogDragEnd}
        >
            <Droppable droppableId="decks"
                direction={direction}
            >
                {
                    provided => (
                        <div className="drag-drop-context"
                            {...provided.droppableProps}
                            ref={ref => {
                                provided.innerRef(ref)
                                setRef(ref)
                            }}
                        >
                            {
                                pinned.map((card, index) => {
                                    return (
                                        <Draggable key={index}
                                            index={index}
                                            draggableId={index.toString()}
                                            pinned={true}
                                            block={blockDrag === 'up'}
                                            card={card}
                                            onTogglePin={() => onToggleDialogPin(index, true)}
                                            onClose={() => onDialogClose(index, true)}
                                        />
                                    )
                                })
                            }
                            {
                                unpinned.map((card, index) => {
                                    return (
                                        <Draggable key={pinned.length + index}
                                            index={pinned.length + index}
                                            draggableId={(pinned.length + index).toString()}
                                            pinned={false}
                                            block={blockDrag === 'down'}
                                            margin={margin}
                                            card={card}
                                            onTogglePin={() => onToggleDialogPin(index, false)}
                                            onClose={() => onDialogClose(index, false)}
                                        />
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