import React, { FC, ReactElement, useState } from 'react';
import Slider from 'rc-slider';
import arrangeIcons from '../../../assets/icons/arrange';
import { useAppDispatch, useAppSelector } from '../../../store';
import { getZoom, setZoom } from '../../../store/settings-reducer';
import { ArrangeType } from '../../../providers/layout-provider';

interface IProps {
  className?: string;
}

const WorkspaceFooter: FC<IProps> = ({ className }): ReactElement => {
  const dispatch = useAppDispatch();
  const zoom = useAppSelector(getZoom);
  const [arrange, setArrange] = useState(ArrangeType.autoWidth);

  const onArrangeClick = (arrange: ArrangeType) => {
    setArrange(arrange);
  };

  const onZoomChange = (value: number) => {
    dispatch(setZoom(value));
  };

  return (
    <div className={className}>
      <div className="workspace-footer-left"></div>
      <div className="workspace-footer-middle">
        <div className="form-button">
          <img
            src={arrangeIcons.get(ArrangeType.fixedWidth + (arrange === ArrangeType.fixedWidth ? 'Active' : ''))}
            alt="Fixed width"
            className="icon"
            onClick={() => onArrangeClick(ArrangeType.fixedWidth)}
          />
        </div>
        <div className="form-button mx-1">
          <img
            src={arrangeIcons.get(ArrangeType.autoWidth + (arrange === ArrangeType.autoWidth ? 'Active' : ''))}
            alt="Auto width"
            className="icon"
            onClick={() => onArrangeClick(ArrangeType.autoWidth)}
          />
        </div>
        <div className="form-button">
          <img
            src={arrangeIcons.get(ArrangeType.freeResize + (arrange === ArrangeType.fixedWidth ? 'Active' : ''))}
            alt="Free resize"
            className="icon"
            onClick={() => onArrangeClick(ArrangeType.freeResize)}
          />
        </div>
      </div>
      <div className="workspace-footer-right">
        <div className="input-group zoom-slider">
          <div className="input-group-text w-80 me-2">
            <Slider
              min={10}
              max={200}
              step={1}
              marks={{ 100: ' ' }}
              value={zoom}
              onChange={(value) => onZoomChange(value as number)}
            />
          </div>
          <div className="form-control text-center p-0">{zoom}%</div>
        </div>
        <div className="form-button px-1 ms-1" onClick={() => onZoomChange(100)}>
          Fit to screen
        </div>
      </div>
    </div>
  );
};

export default WorkspaceFooter;
