import React, { FC, ReactElement, useState } from 'react';
import Action from './action';
import { IActionMenu } from '../../providers/actions-box-provider';

interface IProps {
  actions: IActionMenu;
}

const ActionGroup: FC<IProps> = ({ actions }): ReactElement => {
  const [open, setOpen] = useState(true);

  return (
    <li className={`action-group ${open ? 'open' : ''}`}>
      <p className="action-group-title" onClick={() => setOpen(!open)}>
        {actions.title}
      </p>
      <ul className="action-list">
        {actions.items.map((item, index) => (
          <Action key={index} menu={item} />
        ))}
      </ul>
    </li>
  );
};

export default ActionGroup;
