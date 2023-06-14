import React, { FC, ReactElement, useEffect, useRef } from 'react'
import Item from './item'
import { useAppSelector } from '../../../store'
import { getCopyingAction, getSelectedParent } from '../../../store/action'
import { Action, ActionService } from '../../../services'

import IconCollapse from '../../../assets/icons/context-menu/collapse.png'
import IconExpand from '../../../assets/icons/context-menu/expand.png'
import IconCut from '../../../assets/icons/context-menu/cut.png'
import IconCopy from '../../../assets/icons/context-menu/copy.png'
import IconPaste from '../../../assets/icons/context-menu/paste.png'
import IconDelete from '../../../assets/icons/context-menu/delete.png'


interface Props {
    x: number
    y: number
    action: Action
    isRoot?: boolean
    onCollapse?: Function
    onClose?: Function
    onDelete?: Function
}

const ContextMenu: FC<Props> = (
    {x, y, action, isRoot, onCollapse, onClose, onDelete}: Props
): ReactElement => {
    const thisRef = useRef<HTMLDivElement>(null),
        copyingAction = useAppSelector(getCopyingAction),
        selectedParent = useAppSelector(getSelectedParent)

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideMenu)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideMenu)
        }
        // eslint-disable-next-line
    }, [])

    const onClickOutsideMenu = (e: MouseEvent) => {
        if (!thisRef.current?.contains(e.target as Node) && onClose) {
            onClose()
        }
    }

    const onToggleCollapse = () => {
        onCollapse && onCollapse()
        onClose && onClose()
    }

    const onCutClick = () => {
        ActionService.copyAction(action)
        onDeleteClick()
    }

    const onCopyClick = () => {
        ActionService.copyAction(action)
        onClose && onClose()
    }

    const onPasteClick = () => {
        ActionService.pasteAction(true)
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
                !isRoot &&
                <>
                    <Item icon={IconCollapse}
                        text="Collapse"
                        disabled={!!action.collapsed}
                        onClick={onToggleCollapse}
                    />
                    <Item icon={IconExpand}
                        text="Expand"
                        disabled={!action.collapsed}
                        onClick={onToggleCollapse}
                    />
                    <div className="menu-divider" />
                </>
            }
            <Item icon={IconCut}
                text="Cut"
                disabled={!!isRoot}
                onClick={onCutClick}
            />
            <Item icon={IconCopy}
                text="Copy"
                onClick={onCopyClick}
            />
            <Item icon={IconPaste}
                text="Paste"
                disabled={!selectedParent || !copyingAction}
                onClick={onPasteClick}
            />
            <Item icon={IconDelete}
                text="Delete"
                disabled={!!isRoot}
                onClick={onDeleteClick}
            />
        </div>
    )
}

export default ContextMenu