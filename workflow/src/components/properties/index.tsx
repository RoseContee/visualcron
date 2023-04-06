import React, { FC, ReactElement, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquarePlus, faSquareMinus } from '@fortawesome/free-solid-svg-icons'
import Select from '../workspace/dialog/components/select'
import { OPERATORS, TYPES } from '../../lib/constants'

import IconCategorized from '../../assets/icons/categorized.png'
import IconAlphabetical from '../../assets/icons/alphabetical.png'
import IconClear from '../../assets/icons/clear.png'

interface Props {}

const Properties: FC<Props> = (): ReactElement => {
    const [sortByCategorized, setSortByCategorized] = useState(true)

    return (
        <div className="properties-window">
            <div>
                <div className="properties-area">
                    <p>RPA.Core.Robot.Activies.IfElseSimple</p>
                    <div className="input-group">
                        <div className={`input-group-text form-button ${sortByCategorized ? 'active' : ''}`}
                            title="Categorized"
                            onClick={() => setSortByCategorized(true)}
                        >
                            <img src={IconCategorized} className="icon" alt="" />
                        </div>
                        <div className={`input-group-text form-button ms-0 ${!sortByCategorized ? 'active' : ''}`}
                            title="Alphabetical"
                            onClick={() => setSortByCategorized(false)}
                        >
                            <img src={IconAlphabetical} className="icon" alt="" />
                        </div>
                        <div className="input-group-text border-end ms-1 me-2"></div>
                        <div className="input-group-text me-1">
                            Search:
                        </div>
                        <input type="text" className="form-control" placeholder="" />
                        <div className="input-group-text form-button px-1 ms-0">
                            <img src={IconClear} className="icon" alt="Clear filter" />
                        </div>
                    </div>
                    <hr className="my-1" />
                    <ul>
                        <li className="property-group active">
                            <p className="property-group-title">
                                <span className="group-button">
                                    <FontAwesomeIcon icon={faSquareMinus} />
                                </span>
                                Error Handling
                            </p>
                            <div className="properties">
                                <div className="row">
                                    <div className="col-6">Error settings</div>
                                    <div className="col-6"></div>
                                </div>
                            </div>
                        </li>
                        <li className="property-group active">
                            <p className="property-group-title">
                                <span className="group-button">
                                    <FontAwesomeIcon icon={faSquareMinus} />
                                </span>
                                Misc
                            </p>
                            <div className="properties">
                                <div className="row">
                                    <div className="col-6">Display name</div>
                                    <div className="col-6">
                                        <input type="text" className="form-control"
                                            value="If (simple)"
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6">LeftOperand</div>
                                    <div className="col-6">
                                        <input type="text" className="form-control"
                                            value="Value 1"
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6">OperatorType</div>
                                    <div className="col-6">
                                        <Select options={OPERATORS}
                                            value="Equal"
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6">RightOperand</div>
                                    <div className="col-6">
                                        <input type="text" className="form-control"
                                            value="Value 1"
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6">ValueType</div>
                                    <div className="col-6">
                                        <Select options={TYPES}
                                            value="String"
                                        />
                                    </div>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default Properties