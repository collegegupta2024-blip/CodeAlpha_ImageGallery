const images = [
"images/1-1771070123266.webp",
"images/109882.avif",
"images/buy-flowers-online-in-india.jpg",
"images/images.jpeg",
"images/Small-Red-Roses-Bunch_1c573a1e-aeb5-485f-be61-73f96b3f3a33.webp"
];

let currentIndex = 0;

function openLightbox(index){
    currentIndex = index;
    document.getElementById("lightbox").style.display="flex";
    document.getElementById("lightbox-img").src=images[currentIndex];
}

function closeLightbox(){
    document.getElementById("lightbox").style.display="none";
}

function nextImage(){
    currentIndex=(currentIndex+1)%images.length;
    document.getElementById("lightbox-img").src=images[currentIndex];
}

function prevImage(){
    currentIndex=(currentIndex-1+images.length)%images.length;
    document.getElementById("lightbox-img").src=images[currentIndex];
}

function filterSelection(category){

    let items=document.querySelectorAll(".image");

    items.forEach(item=>{

        if(category==="all"){
            item.style.display="block";
        }

        else if(item.classList.contains(category)){
            item.style.display="block";
        }

        else{
            item.style.display="none";
        }

    });

}