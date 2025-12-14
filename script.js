
const plestwait = document.getElementById("myH3");

// the main function
function generateImage() {

    // the main inputs and outputs
    const input = document.getElementById("input");
    const img = document.getElementById("image");
    const dobutton = document.getElementById("dobutton");
    const prompt = input.value;

    // empty the image whene user searche for another image
    img.src="";

    // hide the dowloand button when the program is generating another image
    if(plestwait.style.display = "block") {
        dobutton.style.display = "none";    
    }

    // check if the input value is empty
    if (!prompt) {
    alert("please write something");
    return;
    }

    // show a please wait word to user before the image load
    plestwait.style.display = "block";

    // get image url from api pollinations
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=256&height=256`;

    // link the ikage source with the image api link
    img.src = url;

    // empty the input
    input.value = "";

    // function after the image load 
    img.onload = () => {
        // show the dowloand button
        dobutton.style.display = "block";
        dobutton.onclick = () => downloadImage(url);
        // hide the "please wait" 
        plestwait.style.display = "none";
    }
}

// dowloand image function 
function downloadImage(url){
    const a = document.createElement("a");
    a.href = url;
    a.download = "pollinations-image.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}
