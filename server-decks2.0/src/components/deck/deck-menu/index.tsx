import React, { FC, ReactElement } from 'react';
import { Dropdown } from 'react-bootstrap';
import DropdownItem from './item';
import IconFolder from '../../../assets/icons/folder.png';
import IconFile from '../../../assets/icons/file.png';
import { CardType } from '../../../workspace/card-type';
import { IMenu } from '../../../providers/menu-provider';

interface IProps {
  menu: IMenu;
  onOpen?: (open: boolean) => void;
  onMenuClick: (type: CardType) => void;
}

const DeckMenu: FC<IProps> = ({ menu, onOpen, onMenuClick }): ReactElement => {
  const { icon, title, items } = menu;

  const onMenuOpen = (open: boolean) => {
    if (!title && onOpen) onOpen(open);
  };

  return (
    <Dropdown className="dropdown" drop="end" onToggle={onMenuOpen}>
      <Dropdown.Toggle
        as={DropdownItem}
        icon={icon || IconFolder}
        title={title}
        className={title ? 'dropdown-item' : 'main-toggle'}
      />
      <Dropdown.Menu>
        {items?.map((item, index) => (
          <React.Fragment key={index}>
            {item.items ? (
              <Dropdown.Item as={DeckMenu} menu={item} onMenuClick={onMenuClick} />
            ) : (
              <Dropdown.Item
                as={DropdownItem}
                icon={IconFile}
                title={item.title}
                onClick={() => onMenuClick(item.type as CardType)}
              />
            )}
          </React.Fragment>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default DeckMenu;
