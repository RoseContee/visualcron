import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'

export default function App({ className, value, options, onChange }) {
    const [selectedIndex, setSelectedIndex] = useState(-1),
        [text, setText] = useState(''),
        [active, setActive] = useState(false),
        [hover, setHover] = useState(-1)

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideSelect)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideSelect)
        }
    }, [])

    useEffect(() => {
        setSelectedIndex(options.findIndex(el => (el.value !== undefined ? el.value : el) === value))
    }, [value, options])

    useEffect(() => {
        const option = options[selectedIndex]
        setText((option || {}).text !== undefined ? option.text : option)
        // eslint-disable-next-line
    }, [selectedIndex])

    const onClickOutsideSelect = e => {
        let node = e.target, exit = true
        do {
            if (node.nodeName === 'BODY') break
            if (node.classList.contains('custom-select')) {
                exit = false
                break
            }
            node = node.parentNode
        } while (node)
        if (exit) setActive(false)
    }

    const toggleOptions = () => {
        setActive(!active)
        setHover(selectedIndex)
    }

    const onClickValue = index => {
        const option = options[index]
        onChange((option || {}).value !== undefined ? option.value : option)
        setSelectedIndex(index)
        setActive(false)
    }

    return (
        <div className={`custom-select ${active ? 'active' : ''} ${className || ''}`}>
            <div className="selected-text input-group"
                onClick={toggleOptions}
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
                                    { option.text !== undefined ? option.text : option }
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