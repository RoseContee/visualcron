import React, { forwardRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

interface IProps {
  icon: string;
  title: string;
  className?: string;
  onClick: (e: React.MouseEvent) => void;
}

const DeckMenuItem = forwardRef(
  ({ icon, title, className, onClick }: IProps, ref: React.ForwardedRef<HTMLParagraphElement>) => {
    return (
      <p
        className={className}
        ref={ref}
        onClick={(e) => {
          e.preventDefault();
          onClick(e);
        }}
      >
        {title ? (
          <>
            <img src={icon} alt={title} className="me-3" />
            {title}
          </>
        ) : (
          <FontAwesomeIcon icon={faPlus} className="fs-16" />
        )}
      </p>
    );
  }
);
DeckMenuItem.displayName = 'Deck Menu Item';

export default DeckMenuItem;
