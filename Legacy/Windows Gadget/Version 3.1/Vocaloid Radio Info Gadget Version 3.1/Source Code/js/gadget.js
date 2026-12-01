// The basic core Javascript for the gadget
var player;
var state=1;
var radio = "http://curiosity.shoutca.st:8019/stream";

function gadgetInit()
{
    // To Do : Here you can enter your code to start the gadget
    player = document.getElementById('player');
    player.settings.volume = 80;
        
    // We need to do some gadget spesials like creating the flyouts
    System.Gadget.Flyout.file = "Flyout.htm";
    System.Gadget.settingsUI = "Settings.htm";
    System.Gadget.onSettingsClosed = settingsClosed;
    radioname.innerHTML = System.Gadget.Settings.read("radioname");
}

// We now start the radio in the mediaplayer Active-X class
function startRadio()
{
try{

    if(state == 1)
    {
        player.URL = radio;
        state=0;
        PlayControle.innerHTML = "<img alt=\"Turn off Vocaloid Radio Radio\" src=\"images/StopBut.png\" onmouseover=\"this.src='images/StopButDark.png';\" onmouseout=\"this.src='images/StopBut.png';\" onclick=\"startRadio();\" />";

    }
    else
    {
        player.URL = "";
        state=1;
        PlayControle.innerHTML = "<img alt=\"Turn on Vocaloid Radio Radio\" src=\"images/PlayBut.png\" onmouseover=\"this.src='images/PlayButDark.png';\" onmouseout=\"this.src='images/PlayBut.png';\" onclick=\"startRadio();\" />";
 
 }
}
catch(e){
// alert('An error has occurred: '+e.message)
}
}

function volumeUp()
{
    if(player.settings.volume < 100)
    {
        player.settings.volume = player.settings.volume + 10;
    }
}

function volumeDown()
{
    if(player.settings.volume > 0)
    {
        player.settings.volume = player.settings.volume - 10;
    }
}

// We want to start our playlist flyout when it is not open. Else we close it.
// We do this by checking if System.Gadget.Flyout.show is set to true so the status is visible
function playlist()
{
    if(System.Gadget.Flyout.show)
    {
        System.Gadget.Flyout.show = false;
    }
    else
    {
        System.Gadget.Flyout.show = true;
    }
}

function settingsClosed(event)
{
    if(event.closeAction == event.Action.commit)
    {
        readSettings();
    }
}

// Readsettings get back the original saved states.
function readSettings()
{
    radio = System.Gadget.Settings.read("active");
    radioname.innerHTML = System.Gadget.Settings.read("radioname");
}