import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'


type SelectOption = {text: string, value: string} | string
interface Props {
    className?: string, autoFocus?: boolean,
    value?: string | null, options?: Array<SelectOption>,
    onChange?: Function, onBlur?: Function
}

const Select: FC<Props> = (
    { className, autoFocus, value, options, onChange, onBlur }: Props
): ReactElement => {
    const thisRef = useRef<HTMLDivElement>(null),
        [focus, setFocus] = useState(!!autoFocus),
        [selectedIndex, setSelectedIndex] = useState(-1),
        [text, setText] = useState(''),
        [active, setActive] = useState(false),
        [hover, setHover] = useState(-1),
        focusRef = useRef(focus),
        _setFocus = (focus: boolean) => {
            focusRef.current = focus
            setFocus(focus)
        },
        activeRef = useRef(active),
        _setActive = (active: boolean) => {
            activeRef.current = active
            setActive(active)
        }

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideSelect)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideSelect)
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        const index = options?.findIndex(el => {
            return (!el || typeof el === 'string' ? el : el.value) === value
        })
        setSelectedIndex(index !== undefined ? index : -1)
    }, [value, options])

    useEffect(() => {
        if (!focus && onBlur) {
            const option = !options ? '' : options[selectedIndex]
            onBlur(!option || typeof option === 'string' ? option : option.value)
        }
        // eslint-disable-next-line
    }, [focus])

    useEffect(() => {
        const option = !options ? '' : options[selectedIndex]
        setText(!option || typeof option === 'string' ? option : option.text)
        // eslint-disable-next-line
    }, [selectedIndex])

    const onClickOutsideSelect = (e: MouseEvent) => {
        if (!thisRef.current?.contains(e.target as Node)) {
            _setActive(false)
            if (focusRef.current) _setFocus(false)
        }
    }

    const onToggleOptions = () => {
        setActive(!active)
        setHover(selectedIndex)
    }

    const onClickValue = (index: number) => {
        if (onChange) {
            const option = !options ? '' : options[index]
            onChange(!option || typeof option === 'string' ? option : option.value)
        }
        setSelectedIndex(index)
        setActive(false)
    }

    return (
        <div className={`custom-select form-control border-0 p-0 ${active ? 'active' : ''} ${className || ''}`}
            ref={thisRef}
            onClick={() => setFocus(true)}
        >
            <div className="selected-text input-group"
                onContextMenu={() => setActive(false)}
                onClick={onToggleOptions}
            >
                <div className="form-control">{ text }</div>
                <div className="input-group-text">
                    <FontAwesomeIcon icon={faCaretDown} />
                </div>
            </div>
            <ul className="custom-select-options" style={{width: thisRef.current?.clientWidth}}>
                {
                    options && options.length ?
                        options.map((option, index) => {
                            return (
                                <li key={index} className={hover === index ? 'selected' : undefined}
                                    onMouseEnter={() => setHover(index)}
                                    onClick={() => onClickValue(index)}
                                >
                                    { (!option || typeof option === 'string' ? option : option.text) || '\u00A0' }
                                </li>
                            )
                        })
                    :
                    <li onClick={() => onClickValue(-1)}>&nbsp;</li>
                }
            </ul>
        </div>
    )
}

export default Select