import React, { FC, ReactElement, useRef, useState } from 'react';
import { DragDropContext, DragStart, DragUpdate, DropResult } from 'react-beautiful-dnd';
import Droppable from './droppable';
import Draggable from './draggable';
import { useAppDispatch } from '../../../store';
import { IDeck, moveCard } from '../../../store/workspace-reducer';
import { ArrangeType } from '../../../providers/layout-provider';

interface IProps {
  deck: IDeck;
  arrange: ArrangeType;
}

const DragDropArea: FC<IProps> = ({ deck, arrange }): ReactElement => {
  const dispatch = useAppDispatch();
  const thisRef = useRef<HTMLDivElement | null>(null);
  const setThisRef = (ref: HTMLDivElement | null) => {
    thisRef.current = ref;
  };
  const { pinnedCards, unpinnedCards } = deck;
  const [margin, setMargin] = useState<number | undefined>();
  const [blockDrag, setBlockDrag] = useState('');

  const onDragStart = (result: DragStart) => {
    const card = thisRef.current?.getElementsByClassName('draggable')[result.source.index];
    setMargin(card?.clientHeight);
  };

  const onDragUpdate = (result: DragUpdate) => {
    if (!result.destination) return;
    if (result.source.index < pinnedCards.length && result.destination.index >= pinnedCards.length) {
      setBlockDrag('down');
    } else if (result.source.index >= pinnedCards.length && result.destination.index < pinnedCards.length) {
      setBlockDrag('up');
    } else {
      setBlockDrag('');
    }
  };

  const onDragEnd = (result: DropResult) => {
    setBlockDrag('');
    if (!result.destination) return;
    const pinned = result.source.index < pinnedCards.length;
    dispatch(
      moveCard({
        deckId: deck.id,
        pinned: pinned,
        oldIndex: result.source.index - (pinned ? 0 : pinnedCards.length),
        newIndex: result.destination.index - (pinned ? 0 : pinnedCards.length),
      })
    );
  };

  return (
    <DragDropContext onDragStart={onDragStart} onDragUpdate={onDragUpdate} onDragEnd={onDragEnd}>
      <Droppable droppableId="decks" direction={arrange === ArrangeType.autoWidth ? 'vertical' : 'horizontal'}>
        {(provided) => (
          <div
            className="drag-drop-context"
            {...provided.droppableProps}
            ref={(ref) => {
              provided.innerRef(ref);
              setThisRef(ref);
            }}
          >
            {pinnedCards.map((card, index) => {
              return (
                <Draggable
                  key={card.id}
                  index={index}
                  draggableId={card.id}
                  isPinned={true}
                  isBlocked={blockDrag === 'up'}
                  card={card}
                />
              );
            })}
            {unpinnedCards.map((card, index) => {
              return (
                <Draggable
                  key={card.id}
                  index={pinnedCards.length + index}
                  draggableId={card.id}
                  isPinned={false}
                  isBlocked={blockDrag === 'down'}
                  margin={margin}
                  card={card}
                />
              );
            })}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DragDropArea;
