import React, { FC } from "react"
import { Draggable } from "react-beautiful-dnd"
import Dialog from '../../dialog'
import { Card } from "../../../lib/cards"


interface Props {
    index: number
    draggableId: string
    pinned: boolean
    card: Card
    onTogglePin?: Function
    onClose?: Function
}

const CustomDraggable: FC<Props> = (
    { index, draggableId, pinned, card, onTogglePin, onClose }: Props
) => {
    return (
        <Draggable index={index} draggableId={draggableId}>
            {
                (provided, snapshot) => {
                    return <div ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="draggable"
                        style={{
                            ...provided.draggableProps.style,
                            ...(snapshot.isDragging ? {position: 'absolute', left: 0, top: 'auto'} : {})
                        }}
                    >
                        <Dialog pinned={pinned}
                            card={card}
                            onTogglePin={onTogglePin}
                            onClose={onClose}
                        />
                    </div>
                }
            }
        </Draggable>
    )
}

export default CustomDraggable