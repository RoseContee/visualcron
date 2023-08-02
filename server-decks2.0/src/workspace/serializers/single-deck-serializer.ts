import store, { dispatch } from '../../store';
import { LayoutMode, IDeck, setLayoutMode, setDecks, addDeck } from '../../store/workspace-reducer';
import { getDeck } from '../workspace-creator';
import { WorkspaceManager } from '../workspace-manager';
import { ISerializer, IWorkspace, IWorkspaceDeck } from './iserializer';

interface IDeckLayout {
  width: number;
  height: number;
}

export class SingleDeckSerializer implements ISerializer {
  private readonly layoutMode = LayoutMode.SingleDeck;

  public importWorkspace(workspace: IWorkspace) {
    dispatch(setLayoutMode(this.layoutMode));
    dispatch(setDecks(this.createDecks(workspace.decks)));
  }

  public exportWorkspace(): IWorkspace {
    return {
      deckLayout: this.layoutMode,
      decks: this.getSerializedDecks(),
    };
  }

  public addDeck({ deck }: { deck: IWorkspaceDeck }) {
    const newDeck = this.createDeck(deck);
    if (!newDeck.id) return;
    dispatch(addDeck(newDeck));
  }

  private createDecks(decks: IWorkspaceDeck[]): IDeck[] {
    try {
      const newDeck = this.createDeck(decks[0]);
      if (!newDeck.id) return [];
      return [newDeck];
    } catch {
      console.log(`Cannot createDecks from ${decks} in SingleDeckSerializer.`);
      return [];
    }
  }

  private createDeck(deck: IWorkspaceDeck): IDeck {
    try {
      const layout = deck.layout as IDeckLayout;
      const newDeck = getDeck(deck.server);
      newDeck.id = deck.deckId;
      newDeck.size = { w: layout.width, h: layout.height };
      newDeck.pinnedCards = WorkspaceManager.createCards(deck.cards, true);
      newDeck.unpinnedCards = WorkspaceManager.createCards(deck.cards, false);
      return newDeck;
    } catch {
      console.log(`Cannot createDeck from ${deck} in SingleDeckSerializer.`);
      return {} as IDeck;
    }
  }

  private getSerializedDecks(): IWorkspaceDeck[] {
    try {
      return store
        .getState()
        .workspace.decks.filter((deck, index) => !index)
        .map((deck) => ({
          deckId: deck.id,
          server: deck.server,
          layout: {
            width: deck.size.w,
            height: deck.size.h,
          } as IDeckLayout,
          cards: [
            ...WorkspaceManager.getSerializedCards(deck.pinnedCards, true),
            ...WorkspaceManager.getSerializedCards(deck.unpinnedCards, false),
          ],
        }));
    } catch {
      console.log(`Cannot getSerializedDecks in SingleDeckSerializer.`);
      return [];
    }
  }
}
