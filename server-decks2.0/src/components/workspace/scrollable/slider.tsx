import React, { FC, ReactElement, ReactNode, useEffect, useState } from 'react';

interface IProps {
  children: ReactNode[];
  slideWidth: number;
  marginRight: number;
}

const Slider: FC<IProps> = ({ children, slideWidth, marginRight }): ReactElement => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (active >= children.length) setActive((children.length || 1) - 1);
  }, [children]);

  return (
    <div className="slider">
      <button
        className={'control-arrow control-prev' + (active <= 0 ? ' control-disabled' : '')}
        onClick={() => active > 0 && setActive(active - 1)}
      />
      <div className="slider-wraper">
        <ul className="slides" style={{ left: -active * (slideWidth + marginRight) }}>
          {children.map((child, index) => {
            return (
              <li key={index} className="slide">
                {child}
              </li>
            );
          })}
        </ul>
      </div>
      <button
        className={'control-arrow control-next' + (active >= children.length - 1 ? ' control-disabled' : '')}
        onClick={() => active < children.length - 1 && setActive(active + 1)}
      />
    </div>
  );
};
export default Slider;
