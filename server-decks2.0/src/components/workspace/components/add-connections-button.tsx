import React, { FC, ReactElement } from 'react';
import Button from './button';
import IconAdd from '../../../assets/icons/add.png';
import { useAppDispatch, useAppSelector } from '../../../store';
import { ConnectionType, addConnection, getDecks } from '../../../store/workspace-reducer';
import { getConnection } from '../../../workspace/workspace-creator';

interface IProps {
  className?: string;
}

const AddConnectionsButton: FC<IProps> = ({ className }): ReactElement => {
  const dispatch = useAppDispatch();
  const decks = useAppSelector(getDecks);

  const onClick = () => {
    for (let i = 0; i < decks.length; i++) {
      const startDeck = Math.floor(Math.random() * decks.length);
      const endDeck = Math.floor(Math.random() * decks.length);
      if (startDeck === endDeck) continue;
      const connection = getConnection(ConnectionType.Solid);
      connection.start = decks[startDeck].id;
      connection.end = decks[endDeck].id;
      dispatch(addConnection(connection));
    }
  };

  return <Button className={className} icon={IconAdd} text="Add Connections" onClick={onClick} />;
};

export default AddConnectionsButton;
