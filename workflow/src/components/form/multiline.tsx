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

const Multiline: FC<Props> = (
    { className, placeholder, value, onChange }: Props
): ReactElement => {
    const [val, setVal] = useState(value),
        [text, setText] = useState(value),
        [open, setOpen] = useState(false)

    useEffect(() => {
        setVal(value)
        setText(value)
    }, [value])

    useEffect(() => {
        onChange && onChange(val)
        // eslint-disable-next-line
    }, [val])

    const onValChange = (value: string) => {
        setVal(value)
        setText(value)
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
                <textarea className="form-control"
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

            <Modal backdrop="static" keyboard={false} animation={false} centered
                show={open}
            >
                <Modal.Header>
                    <span className="modal-icon">
                        <img src={IconModal} className="icon" alt="" />
                    </span>
                    <div className="modal-title">Expression editor</div>
                    <span className="modal-button close" title="Close"
                        onClick={onModalClose}
                    >
                        <FontAwesomeIcon icon={faTimes} />
                    </span>
                </Modal.Header>
                <Modal.Body>
                    <div className="form-group">
                        <label className="form-label">Expression (String)</label>
                        <textarea className="form-control h-auto" rows={5}
                            value={text}
                            onChange={e => setText(e.target.value)}
                        />
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <div className="form-button" onClick={onModalClose}>
                        Cancel
                    </div>
                    <div className="form-button ms-2" onClick={onOKClick}>
                        OK
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Multiline