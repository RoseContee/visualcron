import React, { FC, ReactElement } from 'react';
import Xarrow, { Xwrapper } from 'react-xarrows';
import DraggableDeck from '../../deck/draggable-deck';
import { useAppSelector } from '../../../store';
import { getDecks, getConnections } from '../../../store/workspace-reducer';

interface IProps {
  className?: string;
}

const WorkspaceBody: FC<IProps> = ({ className }): ReactElement => {
  const decks = useAppSelector(getDecks);
  const connections = useAppSelector(getConnections);

  return (
    <div className={className}>
      <div className="decks-container">
        <Xwrapper>
          {decks.map((deck) => (
            <DraggableDeck key={deck.id} deck={deck} />
          ))}
          {connections.map((connection) => (
            <Xarrow
              key={`${connection.start}-${connection.end}`}
              labels={connection.description}
              path={'grid'}
              start={connection.start}
              end={connection.end}
            />
          ))}
        </Xwrapper>
      </div>
    </div>
  );
};

export default WorkspaceBody;
