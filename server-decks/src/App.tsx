import React, { FC, ReactElement, useEffect, useState } from 'react'
import Slider from './components/slider'
import { ICard, ICards } from './lib/decks'
import {
	DarkblueScrollTheme, DarkgreyScrollTheme, LightgreyScrollTheme
} from './lib/scrollbar-style'

import IconAdd from './assets/icons/add.png'
import IconSettings from './assets/icons/settings.png'


type ITheme = 'darkblue' | 'darkgrey' | 'lightgrey'
interface Props {}

const App: FC<Props> = (): ReactElement => {
    const emptyCard: ICard = {pinned: [], unpinned: []},
        [theme, setTheme] = useState<ITheme>('darkblue'),
        [cards, setCards] = useState<ICards>([emptyCard])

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
        cards.push(emptyCard)
        setCards(Array.from(cards))
    }

    const onCardUpdate = (index: number, card: ICard) => {
        cards[index] = card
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
            <Slider cards={cards} onUpdate={onCardUpdate} />
        </div>
	)
}

export default App