import React, { FC, ReactElement, useState } from 'react'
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
    const [val, setVal] = useState(value),
        [open, setOpen] = useState(false)

    const onValChange = (value: string) => {
        setVal(value)
        onChange && onChange(value)
    }

    const onModalClose = () => {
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
                size="lg" centered
                className="overflow-auto"
                dialogClassName="keys-modal"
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
                    <div className="row">
                        <div className="col"></div>
                        <div className="col">
                            <span className="key-button">F1</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F2</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F3</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F4</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F5</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F6</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F7</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F8</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F9</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F10</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F11</span>
                        </div>
                        <div className="col">
                            <span className="key-button">F12</span>
                        </div>
                        <div className="col"></div>
                    </div>
                </Modal.Body>
                <Modal.Footer className="p-1 pt-0">
                    <div className="input-group">
                        <input className="form-control" />
                        <div className="input-group-text form-button ms-1">
                            OK
                        </div>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Keys