import React, { FC, ReactElement, useState } from 'react'
import Xarrow, { Xwrapper } from 'react-xarrows'
import Slider from 'rc-slider'
import Deck from './deck'
import { App } from '../lib/decks'
import {
    iconAutoWidth, iconAutoWidthActive,
    iconFixedWidth, iconFixedWidthActive,
    iconFreeResize, iconFreeResizeActive,
    newDeck, newCard
} from '../lib/utils'

import IconAdd from '../assets/icons/add.png'
import IconSettings from '../assets/icons/settings.png'


const app = new App()

interface Props {}

const Workspace: FC<Props> = (): ReactElement => {
    const [deckWidth, setDeckWidth] = useState(app.settings.width),
        [deckHeight, setDeckHeight] = useState(app.settings.height),
        [decks, setDecks] = useState(app.decks),
        [arrows, setArrows] = useState(app.arrows),
        [arrange, setArrange] = useState(1),
        [zoom, setZoom] = useState(app.zoom)

    const resetLayout = () => {
        setDeckWidth(app.settings.width)
        setDeckHeight(app.settings.height)
        setDecks(app.decks)
        setArrows(app.arrows)
    }

    const onAddDeck = () => {
        const deck = newDeck()
        deck.AddCard(newCard('ServerNetworkInfo'), false)
        deck.AddCard(newCard('VisualcronServerHealth'), false)
        deck.AddCard(newCard('VisualcronRoles'), false)
        app.AddDeck(deck)
        resetLayout()
    }

    const onDeckClose = (index: number) => {
        app.RemoveDeck(index)
        resetLayout()
    }

    const onArrangeClick = (arrange: number) => {
        setArrange(arrange)
    }

    const onZoomChange = (value: number) => {
        app.UpdateZoom(value)
        setZoom(value)
    }

    const onFitScreenClick = () => {
        app.UpdateZoom(100)
        setZoom(100)
    }

	return (
        <div className="workspace">
            <div className="workspace-header">
                <div className="form-button p-1" onClick={onAddDeck}>
                    <img src={IconAdd} className="me-1" alt="Add" /> Add New
                </div>
                <div className="form-button p-1">
                    <img src={IconSettings} className="me-1" alt="Settings" /> Settings
                </div>
            </div>
            <div className="workspace-body">
                <div className="decks-container">
                    <Xwrapper>
                        {
                            decks.map((deck, index) => {
                                return (
                                    <Deck key={index} id={deck.guid}
                                        width={deckWidth * zoom / 100}
                                        height={deckHeight * zoom / 100}
                                        zoom={zoom}
                                        deck={deck}
                                        onClose={() => onDeckClose(index)}
                                    />
                                )
                            })
                        }
                        {
                            arrows.map((arrow, index) => (
                                <Xarrow key={index}
                                    path={'grid'}
                                    start={arrow.start}
                                    end={arrow.end}
                                />
                            ))
                        }
                    </Xwrapper>
                </div>
            </div>
            <div className="workspace-footer">
                <div className="workspace-footer-left">
                </div>
                <div className="workspace-footer-middle">
                    <div className="form-button">
                        <img src={arrange === 0 ? iconAutoWidthActive : iconAutoWidth} alt="Auto width"
                            className="icon"
                            onClick={() => onArrangeClick(0)}
                        />
                    </div>
                    <div className="form-button mx-1">
                        <img src={arrange === 1 ? iconFixedWidthActive : iconFixedWidth} alt="Fixed width"
                            className="icon"
                            onClick={() => onArrangeClick(1)}
                        />
                    </div>
                    <div className="form-button">
                        <img src={arrange === 2 ? iconFreeResizeActive : iconFreeResize} alt="Free resize"
                            className="icon"
                            onClick={() => onArrangeClick(2)}
                        />
                    </div>
                </div>
                <div className="workspace-footer-right">
                    <div className="input-group slider">
                        <div className="input-group-text w-80 me-2">
                            <Slider min={10} max={200} step={1}
                                marks={{100: ' '}}
                                value={zoom}
                                onChange={value => onZoomChange(value as number)}
                            />
                        </div>
                        <div className="form-control text-center p-0">
                            { zoom }%
                        </div>
                    </div>
                    <div className="form-button px-1 ms-1"
                        onClick={onFitScreenClick}
                    >
                        Fit to screen
                    </div>
                </div>
            </div>
        </div>
	)
}

export default Workspace