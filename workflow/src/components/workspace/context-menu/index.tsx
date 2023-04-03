import React, { FC, ReactElement, useEffect, useRef } from 'react'
import Item from './item'
import store, { setCopyControl, setCutControl, clearCutControl } from '../../../store'

import IconCollapse from '../../../assets/icons/context-menu/collapse.png'
import IconExpand from '../../../assets/icons/context-menu/expand.png'
import IconCut from '../../../assets/icons/context-menu/cut.png'
import IconCopy from '../../../assets/icons/context-menu/copy.png'
import IconPaste from '../../../assets/icons/context-menu/paste.png'
import IconDelete from '../../../assets/icons/context-menu/delete.png'

interface Props {
    x: number,
    y: number,
    control: number,
    root?: boolean,
    collapsed?: boolean,
    onClose?: Function,
    onDelete?: Function
}

const ContextMenu: FC<Props> = (
    {x, y, control, root, collapsed, onClose, onDelete}: Props
): ReactElement => {
    const thisRef = useRef<HTMLDivElement>(null),
        storeState = store.getState().control,
        copyingCtrl = storeState.copying || storeState.cutting

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideMenu)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideMenu)
        }
    })

    const onClickOutsideMenu = (e: MouseEvent) => {
        if (!thisRef.current?.contains(e.target as Node) && onClose) {
            onClose()
        }
    }

    const onCutClick = () => {
        setCutControl(control)
        onClose && onClose()
    }

    const onCopyClick = () => {
        setCopyControl(control)
        onClose && onClose()
    }

    const onPasteClick = () => {
        console.log(copyingCtrl)
        if (storeState.cutting) clearCutControl()
        onClose && onClose()
    }

    const onDeleteClick = () => {
        onDelete && onDelete()
        onClose && onClose()
    }

    return (
        <div className="context-menu"
            style={{left: x, top: y}}
            ref={thisRef}
            onContextMenu={e => e.preventDefault()}
        >
            {
                !root &&
                <>
                    <Item icon={IconCollapse}
                        text="Collapse"
                        disabled={!!collapsed}
                    />
                    <Item icon={IconExpand}
                        text="Expand"
                        disabled={!collapsed}
                    />
                    <div className="menu-divider" />
                </>
            }
            <Item icon={IconCut}
                text="Cut"
                disabled={!!root}
                onClick={onCutClick}
            />
            <Item icon={IconCopy}
                text="Copy"
                onClick={onCopyClick}
            />
            <Item icon={IconPaste}
                text="Paste"
                disabled={!copyingCtrl}
                onClick={onPasteClick}
            />
            <Item icon={IconDelete}
                text="Delete"
                disabled={!!root}
                onClick={onDeleteClick}
            />
        </div>
    )
}
export default ContextMenu