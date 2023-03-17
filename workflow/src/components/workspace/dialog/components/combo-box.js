import React, { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'

let dataIndex, focus, comboValue
export default function App({ className, autoFocus, datalist, value, onChange }) {
    const inputRef = useRef(),
        [val, setVal] = useState(value || ''),
        [autoCompleted, setAutoCompleted] = useState(-1),
        [open, setOpen] = useState(false),
        [selectedData, setSelectedData] = useState(false),
        [hover, setHover] = useState(-1)

    useEffect(() => {
        dataIndex = -1
        document.addEventListener('mousedown', onClickOutsideComboBox)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideComboBox)
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        focus = !!autoFocus
    }, [autoFocus])

    useEffect(() => {
        comboValue = val
    }, [val])

    useEffect(() => {
        if (autoCompleted > -1) {
            inputRef.current.setSelectionRange(autoCompleted, -1)
        }
    }, [autoCompleted])

    useEffect(() => {
        if (selectedData) {
            inputRef.current.select()
            setSelectedData(false)
        }
    }, [selectedData])

    const onClickOutsideComboBox = e => {
        let node = e.target, exit = true
        do {
            if (node.nodeName === 'BODY') break
            if (node.classList.contains('combo-box')) {
                exit = false
                break
            }
            node = node.parentNode
        } while (node)
        if (exit) {
            //e.preventDefault()
            setOpen(false)
            if (focus) onChange(comboValue)
        }
    }

    const onValKeyDown = e => {
        const key = e.key
        if (['ArrowDown', 'ArrowUp'].includes(key)) {
            e.preventDefault()
            if (!datalist.length) return
            if (key === 'ArrowUp' && dataIndex > 0) dataIndex--
            else if (key === 'ArrowDown' && dataIndex < datalist.length - 1) dataIndex++
            else return
            setVal(datalist[dataIndex])
            setSelectedData(true)
            setHover(dataIndex)
        }
        if (e.keyCode === 13) {
            e.preventDefault()
            if (open) {
                if (-1 < hover && hover < datalist.length) {
                    dataIndex = hover
                    setVal(datalist[dataIndex])
                    setSelectedData(true)
                }
                setOpen(false)
            } else {
                onChange(e.target.value)
            }
        }
    }

    const onValChange = e => {
        const val = e.target.value, key = e.nativeEvent.inputType
        let i, selected = null
        if (!['deleteContentBackward', 'deleteContentForward'].includes(key)) {
            for (i = 0; i < datalist.length; i++) {
                if (val && datalist[i].toLowerCase().startsWith(val.toLowerCase())) {
                    selected = datalist[i]
                    break
                }
            }
        }
        if (selected) {
            dataIndex = i
            setVal(selected)
            setAutoCompleted(val.length)
            setHover(dataIndex)
        } else {
            setVal(val)
            setAutoCompleted(-1)
            if (!open) dataIndex = -1
        }
    }

    const toggleDatalist = () => {
        setOpen(!open)
        setHover(dataIndex)
        inputRef.current.select()
    }

    const onSelectData = index => {
        dataIndex = index
        setVal(datalist[dataIndex])
        setOpen(false)
        setSelectedData(true)
    }

    return (
        <div className={`combo-box ${className || ''}`} onClick={() => focus = true}>
            <div className="input-group">
                <input type="text" className="form-control"
                    ref={inputRef} autoFocus={!!autoFocus}
                    value={val} onKeyDown={onValKeyDown} onChange={onValChange}
                    onClick={() => setOpen(false)}
                />
                <div className="input-group-text" onClick={toggleDatalist}>
                    <FontAwesomeIcon icon={faCaretDown} />
                </div>
            </div>
            <ul className={`datalist ${open ? 'open' : ''}`}>
                {
                    datalist.map((data, index) => {
                        return (
                            <li key={index} className={hover === index ? 'hover' : null}
                                onMouseEnter={() => setHover(index)}
                                onClick={() => onSelectData(index)}
                            >
                                { data }
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}