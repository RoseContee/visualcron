import React, { FC, ReactElement } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGear } from '@fortawesome/free-solid-svg-icons';

const NoJobSelected: FC = (): ReactElement => {
  return (
    <p className="text-center py-3 m-0">
      Please select job in settings <FontAwesomeIcon icon={faGear} />
    </p>
  );
};

export default NoJobSelected;
