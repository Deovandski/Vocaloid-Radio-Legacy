// JScript File

var xmlHttp;
var adress;
var port;

function flyoutinit()
{
    radio = System.Gadget.Settings.read("active");
    splitServer();
    getpage();
}

function splitServer()
{
    var re = new RegExp("^http://");
    work = radio.replace(re,"");
    var re = new RegExp(":");
    work = work.split(":");
    adress = work[0];
    port = work[1];
}

function getpage()
{
    xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
    
    if(xmlHttp==null)
    {
        System.Gadget.Flyout.document.parentWindow.canvas.innerHTML = "We found a problem with AJAX functionality!";
        return;
    }
    var d = new Date();
    url="http://wartimememories.net/shoutreader.php?adres="+adress+"&port="+port+"&t="+d.getTime();
    xmlHttp.open("GET",url,true);
    xmlHttp.onreadystatechange = function()
    {
        if(xmlHttp.readyState == 4)
        {
            str = "<table width='100%'><tr><td bgcolor='Gray' style='font-size: xx-small'>";
            str = str + xmlHttp.responseXML.getElementsByTagName('played')[0].childNodes[0].nodeValue + " : ";
            str = str + xmlHttp.responseXML.getElementsByTagName('title')[0].childNodes[0].nodeValue;
            str = str + "</td></tr>"
            leng = (xmlHttp.responseXML.getElementsByTagName('played').length<10) ? xmlHttp.responseXML.getElementsByTagName('played').length : 10;
            for(i=1; i<leng; i++)
            {
                str = str + "<tr><td bgcolor='Silver' style='font-size: xx-small'>";
                str = str + xmlHttp.responseXML.getElementsByTagName('played')[i].childNodes[0].nodeValue + " : ";
                str = str + xmlHttp.responseXML.getElementsByTagName('title')[i].childNodes[0].nodeValue;
                str = str + "</td></tr>";
            }           
            str = str + "</table>";
            System.Gadget.Flyout.document.parentWindow.canvas.innerHTML =  str;
        }
    }
    xmlHttp.send();
}

