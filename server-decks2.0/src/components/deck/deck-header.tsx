import React, { FC, ReactElement } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '../../store';
import { IDeck, getLayoutMode, deleteDeck, deleteConnectionByDeckId, LayoutMode } from '../../store/workspace-reducer';

interface IProps {
  className?: string;
  deck: IDeck;
}

const DeckHeader: FC<IProps> = ({ className, deck }): ReactElement => {
  const dispatch = useAppDispatch();
  const layoutMode = useAppSelector(getLayoutMode);
  const server = deck.server;

  return (
    <div className={className}>
      <span className="deck-title">{`${server.name} ${server.version}`}</span>
      <div className="deck-tools">
        {layoutMode !== LayoutMode.SingleDeck ? (
          <span
            className="dialog-button close"
            onClick={() => {
              dispatch(deleteDeck(deck.id));
              dispatch(deleteConnectionByDeckId(deck.id));
            }}
          >
            <FontAwesomeIcon icon={faXmark} />
          </span>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default DeckHeader;
