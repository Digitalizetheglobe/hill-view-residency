const images = [
"images/banner.png",
"images/about.png",
"images/about1.png",
"images/banner1.png"
];

let index = 0;

function changeImage(){

index++;

if(index >= images.length){
index = 0;
}

document.getElementById("slider").src = images[index];

}

setInterval(changeImage,4000);