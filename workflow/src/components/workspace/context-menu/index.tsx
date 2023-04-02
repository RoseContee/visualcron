import React, { FC, ReactElement } from 'react'
import Item from './item'

import IconCollapse from '../../../assets/icons/context-menu/collapse.png'
import IconExpand from '../../../assets/icons/context-menu/expand.png'
import IconCut from '../../../assets/icons/context-menu/cut.png'
import IconCopy from '../../../assets/icons/context-menu/copy.png'
import IconPaste from '../../../assets/icons/context-menu/paste.png'
import IconDelete from '../../../assets/icons/context-menu/delete.png'

interface Props {
    x: number,
    y: number
}

const ContextMenu: FC<Props> = (
    {x, y}: Props
): ReactElement => {
    return (
        <div className="context-menu" style={{left: x, top: y}}>
            <Item icon={IconCollapse} text="Collapse" />
            <Item icon={IconExpand} text="Expand" />
            <div className="menu-divider" />
            <Item icon={IconCut} text="Cut" />
            <Item icon={IconCopy} text="Copy" />
            <Item icon={IconPaste} text="Paste" />
            <Item icon={IconDelete} text="Delete" />
        </div>
    )
}
export default ContextMenu