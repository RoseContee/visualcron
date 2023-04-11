import React, { FC, ReactElement, ReactNode, useEffect, useState } from 'react'


interface Props {
    children: Array<ReactNode>,
    slideWidth: number
}

const Slider: FC<Props> = (
    { children, slideWidth }: Props
): ReactElement => {
    const [active, setActive] = useState(0)

    useEffect(() => {
        if (active >= children.length) setActive((children.length || 1) - 1)
        // eslint-disable-next-line
    }, [children])

	return (
        <div className="slider">
            <button
                className={
                    'control-arrow control-prev' + (!active ? ' control-disabled' : '')
                }
                onClick={() => active && setActive(active - 1)}
            />
            <div className="slider-wraper">
                <ul className="slides" style={{left: -active * (slideWidth + 5)}}>
                    {
                        children &&
                        children.map((child, index) => {
                            return (
                                <li key={index} className="slide">
                                    { child }
                                </li>
                            )
                        })
                    }
                </ul>
            </div>
            <button
                className={
                    'control-arrow control-next' + (active === children.length - 1 ? ' control-disabled' : '')
                }
                onClick={() => active < children.length - 1 && setActive(active + 1)}
            />
        </div>
	)
}
export default Slider