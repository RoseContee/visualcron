import React, { FC, ReactElement, useState } from 'react';
import { DraggableProvidedDragHandleProps } from 'react-beautiful-dnd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGear, faAnglesDown, faAnglesUp, faThumbTack, faXmark } from '@fortawesome/free-solid-svg-icons';
import DialogBody from './cards';
import { useAppDispatch } from '../../store';
import { ICard, deleteCard, toggleCardPin } from '../../store/workspace-reducer';
import { MenuProvider } from '../../providers/menu-provider';
import { SettingsCard } from '../../providers/layout-provider';

interface IProps {
  card: ICard;
  isPinned: boolean;
  dragHandleProps?: DraggableProvidedDragHandleProps | null;
}

const Dialog: FC<IProps> = ({ card, isPinned, dragHandleProps }): ReactElement => {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState(MenuProvider.GetCardTitle(card.type));
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`dialog ${collapsed ? 'collapsed' : ''}`}>
      <div className="dialog-header" {...dragHandleProps}>
        <p className="dialog-title">{title}</p>
        <div className="dialog-tools">
          {!collapsed && SettingsCard.includes(card.type) ? (
            <span
              className="dialog-button"
              data-bs-toggle="collapse"
              data-bs-target={`#card-setting-${card.id}`}
              aria-expanded="false"
            >
              <FontAwesomeIcon icon={faGear} className="close" />
              <FontAwesomeIcon icon={faGear} transform={{ rotate: 30 }} className="open" />
            </span>
          ) : (
            <></>
          )}
          {
            <span
              className="dialog-button"
              title={collapsed ? 'Expand' : 'Collapse'}
              onClick={() => setCollapsed(!collapsed)}
            >
              <FontAwesomeIcon icon={collapsed ? faAnglesDown : faAnglesUp} />
            </span>
          }
          <span
            className="dialog-button"
            onClick={() => {
              dispatch(toggleCardPin(card.id));
            }}
          >
            <FontAwesomeIcon icon={faThumbTack} transform={isPinned ? {} : { rotate: 45 }} />
          </span>
          <span
            className="dialog-button close"
            onClick={() => {
              dispatch(deleteCard(card.id));
            }}
          >
            <FontAwesomeIcon icon={faXmark} />
          </span>
        </div>
      </div>
      <div className="dialog-body">
        {collapsed ? (
          <p className="m-0 px-1">This is the collapsed view.</p>
        ) : (
          <DialogBody card={card} updateTitle={setTitle} />
        )}
      </div>
    </div>
  );
};

export default Dialog;
