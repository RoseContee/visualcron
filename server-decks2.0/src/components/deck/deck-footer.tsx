import React, { FC, ReactElement } from 'react';
import DeckMenu from './deck-menu';
import arrangeIcons from '../../assets/icons/arrange';
import { useAppDispatch, useAppSelector } from '../../store';
import { getZoom } from '../../store/settings-reducer';
import { addCard } from '../../store/workspace-reducer';
import { IDeck } from '../../store/workspace-reducer';
import { getCard } from '../../workspace/workspace-creator';
import { CardType } from '../../workspace/card-type';
import { MenuProvider } from '../../providers/menu-provider';
import { ArrangeType } from '../../providers/layout-provider';

interface IProps {
  className?: string;
  deck: IDeck;
  arrange: ArrangeType;
  onArrangeUpdate: (arrange: ArrangeType) => void;
  onMenuOpen: (open: boolean) => void;
}

const DeckFooter: FC<IProps> = ({ className, deck, arrange, onArrangeUpdate, onMenuOpen }): ReactElement => {
  const dispatch = useAppDispatch();
  const zoom = useAppSelector(getZoom);

  const onArrangeClick = (arrange: ArrangeType) => {
    onArrangeUpdate(arrange);
  };

  const onMenuClick = (type: CardType) => {
    dispatch(addCard({ deckId: deck.id, newCard: getCard(type) }));
  };

  return (
    <div className={className} style={{ visibility: zoom < 35 ? 'hidden' : 'visible' }}>
      <div className="deck-footer-left"></div>
      <div className="deck-footer-middle">
        <div className="deck-arrange-buttons-container">
          <div className="form-button deck-arrange-main-button">
            <img src={arrangeIcons.get(`${arrange}Active`)} alt="Arrange" className="icon" />
          </div>
          <div className="deck-arrange-buttons-group">
            <div className="form-button" onClick={() => onArrangeClick(ArrangeType.fixedWidth)}>
              <img
                src={arrangeIcons.get(ArrangeType.fixedWidth + (arrange === ArrangeType.fixedWidth ? 'Active' : ''))}
                alt="Fixed width"
                className="icon"
              />
            </div>
            <div className="form-button mx-1" onClick={() => onArrangeClick(ArrangeType.autoWidth)}>
              <img
                src={arrangeIcons.get(ArrangeType.autoWidth + (arrange === ArrangeType.autoWidth ? 'Active' : ''))}
                alt="Auto width"
                className="icon"
              />
            </div>
            <div className="form-button" onClick={() => onArrangeClick(ArrangeType.freeResize)}>
              <img
                src={arrangeIcons.get(ArrangeType.freeResize + (arrange === ArrangeType.fixedWidth ? 'Active' : ''))}
                alt="Free resize"
                className="icon"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="deck-footer-right">
        <DeckMenu menu={MenuProvider.GetMenu()} onOpen={onMenuOpen} onMenuClick={onMenuClick} />
      </div>
    </div>
  );
};

export default DeckFooter;
