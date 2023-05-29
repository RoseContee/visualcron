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
    ICardType, Menu as MainMenu
} from '../../lib/cards'
import { newCard } from '../../lib/utils'
import store, { forceRendering } from '../../store'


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
        [arrange, setArrange] = useState(app.arrange),
        [x, setX] = useState(deck.x * app.zoom / 100),
        [y, setY] = useState(deck.y * app.zoom / 100),
        [width, setWidth] = useState(app.width * app.zoom / 100),
        [height, setHeight] = useState(app.height * app.zoom / 100),
        [menuOpen, setMenuOpen] = useState(false)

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
        setArrange(app.arrange)
        setX(deck.x * app.zoom / 100)
        setY(deck.y * app.zoom / 100)
        setWidth(app.width * app.zoom / 100)
        setHeight(app.height * app.zoom / 100)
    }

    const onDeckDrag = (e: DraggableEvent, data: DraggableData) => {
        updateXarrow()
        deck.UpdatePostion(data.x * 100 / app.zoom, data.y * 100 / app.zoom)
        setX(data.x)
        setY(data.y)
    }

    const onMenuClick = (type: ICardType) => {
        deck.AddCard(newCard(type), false)
        forceRendering()
    }

    return (
        <Draggable handle=".deck-header, .deck-footer"
            bounds={{top: 0, left: 0}}
            position={{x: x, y: y}}
            onDrag={onDeckDrag}
            onStop={updateXarrow}
        >
            <div id={id}
                className={`deck ${menuOpen ? 'dropdown-show' : ''}`}
                style={{width: width, height: height}}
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
                <div className={`deck-body ${arrange === 0 ? 'fixed-width' : arrange === 1 ? 'auto-width' : 'free-resize'}`}>
                    <DragDropArea deck={deck}/>
                </div>
                <div className="deck-footer">
                    <Menu menu={MainMenu}
                        onOpen={setMenuOpen}
                        onMenuClick={onMenuClick}
                    />
                </div>
            </div>
        </Draggable>
    )
}

export default Deck