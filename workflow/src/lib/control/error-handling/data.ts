import IconTryCatch from '../../../assets/icons/controls/error-handling/try-catch.png'
import IconRethrow from '../../../assets/icons/controls/error-handling/rethrow.png'
import IconThrow from '../../../assets/icons/controls/error-handling/throw.png'

const Data = {
    TryCatch: {
        icon: IconTryCatch,
        title: 'Try Catch',
        tooltip: 'Contains activities to be executed by the workflow runtime in an execution handling block.'
    },
    Rethrow: {
        icon: IconRethrow,
        title: 'Rethrow',
        tooltip: 'Throws a previously thrown exception from within a System.Activities.Statements.Catch activity.'
    },
    Throw: {
        icon: IconThrow,
        title: 'Throw',
        tooltip: 'Throws an exception.'
    }
}

export default Data