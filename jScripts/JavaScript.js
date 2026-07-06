// מערכים גלובליים
const images = ["studyImg", "travelImg", "abroadImg"];
const paths = ["לימודים", "טיול בעולם", "עבודה בחו״ל"];
const checkBoxes = ["money", "experience", "culture"];
const checkText = ["להרוויח כסף", "לצבור ניסיון", "להכיר תרבויות"];

// פונקציה המציגה את התמונה המתאימה למסלול שנבחר
function showImage()
{
    const pathButtons = document.getElementsByName("path");

    // הסתרת כל התמונות
    for(let i = 0; i < images.length; i++)
    {
        document.getElementById(images[i]).style.display = "none";
    }

    // הצגת התמונה שנבחרה
    for(let i = 0; i < pathButtons.length; i++)
    {
        if(pathButtons[i].checked == true)
        {
            document.getElementById(images[i]).style.display = "block";
        }
    }

    checkFormGame();
}

// פונקציה הבודקת האם ניתן להפעיל את כפתור האישור
function checkFormGame()
{
    let userName = document.getElementById("userName").value;
    const pathButtons = document.getElementsByName("path");
    let isPathSelected = false;

    // בדיקה האם נבחר אחד מהמסלולים
    for(let i = 0; i < pathButtons.length; i++)
    {
        if(pathButtons[i].checked == true)
        {
            isPathSelected = true;
        }
    }

    if(userName != "" && isPathSelected == true)
    {
        document.getElementById("okButton").disabled = false;
        document.getElementById("okButton").style.opacity = "1";
    }
    else
    {
        document.getElementById("okButton").disabled = true;
        document.getElementById("okButton").style.opacity = "0.5";
    }
}

// פונקציה המדגישה את התמונות לפי תיבות הסימון
function markImages()
{
    // איפוס המסגרות
    for(let i = 0; i < images.length; i++)
    {
        document.getElementById(images[i]).style.border = "none";
    }

    // הוספת מסגרת לתמונות המתאימות
    for(let i = 0; i < checkBoxes.length; i++)
    {
        if(document.getElementById(checkBoxes[i]).checked == true)
        {
            document.getElementById(images[i]).style.border = "5px solid #2F5D50";
        }
    }
}

// פונקציה המציגה את הסיכום
function showResult()
{
    let userName = document.getElementById("userName").value;
    const pathButtons = document.getElementsByName("path");

    let path = "";
    let text = "";

    // מציאת המסלול שנבחר
    for(let i = 0; i < pathButtons.length; i++)
    {
        if(pathButtons[i].checked == true)
        {
            path = paths[i];
        }
    }

    // בניית רשימת ההעדפות שנבחרו
    for(let i = 0; i < checkBoxes.length; i++)
    {
        if(document.getElementById(checkBoxes[i]).checked == true)
        {
            text = text + checkText[i] + ", ";
        }
    }

    if(text == "")
    {
        text = "לא סומנו העדפות נוספות";
    }

    document.getElementById("resultBox").innerHTML =
        userName + ", בחרתם במסלול: " + path +
        "<br>חשוב לכם בדרך: " + text +
        "<br>בהצלחה בצעד הבא שלכם!";
}