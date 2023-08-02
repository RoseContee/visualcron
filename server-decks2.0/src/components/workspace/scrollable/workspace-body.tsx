import React, { FC, ReactElement } from 'react';
import Slider from './slider';
import Deck from '../../deck';
import { useAppSelector } from '../../../store';
import { getDecks } from '../../../store/workspace-reducer';
import { getDefaultDeckSize } from '../../../store/settings-reducer';

interface IProps {
  className?: string;
}

const WorkspaceBody: FC<IProps> = ({ className }): ReactElement => {
  const deckSize = useAppSelector(getDefaultDeckSize);
  const decks = useAppSelector(getDecks);
  const marginRight = 5;

  return (
    <div className={className}>
      <div className="decks-container">
        <Slider slideWidth={deckSize.w} marginRight={marginRight}>
          {decks.map((deck) => (
            <Deck
              key={deck.id}
              style={{ marginRight: marginRight }}
              width={deckSize.w}
              height={deckSize.h}
              deck={deck}
            />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default WorkspaceBody;
