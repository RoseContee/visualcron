import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear, faThumbTack, faXmark } from '@fortawesome/free-solid-svg-icons'
import DeckComponents from './decks'
import { IDeck, IDeckType } from '../../lib/decks'


interface Props {
    pinned: boolean,
    deck: IDeck,
    onTogglePin?: Function,
    onClose?: Function
}

const Deck: FC<Props> = (
    { pinned, deck, onTogglePin, onClose }: Props
): ReactElement => {
    const type = deck.constructor.name as IDeckType,
        View = DeckComponents[type]

    const [title, setTitle] = useState(deck.title),
        [openSetting, setOpenSetting] = useState(false)

    return (
        <div className="dialog" data-dialog={deck.index}>
            <div className="dialog-header">
                <p className="dialog-title">{ title }</p>
                <div className="dialog-tools">
                    {
                        deck.setting &&
                        <span className={`dialog-button ${openSetting ? 'active' : ''}`}
                            data-bs-toggle="collapse"
                            data-bs-target={`#deck-setting-${deck.index}`}
                            aria-expanded={openSetting}
                            onClick={() => setOpenSetting(!openSetting)}
                        >
                            <FontAwesomeIcon icon={faGear}
                                transform={!openSetting ? {} : { rotate: 30 }}
                            />
                        </span>
                    }
                    <span className="dialog-button"
                        onClick={() => onTogglePin && onTogglePin()}
                    >
                        <FontAwesomeIcon icon={faThumbTack}
                            transform={pinned ? {} : { rotate: 45 }}
                        />
                    </span>
                    <span className="dialog-button close"
                        onClick={() => onClose && onClose()}
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </span>
                </div>
            </div>
            <div className="dialog-body" style={{minHeight: deck.height}}>
                <View deck={deck}
                    openSetting={openSetting}
                    onUpdateTitle={(title: string) => setTitle(title)}
                />
            </div>
        </div>
    )
}
export default Deck