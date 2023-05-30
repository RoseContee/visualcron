import React, { FC, ReactElement, useEffect, useState } from 'react'
import { DraggableProvidedDragHandleProps } from 'react-beautiful-dnd'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGear, faThumbTack, faXmark } from '@fortawesome/free-solid-svg-icons'
import DeckComponents from './cards'
import { Card, ICardType } from '../../lib/cards'


interface Props {
    pinned: boolean
    card: Card
    dragHandleProps?: DraggableProvidedDragHandleProps | null
    onTogglePin?: Function
    onClose?: Function
}

const Deck: FC<Props> = (
    { pinned, card, dragHandleProps, onTogglePin, onClose }: Props
): ReactElement => {
    const type = card.constructor.name as ICardType,
        View = DeckComponents[type],
        [title, setTitle] = useState(card.title)

    useEffect(() => {
        setTitle(card.title)
    }, [card])

    return (
        <div className="dialog" data-dialog={card.index}>
            <div className="dialog-header"
                {...dragHandleProps}
            >
                <p className="dialog-title">{ title }</p>
                <div className="dialog-tools">
                    {
                        card.settings &&
                        <span className="dialog-button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#deck-setting-${card.index}`}
                            aria-expanded="false"
                        >
                            <FontAwesomeIcon icon={faGear}
                                className="close"
                            />
                            <FontAwesomeIcon icon={faGear}
                                transform={{ rotate: 30 }}
                                className="open"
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
            <div className="dialog-body" style={{minHeight: card.height}}>
                <View card={card}
                    onTitleUpdate={(title: string) => setTitle(title)}
                />
            </div>
        </div>
    )
}

export default Deck