import Deck from './deck'

class App {
    zoom: number
    decks: Array<Deck>
    arrows: Array<{start: string, end: string}>
    settings: {
        width: number
        height: number
    }
    constructor() {
        this.zoom = 100
        this.decks = []
        this.arrows = []
        this.settings = {
            width: 400,
            height: 700
        }
    }
    UpdateZoom(zoom: number) {
        this.zoom = zoom
    }
    AddDeck(deck: Deck) {
        this.decks.push(deck)
        this.decks = Array.from(this.decks)
    }
    RemoveDeck(index: number) {
        const deck = this.decks[index]
        this.decks.splice(index, 1)
        this.decks = Array.from(this.decks)
        this.arrows = this.arrows.filter(el => {
            return el.start !== deck.guid && el.end !== deck.guid
        })
    }
    AddArrow(start: string, end: string) {
        this.arrows.push({start, end})
        this.arrows = Array.from(this.arrows)
    }
    UpdateSize(width: number, height: number) {
        this.settings.width = width
        this.settings.height = height
    }
}

export default App