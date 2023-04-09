import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear, faThumbTack, faXmark } from '@fortawesome/free-solid-svg-icons'
import DeckComponents from './components'
import { IDeck, IDeckType } from '../../lib/decks'


interface Props {
    pinned: boolean,
    deck: IDeck,
    onPin?: Function,
    onClose?: Function
}

const Deck: FC<Props> = (
    { pinned, deck, onPin, onClose }: Props
): ReactElement => {
    const type = deck.constructor.name as IDeckType,
        View = DeckComponents[type]

    const [title, setTitle] = useState(deck.title),
        [openSetting, setOpenSetting] = useState(false)

    return (
        <div className="deck">
            <div className="deck-title">
                { title }
                <div className="deck-controls">
                    {
                        deck.setting &&
                        <span className={`control ${openSetting ? 'active' : ''}`}
                            onClick={() => setOpenSetting(!openSetting)}
                        >
                            <FontAwesomeIcon icon={faGear}
                                transform={!openSetting ? {} : { rotate: 30 }}
                            />
                        </span>
                    }
                    <span className="control"
                        onClick={() => onPin && onPin()}
                    >
                        <FontAwesomeIcon icon={faThumbTack}
                            transform={pinned ? {} : { rotate: 45 }}
                        />
                    </span>
                    <span className="control close"
                        onClick={() => onClose && onClose()}
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </span>
                </div>
            </div>
            <div className="deck-content" style={{height: deck.height}}>
                <View deck={deck}
                    openSetting={openSetting}
                    onUpdateTitle={(title: string) => setTitle(title)}
                />
            </div>
        </div>
    )
}
export default Deck