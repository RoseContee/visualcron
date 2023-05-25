import React, { FC, ReactElement, useEffect, useState } from 'react'
import { useXarrow } from 'react-xarrows'
import Draggable, {
    DraggableData, DraggableEvent
} from 'react-draggable'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import DragDropArea from './drag-drop-area'
import Menu from './menu'
import { Deck as IDeck } from '../../lib/decks'
import {
    Card, ICardType, Menu as MainMenu
} from '../../lib/cards'
import { newCard } from '../../lib/utils'


interface Props {
    id: string
    width: number
    height: number
    zoom: number
    deck: IDeck
    onClose?: Function
}

const Deck: FC<Props> = (
    { id, width, height, zoom, deck, onClose }: Props
): ReactElement => {
    const updateXarrow = useXarrow(),
        [x, setX] = useState(deck.x * zoom / 100),
        [y, setY] = useState(deck.y * zoom / 100),
        [pinned, setPinned] = useState(deck.pinned),
        [unpinned, setUnpinned] = useState(deck.unpinned)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [deck])

    useEffect(() => {
        setX(deck.x * zoom / 100)
        setY(deck.y * zoom / 100)
    }, [zoom])

    const resetLayout = () => {
        setPinned(deck.pinned)
        setUnpinned(deck.unpinned)
    }

    const onDeckDrag = (e: DraggableEvent, data: DraggableData) => {
        updateXarrow()
        deck.UpdatePostion(data.x, data.y)
        setX(data.x)
        setY(data.y)
    }

    const addCard = (card: Card, pinned: boolean) => {
        deck.AddCard(card, pinned)
        resetLayout()
    }

    const onMenuClick = (type: ICardType) => {
        addCard(newCard(type), true)
    }

    return (
        <Draggable handle=".deck-header, .deck-footer"
            bounds={{top: 0, left: 0}}
            //defaultPosition={{x: deck.x * zoom / 100, y: deck.y * zoom / 100}}
            position={{x: x, y: y}}
            onDrag={onDeckDrag}
            onStop={updateXarrow}
        >
            <div id={id} className="deck"
                style={{
                    width: width, height: height,
                    //transform: `translate(${x}px, ${y}px)`
                }}
            >
                <div className="deck-header">
                    <span className="deck-title">
                        Server Card Decks
                    </span>
                    <div className="deck-tools">
                        <span className="dialog-button close"
                            onClick={() => onClose && onClose()}
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </span>
                    </div>
                </div>
                <div className="deck-body">
                    <DragDropArea pinned={true}
                        cards={pinned}
                        onTogglePin={(card: Card) => addCard(card, false)}
                    />
                    <DragDropArea pinned={false}
                        cards={unpinned}
                        onTogglePin={(card: Card) => addCard(card, true)}
                    />
                </div>
                <div className="deck-footer">
                    <Menu menu={MainMenu}
                        onMenuClick={onMenuClick}
                    />
                </div>
            </div>
        </Draggable>
    )
}
export default Deck