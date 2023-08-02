import React, { FC, ReactElement, useRef, useState } from 'react';
import SidePanel from '../side-panel';
import ActionGroup from './action-group';
import ResizeHandler from '../resize-handler';
import IconLeft from '../../assets/icons/side-panel/left.png';
import IconRight from '../../assets/icons/side-panel/right.png';
import IconClear from '../../assets/icons/clear.png';
import { ActionsBoxProvider } from '../../providers/actions-box-provider';

const ActionsBox: FC = (): ReactElement => {
  const [open, setOpen] = useState(true),
    [keyword, setKeyword] = useState(''),
    [width, _setWidth] = useState(245),
    widthRef = useRef(width),
    setWidth = (width: number) => {
      widthRef.current = width;
      _setWidth(width);
    };

  const onResize = (step: number) => {
    let width = widthRef.current + step;
    if (width < 150) width = 150;
    setWidth(width);
  };

  return (
    <>
      <SidePanel
        className="left-panel"
        icon={open ? IconLeft : IconRight}
        title="Actions"
        onClick={() => setOpen(!open)}
      />
      {open && (
        <div className="actions-box">
          <div className="actions-box-area" style={{ width: width }}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
              <div className="input-group-text form-button px-1 ms-1" onClick={() => setKeyword('')}>
                <img src={IconClear} className="icon" alt="Clear filter" />
              </div>
            </div>
            <ul>
              {ActionsBoxProvider.GetMenu(keyword).map((item, index) => (
                <ActionGroup key={index} actions={item} />
              ))}
            </ul>
          </div>
          <ResizeHandler direction="ltr" onResize={onResize} />
        </div>
      )}
    </>
  );
};

export default ActionsBox;
