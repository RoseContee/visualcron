import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import { Carousel } from 'react-responsive-carousel'
import Card from './components/card'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'

import IconAdd from './assets/icons/add.png'
import IconSettings from './assets/icons/settings.png'


type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'
interface Props {}

const App: FC<Props> = (): ReactElement => {
    const [theme, setTheme] = useState<ITheme>('darkblue'),
        [selectedCard, _setSelectedCard] = useState(0),
        [cards, setCards] = useState([{
            pinned: [], unpinned: []
        }]),
        selectedCardRef = useRef(selectedCard),
        setSelectedCard = (selectedCard: number) => {
            selectedCardRef.current = selectedCard
            _setSelectedCard(selectedCard)
        }

    useEffect(() => {
		let head = document.head, style = document.createElement('style')
		style.innerHTML = theme === 'darkblue' ? DarkblueScrollTheme
					: theme === 'darkgrey' ? DarkgreyScrollTheme
					: LightgreyScrollTheme
		head.appendChild(style)

		return () => {
			head.removeChild(style)
		}
    }, [theme])

    const addCard = () => {
        cards.push({
            pinned: [], unpinned: []
        })
        setCards(Array.from(cards))
    }

	return (
		<div className={`main-container ${theme}`}>
            <div className="d-flex justify-content-between mb-3">
                <div className="form-button px-1" onClick={addCard}>
                    <img src={IconAdd} alt="add" /> Add New
                </div>
                <div className="form-button px-1">
                    <img src={IconSettings} alt="settings" /> Settings
                </div>
            </div>

            <Carousel autoPlay={false} dynamicHeight={true} showThumbs={false}
                showIndicators={false} showStatus={false}
                animationHandler={(props, state) => {
                    const position = selectedCardRef.current * (400 + 5)
                    return {
                        itemListStyle: {
                            left: `-${position}px`,
                            transitionDuration: '350ms',
                        }
                    }
                }}
                onChange={(index: number) => setSelectedCard(index)}
            >
                {cards.map((card, index) => {
                    return (
                        <Card key={index}
                            cardIndex={index}
                            // card={card}
                            // updateCard={card => cards[index] = card}
                        />
                    )
                })}
            </Carousel>
        </div>
	)
}

export default App