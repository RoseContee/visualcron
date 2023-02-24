import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faSliders } from '@fortawesome/free-solid-svg-icons'
import { Carousel } from 'react-responsive-carousel'
import Card from './components/Card'

//import WidgetsData from './lib/data'

let selectedCard = 0

export default () => {
    //const [selectedItem, setSelectedItem] = useState(0)
    const [cards, SetCards] = useState([{
        pinned: [], unpinned: []
    }])

    const addCard = () => {
        cards.push({
            pinned: [], unpinned: []
        })
        SetCards(Array.from(cards))
    }

    return (
        <div className="container">
            <div className="row my-2">
                <div className="col-6">
                    <button className="btn btn-success btn-sm" onClick={addCard}>
                        <FontAwesomeIcon icon={faPlus} /> Add New
                    </button>
                </div>
                <div className="col-6 text-end">
                    <button className="btn btn-primary btn-sm">
                        <FontAwesomeIcon icon={faSliders} /> Setting
                    </button>
                </div>
            </div>

            <Carousel autoPlay={false} dynamicHeight={true} showThumbs={false}
                showIndicators={false} showStatus={false}
                //selectedItem={selectedItem}
                animationHandler={(props, state) => {
                    const position = selectedCard * (400 + 5)
                    return {
                        itemListStyle: {
                            left: `-${position}px`,
                            transitionDuration: '350ms',
                        }
                    }
                }}
                onChange={index => selectedCard = index}
                //onClickItem={index => setSelectedItem(index)}
            >
                {cards.map((card, index) => {
                    return (
                        <Card key={index}
                            cardIndex={index} card={card}
                            updateCard={card => cards[index] = card}
                        />
                    )
                })}
            </Carousel>
        </div>
    )
}