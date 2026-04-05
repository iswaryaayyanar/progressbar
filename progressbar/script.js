let progress = 0;

function increaseProgress() {
    if (progress < 100) {
        progress += 10;
        document.getElementById("progress").style.width = progress + "%";
    }
    else progress = 0;
}