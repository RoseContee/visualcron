using Microsoft.Win32;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Diagnostics;
using System.IO;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using visualcron.dialogs;

namespace visualcron
{
    public partial class Main : Form
    {
        const string CHORME_HOST_APP_NAME = "com.visualcron.chrome_automation";
        const string EDGE_HOST_APP_NAME = "com.visualcron.edge_automation";
        const string FIREFOX_HOST_APP_NAME = "com.visualcron.firefox_automation";
        const string OPERA_HOST_APP_NAME = "com.visualcron.opera_automation";

        const string ENCRYPTION_SEED = "VISUALCRON";

        int messageId = 1;
        int jobId = 1000;
        int taskId = 10000;
        const string SERVER_VERSION = "1.0.0";
        const string BUILD_DATE = "2022-05-21";

        const string LOG_FILE = "log.txt";
        const string RECORDED_ACTIONS_FILE = "recordedActions.json";

        /*** Status Constant Start ***/
        const string RECORDING = "recording", RECORDPAUSED = "recordPaused";
        const string PLAYING = "playing", PLAYPAUSED = "playPaused";
        const string AUTOPLAYING = "autoplaying", AUTOPLAYPAUSED = "autoplayPaused";
        const string RUNNING = "running", PLAYPAUSEDRUNNING = "playPausedRunning", AUTOPLAYPAUSEDRUNNING = "autoplayPausedRunning";
        const string STOPPED = "stopped";
        /*** Status Constant End ***/

        /*** Action Constant Start ***/
        const string STARTRECORD = "startRecord", PAUSERECORD = "pauseRecord", RESUMERECORD = "resumeRecord", STOPRECORD = "stopRecord";
        const string STARTPLAY = "startPlay", PAUSEPLAY = "pausePlay", RESUMEPLAY = "resumePlay", STOPPLAY = "stopPlay";
        /*** Action Constant End ***/

        string status = "stopped";

        public Main()
        {
            InitApp();
            InitializeComponent();
            CheckForIllegalCrossThreadCalls = false;
            new Thread(MainThread).Start();
        }

        /*** Start Init Program ***/
        private void InitApp()
        {
            RegisterManifest();
            KillOtherProcess();
        }

