function upDate(previewPic) {
  console.log("upDate triggered");
  console.log("ALT:", previewPic.alt);
  console.log("SRC:", previewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
  console.log("unDo triggered");

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent =
    "Наведите курсор на изображение ниже, чтобы отобразить его здесь";
}
