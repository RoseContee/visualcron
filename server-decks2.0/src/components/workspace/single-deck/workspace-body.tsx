import React, { FC, ReactElement } from 'react';
import Deck from '../../deck';
import { useAppSelector } from '../../../store';
import { getDefaultDeckSize } from '../../../store/settings-reducer';
import { getDecks } from '../../../store/workspace-reducer';

interface IProps {
  className?: string;
}

const WorkspaceBody: FC<IProps> = ({ className }): ReactElement => {
  const deckSize = useAppSelector(getDefaultDeckSize);
  const deck = useAppSelector(getDecks)[0];

  return (
    <div className={className}>
      <div className="decks-container">
        {deck ? <Deck key={deck.id} width={deckSize.w} height={deckSize.h} deck={deck} /> : <></>}
      </div>
    </div>
  );
};

export default WorkspaceBody;
