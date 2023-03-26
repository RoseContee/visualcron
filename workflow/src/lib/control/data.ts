//Conditions
import IconIf from '../../assets/images/icons/controls/if.png'
import IconSwitch from '../../assets/images/icons/controls/switch.png'
//Error handling
import IconTryCatch from '../../assets/images/icons/controls/try-catch.png'
import IconRethrow from '../../assets/images/icons/controls/rethrow.png'
import IconThrow from '../../assets/images/icons/controls/throw.png'
//Loops
import IconWhile from '../../assets/images/icons/controls/while.png'
import IconDoWhile from '../../assets/images/icons/controls/do-while.png'
import IconFor from '../../assets/images/icons/controls/for.png'
import IconForEach from '../../assets/images/icons/controls/for-each.png'
import IconFlow from '../../assets/images/icons/controls/flow.png'
import IconLabel from '../../assets/images/icons/controls/label.png'
import IconGoTo from '../../assets/images/icons/controls/go-to.png'
import IconEndLoop from '../../assets/images/icons/controls/end-loop.png'
import IconContinueLoop from '../../assets/images/icons/controls/continue-loop.png'
//Other
import IconAssign from '../../assets/images/icons/controls/assign.png'
import IconSequence from '../../assets/images/icons/controls/sequence.png'
import IconWait from '../../assets/images/icons/controls/wait.png'
//Processes
import IconStartProcess from '../../assets/images/icons/controls/start-process.png'
import IconCloseProcess from '../../assets/images/icons/controls/close-process.png'
//Window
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
//Text
import IconSendText from '../../assets/images/icons/controls/send-text.png'
//Image
import IconTakeScreenshot from '../../assets/images/icons/controls/take-screenshot.png'
//Controls
import IconInvoke from '../../assets/images/icons/controls/invoke.png'
import IconSetValue from '../../assets/images/icons/controls/set-value.png'
import IconGetValue from '../../assets/images/icons/controls/get-value.png'
import IconSelectionSate from '../../assets/images/icons/controls/selection-state.png'
import IconExpandCollapse from '../../assets/images/icons/controls/expand-collapse.png'
import IconSetFocus from '../../assets/images/icons/controls/set-focus.png'
//Mouse
import IconClick from '../../assets/images/icons/controls/click.png'
import IconDoubleClick from '../../assets/images/icons/controls/double-click.png'
import IconMouseMove from '../../assets/images/icons/controls/mouse-move.png'
import IconMouseKey from '../../assets/images/icons/controls/mouse-key.png'
//OCR
import IconSearchTextAndClick from '../../assets/images/icons/controls/search-text-and-click.png'
import IconSearchTextAndHover from '../../assets/images/icons/controls/search-text-and-hover.png'
import IconRecognizeAndGetText from '../../assets/images/icons/controls/recognize-and-get-text.png'
import IconWaitForText from '../../assets/images/icons/controls/wait-for-text.png'
//Variables
import IconSetVariable from '../../assets/images/icons/controls/set-variable.png'
//Keyboard
import IconKeyEvent from '../../assets/images/icons/controls/key-event.png'
import IconPressKey from '../../assets/images/icons/controls/press-key.png'
//Clipboard
import IconSetClipboard from '../../assets/images/icons/controls/set-clipboard.png'
import IconGetClipboard from '../../assets/images/icons/controls/get-clipboard.png'
import IconClearClipboard from '../../assets/images/icons/controls/clear-clipboard.png'
//File
import IconWriteFile from '../../assets/images/icons/controls/write-file.png'
import IconAppendFile from '../../assets/images/icons/controls/append-file.png'
import IconDeleteFile from '../../assets/images/icons/controls/delete-file.png'
import IconCopyFile from '../../assets/images/icons/controls/copy-file.png'
import IconMoveFile from '../../assets/images/icons/controls/move-file.png'
import IconFileExists from '../../assets/images/icons/controls/file-exists.png'
import IconDownloadFile from '../../assets/images/icons/controls/download-file.png'
import IconReadFile from '../../assets/images/icons/controls/read-file.png'
import IconOpenFile from '../../assets/images/icons/controls/open-file.png'
import IconRenameFile from '../../assets/images/icons/controls/rename-file.png'
import IconTouchFile from '../../assets/images/icons/controls/touch-file.png'
import IconGetFiles from '../../assets/images/icons/controls/get-files.png'
import IconArchiveCompress from '../../assets/images/icons/controls/archive-compress.png'
import IconArchiveExtract from '../../assets/images/icons/controls/archive-extract.png'
import IconWaitForFile from '../../assets/images/icons/controls/wait-for-file.png'
import IconCreateShortcut from '../../assets/images/icons/controls/create-shortcut.png'
import IconEmptyRecycleBin from '../../assets/images/icons/controls/empty-recycle-bin.png'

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
    },
    //Image
    TakeScreenshot: {
        icon: IconTakeScreenshot,
        title: 'Take Screenshot',
        tooltip: 'Take a screenshot of the entire screen, specific monitor, specific window, specific element or by specific rectangle, and save it to Clipboard or the specified file.'
    },
    //Controls
    Invoke: {
        icon: IconInvoke,
        title: 'Invoke',
        tooltip: ''
    },
    SetValue: {
        icon: IconSetValue,
        title: 'Set Value',
        tooltip: ''
    },
    GetValue: {
        icon: IconGetValue,
        title: 'Get Value',
        tooltip: ''
    },
    SelectionState: {
        icon: IconSelectionSate,
        title: 'Selection State',
        tooltip: ''
    },
    ExpandCollapse: {
        icon: IconExpandCollapse,
        title: 'Expand/Collapse',
        tooltip: ''
    },
    SetFocus: {
        icon: IconSetFocus,
        title: 'Set Focus',
        tooltip: ''
    },
    //Mouse
    Click: {
        icon: IconClick,
        title: 'Click',
        tooltip: ''
    },
    DoubleClick: {
        icon: IconDoubleClick,
        title: 'Double Click',
        tooltip: ''
    },
    MouseMove: {
        icon: IconMouseMove,
        title: 'Mouse Move',
        tooltip: ''
    },
    MouseKey: {
        icon: IconMouseKey,
        title: 'Mouse Key',
        tooltip: ''
    },
    //OCR
    SearchTextAndClick: {
        icon: IconSearchTextAndClick,
        title: 'Search Text and Click',
        tooltip: ''
    },
    SearchTextAndHover: {
        icon: IconSearchTextAndHover,
        title: 'Search Text and Hover',
        tooltip: ''
    },
    RecognizeAndGetText: {
        icon: IconRecognizeAndGetText,
        title: 'Recognize and Get Text',
        tooltip: ''
    },
    WaitForText: {
        icon: IconWaitForText,
        title: 'Wait For Text',
        tooltip: ''
    },
    //Variables
    SetVariable: {
        icon: IconSetVariable,
        title: 'Set Variable',
        tooltip: ''
    },
    //Keyboard
    KeyEvent: {
        icon: IconKeyEvent,
        title: 'Key Event',
        tooltip: ''
    },
    PressKey: {
        icon: IconPressKey,
        title: 'Press Key',
        tooltip: ''
    },
    //Clipboard
    SetClipboard: {
        icon: IconSetClipboard,
        title: 'Set Clipboard',
        tooltip: ''
    },
    GetClipboard: {
        icon: IconGetClipboard,
        title: 'Get Clipboard',
        tooltip: ''
    },
    ClearClipboard: {
        icon: IconClearClipboard,
        title: 'Clear Clipboard',
        tooltip: ''
    },
    //File
    WriteFile: {
        icon: IconWriteFile,
        title: 'Write File',
        tooltip: ''
    },
    AppendFile: {
        icon: IconAppendFile,
        title: 'Append File',
        tooltip: ''
    },
    DeleteFile: {
        icon: IconDeleteFile,
        title: 'Delete File',
        tooltip: ''
    },
    CopyFile: {
        icon: IconCopyFile,
        title: 'Copy File',
        tooltip: ''
    },
    MoveFile: {
        icon: IconMoveFile,
        title: 'Move File',
        tooltip: ''
    },
    FileExists: {
        icon: IconFileExists,
        title: 'File Exists',
        tooltip: ''
    },
    DownloadFile: {
        icon: IconDownloadFile,
        title: 'Download File',
        tooltip: ''
    },
    ReadFile: {
        icon: IconReadFile,
        title: 'Read File',
        tooltip: ''
    },
    OpenFile: {
        icon: IconOpenFile,
        title: 'Open File',
        tooltip: ''
    },
    RenameFile: {
        icon: IconRenameFile,
        title: 'Rename File',
        tooltip: ''
    },
    TouchFile: {
        icon: IconTouchFile,
        title: 'Touch File',
        tooltip: ''
    },
    GetFiles: {
        icon: IconGetFiles,
        title: 'Get Files',
        tooltip: ''
    },
    ArchiveCompress: {
        icon: IconArchiveCompress,
        title: 'Archive - Compress',
        tooltip: ''
    },
    ArchiveExtract: {
        icon: IconArchiveExtract,
        title: 'Archive - Extract',
        tooltip: ''
    },
    WaitForFile: {
        icon: IconWaitForFile,
        title: 'WaitForFile',
        tooltip: ''
    },
    CreateShortcut: {
        icon: IconCreateShortcut,
        title: 'Create Shortcut',
        tooltip: ''
    },
    EmptyRecycleBin: {
        icon: IconEmptyRecycleBin,
        title: 'Empty Recycle Bin',
        tooltip: ''
    },
}
export default ControlData