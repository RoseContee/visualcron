import React, { FC, ReactElement, useRef, useState } from 'react'
import { Carousel } from 'react-responsive-carousel'
import Card from './card'
import { ICard, ICards } from '../lib/decks'


interface Props {
    cards: ICards,
    onUpdate?: Function
}

const Slider: FC<Props> = (
    { cards, onUpdate }: Props
): ReactElement => {
    const [selectedCard, _setSelectedCard] = useState(0),
        selectedCardRef = useRef(selectedCard),
        setSelectedCard = (selectedCard: number) => {
            selectedCardRef.current = selectedCard
            _setSelectedCard(selectedCard)
        }

	return (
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
                            onUpdate={(card: ICard) => onUpdate && onUpdate(index, card)}
                        />
                    )
                })
            }
        </Carousel>
	)
}
export default Slider