import store, { dispatch } from '../store';
import { LayoutMode, ICard, addCard, deleteDeck, deleteCard } from '../store/workspace-reducer';
import { getCard } from './workspace-creator';
import { ISerializer, IWorkspace, IWorkspaceCard } from './serializers/iserializer';
import { SingleDeckSerializer } from './serializers/single-deck-serializer';
import { ScrollableSerializer } from './serializers/scrollable-serializer';
import { OverviewSerializer } from './serializers/overview-serializer';
import { CardsDataManager } from './cards-data-manager';

export class WorkspaceManager {
  private static serializers = new Map<LayoutMode, ISerializer>([
    [LayoutMode.SingleDeck, new SingleDeckSerializer()],
    [LayoutMode.Scrollable, new ScrollableSerializer()],
    [LayoutMode.Overview, new OverviewSerializer()],
  ]);

  public static importWorkspace(workspace: string) {
    const workspaceObj = JSON.parse(workspace) as IWorkspace;
    const serializer = this.serializers.get(workspaceObj.deckLayout);
    serializer?.importWorkspace(workspaceObj);
  }

  public static exportWorkspace(): string {
    const layoutMode = store.getState().workspace.layoutMode;
    const serializer = this.serializers.get(layoutMode as LayoutMode);
    return JSON.stringify(serializer?.exportWorkspace() ?? null);
  }

  public static addDeck(data: string) {
    const layoutMode = store.getState().workspace.layoutMode;
    const serializer = this.serializers.get(layoutMode as LayoutMode);
    serializer?.addDeck(JSON.parse(data));
  }

  public static removeDeck(deckId: string) {
    dispatch(deleteDeck(deckId));
  }

  public static addCard(data: string) {
    try {
      const cardObj = JSON.parse(data).card;
      const deckId = cardObj.deckId;
      const newCard = this.createCard(cardObj);
      if (!deckId || !newCard.id) return;
      dispatch(addCard({ deckId: deckId, newCard: newCard }));
    } catch {
      console.log(`Cannot addCard in WorkspaceManager.`);
    }
  }

  public static removeCard(cardId: string) {
    dispatch(deleteCard(cardId));
    CardsDataManager.removeCardData(cardId);
  }

  public static addConnection(data: string) {
    const serializer = new OverviewSerializer();
    serializer.addConnection(JSON.parse(data));
  }

  public static updateConnection(data: string) {
    const serializer = new OverviewSerializer();
    serializer.updateConnection(JSON.parse(data));
  }

  public static removeConnection(connectionId: string) {
    const serializer = new OverviewSerializer();
    serializer.removeConnection(connectionId);
  }

  public static createCards(cards: IWorkspaceCard[], pinned: boolean): ICard[] {
    try {
      return cards
        .filter((card) => card.layout.pinned === pinned)
        .map((card) => this.createCard(card))
        .filter((card) => card.id);
    } catch {
      console.log(`Cannot createCards in WorkspaceManager.`);
      return [];
    }
  }

  public static createCard(card: IWorkspaceCard): ICard {
    try {
      const newCard = getCard(card.cardType);
      newCard.id = card.cardId;
      newCard.size = { w: card.layout.width, h: card.layout.height };
      return newCard;
    } catch {
      console.log(`Cannot createCard in WorkspaceManager.`);
      return {} as ICard;
    }
  }

  public static getSerializedCards(cards: ICard[], pinned: boolean): IWorkspaceCard[] {
    return cards.map((card) => ({
      cardId: card.id,
      cardType: card.type,
      layout: {
        width: card.size.w,
        height: card.size.h,
        pinned: pinned,
      },
    }));
  }
}
