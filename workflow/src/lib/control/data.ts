import IconIf from '../../assets/images/icons/controls/if.png'
import IconSwitch from '../../assets/images/icons/controls/switch.png'
import IconTryCatch from '../../assets/images/icons/controls/try-catch.png'
import IconRethrow from '../../assets/images/icons/controls/rethrow.png'
import IconThrow from '../../assets/images/icons/controls/throw.png'
import IconWhile from '../../assets/images/icons/controls/while.png'
import IconDoWhile from '../../assets/images/icons/controls/do-while.png'
import IconFor from '../../assets/images/icons/controls/for.png'
import IconForEach from '../../assets/images/icons/controls/for-each.png'
import IconFlow from '../../assets/images/icons/controls/flow.png'
import IconLabel from '../../assets/images/icons/controls/label.png'
import IconGoTo from '../../assets/images/icons/controls/go-to.png'
import IconEndLoop from '../../assets/images/icons/controls/end-loop.png'
import IconContinueLoop from '../../assets/images/icons/controls/continue-loop.png'
import IconAssign from '../../assets/images/icons/controls/assign.png'
import IconSequence from '../../assets/images/icons/controls/sequence.png'
import IconWait from '../../assets/images/icons/controls/wait.png'
import IconStartProcess from '../../assets/images/icons/controls/start-process.png'
import IconCloseProcess from '../../assets/images/icons/controls/close-process.png'
import IconAttachWindow from '../../assets/images/icons/controls/attach-window.png'
import IconGetActiveWindow from '../../assets/images/icons/controls/get-active-window.png'
import IconCloseWindow from '../../assets/images/icons/controls/close-window.png'
import IconHideWindow from '../../assets/images/icons/controls/hide-window.png'
import IconShowWindow from '../../assets/images/icons/controls/show-window.png'
import IconMaximizeWindow from '../../assets/images/icons/controls/maximize-window.png'
import IconMinimizeWindow from '../../assets/images/icons/controls/minimize-window.png'
import IconRestoreWindow from '../../assets/images/icons/controls/restore-window.png'
import IconResizeWindow from '../../assets/images/icons/controls/resize-window.png'
import IconMoveWindow from '../../assets/images/icons/controls/move-window.png'
import IconSendText from '../../assets/images/icons/controls/send-text.png'

const ControlData = {
    //Conditions
    If: {
        icon: IconIf,
        title: 'If (simple)',
        tooltip: 'Check the condition and perform certain actions based on the result of the condition. If the specified condition is true, then executes the left action sequence. Otherwise, executes the right action sequence.'
    },
    Switch: {
        icon: IconSwitch,
        title: 'Switch',
        tooltip: 'Selects one choice from a number of activities to execute, based on the value.'
    },
    //Error handling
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
    },
    //Loops
    While: {
        icon: IconWhile,
        title: 'While',
        tooltip: 'Executes the body while the specified condition is true.'
    },
    DoWhile: {
        icon: IconDoWhile,
        title: 'Do While',
        tooltip: 'Executes the body while the specified condition is true. The body will be executed at least once.'
    },
    For: {
        icon: IconFor,
        title: 'For',
        tooltip: 'Executes the body for the specified number of times.'
    },
    ForEach: {
        icon: IconForEach,
        title: 'For Each',
        tooltip: 'Executes the body for each line in the specified lines of string.'
    },
    Flow: {
        icon: IconFlow,
        title: 'Flow',
        tooltip: 'Executes the specified action sequece with support goto features.'
    },
    Label: {
        icon: IconLabel,
        title: 'Label',
        tooltip: 'Label for Goto action.'
    },
    GoTo: {
        icon: IconGoTo,
        title: 'Go To',
        tooltip: 'Goto the specified label.'
    },
    EndLoop: {
        icon: IconEndLoop,
        title: 'End Loop',
        tooltip: 'Break the loop.'
    },
    ContinueLoop: {
        icon: IconContinueLoop,
        title: 'Continue Loop',
        tooltip: 'Continue the loop.'
    },
    //Other
    Assign: {
        icon: IconAssign,
        title: 'Assign',
        tooltip: 'Sets System.Activities.Argument values from within a workflow.'
    },
    Sequence: {
        icon: IconSequence,
        title: 'Sequence',
        tooltip: 'Executes a set of child activities according to a single, defined ordering.'
    },
    Wait: {
        icon: IconWait,
        title: 'Wait',
        tooltip: 'Waits for the specified time.'
    },
    //Processes
    StartProcess: {
        icon: IconStartProcess,
        title: 'Start Process',
        tooltip: 'Starts the process that is sepcified by the parameter containing process start information (for example, the file name, arguments the process to start) and associates the resource with a new System.Diagnostics.Process component.'
    },
    CloseProcess: {
        icon: IconCloseProcess,
        title: 'Close Process',
        tooltip: 'Closes the process.'
    },
    //Window
    AttachWindow: {
        icon: IconAttachWindow,
        title: 'Attach Window',
        tooltip: 'Find the specified window, and provide it to the body of action. For example, in action body we can use other window actions, and in the case not need search a window, will be used the window of provided by parent. Specify the search properties to override and search specific window. If the specified window is not found, the action will throw an exception.'
    },
    GetActiveWindow: {
        icon: IconGetActiveWindow,
        title: 'Get Active Window',
        tooltip: 'Gets the active window and provide it to the body of action. For example, in action body we can use other window actions, and in this case not need search a window, will be used the window of provided by parent. If the specified window is not found, the action will throw an exception.'
    },
    CloseWindow: {
        icon: IconCloseWindow,
        title: 'Close Window',
        tooltip: 'Find the specifed window, and close it. If the specified window is not found, the action will throw an exception.'
    },
    HideWindow: {
        icon: IconHideWindow,
        title: 'Hide Window',
        tooltip: 'Find the specifed window, and hide it. If the specified window is not found, the action will throw an exception.'
    },
    ShowWindow: {
        icon: IconShowWindow,
        title: 'Show Window',
        tooltip: 'Find the specifed window, and show it. If the specified window is not found, the action will throw an exception.'
    },
    MaximizeWindow: {
        icon: IconMaximizeWindow,
        title: 'Maximize Window',
        tooltip: 'Find the specifed window, and maximize it. If the specified window is not found, the action will throw an exception.'
    },
    MinimizeWindow: {
        icon: IconMinimizeWindow,
        title: 'Minimize Window',
        tooltip: 'Find the specifed window, and minimize it. If the specified window is not found, the action will throw an exception.'
    },
    RestoreWindow: {
        icon: IconRestoreWindow,
        title: 'Restore Window',
        tooltip: 'Find the specifed window, and restore it. If the specified window is not found, the action will throw an exception.'
    },
    ResizeWindow: {
        icon: IconResizeWindow,
        title: 'Resize Window',
        tooltip: 'Find the specifed window, and resize it to the specified size. If the specified window is not found, the action will throw an exception.'
    },
    MoveWindow: {
        icon: IconMoveWindow,
        title: 'Move Window',
        tooltip: 'Find the specifed window, and move it to the specified position. If the specified window is not found, the action will throw an exception.'
    },
    //Text
    SendText: {
        icon: IconSendText,
        title: 'Send Text',
        tooltip: 'Find the process or window or element if specified, set focus, and simulate a text typing. If nothing is specified, the action will simulate a text typing to active window. If the process name or window or element is specified and not found, the action will throw an exception.'
    }
}
export default ControlData