import React, { useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'

export default function App({
    className, autoFocus, forceFocus, datalist, value,
    onChange, onForceFocused
}) {
    const inputRef = useRef(),
        [focus, setFocus] = useState(!!autoFocus),
        [val, setVal] = useState(value || ''),
        [selectFrom, setSelectFrom] = useState(-1),
        [open, setOpen] = useState(false),
        [dataIndex, setDataIndex] = useState(datalist.findIndex(el => el === value)),
        [hover, setHover] = useState(-1)

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideComboBox)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideComboBox)
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        if (forceFocus) {
            inputRef.current.select()
            setFocus(true)
            if (onForceFocused) onForceFocused()
        }
        // eslint-disable-next-line
    }, [forceFocus])

    useEffect(() => {
        if (!focus && onChange) onChange(val)
        // eslint-disable-next-line
    }, [focus])

    useEffect(() => {
        if (selectFrom > -1) {
            if (selectFrom) {
                inputRef.current.setSelectionRange(selectFrom, -1)
            } else {
                inputRef.current.select()
                setSelectFrom(-1)
            }
        }
    }, [selectFrom])

    const onClickOutsideComboBox = e => {
        let node = e.target, inside
        while (!(inside = node.classList.contains('combo-box'))
            && node.nodeName !== 'BODY'
            && (node = node.parentNode)
        ) {}
        if (!inside) {
            setOpen(false)
            if (focus) setFocus(false)
        }
    }

    const onValKeyDown = e => {
        const key = e.key
        if (['ArrowDown', 'ArrowUp'].includes(key)) {
            e.preventDefault()
            if (!datalist.length) return
            let index = dataIndex
            if (key === 'ArrowUp' && index > 0) index--
            else if (key === 'ArrowDown' && index < datalist.length - 1) index++
            else return
            setValAndSelectFrom(datalist[index], 0)
            setDataIndexAndHover(index, index)
        } else if (key === 'Enter') {
            e.preventDefault()
            if (open) {
                if (-1 < hover && hover < datalist.length) {
                    let index = hover
                    setDataIndexAndHover(index)
                    setValAndSelectFrom(datalist[index], 0)
                }
                setOpen(false)
            } else {
                inputRef.current.blur()
                setFocus(false)
            }
        }
    }

    const onValChange = e => {
        const val = e.target.value, key = e.nativeEvent.inputType
        let i, selected = null, selectFrom = -1, index = -1
        if (val && !['deleteContentBackward', 'deleteContentForward'].includes(key)) {
            for (i = 0; i < datalist.length; i++) {
                if (datalist[i].toLowerCase().startsWith(val.toLowerCase())) {
                    index = i
                    selected = datalist[index]
                    selectFrom = val.length
                    break
                }
            }
        }
        setValAndSelectFrom(selected || val, selectFrom)
        if (selected) setDataIndexAndHover(index, index)
        else if (!open) setDataIndexAndHover(index)
    }

    const onToggleDatalist = () => {
        setValAndSelectFrom(null, 0)
        setOpen(!open)
        setDataIndexAndHover(null, dataIndex)
    }

    const onSelectData = index => {
        setValAndSelectFrom(datalist[index], 0)
        setOpen(false)
        setDataIndexAndHover(index)
    }

    const setValAndSelectFrom = (val = null, selectFrom = null) => {
        if (val != null) setVal(val)
        if (selectFrom != null) setSelectFrom(selectFrom)
    }

    const setDataIndexAndHover = (index = null, hover = null) => {
        if (index !== null) setDataIndex(index)
        if (hover != null) setHover(hover)
    }

    return (
        <div className={`combo-box ${className || ''}`} onClick={() => setFocus(true)}>
            <div className="input-group">
                <input type="text" className="form-control"
                    ref={inputRef} autoFocus={!!autoFocus}
                    value={val} onKeyDown={onValKeyDown} onChange={onValChange}
                    onClick={() => open && setOpen(false)}
                />
                <div className="input-group-text" onClick={onToggleDatalist}>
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