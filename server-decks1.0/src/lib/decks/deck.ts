import { Card } from '../cards'

class Deck {
    guid: string
    title: string
    x: number
    y: number
    width: number
    height: number
    arrange: number
    pinned: Array<Card>
    unpinned: Array<Card>
    constructor(guid: string) {
        this.guid = guid
        this.title = 'Server Decks'
        this.x = this.y = this.width = this.height = 0
        this.arrange = 1
        this.pinned = []
        this.unpinned = []
    }
    UpdateTitle(title: string) {
        this.title = title
    }
    UpdatePostion(x: number, y: number) {
        this.x = x
        this.y = y
    }
    UpdateArrange(arrange: number) {
        this.arrange = arrange
    }
    AddCard(card: Card, pin: boolean = false) {
        if (pin) {
            this.pinned.push(card)
            this.pinned = Array.from(this.pinned)
        } else {
            this.unpinned.push(card)
            this.unpinned = Array.from(this.unpinned)
        }
    }
    RemoveCard(index: number, pin: boolean) {
        if (pin) {
            const [card] = this.pinned.splice(index, 1)
            this.pinned = Array.from(this.pinned)
            return card
        } else {
            const [card] = this.unpinned.splice(index, 1)
            this.unpinned = Array.from(this.unpinned)
            return card
        }
    }
}

export default Deck