import React, { FC, ReactElement, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import ResizeHandler from '../resize-handler';
import PropertyGroup from './property-group';
import SidePanel from '../side-panel';
import IconCategorized from '../../assets/icons/categorized.png';
import IconAlphabetical from '../../assets/icons/alphabetical.png';
import IconClear from '../../assets/icons/clear.png';
import IconRight from '../../assets/icons/side-panel/right.png';
import IconLeft from '../../assets/icons/side-panel/left.png';
import { useAppSelector } from '../../store';
import { getSelectedNodeId, getNodeById } from '../../store/workflowReducer';
import { PropertiesProvider, IProperty } from '../../providers/properties-provider';

const PropertiesBox: FC = (): ReactElement => {
  const selectedNodeId = useAppSelector(getSelectedNodeId),
    selectedNode = useSelector((state) => getNodeById(state, selectedNodeId));
  const [width, _setWidth] = useState(245),
    widthRef = useRef(width),
    setWidth = (width: number) => {
      widthRef.current = width;
      _setWidth(width);
    },
    [open, setOpen] = useState(true),
    [sortByCategorized, setSortByCategorized] = useState(true),
    [searchText, setSearchText] = useState('');
  const properties = PropertiesProvider.GetProperties(selectedNode?.type),
    allGroups = sortByCategorized
      ? [...new Set(properties.map((item) => item.groupName))].sort((item1, item2) => item1.localeCompare(item2))
      : [''],
    groupProperties = new Map<string, IProperty[]>();

  allGroups.forEach((title) =>
    groupProperties.set(
      title,
      properties
        .filter(
          (item) =>
            (!title || item.groupName === title) &&
            item.title.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
        )
        .sort((item1, item2) => item1.name.localeCompare(item2.name))
    )
  );

  const onResize = (step: number) => {
    let width = widthRef.current + step;
    if (width < 150) width = 150;
    setWidth(width);
  };

  return (
    <>
      {open && (
        <div className="properties-box">
          <ResizeHandler direction="rtl" onResize={onResize} />
          <div style={{ width: width }}>
            <div className="properties-area">
              <p className="mb-1">Sequence</p>
              <div className="input-group">
                <div
                  className={'input-group-text form-button' + (sortByCategorized ? ' active' : '')}
                  title="Categorized"
                  onClick={() => setSortByCategorized(true)}
                >
                  <img src={IconCategorized} className="icon" alt="" />
                </div>
                <div
                  className={'input-group-text form-button ms-0' + (!sortByCategorized ? ' active' : '')}
                  title="Alphabetical"
                  onClick={() => setSortByCategorized(false)}
                >
                  <img src={IconAlphabetical} className="icon" alt="" />
                </div>
                <div className="input-group-text border-end ms-1 me-2"></div>
                <div className="input-group-text me-1">Search:</div>
                <input
                  type="text"
                  className="form-control"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <div className="input-group-text form-button px-1 ms-0" onClick={() => setSearchText('')}>
                  <img src={IconClear} className="icon" alt="Clear filter" />
                </div>
              </div>
              <hr className="my-1" />
              <ul>
                {allGroups.map((title, index) => (
                  <PropertyGroup
                    key={index}
                    node={selectedNode}
                    title={title}
                    properties={groupProperties.get(title) ?? []}
                  />
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
      <SidePanel
        className="right-panel"
        icon={open ? IconRight : IconLeft}
        title="Properties"
        onClick={() => setOpen(!open)}
      />
    </>
  );
};

export default PropertiesBox;