        private static void RegisterManifest()
        {
            try
            {
                string manifest_path, target_key_path;
                RegistryKey registryKey;

                // Chrome
                manifest_path = Application.StartupPath + "\\browser-chrome-manifest.json";
                target_key_path = "SOFTWARE\\Google\\Chrome\\NativeMessagingHosts\\" + CHORME_HOST_APP_NAME;

                registryKey = Registry.CurrentUser.OpenSubKey(target_key_path, true);
                if (registryKey == null) registryKey = Registry.CurrentUser.CreateSubKey(target_key_path, true);
                if (registryKey.GetValue("", "").ToString() != manifest_path)
                {
                    registryKey.SetValue("", manifest_path, RegistryValueKind.String);
                }
                registryKey.Close();

                // Edge
                manifest_path = Application.StartupPath + "\\browser-edge-manifest.json";
                target_key_path = "SOFTWARE\\Google\\Chrome\\NativeMessagingHosts\\" + EDGE_HOST_APP_NAME;

                registryKey = Registry.CurrentUser.OpenSubKey(target_key_path, true);
                if (registryKey == null) registryKey = Registry.CurrentUser.CreateSubKey(target_key_path, true);
                if (registryKey.GetValue("", "").ToString() != manifest_path)
                {
                    registryKey.SetValue("", manifest_path, RegistryValueKind.String);
                }
                registryKey.Close();

                // Firefox
                manifest_path = Application.StartupPath + "\\browser-firefox-manifest.json";
                target_key_path = "SOFTWARE\\Mozilla\\NativeMessagingHosts\\" + FIREFOX_HOST_APP_NAME;

                registryKey = Registry.CurrentUser.OpenSubKey(target_key_path, true);
                if (registryKey == null) registryKey = Registry.CurrentUser.CreateSubKey(target_key_path, true);
                if (registryKey.GetValue("", "").ToString() != manifest_path)
                {
                    registryKey.SetValue("", manifest_path, RegistryValueKind.String);
                }
                registryKey.Close();

                // Opera
                manifest_path = Application.StartupPath + "\\browser-opera-manifest.json";
                target_key_path = "SOFTWARE\\Google\\Chrome\\NativeMessagingHosts\\" + OPERA_HOST_APP_NAME;

                registryKey = Registry.CurrentUser.OpenSubKey(target_key_path, true);
                if (registryKey == null) registryKey = Registry.CurrentUser.CreateSubKey(target_key_path, true);
                if (registryKey.GetValue("", "").ToString() != manifest_path)
                {
                    registryKey.SetValue("", manifest_path, RegistryValueKind.String);
                }
                registryKey.Close();
            }
            catch
            {
                MessageBox.Show("Failed to register manifest.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
            }
        }

        private static void KillOtherProcess()
        {
            Process thisProcess = Process.GetCurrentProcess();
            int thisPID = thisProcess.Id;
            string thisPName = thisProcess.ProcessName;
            foreach (Process p in Process.GetProcesses())
            {
                try
                {
                    if (p.ProcessName == thisPName && p.Id != thisPID)
                    {
                        p.Kill();
                    }
                }
                catch { }
            }
        }
        /*** End Init Program ***/


        /*** Start Form Events ***/
        private void Main_Load(object sender, EventArgs e)
        {
            ToolStripMenuOpen.Enabled = false;
        }

        private void Main_FormClosing(object sender, FormClosingEventArgs e)
        {
            if (e.CloseReason == CloseReason.UserClosing)
            {
                e.Cancel = true;
                ToolStripMenuOpen.Enabled = true;
                Hide();
            }
        }

        private void SystemTray_MouseDoubleClick(object sender, MouseEventArgs e)
        {
            ToolStripMenuOpen.Enabled = false;
            Show();
        }

        private void ToolStripMenuOpen_Click(object sender, EventArgs e)
        {
            ToolStripMenuOpen.Enabled = false;
            Show();
        }

        private void ToolStripMenuExit_Click(object sender, EventArgs e)
        {
            Application.Exit();
        }

        private void BtnRunCommand_Click(object sender, EventArgs e)
        {
            string json = textJson.Text;
            try
            {
                JObject command = JObject.Parse(json);
                btnRunCommand.Enabled = false;
                btnStartRecord.Enabled = false;
                btnStopRecord.Enabled = false;
                btnStartPlay.Enabled = false;
                btnStopPlay.Enabled = false;
                RunCommand(command);
            }
            catch
            {
                string message = json == "" ? "Please input JSON data" : "Invalid JSON data";
                MessageBox.Show(message, "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                textJson.Focus();
            }
        }

        private void BtnMakeCommand_Click(object sender, EventArgs e)
        {
            JObject args = new Command().InputBox();
            if (args != null)
            {
                JObject command = MakeFullCommand(args);
                textJson.Text = command.ToString(Formatting.Indented);
            }
        }

        private void BtnLoadJson_Click(object sender, EventArgs e)
        {
            OpenFileDialog fdlg = new OpenFileDialog();
            fdlg.Title = "Select JSON File";
            fdlg.InitialDirectory = Path.GetDirectoryName(Application.ExecutablePath);
            fdlg.Filter = "JSON file (*.json)|*.json|All files (*.*)|*.*";
            fdlg.RestoreDirectory = true;
            if (fdlg.ShowDialog() == DialogResult.OK)
            {
                string json = "";
                using (var reader = new StreamReader(fdlg.FileName))
                {
                    while (!reader.EndOfStream)
                    {
                        json += reader.ReadLine() + Environment.NewLine;
                    }
                }
                try
                {
                    JObject.Parse(json);
                }
                catch
                {
                    MessageBox.Show("Invalid JSON File", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    return;
                }
                textJson.Text = json;
            }
        }

        private void BtnStartRecord_Click(object sender, EventArgs e)
        {
            JObject command = null;
            if (status == STOPPED)
            {
                command = new JObject { ["action"] = STARTRECORD };
            }
            else if (status == RECORDING)
            {
                command = new JObject { ["action"] = PAUSERECORD };
            }
            else if (status == RECORDPAUSED)
            {
                command = new JObject { ["action"] = RESUMERECORD };
            }

            if (command != null)
            {
                RunCommand(MakeFullCommand(command));
            }
        }

        private void BtnStopRecord_Click(object sender, EventArgs e)
        {
            if (status == RECORDING || status == RECORDPAUSED)
            {
                JObject command = new JObject { ["action"] = STOPRECORD };
                RunCommand(MakeFullCommand(command));
            }
        }

        private void BtnStartPlay_Click(object sender, EventArgs e)
        {
            JObject command = null;
            if (status == STOPPED)
            {
                command = new JObject { ["action"] = STARTPLAY };
                string json = textJson.Text;
                try
                {
                    command.Merge(new JObject
                    {
                        ["params"] = JObject.Parse(json)
                    });
                }
                catch
                {
                    if (json != "")
                    {
                        MessageBox.Show("Invalid JSON data", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                        textJson.Focus();
                        return;
                    }
                }
            }
            else if (status == PLAYING || status == AUTOPLAYING)
            {
                command = new JObject { ["action"] = PAUSEPLAY };
            }
            else if (status == PLAYPAUSED || status == AUTOPLAYPAUSED)
            {
                command = new JObject { ["action"] = RESUMEPLAY };
            }

            if (command != null)
            {
                RunCommand(MakeFullCommand(command));
            }
        }

        private void BtnStopPlay_Click(object sender, EventArgs e)
        {
            if (status == PLAYING || status == PLAYPAUSED ||
                status == AUTOPLAYING || status == AUTOPLAYPAUSED)
            {
                JObject command = new JObject { ["action"] = STOPPLAY };
                RunCommand(MakeFullCommand(command));
            }
        }

        private void BtnClearLogs_Click(object sender, EventArgs e)
        {
            textLogs.Text = "";
        }

        private void BtnPassword_Click(object sender, EventArgs e)
        {
            new GetPassword(ENCRYPTION_SEED).ShowDialog();
        }

        private void BtnReset_Click(object sender, EventArgs e)
        {
            btnRunCommand.Text = "Run Command";
            btnRunCommand.Enabled = true;
            btnStartRecord.Text = "Start Record";
            btnStartRecord.Enabled = true;
            btnStopRecord.Enabled = false;
            btnStartPlay.Text = "Start Play";
            btnStartPlay.Enabled = true;
            btnStopPlay.Enabled = false;
        }
        /*** End Form Events ***/

        private void SaveLog(string type, string log)
        {
            if (string.IsNullOrEmpty(log)) return;
            string time = DateTime.Now.ToString("[MM.dd.yyyy HH:mm:ss]");
            log = time + ": {" + type + "}: " + log;

            textLogs.Text += log + Environment.NewLine;
            using (StreamWriter outputFile = new StreamWriter(LOG_FILE, true))
            {
                outputFile.WriteLine(log);
            }
        }

        private void SaveRecordedAction(JObject action)
        {
            JObject newActions = null;
            if (action != null)
            {
                string json = "";
                using (var reader = new StreamReader(RECORDED_ACTIONS_FILE))
                {
                    while (!reader.EndOfStream)
                    {
                        json += reader.ReadLine();// + Environment.NewLine;
                    }
                }
                try
                {
                    newActions = JObject.Parse(json);
                    ((JArray)newActions["newActions"]).Add(action);
                }
                catch
                {
                }
            }
            if (newActions == null)
            {
                newActions = new JObject
                {
                    ["newActions"] = new JArray() {}
                };
                if (action != null)
                {
                    ((JArray)newActions["newActions"]).Add(action);
                }
            }
            using (StreamWriter outputFile = new StreamWriter(RECORDED_ACTIONS_FILE))
            {
                outputFile.WriteLine(newActions.ToString(Formatting.Indented));
            }
        }


        /*** Start Interact with Extension ***/
        private void SendMessage(JObject message)
        {
            byte[] bytes = Encoding.UTF8.GetBytes(message.ToString(Formatting.None));
            Stream stdout = Console.OpenStandardOutput();

            stdout.WriteByte((byte)((bytes.Length >> 0) & 0xFF));
            stdout.WriteByte((byte)((bytes.Length >> 8) & 0xFF));
            stdout.WriteByte((byte)((bytes.Length >> 16) & 0xFF));
            stdout.WriteByte((byte)((bytes.Length >> 24) & 0xFF));
            stdout.Write(bytes, 0, bytes.Length);
            stdout.Flush();
        }

        private JObject MakeFullCommand(JObject args)
        {
            JObject command = new JObject
            {
                ["type"] = "command",
                ["command"] = new JObject
                {
                    ["id"] = messageId++,
                    ["jobId"] = jobId++,
                    ["taskId"] = taskId++,
                    ["serverVersion"] = SERVER_VERSION,
                    ["buildDate"] = BUILD_DATE
                }
            };
            command["command"].Value<JObject>().Merge(args);
            return command;
        }

        private void RunCommand(JObject command)
        {
            SaveLog("request", "Send request: " + command.ToString(Formatting.None));
            SendMessage(command);
        }

        private void MainThread()
        {
            JObject message;
            while ((message = ReadMessage()) != null)
            {
                MessageHandler(message);
            }
        }

        private JObject ReadMessage()
        {
            Stream stdin = Console.OpenStandardInput();

            byte[] lengthBytes = new byte[4];
            stdin.Read(lengthBytes, 0, 4);

            char[] buffer = new char[BitConverter.ToInt32(lengthBytes, 0)];
            using (StreamReader reader = new StreamReader(stdin))
            {
                if (reader.Peek() >= 0)
                {
                    reader.Read(buffer, 0, buffer.Length);
                }
            }
            return JsonConvert.DeserializeObject<JObject>(new string(buffer));
        }

        private void MessageHandler(JObject message)
        {
            string type, log;
            try
            {
                type = (string)message["type"];
                if (type == "CheckConnection")
                {
                    SendMessage(new JObject
                    {
                        ["type"] = "CheckedConnection",
                        ["seed"] = ENCRYPTION_SEED,
                    });
                    return;
                }
                string current_status = (string)message["status"];
                if (type == "command" || type == "newAction")
                {
                    JObject result = (JObject)message["result"];
                    // Save recorded actions in json file
                    if (type == "command" && (string)message["action"] == STARTRECORD)
                    {
                        SaveRecordedAction(null);
                    }
                    type = (string)result["status"] == "error" ? "error" : "response";
                    log = message.ToString(Formatting.None);
					if (type == "response") log = "Received response: " + log;
                }
                else if (type == "recordingAction")
                {
                    message["type"] = "newAction";
                    SaveRecordedAction(message);
                    type = "newAction";
                    log = message.ToString(Formatting.None);
                }
                else //info, error
                {
                    log = (string)message["details"];
                }
                if (!string.IsNullOrEmpty(current_status)) status = current_status;
            }
            catch
            {
                type = "error"; log = "Unknown message received.";
            }
            SaveLog(type, log);

            if (status == RECORDING || status == RECORDPAUSED)
            {
                btnRunCommand.Enabled = false;
                btnStartRecord.Text = status == RECORDING ? "Pause Record" : "Resume Record";
                btnStartRecord.Enabled = true;
                btnStopRecord.Enabled = true;
                btnStartPlay.Enabled = false;
                btnStopPlay.Enabled = false;
            }
            else if (status == PLAYING || status == PLAYPAUSED || status == AUTOPLAYING || status == AUTOPLAYPAUSED)
            {
                btnRunCommand.Text = status == PLAYING ? "Run Action" : "Run Command";
                btnRunCommand.Enabled = status != AUTOPLAYING;
                btnStartRecord.Enabled = false;
                btnStopRecord.Enabled = false;
                btnStartPlay.Text = status == PLAYING || status == AUTOPLAYING ? "Pause Play" : "Resume Play";
                btnStartPlay.Enabled = true;
                btnStopPlay.Enabled = true;
            }
            else if (status == RUNNING || status == PLAYPAUSEDRUNNING || status == AUTOPLAYPAUSEDRUNNING)
            {
                btnRunCommand.Enabled = false;
                btnStartRecord.Enabled = false;
                btnStopRecord.Enabled = false;
                btnStartPlay.Enabled = false;
                btnStopPlay.Enabled = false;
            }
            else //STOPPED
            {
                btnRunCommand.Text = "Run Command";
                btnRunCommand.Enabled = true;
                btnStartRecord.Text = "Start Record";
                btnStartRecord.Enabled = true;
                btnStopRecord.Enabled = false;
                btnStartPlay.Text = "Start Play";
                btnStartPlay.Enabled = true;
                btnStopPlay.Enabled = false;
            }
        }
        /*** End Interact with Extension ***/
    }
}
