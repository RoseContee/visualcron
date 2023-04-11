import React, { FC, ReactElement, useState } from 'react'
import Slider from './slider'
import Card from './card'
import { ICards } from '../lib/decks'

import IconAdd from '../assets/icons/add.png'
import IconSettings from '../assets/icons/settings.png'


interface Props {}

const Workspace: FC<Props> = (): ReactElement => {
    const newCard = () => ({pinned: [], unpinned: []}),
        [cardWidth] = useState(400),
        [cardHeight] = useState(700),
        [cards, setCards] = useState<ICards>([newCard()])

    const onAddCard = () => {
        cards.push(newCard())
        setCards(Array.from(cards))
    }

    const onCardClose = (index: number) => {
        if (cards.length > 1) {
            cards.splice(index, 1)
            setCards(Array.from(cards))
        }
    }

	return (
        <div className="workspace">
            <div className="workspace-header">
                <div className="form-button p-1" onClick={onAddCard}>
                    <img src={IconAdd} className="me-1" alt="Add" /> Add New
                </div>
                <div className="form-button p-1">
                    <img src={IconSettings} className="me-1" alt="Settings" /> Settings
                </div>
            </div>
            <Slider slideWidth={cardWidth}>
                {
                    cards.map((card, index) => {
                        return (
                            <Card key={index}
                                width={cardWidth} height={cardHeight}
                                card={card}
                                onClose={() => onCardClose(index)}
                            />
                        )
                    })
                }
            </Slider>
        </div>
	)
}
export default Workspace