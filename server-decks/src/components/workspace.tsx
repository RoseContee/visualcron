import React, { FC, ReactElement, useRef, useState } from 'react'
import { Carousel } from 'react-responsive-carousel'
import Card from './card'
import { ICard, ICards } from '../lib/decks'

import IconAdd from '../assets/icons/add.png'
import IconSettings from '../assets/icons/settings.png'


interface Props {}

const Slider: FC<Props> = (): ReactElement => {
    const emptyCard: ICard = {pinned: [], unpinned: []},
        [cards, setCards] = useState<ICards>([emptyCard]),
        [selectedCard, _setSelectedCard] = useState(0),
        selectedCardRef = useRef(selectedCard),
        setSelectedCard = (selectedCard: number) => {
            selectedCardRef.current = selectedCard
            _setSelectedCard(selectedCard)
        }

    const addCard = () => {
        cards.push(emptyCard)
        setCards(Array.from(cards))
    }

    const onUpdate = (index: number, card: ICard) => {
        cards[index] = card
    }

	return (
        <div className="workspace">
            <div className="workspace-header">
                <div className="form-button p-1" onClick={addCard}>
                    <img src={IconAdd} className="me-1" alt="add" /> Add New
                </div>
                <div className="form-button p-1">
                    <img src={IconSettings} className="me-1" alt="settings" /> Settings
                </div>
            </div>
            <Carousel autoPlay={false} dynamicHeight={true} showThumbs={false}
                showIndicators={false} showStatus={false}
                animationHandler={() => {
                    const position = selectedCardRef.current * (400 + 5)
                    return {
                        itemListStyle: {
                            left: `-${position}px`,
                            transitionDuration: '350ms',
                        }
                    }
                }}
                onChange={index => setSelectedCard(index)}
            >
                {
                    cards.map((card, index) => {
                        return (
                            <Card key={index}
                                card={card}
                                onUpdate={(card: ICard) => onUpdate(index, card)}
                            />
                        )
                    })
                }
            </Carousel>
        </div>
	)
}
export default Slider