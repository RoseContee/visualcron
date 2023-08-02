import React, { FC, ReactElement } from 'react';
import { useAppSelector } from '../../../../store';
import { getCardDataById } from '../../../../store/cards-data-reducer';
import { ICard } from '../../../../store/workspace-reducer';

interface IData {
  roles: string[];
}

interface IProps {
  card: ICard;
}

const Roles: FC<IProps> = ({ card }): ReactElement => {
  const data = useAppSelector((state) => getCardDataById(state, card.id)) as IData;
  const roles = data?.roles ?? [];

  return (
    <div className="main-area">
      {roles.length ? (
        roles.map((role, index) => (
          <span key={index} className="roles">
            {role}
          </span>
        ))
      ) : (
        <p></p>
      )}
    </div>
  );
};

export default Roles;
