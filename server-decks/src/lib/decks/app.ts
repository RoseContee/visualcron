import Deck from './deck'

class App {
    width: number
    height: number
    zoom: number
    arrange: number
    decks: Array<Deck>
    arrows: Array<{start: string, end: string}>
    constructor() {
        this.width = 400
        this.height = 700
        this.zoom = 100
        this.arrange = 1
        this.decks = []
        this.arrows = []
    }
    UpdateSize(width: number, height: number) {
        this.width = width
        this.height = height
    }
    UpdateZoom(zoom: number) {
        this.zoom = zoom
    }
    UpdateArrange(arrange: number) {
        this.arrange = arrange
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
}

export default App