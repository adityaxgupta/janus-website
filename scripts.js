function openTab(evt, tabname){
    var i, tabcontent, tabs;

    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i<tabcontent.length; i++)
    {
        tabcontent[i].style.display = "none";
    }

    tabs = document.getElementsByClassName("tabs")
    for (i = 0; i<tabs.length; i++)
    {
        tabs[i].className = tabs[i].className.replace(" active", "");
    }

    document.getElementById(tabname).style.display = "block";
    evt.currentTarget.className +=" active";
}

document.getElementById("defaultOpen").click(); //.click method is used to programatically simulate a click action