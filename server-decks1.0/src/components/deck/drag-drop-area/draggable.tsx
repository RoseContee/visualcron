import React, { FC } from "react"
import { Draggable } from "react-beautiful-dnd"
import Dialog from '../../dialog'
import { Card } from "../../../lib/cards"


interface Props {
    index: number
    draggableId: string
    pinned: boolean
    block: boolean
    margin?: number
    card: Card
    onTogglePin?: Function
    onClose?: Function
}

const CustomDraggable: FC<Props> = (
    { index, draggableId, pinned, block, margin, card, onTogglePin, onClose }: Props
) => {
    return (
        <Draggable index={index} draggableId={draggableId}>
            {
                (provided, snapshot) => {
                    let style: any = {}
                    if (snapshot.isDragging) {
                        //style = {position: 'absolute', left: 0, top: 'auto'}
                        style = {position: 'absolute', left: 'auto', top: 0}
                    } else if (block) {
                        style = {transform: `translate(0px, ${margin || 0}px)`}
                    }
                    return (
                        <div ref={provided.innerRef}
                            {...provided.draggableProps}
                            className="draggable"
                            style={{
                                ...provided.draggableProps.style,
                                ...style
                            }}
                        >
                            <Dialog pinned={pinned}
                                card={card}
                                dragHandleProps={provided.dragHandleProps}
                                onTogglePin={onTogglePin}
                                onClose={onClose}
                            />
                        </div>
                    )
                }
            }
        </Draggable>
    )
}

export default CustomDraggable