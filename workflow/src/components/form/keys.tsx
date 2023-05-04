import React, { FC, ReactElement, useEffect, useState } from 'react'
import Modal from 'react-bootstrap/Modal'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes } from '@fortawesome/free-solid-svg-icons'

import IconModal from '../../assets/icons/modal.png'


interface Props {
    className?: string,
    placeholder?: string,
    value?: string,
    onChange?: Function
}

const Keys: FC<Props> = (
    { className, placeholder, value, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(value || ''),
        [text, setText] = useState(value || ''),
        [open, setOpen] = useState(false)

    useEffect(() => {
        setVal(value || '')
        setText(value || '')
        // eslint-disable-next-line
    }, [value])

    useEffect(() => {
        onChange && onChange(val)
        // eslint-disable-next-line
    }, [val])

    const onValChange = (value: string) => {
        setVal(value)
        setText(value)
    }

    const onKeyAdd = (code: string) => {
        setText((text || '') + (text ? ',' + code : code))
    }

    const onOKClick = () => {
        setVal(text)
        setOpen(false)
    }

    const onModalClose = () => {
        setText(val)
        setOpen(false)
    }

    return (
        <>
            <div className={`input-group ${className || ''}`}>
                <input type="text" className="form-control"
                    placeholder={placeholder}
                    value={val}
                    onChange={e => onValChange(e.target.value)}
                />
                <div className="input-group-text form-button m-0"
                    onClick={() => setOpen(true)}
                >
                    <span>...</span>
                </div>
            </div>

            <Modal backdrop="static" keyboard={false} animation={false}
                className="overflow-auto" dialogClassName="keys-modal" centered
                show={open}
            >
                <Modal.Header>
                    <span className="modal-icon">
                        <img src={IconModal} className="icon" alt="" />
                    </span>
                    <div className="modal-title">Keyboard</div>
                    <span className="modal-button close" title="Close"
                        onClick={onModalClose}
                    >
                        <FontAwesomeIcon icon={faTimes} />
                    </span>
                </Modal.Header>
                <Modal.Body>
                    <div className="row mb-2">
                        <KeyButton />
                        <KeyButton keyboard="F1" onClick={() => onKeyAdd('F1')} />
                        <KeyButton keyboard="F2" onClick={() => onKeyAdd('F2')} />
                        <KeyButton keyboard="F3" onClick={() => onKeyAdd('F3')} />
                        <KeyButton keyboard="F4" onClick={() => onKeyAdd('F4')} />
                        <KeyButton keyboard="F5" onClick={() => onKeyAdd('F5')} />
                        <KeyButton keyboard="F6" onClick={() => onKeyAdd('F6')} />
                        <KeyButton keyboard="F7" onClick={() => onKeyAdd('F7')} />
                        <KeyButton keyboard="F8" onClick={() => onKeyAdd('F8')} />
                        <KeyButton keyboard="F9" onClick={() => onKeyAdd('F9')} />
                        <KeyButton keyboard="F10" onClick={() => onKeyAdd('F10')} />
                        <KeyButton keyboard="F11" onClick={() => onKeyAdd('F11')} />
                        <KeyButton keyboard="F12" onClick={() => onKeyAdd('F12')} />
                        <KeyButton />
                    </div>
                    <div className="row">
                        <KeyButton keyboard="`" onClick={() => onKeyAdd('Oemtilde')} />
                        <KeyButton keyboard="1" onClick={() => onKeyAdd('D1')} />
                        <KeyButton keyboard="2" onClick={() => onKeyAdd('D2')} />
                        <KeyButton keyboard="3" onClick={() => onKeyAdd('D3')} />
                        <KeyButton keyboard="4" onClick={() => onKeyAdd('D4')} />
                        <KeyButton keyboard="5" onClick={() => onKeyAdd('D5')} />
                        <KeyButton keyboard="6" onClick={() => onKeyAdd('D6')} />
                        <KeyButton keyboard="7" onClick={() => onKeyAdd('D7')} />
                        <KeyButton keyboard="8" onClick={() => onKeyAdd('D8')} />
                        <KeyButton keyboard="9" onClick={() => onKeyAdd('D9')} />
                        <KeyButton keyboard="0" onClick={() => onKeyAdd('D0')} />
                        <KeyButton keyboard="-" onClick={() => onKeyAdd('OemMinus')} />
                        <KeyButton keyboard="=" onClick={() => onKeyAdd('Oemplus')} />
                        <KeyButton keyboard="Backspace" onClick={() => onKeyAdd('Backspace')} />
                    </div>
                    <div className="row">
                        <KeyButton keyboard="Tab" onClick={() => onKeyAdd('Tab')} />
                        <KeyButton keyboard="Q" onClick={() => onKeyAdd('Q')} />
                        <KeyButton keyboard="W" onClick={() => onKeyAdd('W')} />
                        <KeyButton keyboard="E" onClick={() => onKeyAdd('E')} />
                        <KeyButton keyboard="R" onClick={() => onKeyAdd('R')} />
                        <KeyButton keyboard="T" onClick={() => onKeyAdd('T')} />
                        <KeyButton keyboard="Y" onClick={() => onKeyAdd('Y')} />
                        <KeyButton keyboard="U" onClick={() => onKeyAdd('U')} />
                        <KeyButton keyboard="I" onClick={() => onKeyAdd('I')} />
                        <KeyButton keyboard="O" onClick={() => onKeyAdd('O')} />
                        <KeyButton keyboard="P" onClick={() => onKeyAdd('P')} />
                        <KeyButton keyboard="[" onClick={() => onKeyAdd('Oem4')} />
                        <KeyButton keyboard="]" onClick={() => onKeyAdd('OemCloseBrackets')} />
                        <KeyButton keyboard="\" onClick={() => onKeyAdd('Oem5')} />
                    </div>
                    <div className="row">
                        <KeyButton keyboard="Caps Lock" onClick={() => onKeyAdd('CapsLock')} />
                        <KeyButton keyboard="A" onClick={() => onKeyAdd('A')} />
                        <KeyButton keyboard="S" onClick={() => onKeyAdd('S')} />
                        <KeyButton keyboard="D" onClick={() => onKeyAdd('D')} />
                        <KeyButton keyboard="F" onClick={() => onKeyAdd('F')} />
                        <KeyButton keyboard="G" onClick={() => onKeyAdd('G')} />
                        <KeyButton keyboard="H" onClick={() => onKeyAdd('H')} />
                        <KeyButton keyboard="J" onClick={() => onKeyAdd('J')} />
                        <KeyButton keyboard="K" onClick={() => onKeyAdd('K')} />
                        <KeyButton keyboard="L" onClick={() => onKeyAdd('L')} />
                        <KeyButton keyboard=";" onClick={() => onKeyAdd('Oem1')} />
                        <KeyButton keyboard="'" onClick={() => onKeyAdd('Oem7')} />
                        <KeyButton keyboard="Enter" onClick={() => onKeyAdd('Enter')} col={2} />
                    </div>
                    <div className="row">
                        <KeyButton keyboard="Shift" onClick={() => onKeyAdd('Shift')} col={2} />
                        <KeyButton keyboard="Z" onClick={() => onKeyAdd('Z')} />
                        <KeyButton keyboard="X" onClick={() => onKeyAdd('X')} />
                        <KeyButton keyboard="C" onClick={() => onKeyAdd('C')} />
                        <KeyButton keyboard="V" onClick={() => onKeyAdd('V')} />
                        <KeyButton keyboard="B" onClick={() => onKeyAdd('B')} />
                        <KeyButton keyboard="N" onClick={() => onKeyAdd('N')} />
                        <KeyButton keyboard="M" onClick={() => onKeyAdd('M')} />
                        <KeyButton keyboard="," onClick={() => onKeyAdd('Oemcomma')} />
                        <KeyButton keyboard="." onClick={() => onKeyAdd('OemPeriod')} />
                        <KeyButton keyboard="/" onClick={() => onKeyAdd('OemQuestion')} />
                        <KeyButton keyboard="Page Up" onClick={() => onKeyAdd('PageUp')} />
                        <KeyButton keyboard="Page Down" onClick={() => onKeyAdd('PageDown')} />
                    </div>
                    <div className="row">
                        <KeyButton keyboard="Ctrl" onClick={() => onKeyAdd('Control')} />
                        <KeyButton keyboard="Win" onClick={() => onKeyAdd('LWin')} />
                        <KeyButton keyboard="Alt" onClick={() => onKeyAdd('Alt')} />
                        <KeyButton keyboard="Space" onClick={() => onKeyAdd('Space')} />
                        <KeyButton keyboard="Left" onClick={() => onKeyAdd('Left')} />
                        <KeyButton keyboard="Up" onClick={() => onKeyAdd('Up')} />
                        <KeyButton keyboard="Right" onClick={() => onKeyAdd('Right')} />
                        <KeyButton keyboard="Down" onClick={() => onKeyAdd('Down')} />
                        <KeyButton keyboard="Escape" onClick={() => onKeyAdd('Escape')} />
                        <KeyButton keyboard="Num Lock" onClick={() => onKeyAdd('NumLock')} />
                        <KeyButton keyboard="Prt Sc" onClick={() => onKeyAdd('PrintScreen')} />
                        <KeyButton keyboard="Delete" onClick={() => onKeyAdd('Delete')} />
                        <KeyButton keyboard="Home" onClick={() => onKeyAdd('Home')} />
                        <KeyButton keyboard="End" onClick={() => onKeyAdd('End')} />
                    </div>
                </Modal.Body>
                <Modal.Footer className="p-1 pt-0">
                    <div className="input-group">
                        <input type="text" className="form-control"
                            value={text}
                            onChange={e => setText(e.target.value)}
                        />
                        <div className="form-button ms-1" onClick={onOKClick}>
                            OK
                        </div>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    )
}


interface KeyButtonProps {
    col?: number,
    keyboard?: string,
    onClick?: Function
}

const KeyButton = (
    { col, keyboard, onClick }: KeyButtonProps
) => {
    return (
        <div className={`col${col || 1}`}>
            {
                keyboard &&
                <span className="key-button"
                    onClick={() => onClick && onClick()}
                >
                    { keyboard }
                </span>
            }
        </div>
    )
}

export default Keys