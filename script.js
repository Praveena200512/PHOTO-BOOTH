var video = document.getElementById("video");
var captureBtn = document.getElementById("capture-btn");
var photosContainer = document.getElementById("photos");
var timerInput = document.getElementById("timer");

// Open camera
navigator.mediaDevices.getUserMedia({ video: true })
.then(stream => {
    video.srcObject = stream;
})
.catch(() => {
    alert("Camera access denied");
});

// Capture button click
captureBtn.addEventListener("click", () => {
    var timer = parseInt(timerInput.value);

    if (timer > 0) {
        captureBtn.disabled = true;

        var countdown = setInterval(() => {
            captureBtn.textContent = `Capture (${timer})`;
            timer--;

            if (timer < 0) {
                clearInterval(countdown);
                captureBtn.textContent = "Capture";
                captureBtn.disabled = false;
                capturePhoto();
            }
        }, 1000);
    } else {
        capturePhoto();
    }
});

function capturePhoto() {
    var canvas = document.createElement("canvas");
    var context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // ✅ Correct variable name
    var dataURL = canvas.toDataURL("image/png");

    var photoDiv = document.createElement("div");
    photoDiv.classList.add("photo");

    var img = document.createElement("img");
    img.src = dataURL;
    photoDiv.appendChild(img);

    var downloadBtn = document.createElement("button");
    downloadBtn.textContent = "Download";
    downloadBtn.addEventListener("click", () => {
        var a = document.createElement("a");
        a.href = dataURL;
        a.download = "photo.png";
        a.click();
    });

    photoDiv.appendChild(downloadBtn);
    photosContainer.appendChild(photoDiv);
}
