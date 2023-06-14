import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'


interface Props {
    direction: 'ltr' | 'rtl',
    onResize?: Function
}

const ResizeHandler: FC<Props> = (
    { direction, onResize }: Props
): ReactElement => {
    const [_resize, _setResize] = useState(false),
        resizeRef = useRef(_resize),
        setResize = (resize: boolean) => {
            resizeRef.current = resize
            _setResize(resize)
        },
        [_x, _setX] = useState(0),
        xRef = useRef(_x),
        setX = (x: number) => {
            xRef.current = x
            _setX(x)
        }

    useEffect(() => {
        document.addEventListener('mousemove', onMouseMove)
        document.addEventListener('mouseup', onMouseUp)
        return () => {
            document.removeEventListener('mousemove', onMouseMove)
            document.removeEventListener('mouseup', onMouseUp)
        }
        // eslint-disable-next-line
    }, [])

    const onMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (e.buttons === 1) {
            setResize(true)
            setX(e.screenX)
        }
    }

    const onMouseMove = (e: MouseEvent) => {
        if (resizeRef.current) {
            const step = e.screenX - xRef.current
            setX(e.screenX)
            onResize && onResize(step * (direction === 'ltr' ? 1 : -1))
        }
    }

    const onMouseUp = (e: MouseEvent) => {
        if (resizeRef.current) setResize(false)
    }

    return (
        <div className="resize-handler"
            onMouseDown={onMouseDown}
        />
    )
}

export default ResizeHandler