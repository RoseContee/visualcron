import store, { dispatch } from '../../store';
import {
  LayoutMode,
  IDeck,
  IConnection,
  setLayoutMode,
  setDecks,
  setConnections,
  addDeck,
  addConnection,
  updateConnection,
  deleteConnection,
} from '../../store/workspace-reducer';
import { getDeck } from '../workspace-creator';
import { WorkspaceManager } from '../workspace-manager';
import { ISerializer, IWorkspace, IWorkspaceDeck, IWorkspaceConnection } from './iserializer';

interface IDeckLayout {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class OverviewSerializer implements ISerializer {
  private readonly layoutMode = LayoutMode.Overview;

  public importWorkspace(workspace: IWorkspace) {
    dispatch(setLayoutMode(this.layoutMode));
    dispatch(setDecks(this.createDecks(workspace.decks)));
    dispatch(setConnections(this.createConnections(workspace.connections)));
  }

  public exportWorkspace(): IWorkspace {
    return {
      deckLayout: this.layoutMode,
      decks: this.getSerializedDecks(),
      connections: this.getSerializedConnections(),
    };
  }

  public addDeck({ deck }: { deck: IWorkspaceDeck }) {
    const newDeck = this.createDeck(deck);
    if (!newDeck.id) return;
    dispatch(addDeck(newDeck));
  }

  public addConnection({ connection }: { connection: IWorkspaceConnection }) {
    const newConnection = this.createConnection(connection);
    if (!newConnection.id) return;
    dispatch(addConnection(newConnection));
  }

  public updateConnection({ connection }: { connection: IWorkspaceConnection }) {
    const newConnection = this.createConnection(connection);
    if (!newConnection.id) return;
    dispatch(updateConnection({ connectionId: newConnection.id, connection: newConnection }));
  }

  public removeConnection(connectionId: string) {
    dispatch(deleteConnection(connectionId));
  }

  private createDecks(decks: IWorkspaceDeck[]): IDeck[] {
    try {
      return decks.map((deck) => this.createDeck(deck)).filter((deck) => deck.id);
    } catch {
      console.log(`Cannot createDecks from ${decks} in OverviewSerializer.`);
      return [];
    }
  }

  private createDeck(deck: IWorkspaceDeck): IDeck {
    try {
      const layout = deck.layout as IDeckLayout;
      const newDeck = getDeck(deck.server);
      newDeck.id = deck.deckId;
      newDeck.pos = { x: layout.x, y: layout.y };
      newDeck.size = { w: layout.width, h: layout.height };
      newDeck.pinnedCards = WorkspaceManager.createCards(deck.cards, true);
      newDeck.unpinnedCards = WorkspaceManager.createCards(deck.cards, false);
      return newDeck;
    } catch {
      console.log(`Cannot createDeck from ${deck} in OverviewSerializer.`);
      return {} as IDeck;
    }
  }

  private createConnections(connections?: IWorkspaceConnection[]): IConnection[] {
    try {
      if (!connections) return [];
      return connections.map((item) => this.createConnection(item)).filter((item) => item.id);
    } catch {
      console.log(`Cannot createConnections from ${connections} in OverviewSerializer.`);
      return [];
    }
  }

  private createConnection(connection: IWorkspaceConnection): IConnection {
    try {
      return {
        id: connection.connectionId,
        type: connection.type,
        description: connection.description,
        start: connection.startDeckId,
        end: connection.endDeckId,
      };
    } catch {
      console.log(`Cannot createConnection from ${connection} in OverviewSerializer.`);
      return {} as IConnection;
    }
  }

  private getSerializedDecks(): IWorkspaceDeck[] {
    try {
      return store.getState().workspace.decks.map((deck) => ({
        deckId: deck.id,
        server: deck.server,
        layout: {
          x: deck.pos.x,
          y: deck.pos.y,
          width: deck.size.w,
          height: deck.size.h,
        } as IDeckLayout,
        cards: [
          ...WorkspaceManager.getSerializedCards(deck.pinnedCards, true),
          ...WorkspaceManager.getSerializedCards(deck.unpinnedCards, false),
        ],
      }));
    } catch {
      console.log(`Cannot getSerializedDecks in OverviewSerializer.`);
      return [];
    }
  }

  private getSerializedConnections(): IWorkspaceConnection[] {
    return store.getState().workspace.connections.map((connection) => ({
      connectionId: connection.id,
      type: connection.type,
      description: connection.description,
      startDeckId: connection.start,
      endDeckId: connection.end,
    }));
  }
}
