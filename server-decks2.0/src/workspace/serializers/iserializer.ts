import { LayoutMode, IServer, ConnectionType } from '../../store/workspace-reducer';
import { CardType } from '../card-type';

export interface IWorkspaceCard {
  cardId: string;
  cardType: CardType;
  layout: {
    width: number;
    height: number;
    pinned: boolean;
  };
}

export interface IWorkspaceDeck {
  deckId: string;
  server: IServer;
  layout: unknown;
  cards: IWorkspaceCard[];
}

export interface IWorkspaceConnection {
  connectionId: string;
  type: ConnectionType;
  description: string;
  startDeckId: string;
  endDeckId: string;
}

export interface IWorkspace {
  deckLayout: LayoutMode;
  decks: IWorkspaceDeck[];
  connections?: IWorkspaceConnection[];
}

export interface ISerializer {
  importWorkspace(workspace: IWorkspace): void;
  exportWorkspace(): IWorkspace;
  addDeck(data: unknown): void;
}
