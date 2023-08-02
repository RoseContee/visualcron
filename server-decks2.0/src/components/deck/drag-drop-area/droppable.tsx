import React, { FC, ReactElement, useEffect, useState } from 'react';
import { Droppable, DroppableProps } from 'react-beautiful-dnd';

const StrictModeDroppable: FC<DroppableProps> = ({ children, ...props }): ReactElement => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const animation = requestAnimationFrame(() => setEnabled(true));
    return () => {
      cancelAnimationFrame(animation);
      setEnabled(false);
    };
  }, []);

  if (!enabled) return <></>;
  return <Droppable {...props}>{children}</Droppable>;
};

export default StrictModeDroppable;
