import React, { FC, ReactElement, useEffect, useRef, useState } from 'react';

interface IProps {
  direction: 'ltr' | 'rtl';
  onResize?: (step: number) => void;
}

const ResizeHandler: FC<IProps> = ({ direction, onResize }): ReactElement => {
  const [isResizing, _setIsResizing] = useState(false),
    isResizingRef = useRef(isResizing),
    setIsResizing = (isResizing: boolean) => {
      isResizingRef.current = isResizing;
      _setIsResizing(isResizing);
    },
    [x, _setX] = useState(0),
    xRef = useRef(x),
    setX = (x: number) => {
      xRef.current = x;
      _setX(x);
    };

  useEffect(() => {
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
    // eslint-disable-next-line
  }, []);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (e.buttons === 1) {
      setIsResizing(true);
      setX(e.screenX);
    }
  };

  const onMouseMove = (e: MouseEvent) => {
    if (isResizingRef.current) {
      const step = e.screenX - xRef.current;
      setX(e.screenX);
      onResize && onResize(step * (direction === 'ltr' ? 1 : -1));
    }
  };

  const onMouseUp = () => {
    if (isResizingRef.current) setIsResizing(false);
  };

  return <div className="resize-handler" onMouseDown={onMouseDown} />;
};

export default ResizeHandler;
