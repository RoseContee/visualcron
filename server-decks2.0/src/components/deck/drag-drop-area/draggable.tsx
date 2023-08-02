import React, { FC, ReactElement } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import Dialog from '../../dialog';
import { ICard } from '../../../store/workspace-reducer';

interface IProps {
  index: number;
  draggableId: string;
  isPinned: boolean;
  isBlocked: boolean;
  margin?: number;
  card: ICard;
}

const CustomDraggable: FC<IProps> = ({ index, draggableId, isPinned, isBlocked, margin, card }): ReactElement => {
  return (
    <Draggable index={index} draggableId={draggableId}>
      {(provided, snapshot) => {
        let style: React.CSSProperties = {};
        if (snapshot.isDragging) {
          style = { position: 'absolute', left: 'auto', top: 'auto' };
        } else if (isBlocked) {
          style = { transform: `translate(0px, ${margin || 0}px)` };
        }
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className="draggable"
            style={{
              ...provided.draggableProps.style,
              ...style,
            }}
          >
            <Dialog card={card} isPinned={isPinned} dragHandleProps={provided.dragHandleProps} />
          </div>
        );
      }}
    </Draggable>
  );
};

export default CustomDraggable;
