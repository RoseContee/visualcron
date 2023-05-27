import React, { FC, ReactElement, useEffect, useState } from 'react'
import { useXarrow } from 'react-xarrows'
import Draggable, {
    DraggableData, DraggableEvent
} from 'react-draggable'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import DragDropArea from './drag-drop-area'
import Menu from './menu'
import { App, Deck as IDeck } from '../../lib/decks'
import {
    Card, ICardType, Menu as MainMenu
} from '../../lib/cards'
import { newCard } from '../../lib/utils'
import store from '../../store'


interface Props {
    id: string
    app: App
    deck: IDeck
    onClose?: Function
}

const Deck: FC<Props> = (
    { id, app, deck, onClose }: Props
): ReactElement => {
    const updateXarrow = useXarrow(),
        [rendering, setRendering] = useState(store.getState().settings.rendering),
        [x, setX] = useState(deck.x * app.zoom / 100),
        [y, setY] = useState(deck.y * app.zoom / 100),
        [width, setWidth] = useState(app.width * app.zoom / 100),
        [height, setHeight] = useState(app.height * app.zoom / 100),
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
        setX(deck.x * app.zoom / 100)
        setY(deck.y * app.zoom / 100)
        setWidth(app.width * app.zoom / 100)
        setHeight(app.height * app.zoom / 100)
        setPinned(deck.pinned)
        setUnpinned(deck.unpinned)
    }

    const onDeckDrag = (e: DraggableEvent, data: DraggableData) => {
        updateXarrow()
        deck.UpdatePostion(data.x * 100 / app.zoom, data.y * 100 / app.zoom)
        setX(data.x)
        setY(data.y)
    }

    const addCard = (card: Card, pinned: boolean) => {
        deck.AddCard(card, pinned)
        resetLayout()
    }

    const onMenuClick = (type: ICardType) => {
        addCard(newCard(type), false)
    }

    return (
        <Draggable handle=".deck-header, .deck-footer"
            bounds={{top: 0, left: 0}}
            position={{x: x, y: y}}
            onDrag={onDeckDrag}
            onStop={updateXarrow}
        >
            <div id={id} className="deck" style={{width: width, height: height}}>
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