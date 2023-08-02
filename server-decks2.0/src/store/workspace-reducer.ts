import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '.';
import { IPos, ISize } from './settings-reducer';
import { CardType } from '../workspace/card-type';

export const enum LayoutMode {
  SingleDeck = 'SingleDeck',
  Scrollable = 'Scrollable',
  Overview = 'Overview',
}

export interface ICard {
  id: string;
  type: CardType;
  size: ISize;
}

export interface IServer {
  name: string;
  version: string;
}

export interface IDeck {
  id: string;
  server: IServer;
  pos: IPos;
  size: ISize;
  pinnedCards: ICard[];
  unpinnedCards: ICard[];
}

export const enum ConnectionType {
  Solid = 'Solid',
  Slash = 'Slash',
}

export interface IConnection {
  id: string;
  type: ConnectionType;
  description: string;
  start: string;
  end: string;
}

interface IWorkspaceState {
  layoutMode: LayoutMode | null;
  decks: IDeck[];
  connections: IConnection[];
}

const initialState: IWorkspaceState = {
  layoutMode: null,
  decks: [],
  connections: [],
};

const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    setLayoutMode: (state, { payload: layoutMode }: PayloadAction<LayoutMode>) => {
      state.layoutMode = layoutMode;
    },
    setDecks: (state, { payload: decks }: PayloadAction<IDeck[]>) => {
      state.decks = decks;
    },
    addDeck: (state, { payload: newDeck }: PayloadAction<IDeck>) => {
      state.decks = [...state.decks, newDeck];
    },
    updateDeckPos: (state, { payload }: PayloadAction<{ deckId: string; x: number; y: number }>) => {
      const { deckId, x, y } = payload;
      state.decks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        deck.pos = { x: x, y: y };
        return deck;
      });
    },
    updateDeckSize: (state, { payload }: PayloadAction<{ deckId: string; w: number; h: number }>) => {
      const { deckId, w, h } = payload;
      state.decks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        deck.size = { w: w, h: h };
        return deck;
      });
    },
    addCard: (state, { payload }: PayloadAction<{ deckId: string; newCard: ICard }>) => {
      const { deckId, newCard } = payload;
      state.decks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        deck.unpinnedCards = [...deck.unpinnedCards, newCard];
        return deck;
      });
    },
    moveCard: (
      state,
      { payload }: PayloadAction<{ deckId: string; pinned: boolean; oldIndex: number; newIndex: number }>
    ) => {
      const { deckId, pinned, oldIndex, newIndex } = payload;
      state.decks = state.decks.map((deck) => {
        if (deck.id !== deckId) return deck;
        if (pinned) deck.pinnedCards = getCardsAfterMove(deck.pinnedCards, oldIndex, newIndex);
        else deck.unpinnedCards = getCardsAfterMove(deck.unpinnedCards, oldIndex, newIndex);
        return deck;
      });
    },
    toggleCardPin: (state, { payload: cardId }: PayloadAction<string>) => {
      state.decks = state.decks.map((deck) => {
        const card = getCard(deck.pinnedCards, cardId) || getCard(deck.unpinnedCards, cardId);
        if (!card) return deck;
        if (getCard(deck.pinnedCards, cardId)) {
          deck.pinnedCards = getCardsAfterRemove(deck.pinnedCards, cardId);
          deck.unpinnedCards = [...deck.unpinnedCards, card];
        } else {
          deck.pinnedCards = [...deck.pinnedCards, card];
          deck.unpinnedCards = getCardsAfterRemove(deck.unpinnedCards, cardId);
        }
        return deck;
      });
    },
    deleteCard: (state, { payload: cardId }: PayloadAction<string>) => {
      state.decks = state.decks.map((deck) => {
        deck.pinnedCards = deck.pinnedCards.filter((card) => card.id !== cardId);
        deck.unpinnedCards = deck.unpinnedCards.filter((card) => card.id !== cardId);
        return deck;
      });
    },
    deleteDeck: (state, { payload: deckId }: PayloadAction<string>) => {
      state.decks = state.decks.filter((deck) => deck.id !== deckId);
    },
    setConnections: (state, { payload: connections }: PayloadAction<IConnection[]>) => {
      state.connections = connections;
    },
    addConnection: (state, { payload: newConnection }: PayloadAction<IConnection>) => {
      state.connections = [...state.connections, newConnection];
    },
    updateConnection: (state, { payload }: PayloadAction<{ connectionId: string; connection: IConnection }>) => {
      const { connectionId, connection } = payload;
      state.connections = state.connections.map((item) => {
        if (item.id !== connectionId) return item;
        return {
          ...item,
          ...connection,
        };
      });
    },
    deleteConnection: (state, { payload: connectionId }: PayloadAction<string>) => {
      state.connections = state.connections.filter((connection) => connection.id !== connectionId);
    },
    deleteConnectionByDeckId: (state, { payload: deckId }: PayloadAction<string>) => {
      state.connections = state.connections.filter(
        (connection) => connection.start !== deckId && connection.end !== deckId
      );
    },
  },
});

const getCard = (cards: ICard[], cardId: string) => {
  return cards.find((card) => card.id === cardId);
};

const getCardsAfterMove = (cards: ICard[], oldIndex: number, newIndex: number): ICard[] => {
  const newCards = cards.filter((card, index) => index != oldIndex);
  newCards.splice(newIndex, 0, cards[oldIndex]);
  return newCards;
};

const getCardsAfterRemove = (cards: ICard[], cardId: string) => {
  return cards.filter((card) => card.id !== cardId);
};

export const {
  setLayoutMode,
  setDecks,
  addDeck,
  updateDeckPos,
  updateDeckSize,
  addCard,
  moveCard,
  toggleCardPin,
  deleteCard,
  deleteDeck,
  setConnections,
  addConnection,
  updateConnection,
  deleteConnection,
  deleteConnectionByDeckId,
} = workspaceSlice.actions;
export const getLayoutMode = (state: RootState) => state.workspace.layoutMode;
export const getDecks = (state: RootState) => state.workspace.decks;
export const getConnections = (state: RootState) => state.workspace.connections;

export default workspaceSlice.reducer;
