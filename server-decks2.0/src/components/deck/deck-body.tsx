import React, { FC, ReactElement } from 'react';
import DragDropArea from './drag-drop-area';
import { IDeck } from '../../store/workspace-reducer';
import { ArrangeType } from '../../providers/layout-provider';

interface IProps {
  className?: string;
  deck: IDeck;
  arrange: ArrangeType;
}

const DeckBody: FC<IProps> = ({ className, deck, arrange }): ReactElement => {
  return (
    <div className={className}>
      <DragDropArea deck={deck} arrange={arrange} />
    </div>
  );
};

export default DeckBody;
