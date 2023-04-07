import IconTryCatch from '../../../assets/icons/actions/error-handling/try-catch.png'
import IconRethrow from '../../../assets/icons/actions/error-handling/rethrow.png'
import IconThrow from '../../../assets/icons/actions/error-handling/throw.png'

import { IActionMenu } from '../index'

const Data: IActionMenu = {
    ErrorHandlingTryCatch: {
        icon: IconTryCatch,
        title: 'Try Catch',
        tooltip: 'Contains activities to be executed by the workflow runtime in an execution handling block.'
    },
    ErrorHandlingRethrow: {
        icon: IconRethrow,
        title: 'Rethrow',
        tooltip: 'Throws a previously thrown exception from within a System.Activities.Statements.Catch activity.'
    },
    ErrorHandlingThrow: {
        icon: IconThrow,
        title: 'Throw',
        tooltip: 'Throws an exception.'
    }
}

export default Data