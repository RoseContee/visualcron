import React, { FC, ReactElement, useEffect, useState } from 'react'
import { useXarrow } from 'react-xarrows'
import Draggable from 'react-draggable'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import DragDropArea from './drag-drop-area'
import Menu from './menu'
import {
    newCard, ICardType, IDeck, ICard,
    Menu as MainMenu
} from '../lib/cards'


interface Props {
    id: string
    card: ICard
    width: number
    height: number
    onClose?: Function
}

const Card: FC<Props> = (
    { id, card, width, height, onClose }: Props
): ReactElement => {
    const updateXarrow = useXarrow(),
        [pinned, setPinned] = useState(card.pinned),
        [unpinned, setUnpinned] = useState(card.unpinned)

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [card])

    const resetLayout = () => {
        setPinned(card.pinned)
        setUnpinned(card.unpinned)
    }

    const addDeck = (deck: IDeck, pinned: boolean) => {
        if (pinned) {
            card.pinned.push(deck)
            card.pinned = Array.from(card.pinned)
        } else {
            card.unpinned.push(deck)
            card.unpinned = Array.from(card.unpinned)
        }
        resetLayout()
    }

    const onMenuClick = (type: ICardType) => {
        addDeck(newCard(type), true)
    }

    return (
        <Draggable handle=".card-header"
            bounds=".cards-container"
            onDrag={updateXarrow} onStop={updateXarrow}
        >
            <div id={id} className="card" style={{width: width, height: height}}>
                <div className="card-header">
                    <span className="card-title">
                        Server Card Decks
                    </span>
                    <div className="card-tools">
                        <span className="dialog-button close"
                            onClick={() => onClose && onClose()}
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </span>
                    </div>
                </div>
                <div className="card-body">
                    <DragDropArea pinned={true}
                        decks={pinned}
                        onTogglePin={(deck: IDeck) => addDeck(deck, false)}
                    />
                    <DragDropArea pinned={false}
                        decks={unpinned}
                        onTogglePin={(deck: IDeck) => addDeck(deck, true)}
                    />
                </div>
                <div className="card-footer">
                    <Menu menu={MainMenu}
                        onMenuClick={onMenuClick}
                    />
                </div>
            </div>
        </Draggable>
    )
}
export default Card