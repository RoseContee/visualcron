import { v4 as guid } from 'uuid';
import store from '../store';
import { IDeck, ICard, IServer, IConnection, ConnectionType } from '../store/workspace-reducer';
import { CardType } from './card-type';

export const getDeck = (server: IServer): IDeck => {
  const settings = store.getState().settings;

  return {
    id: guid(),
    server: server,
    pos: { ...settings.defaultDeckPos },
    size: { ...settings.defaultDeckSize },
    pinnedCards: new Array<ICard>(),
    unpinnedCards: new Array<ICard>(
      getCard(CardType.ServerNetworkInfo),
      getCard(CardType.VisualcronServerHealth),
      getCard(CardType.VisualcronRoles)
    ),
  };
};

export const getCard = (type: CardType): ICard => {
  return {
    id: guid(),
    type: type,
    size: { w: 0, h: 0 },
  };
};

export const getConnection = (type: ConnectionType): IConnection => {
  return {
    id: guid(),
    type: type,
    description: 'test connection',
    start: guid(),
    end: guid(),
  };
};
