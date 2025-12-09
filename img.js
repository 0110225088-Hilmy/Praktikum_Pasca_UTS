function showImage() {
    const select = document.getElementById("imageSelect");
    const img = document.getElementById("preview");

    const fileName = select.value;

    if (fileName === "") {
        img.style.display = "none";
        return;
    }

    img.src = "img/" + fileName;
    img.style.display = "block";

    alert("Ini gambar " + fileName);
}
