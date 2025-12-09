using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;
using System.Net;
using System.Diagnostics;
using OpenVpnManagement;
namespace VPN
{
    public partial class Form1 : Form
    {
       
        public static int TogMove;
        public static int MValX;
        public static int MValY;
        public Form1()
        {
            InitializeComponent();
        }

        private void button2_Click(object sender, EventArgs e) //ПОДКЛЮЧИТЬСЯ
        {
            if (comboBox1.Text == "UDP")
            {
                Process OpenVPN = new Process();
                ProcessStartInfo startInfo = new ProcessStartInfo();
                startInfo.WindowStyle = ProcessWindowStyle.Hidden;
                startInfo.FileName = @"C:\Program Files\OpenVPN\bin\openvpn.exe";
                startInfo.Arguments = "--config UDPP.ovpn";
                startInfo.Verb = "runas";
                OpenVPN.StartInfo = startInfo;
                OpenVPN.Start();
                MessageBox.Show("Вы подключены");
            }
        }

        private void button3_Click(object sender, EventArgs e) // ВЫЙТИ
        {
            foreach (var p in Process.GetProcessesByName("openvpn"))
            {
                p.Kill();
            }
        }

        private void panel2_MouseMove(object sender, MouseEventArgs e)
        {
            if (TogMove == 1)
            {
                SetDesktopLocation(MousePosition.X - MValX, MousePosition.Y - MValY);
            }
        }

        private void panel2_MouseDown(object sender, MouseEventArgs e)
        {
            TogMove = 1;
            MValX = e.X;
            MValY = e.Y;
        }

        private void panel2_MouseUp(object sender, MouseEventArgs e)
        {
            TogMove = 0;
        }




        private void button1_Click(object sender, EventArgs e)
        {
            Environment.Exit(0);
        }

        private void comboBox1_SelectedIndexChanged(object sender, EventArgs e) // ВЫБОР
        {

        }


    }
}
