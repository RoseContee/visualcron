import React, { FC, ReactElement } from 'react';
import { LayoutMode } from '../../store/workspace-reducer';
import SingleDeck from './single-deck';
import Scrollable from './scrollable';
import Overview from './overview';

interface IProps {
  layoutMode: LayoutMode;
}

export const GetComponent: FC<IProps> = ({ layoutMode }): ReactElement => {
  const newComponent = components.get(layoutMode);
  return newComponent ? newComponent() : <></>;
};

const components: Map<LayoutMode, () => ReactElement> = new Map([
  [LayoutMode.SingleDeck, () => <SingleDeck />],
  [LayoutMode.Scrollable, () => <Scrollable />],
  [LayoutMode.Overview, () => <Overview />],
]);
