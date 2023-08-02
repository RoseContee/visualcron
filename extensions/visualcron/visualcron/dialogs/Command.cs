using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace visualcron.dialogs
{
    public partial class Command : Form
    {
        /*** Action Constant Start ***/
        const string CLICKELEMENT = "clickElement", CHECKELEMENT = "checkElement", EXTRACTDATA = "extractData";
        const string POPULATEFIELD = "populateField", SELECTELEMENT = "selectElement", EXTRACTTABLE = "extractTable";
        const string WAITELEMENT = "waitElement", ELEMENTEXISTS = "elementExists", WAITATTRIBUTECHANGE = "waitAttributeChange";
        const string PRINTPAGE = "printPage", PAGESOURCE = "pageSource", DOWNLOADFILE = "downloadFile";
        const string NAVIGATETOURL = "navigateToURL", NEWTAB = "newTab", CHANGETAB = "changeTab";

        const string CLOSETAB = "closeTab", SCREENSHOT = "screenshot", PROXYSETTING = "proxySetting";
        /*** Action Constant End ***/


        string action;
        JObject command = null;

        public Command()
        {
            InitializeComponent();
        }

        public JObject InputBox()
        {
            radioClickElement.Checked = true;
            if (ShowDialog() == DialogResult.OK)
            {
                return command;
            }
            return null;
        }

        private void RadioAction_CheckedChanged(object sender, EventArgs e)
        {
            RadioButton radio = (RadioButton)sender;
            if (radio.Checked)
            {
                ToggleControls(action = radio.Text);
            }
        }

        private void ToggleControls(string action)
        {
            groupDownloadBy.Enabled =
            radioByClick.Enabled =
            radioByURL.Enabled = action == DOWNLOADFILE;

            groupSearchType.Enabled =
            radioByName.Enabled =
            radioByIndex.Enabled = Array.Find(new string[]
                {
                    CHANGETAB, CLOSETAB
                }, a => a == action) != null;

            radioCurrent.Enabled = action == CLOSETAB;

            groupType.Enabled =
            radioPage.Enabled =
            radioWindow.Enabled = action == SCREENSHOT;

            textSelector.Enabled = labelSelector.Enabled = Array.Find(new string[]
                {
                    CLICKELEMENT, CHECKELEMENT,
                    EXTRACTDATA, POPULATEFIELD, SELECTELEMENT,
                    EXTRACTTABLE, WAITELEMENT, ELEMENTEXISTS,
                    WAITATTRIBUTECHANGE
                }, a => a == action) != null
                || (action == DOWNLOADFILE && radioByClick.Checked);

            textURL.Enabled = labelURL.Enabled = action == NAVIGATETOURL
                || (action == DOWNLOADFILE && radioByURL.Checked);

            textValue.Enabled = labelValue.Enabled = action == POPULATEFIELD;

            textTabName.Enabled = labelTabName.Enabled = Array.Find(new string[]
                {
                    CHANGETAB, CLOSETAB
                }, a => a == action) != null && radioByName.Checked;

            numTabIndex.Enabled = labelTabIndex.Enabled = Array.Find(new string[]
                {
                    CHANGETAB, CLOSETAB
                }, a => a == action) != null && radioByIndex.Checked;

            checkChecked.Enabled = action == CHECKELEMENT;

            checkSelect.Enabled =
            checkSelfFocus.Enabled = action == SELECTELEMENT;

            checkIsEncrypted.Enabled = action == POPULATEFIELD;

            checkIsIncognito.Enabled = action == NEWTAB;

            checkDirect.Enabled = action == PROXYSETTING;

            checkIncludeColumnNames.Enabled = action == EXTRACTTABLE;

            textAttribute.Enabled = labelAttribute.Enabled = Array.Find(new string[]
                {
                    EXTRACTDATA, WAITATTRIBUTECHANGE
                }, a => a == action) != null;

            textScheme.Enabled = labelScheme.Enabled =
            textHost.Enabled = labelHost.Enabled =
            numPort.Enabled = labelPort.Enabled =
            textUsername.Enabled = labelUsername.Enabled =
            textPassword.Enabled = labelPassword.Enabled = action == PROXYSETTING && !checkDirect.Checked;

            textRowSeparator.Enabled = labelRowSeparator.Enabled =
            textColumnSeparator.Enabled = labelColumnSeparator.Enabled =
            textTextQualifierChar.Enabled = labelTextQualifierChar.Enabled = action == EXTRACTTABLE;

            numTypingSpeed.Enabled = labelTypingSpeed.Enabled = action == POPULATEFIELD;

            numWaitElement.Enabled = labelWaitElement.Enabled = Array.Find(new string[]
                {
                    CLICKELEMENT, CHECKELEMENT,
                    EXTRACTDATA, POPULATEFIELD, SELECTELEMENT,
                    EXTRACTTABLE, WAITELEMENT, WAITATTRIBUTECHANGE
                }, a => a == action) != null
                || (action == DOWNLOADFILE && radioByClick.Checked);

            numTimeout.Enabled = labelTimeout.Enabled = action == WAITATTRIBUTECHANGE;
        }

        private void RadioParam_CheckedChanged(object sender, EventArgs e)
        {
            RadioButton radio = (RadioButton)sender;
            if (radio.Checked)
            {
                ToggleParamControls();
            }
        }

        private void CheckDirect_CheckedChanged(object sender, EventArgs e)
        {
            ToggleParamControls();
        }

        private void ToggleParamControls()
        {
            textSelector.Enabled = labelSelector.Enabled = action == DOWNLOADFILE && radioByClick.Checked;
            textURL.Enabled = labelURL.Enabled = action == DOWNLOADFILE && radioByURL.Checked;
            textTabName.Enabled = labelTabName.Enabled = (action == CHANGETAB || action == CLOSETAB) && radioByName.Checked;
            numTabIndex.Enabled = labelTabIndex.Enabled = (action == CHANGETAB || action == CLOSETAB) && radioByIndex.Checked;
            textScheme.Enabled = labelScheme.Enabled =
            textHost.Enabled = labelHost.Enabled =
            numPort.Enabled = labelPort.Enabled =
            textUsername.Enabled = labelUsername.Enabled =
            textPassword.Enabled = labelPassword.Enabled = action == PROXYSETTING && !checkDirect.Checked;
            numWaitElement.Enabled = labelWaitElement.Enabled = action == DOWNLOADFILE && radioByClick.Checked;
        }

        private void BtnOK_Click(object sender, EventArgs e)
        {
            if (textSelector.Text == "" &&
                (Array.Find(new string[]
                {
                    CLICKELEMENT, CHECKELEMENT,
                    EXTRACTDATA, POPULATEFIELD, SELECTELEMENT,
                    EXTRACTTABLE, WAITELEMENT, ELEMENTEXISTS,
                    WAITATTRIBUTECHANGE
                }, a => a == action) != null
                || (action == DOWNLOADFILE && radioByClick.Checked)))
            {
                MessageBox.Show("Please input selector");
                textSelector.Focus();
                return;
            }
            if (textURL.Text == "" &&
                ((action == DOWNLOADFILE && radioByURL.Checked)
                || action == NAVIGATETOURL))
            {
                MessageBox.Show("Please input URL");
                textURL.Focus();
                return;
            }
            if (textTabName.Text == "" &&
                Array.Find(new string[]
                {
                    CHANGETAB, CLOSETAB
                }, a => a == action) != null && radioByName.Checked)
            {
                MessageBox.Show("Please input tab name");
                textTabName.Focus();
                return;
            }
            if (numTabIndex.Text == "" &&
                Array.Find(new string[]
                {
                    CHANGETAB, CLOSETAB
                }, a => a == action) != null && radioByIndex.Checked)
            {
                MessageBox.Show("Please input tab index");
                numTabIndex.Focus();
                return;
            }
            if (textAttribute.Text == "" &&
                Array.Find(new string[]
                {
                    EXTRACTDATA, WAITATTRIBUTECHANGE
                }, a => a == action) != null)
            {
                MessageBox.Show("Please input attribute");
                textAttribute.Focus();
                return;
            }
            if (textScheme.Text == "" && action == PROXYSETTING && !checkDirect.Checked)
            {
                MessageBox.Show("Please input scheme");
                textScheme.Focus();
                return;
            }
            if (textHost.Text == "" && action == PROXYSETTING && !checkDirect.Checked)
            {
                MessageBox.Show("Please input host");
                textHost.Focus();
                return;
            }
            if (numPort.Text == "" && action == PROXYSETTING && !checkDirect.Checked)
            {
                MessageBox.Show("Please input port");
                numPort.Focus();
                return;
            }
            if (textUsername.Text == "" && action == PROXYSETTING && textPassword.Text != "")
            {
                MessageBox.Show("Please input proxy username");
                textUsername.Focus();
                return;
            }
            if (textPassword.Text == "" && action == PROXYSETTING && textUsername.Text != "")
            {
                MessageBox.Show("Please input proxy password");
                textPassword.Focus();
                return;
            }
            if (numTimeout.Text == "" && action == WAITATTRIBUTECHANGE)
            {
                MessageBox.Show("Please input timeout");
                numTimeout.Focus();
                return;
            }

            if (action == CLICKELEMENT)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["waitElement"] = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == CHECKELEMENT)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["checked"]     = checkChecked.Checked,
                        ["waitElement"] = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == DOWNLOADFILE)
            {
                if (radioByClick.Checked)
                {
                    command = new JObject
                    {
                        ["action"] = action,
                        ["params"] = new JObject
                        {
                            ["downloadBy"]  = "byClick",
                            ["selector"]    = textSelector.Text,
                            ["waitElement"] = (int)numWaitElement.Value
                        }
                    };
                }
                else
                {
                    command = new JObject
                    {
                        ["action"] = action,
                        ["params"] = new JObject
                        {
                            ["downloadBy"] = "byURL",
                            ["url"]        = textURL.Text
                        }
                    };
                }
            }
            else if (action == EXTRACTDATA)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["attribute"]   = textAttribute.Text,
                        ["waitElement"] = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == NAVIGATETOURL)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["url"] = textURL.Text
                    }
                };
            }
            else if (action == POPULATEFIELD)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["value"]       = textValue.Text,
                        ["isEncrypted"] = checkIsEncrypted.Checked,
                        ["typingSpeed"] = (int)numTypingSpeed.Value,
                        ["waitElement"] = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == PRINTPAGE || action == PAGESOURCE)
            {
                command = new JObject
                {
                    ["action"] = action
                };
            }
            else if (action == SELECTELEMENT)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["select"]      = checkSelect.Checked,
                        ["selfFocus"]   = checkSelfFocus.Checked,
                        ["waitElement"] = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == NEWTAB)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["isIncognito"] = checkIsIncognito.Checked
                    }
                };
            }
            else if (action == CHANGETAB || action == CLOSETAB)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                    }
                };
                if (radioByName.Checked)
                {
                    command["params"].Value<JObject>().Merge(
                        new JObject
                        {
                            ["searchType"] = "byName",
                            ["tabName"]    = textTabName.Text
                        }
                    );
                }
                else if (radioByIndex.Checked)
                {
                    command["params"].Value<JObject>().Merge(
                        new JObject
                        {
                            ["searchType"] = "byIndex",
                            ["tabIndex"]   = (int)numTabIndex.Value
                        }
                    );
                }
                else if (radioCurrent.Checked)
                {
                    command["params"].Value<JObject>().Merge(
                        new JObject
                        {
                            ["searchType"] = "current"
                        }
                    );
                }
            }
            else if (action == SCREENSHOT)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["type"] = radioWindow.Checked ? "window" : "page"
                    }
                };
            }
            else if (action == PROXYSETTING)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["direct"] = checkDirect.Checked
                    }
                };
                if (!checkDirect.Checked)
                {
                    command["params"].Value<JObject>().Merge(
                        new JObject
                        {
                            ["scheme"] = textScheme.Text,
                            ["host"]   = textHost.Text,
                            ["port"]   = (int)numPort.Value
                        }
                    );
                    if (textUsername.Text != "" && textPassword.Text != "")
                    {
                        command["params"].Value<JObject>().Merge(
                            new JObject
                            {
                                ["username"] = textUsername.Text,
                                ["password"] = textPassword.Text
                            }
                        );
                    }
                }
            }
            else if (action == EXTRACTTABLE)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]           = textSelector.Text,
                        ["includeColumnNames"] = checkIncludeColumnNames.Checked,
                        ["rowSeparator"]       = textRowSeparator.Text,
                        ["columnSeparator"]    = textColumnSeparator.Text,
                        ["textQualifierChar"]  = textTextQualifierChar.Text,
                        ["waitElement"]        = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == WAITELEMENT)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["waitElement"] = (int)numWaitElement.Value
                    }
                };
            }
            else if (action == ELEMENTEXISTS)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"] = textSelector.Text
                    }
                };
            }
            else if (action == WAITATTRIBUTECHANGE)
            {
                command = new JObject
                {
                    ["action"] = action,
                    ["params"] = new JObject
                    {
                        ["selector"]    = textSelector.Text,
                        ["attribute"]   = textAttribute.Text,
                        ["waitElement"] = (int)numWaitElement.Value,
                        ["timeout"]     = (int)numTimeout.Value
                    }
                };
            }
            DialogResult = DialogResult.OK;
        }
    }
}
