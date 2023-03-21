import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'

export default function App({
    className, autoFocus, value, options,
    onChange, onBlur
}) {
    const [focus, setFocus] = useState(!!autoFocus),
        [selectedIndex, setSelectedIndex] = useState(-1),
        [text, setText] = useState(''),
        [active, setActive] = useState(false),
        [hover, setHover] = useState(-1)

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideSelect)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideSelect)
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        setSelectedIndex(options.findIndex(el => (el.value !== undefined ? el.value : el) === value))
    }, [value, options])

    useEffect(() => {
        if (!focus && onBlur) {
            const option = options[selectedIndex]
            onBlur((option || {}).value !== undefined ? option.value : option)
        }
        // eslint-disable-next-line
    }, [focus])

    useEffect(() => {
        const option = options[selectedIndex]
        setText((option || {}).text !== undefined ? option.text : option)
        // eslint-disable-next-line
    }, [selectedIndex])

    const onClickOutsideSelect = e => {
        let node = e.target, inside
        while (!(inside = node.classList.contains('custom-select'))
            && node.nodeName !== 'BODY'
            && (node = node.parentNode)
        ) {}
        if (!inside) {
            setActive(false)
            if (focus) setFocus(false)
        }
    }

    const onToggleOptions = () => {
        setActive(!active)
        setHover(selectedIndex)
    }

    const onClickValue = index => {
        if (onChange) {
            const option = options[index]
            onChange((option || {}).value !== undefined ? option.value : option)
        }
        setSelectedIndex(index)
        setActive(false)
    }

    return (
        <div className={`custom-select ${active ? 'active' : ''} ${className || ''}`}
            onClick={() => setFocus(true)}
        >
            <div className="selected-text input-group"
                onClick={onToggleOptions}
            >
                <div className="form-control">{ text }</div>
                <div className="input-group-text">
                    <FontAwesomeIcon icon={faCaretDown} />
                </div>
            </div>
            <ul className="custom-select-options">
                {
                    options.length ?
                        options.map((option, index) => {
                            return (
                                <li key={index} className={hover === index ? 'selected' : null}
                                    onMouseEnter={() => setHover(index)}
                                    onClick={() => onClickValue(index)}
                                >
                                    { (option.text !== undefined ? option.text : option) || '\u00A0' }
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