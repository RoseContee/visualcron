import React, { FC, ReactElement } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { getPlayback } from '../../store/settingsReducer';
import { DRAG_DATA, DragData, setDragSource } from '../../store/actionReducer';
import { IMenu } from '../../providers/actions-box-provider';

interface IProps {
  menu: IMenu;
}

const Action: FC<IProps> = ({ menu }): ReactElement => {
  const dispatch = useAppDispatch();
  const playback = useAppSelector(getPlayback);

  const onDragStart = (e: React.DragEvent<HTMLParagraphElement>) => {
    e.stopPropagation();
    e.dataTransfer.setData(DRAG_DATA, DragData.ActionsBox);
    e.dataTransfer.effectAllowed = 'copy';
    dispatch(setDragSource(menu.type));
  };

  const onDragEnd = (e: React.DragEvent<HTMLParagraphElement>) => {
    e.stopPropagation();
    e.dataTransfer.clearData(DRAG_DATA);
    e.dataTransfer.effectAllowed = 'none';
    e.dataTransfer.dropEffect = 'none';
    dispatch(setDragSource(''));
  };

  return (
    <li>
      <p
        className="action-item"
        title={menu.tooltip}
        draggable={!playback}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        <img src={menu.icon} className="icon" alt={menu.title} />
        {menu.title}
      </p>
    </li>
  );
};

export default Action;
