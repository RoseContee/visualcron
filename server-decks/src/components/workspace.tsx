import React, { FC, ReactElement, useEffect, useState } from 'react'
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
import store, { forceRendering } from '../store'

import IconAdd from '../assets/icons/add.png'
import IconSettings from '../assets/icons/settings.png'


const app = new App()

interface Props {}

const Workspace: FC<Props> = (): ReactElement => {
    const [rendering, setRendering] = useState(store.getState().settings.rendering),
        [zoom, setZoom] = useState(app.zoom),
        [arrange, setArrange] = useState(app.arrange),
        [decks, setDecks] = useState(app.decks),
        [arrows, setArrows] = useState(app.arrows)

    useEffect(() => {
        const unsubscribe = store.subscribe(() => {
            setRendering(store.getState().settings.rendering)
        })
        return () => {
            unsubscribe()
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        resetLayout()
        // eslint-disable-next-line
    }, [rendering])

    const resetLayout = () => {
        setZoom(app.zoom)
        setArrange(app.arrange)
        setDecks(app.decks)
        setArrows(app.arrows)
    }

    const onAddDeck = () => {
        const deck = newDeck()
        deck.AddCard(newCard('ServerNetworkInfo'))
        deck.AddCard(newCard('VisualcronServerHealth'))
        deck.AddCard(newCard('VisualcronRoles'))
        app.AddDeck(deck)
        forceRendering()
    }

    const onAddArrows = () => {
        app.AddRandomArrows()
        forceRendering()
    }

    const onDeckClose = (index: number) => {
        app.RemoveDeck(index)
        forceRendering()
    }

    const onArrangeClick = (arrange: number) => {
        app.UpdateArrange(arrange)
        forceRendering()
    }

    const onZoomChange = (value: number) => {
        app.UpdateZoom(value)
        forceRendering()
    }

    const onFitScreenClick = () => {
        app.UpdateZoom(100)
        forceRendering()
    }

	return (
        <div className="workspace">
            <div className="workspace-header">
                <div className="form-button p-1" onClick={onAddDeck}>
                    <img src={IconAdd} className="me-1" alt="Add" /> Add New
                </div>
                <div className="d-flex">
                    <div className="form-button p-1 me-1" onClick={onAddArrows}>
                        <img src={IconAdd} className="me-1" alt="Add" /> Add Arrows
                    </div>
                    <div className="form-button p-1" onClick={() => {}}>
                        <img src={IconSettings} className="me-1" alt="Settings" /> Settings
                    </div>
                </div>
            </div>
            <div className="workspace-body">
                <div className="decks-container">
                    <Xwrapper>
                        {
                            decks.map((deck, index) => {
                                return (
                                    <Deck key={index}
                                        id={deck.guid}
                                        app={app}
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