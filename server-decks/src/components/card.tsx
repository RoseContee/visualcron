import React, { FC, ReactElement, useState } from 'react'
import DragDropArea from './drag-drop-area'
import Menu from './menu'
import {
    DeckClasses, IDeckType, IDeck, IDecks, ICard,
    Menu as MainMenu
} from '../lib/decks'


interface Props {
    card: ICard,
    onUpdate?: Function
}

const Card: FC<Props> = (
    { card, onUpdate }: Props
): ReactElement => {
    const [pinned, setPinned] = useState(card.pinned),
        [unpinned, setUnpinned] = useState(card.unpinned)

    const onDecksUpdate = (decks: IDecks, pin: boolean) => {
        if (pin) {
            setPinned(decks)
            onUpdate && onUpdate({pinned: decks, unpinned: unpinned})
        } else {
            setUnpinned(decks)
            onUpdate && onUpdate({pinned: pinned, unpinned: decks})
        }
    }

    const onDeckPin = (deck: IDeck, pin: boolean) => {
        if (pin) {
            unpinned.push(deck)
        } else {
            pinned.push(deck)
        }
        onUpdate && onUpdate({pinned: pinned, unpinned: unpinned})
    }

    const addDeck = (type: IDeckType) => {
        const deck = new DeckClasses[type]()
        unpinned.push(deck)
        setUnpinned(Array.from(unpinned))
        onUpdate && onUpdate({pinned: pinned, unpinned: unpinned})
    }

    return (
        <div className="card">
            <div className="card-header">
                <p className="card-title">Server Decks</p>
            </div>
            <div className="card-body">
                <DragDropArea pinned={true}
                    decks={pinned}
                    onUpdate={onDecksUpdate}
                    onPin={onDeckPin}
                />
                <DragDropArea pinned={false}
                    decks={unpinned}
                    onUpdate={onDecksUpdate}
                    onPin={onDeckPin}
                />
            </div>
            <div className="card-footer">
                <Menu menu={MainMenu} onMenuClick={addDeck} />
            </div>
        </div>
    )
}
export default Card