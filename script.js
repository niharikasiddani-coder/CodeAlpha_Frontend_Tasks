let images = document.querySelectorAll(".gallery img");
let currentIndex = 0;

function openImage(img) {
    currentIndex = Array.from(images).indexOf(img);
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("fullImg").src = img.src;
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}

function nextImage(event) {
    event.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById("fullImg").src = images[currentIndex].src;
}

function prevImage(event) {
    event.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById("fullImg").src = images[currentIndex].src;
}