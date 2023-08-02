import React, { FC, ReactElement, useEffect, useState } from 'react';
import { useXarrow } from 'react-xarrows';
import Draggable, { DraggableData, DraggableEvent } from 'react-draggable';
import Deck from '.';
import { useAppDispatch, useAppSelector } from '../../store';
import { getZoom } from '../../store/settings-reducer';
import { IDeck, updateDeckPos } from '../../store/workspace-reducer';

interface IProps {
  deck: IDeck;
}

const DraggableDeck: FC<IProps> = ({ deck }): ReactElement => {
  const updateXarrow = useXarrow();
  const dispatch = useAppDispatch();
  const zoom = useAppSelector(getZoom);
  const { pos, size } = deck;
  const [x, setX] = useState((pos.x * zoom) / 100);
  const [y, setY] = useState((pos.y * zoom) / 100);
  const [width, setWidth] = useState((size.w * zoom) / 100);
  const [height, setHeight] = useState((size.h * zoom) / 100);

  useEffect(() => {
    setX((pos.x * zoom) / 100);
    setY((pos.y * zoom) / 100);
    setWidth((size.w * zoom) / 100);
    setHeight((size.h * zoom) / 100);
  }, [pos, size, zoom]);

  const onDeckDrag = (e: DraggableEvent, data: DraggableData) => {
    updateXarrow();
    const x = data.x;
    const y = data.y;
    dispatch(updateDeckPos({ deckId: deck.id, x: (x * 100) / zoom, y: (y * 100) / zoom }));
    setX(x);
    setY(y);
  };

  return (
    <Draggable
      handle=".deck-header"
      bounds={{ top: 0, left: 0 }}
      position={{ x: x, y: y }}
      onDrag={onDeckDrag}
      onStop={updateXarrow}
    >
      <div className="position-absolute">
        <Deck width={width} height={height} deck={deck} />
      </div>
    </Draggable>
  );
};

export default DraggableDeck;
