const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const linkDiv = document.getElementById('link');

uploadBtn.addEventListener('click', async () => {
    if (!fileInput.files[0]) {
        alert("Please select a file first!");
        return;
    }
    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
        method: "POST",
        body: formData
    });

    const result = await response.json();
    if (result.success) {
        linkDiv.innerHTML = `<a href="${result.url}" target="_blank">${result.url}</a>`;
    } else {
        linkDiv.textContent = "Upload failed!";
    }
});
