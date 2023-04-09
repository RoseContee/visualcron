import React, { forwardRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'


interface IDropdownItemProps {
    icon?: string,
    title: string,
    className?: string,
    onClick?: Function
}

const DropdownItem = forwardRef((
    { icon, title, className, onClick }: IDropdownItemProps,
    ref: React.ForwardedRef<HTMLParagraphElement>
) => {
    return (
        <p className={`${className || ''}`}
            ref={ref}
            onClick={e => {
                if (onClick) {
                    e.preventDefault()
                    onClick(e)
                }
            }}
        >
            {
                title ?
                <>
                    <img src={icon} alt={title} className="me-3" />
                    { title }
                </>
                :
                <FontAwesomeIcon icon={faPlus} className="fs-16" />
            }
        </p>
    )
})
export default DropdownItem