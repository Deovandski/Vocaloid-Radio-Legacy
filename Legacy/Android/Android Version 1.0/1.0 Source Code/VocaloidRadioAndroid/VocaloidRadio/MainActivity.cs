using System;
using Android.App;
using Android.Content;
using Android.Runtime;
using Android.Views;
using Android.Widget;
using Android.OS;
using VocaloidRadio.Services;
using Android.Webkit;

namespace VocaloidRadio
{
    [Activity(Label = "Vocaloid Radio", MainLauncher = true, Icon = "@drawable/icon")]
    public class MainActivity : Activity
    {
        protected override void OnCreate(Bundle bundle)
        {
            base.OnCreate(bundle);

            // Set our view from the "main" layout resource
            SetContentView(Resource.Layout.Main);

			// Get a reference to the button
			var goToSecond = FindViewById<Button> (Resource.Id.webViewPage);
            var play = FindViewById<Button>(Resource.Id.playButton);
            var stop = FindViewById<Button>(Resource.Id.stopButton);
			var webView = FindViewById<WebView> (Resource.Id.webView1);

			// SetUp main Webview
			string url = "file:///android_asset/SongInformation.html";
			webView.Settings.JavaScriptEnabled = true;
			webView.SetWebChromeClient (new WebChromeClient ());
			webView.LoadUrl(url);

			// Add Handlers
            play.Click += (sender, args) => SendAudioCommand(StreamingBackgroundService.ActionPlay);
            stop.Click += (sender, args) => SendAudioCommand(StreamingBackgroundService.ActionStop);

			// You can use either this short form of StartActivity, which will create 
			//an intent internally, or the long form shown below.           
			goToSecond.Click += (sender, e) => {StartActivity (typeof(SecondActivity)); };

        }

     private void SendAudioCommand(string action)
        {
            var intent = new Intent(action);
            StartService(intent);
        }
    }
}

