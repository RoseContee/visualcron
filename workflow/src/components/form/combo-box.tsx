import React, { FC, ReactElement, useEffect, useRef, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCaretDown } from '@fortawesome/free-solid-svg-icons'


type SelectOption = {text: string, value: string} | string
interface Props {
    className?: string, placeholder?: string,
    autoFocus?: boolean, forceFocus?: boolean,
    datalist?: Array<SelectOption>, value?: string,
    onChange?: Function, onForceFocused?: Function
}

const ComboBox: FC<Props> = (
    {
        className, placeholder, autoFocus, forceFocus,
        datalist, value, onChange, onForceFocused
    }: Props
): ReactElement => {
    const thisRef = useRef<HTMLDivElement>(null),
        inputRef = useRef<HTMLInputElement>(null),
        [focus, setFocus] = useState(!!autoFocus),
        [val, setVal] = useState(value || ''),
        [selectFrom, setSelectFrom] = useState(-1),
        [open, setOpen] = useState(false),
        [dataIndex, setDataIndex] = useState((datalist || []).findIndex(el => {
                                        return (!el || typeof el === 'string' ? el : el.value) === value
                                    })),
        [hover, setHover] = useState(-1),
        focusRef = useRef(focus),
        _setFocus = (focus: boolean) => {
            focusRef.current = focus
            setFocus(focus)
        },
        openRef = useRef(open),
        _setOpen = (open: boolean) => {
            openRef.current = open
            setOpen(open)
        }

    useEffect(() => {
        document.addEventListener('mousedown', onClickOutsideComboBox)
        return () => {
            document.removeEventListener('mousedown', onClickOutsideComboBox)
        }
        // eslint-disable-next-line
    }, [])

    useEffect(() => {
        if (forceFocus) {
            inputRef.current!.select()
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
                inputRef.current!.setSelectionRange(selectFrom, -1)
            } else {
                inputRef.current!.select()
                setSelectFrom(-1)
            }
        }
    }, [selectFrom])

    const onClickOutsideComboBox = (e: MouseEvent) => {
        if (!thisRef.current?.contains(e.target as Node)) {
            _setOpen(false)
            if (focusRef.current) _setFocus(false)
        }
    }

    const onValKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const key = e.key
        if (['ArrowDown', 'ArrowUp'].includes(key)) {
            e.preventDefault()
            if (!datalist || !datalist.length) return
            let index = dataIndex
            if (key === 'ArrowUp' && index > 0) index--
            else if (key === 'ArrowDown' && index < datalist.length - 1) index++
            else return
            setValAndSelectFrom(datalist[index], 0)
            setDataIndexAndHover(index, index)
        } else if (key === 'Enter') {
            e.preventDefault()
            if (open) {
                if (datalist && -1 < hover && hover < datalist.length) {
                    let index = hover
                    setDataIndexAndHover(index)
                    setValAndSelectFrom(datalist[index], 0)
                }
                setOpen(false)
            } else {
                inputRef.current!.blur()
                setFocus(false)
            }
        }
    }

    const onValChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value, key = (e.nativeEvent as InputEvent).inputType
        let i, selected = null, selectFrom = -1, index = -1
        if (val && !['deleteContentBackward', 'deleteContentForward'].includes(key) && datalist) {
            for (i = 0; i < datalist.length; i++) {
                const data = datalist[i],
                    value = !data || typeof data === 'string' ? data : data.value
                if (value.toLowerCase().startsWith(val.toLowerCase())) {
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

    const onSelectData = (index: number) => {
        if (datalist) {
            setValAndSelectFrom(datalist[index], 0)
            setDataIndexAndHover(index)
        }
        setOpen(false)
    }

    const setValAndSelectFrom = (val: SelectOption | null = null, selectFrom: number | null = null) => {
        if (val != null) setVal(!val || typeof val === 'string' ? val : val.value)
        if (selectFrom != null) setSelectFrom(selectFrom)
    }

    const setDataIndexAndHover = (index: number | null = null, hover: number | null = null) => {
        if (index !== null) setDataIndex(index)
        if (hover != null) setHover(hover)
    }

    return (
        <div className={`combo-box form-control border-0 p-0 ${className || ''}`}
            ref={thisRef}
            onClick={() => setFocus(true)}
        >
            <div className="input-group">
                <input type="text" className="form-control"
                    placeholder={placeholder}
                    ref={inputRef} autoFocus={!!autoFocus}
                    value={val} onKeyDown={onValKeyDown} onChange={onValChange}
                    onClick={() => open && setOpen(false)}
                />
                <div className="input-group-text" onClick={onToggleDatalist}>
                    <FontAwesomeIcon icon={faCaretDown} />
                </div>
            </div>
            <ul className={`datalist ${open ? 'open' : ''}`} style={{width: thisRef.current?.clientWidth}}>
                {
                    (datalist || []).length ?
                        (datalist || []).map((data, index) => {
                            return (
                                <li key={index} className={hover === index ? 'hover' : undefined}
                                    onMouseEnter={() => setHover(index)}
                                    onClick={() => onSelectData(index)}
                                >
                                    { (!data || typeof data === 'string' ? data : data.text) || '\u00A0' }
                                </li>
                            )
                        })
                    :
                    <li className={!hover ? 'hover' : undefined}
                        onMouseEnter={() => setHover(0)}
                        onClick={() => onSelectData(-1)}
                    >
                        &nbsp;
                    </li>
                }
            </ul>
        </div>
    )
}

export default ComboBox