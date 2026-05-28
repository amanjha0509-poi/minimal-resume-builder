// Connect the HTML input boxes to the preview text elements
function setupLivePreview(inputId, previewId, defaultValue) {
    const inputElement = document.getElementById(inputId);
    const previewElement = document.getElementById(previewId);

    // Listen for typing events inside the input field
    inputElement.addEventListener('input', () => {
        if (inputElement.value.trim() === "") {
            previewElement.textContent = defaultValue;
        } else {
            previewElement.textContent = inputElement.value;
        }
    });
}

// Initialize the live mirroring for every single field
setupLivePreview('input-name', 'preview-name', 'YOUR NAME');
setupLivePreview('input-email', 'preview-email', 'email@example.com');
setupLivePreview('input-phone', 'preview-phone', 'phone number');
setupLivePreview('input-github', 'preview-github', 'github link');
setupLivePreview('input-linkedin', 'preview-linkedin', 'linkedin link');
setupLivePreview('input-summary', 'preview-summary', 'Your professional summary will appear here...');
setupLivePreview('input-education', 'preview-education', 'Your education details will appear here...');
setupLivePreview('input-experience', 'preview-experience', 'Your project or work details will appear here...');
setupLivePreview('input-skills', 'preview-skills', 'Your skills will appear here...');

// ==========================================================================
// PRINT / DOWNLOAD FUNCTIONALITY
// ==========================================================================

// Grab the print button element
const printButton = document.getElementById('btn-print');

// Trigger the browser's print dialog window when clicked
printButton.addEventListener('click', () => {
    window.print();
});