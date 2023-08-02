import React, { CSSProperties, FC, ReactElement, useState } from 'react';
import DeckHeader from './deck-header';
import DeckBody from './deck-body';
import DeckFooter from './deck-footer';
import { IDeck } from '../../store/workspace-reducer';
import { ArrangeType } from '../../providers/layout-provider';

const arrangeClassName = new Map<ArrangeType, string>([
  [ArrangeType.fixedWidth, 'fixed-width'],
  [ArrangeType.autoWidth, 'auto-width'],
  [ArrangeType.freeResize, 'free-resize'],
]);

interface IProps {
  style?: CSSProperties;
  className?: string;
  width: number;
  height: number;
  deck: IDeck;
}

const Deck: FC<IProps> = ({ style, className, width, height, deck }): ReactElement => {
  const [arrange, setArrange] = useState(ArrangeType.autoWidth);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      id={deck.id}
      className={`deck ${menuOpen ? 'dropdown-show' : ''} ${className || ''}`}
      style={{ width: width, height: height, ...style }}
    >
      <DeckHeader className="deck-header" deck={deck} />
      <DeckBody className={`deck-body ${arrangeClassName.get(arrange) ?? ''}`} deck={deck} arrange={arrange} />
      <DeckFooter
        className="deck-footer"
        deck={deck}
        arrange={arrange}
        onArrangeUpdate={(arrange) => setArrange(arrange)}
        onMenuOpen={(open) => setMenuOpen(open)}
      />
    </div>
  );
};

export default Deck;
