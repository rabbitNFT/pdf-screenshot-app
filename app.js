// PDF.js configuration
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// Detect if running in iframe (Discord embedding)
if (window.self !== window.top) {
    document.body.classList.add('embedded');
}

// DOM elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadSection = document.getElementById('uploadSection');
const infoSection = document.getElementById('infoSection');
const progressSection = document.getElementById('progressSection');
const resultsSection = document.getElementById('resultsSection');
const fileName = document.getElementById('fileName');
const pageCount = document.getElementById('pageCount');
const convertBtn = document.getElementById('convertBtn');
const changeFileBtn = document.getElementById('changeFileBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const imageGrid = document.getElementById('imageGrid');
const downloadAllBtn = document.getElementById('downloadAllBtn');

let pdfDocument = null;
let imageDataList = [];

// Upload area click
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// File input change
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
});

// Drag and drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
        handleFile(file);
    } else {
        alert('PDFファイルをドロップしてください');
    }
});

// Change file button
changeFileBtn.addEventListener('click', () => {
    resetApp();
});

// Convert button
convertBtn.addEventListener('click', () => {
    convertPdfToImages();
});

// Download all button
downloadAllBtn.addEventListener('click', () => {
    downloadAllAsZip();
});

// Upload new button
const uploadNewBtn = document.getElementById('uploadNewBtn');
uploadNewBtn.addEventListener('click', () => {
    resetApp();
});

// Handle file upload
async function handleFile(file) {
    try {
        fileName.textContent = file.name;

        const arrayBuffer = await file.arrayBuffer();
        pdfDocument = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

        const numPages = pdfDocument.numPages;
        pageCount.textContent = `全 ${numPages} ページ`;

        uploadSection.style.display = 'none';
        infoSection.style.display = 'block';
    } catch (error) {
        console.error('PDFの読み込みエラー:', error);
        alert('PDFファイルの読み込みに失敗しました');
    }
}

// Convert PDF to images
async function convertPdfToImages() {
    if (!pdfDocument) return;

    infoSection.style.display = 'none';
    progressSection.style.display = 'block';
    resultsSection.style.display = 'none';
    imageDataList = [];

    const numPages = pdfDocument.numPages;
    progressFill.style.width = '0%';
    progressText.textContent = `0 / ${numPages} ページ`;

    try {
        for (let pageNum = 1; pageNum <= numPages; pageNum++) {
            const page = await pdfDocument.getPage(pageNum);
            const imageData = await renderPageToImage(page, pageNum);
            imageDataList.push(imageData);

            // Update progress
            const progress = (pageNum / numPages) * 100;
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `${pageNum} / ${numPages} ページ`;

            // Small delay for UI update
            await new Promise(resolve => setTimeout(resolve, 50));
        }

        showResults();
    } catch (error) {
        console.error('変換エラー:', error);
        alert('画像への変換中にエラーが発生しました');
        resetApp();
    }
}

// Render a single page to image
async function renderPageToImage(page, pageNum) {
    const scale = 2.0; // Higher quality
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({
        canvasContext: context,
        viewport: viewport
    }).promise;

    return new Promise((resolve) => {
        canvas.toBlob((blob) => {
            resolve({
                pageNum,
                blob,
                dataUrl: canvas.toDataURL('image/png')
            });
        }, 'image/png');
    });
}

// Show results
function showResults() {
    progressSection.style.display = 'none';
    resultsSection.style.display = 'block';
    imageGrid.innerHTML = '';

    imageDataList.forEach((imageData, index) => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.style.animationDelay = `${index * 0.05}s`;

        card.innerHTML = `
            <img src="${imageData.dataUrl}" alt="Page ${imageData.pageNum}" class="image-preview">
            <div class="image-card-footer">
                <span class="page-label">ページ ${imageData.pageNum}</span>
                <button class="btn-download" data-index="${index}">
                    <span class="btn-icon">💾</span>
                    保存
                </button>
            </div>
        `;

        imageGrid.appendChild(card);
    });

    // Add download button listeners
    document.querySelectorAll('.btn-download').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.currentTarget.getAttribute('data-index'));
            downloadSingleImage(index);
        });
    });
}

// Download single image
function downloadSingleImage(index) {
    const imageData = imageDataList[index];
    const link = document.createElement('a');
    link.href = imageData.dataUrl;
    link.download = `page_${imageData.pageNum}.png`;
    link.click();
}

// Download all as ZIP
async function downloadAllAsZip() {
    const zip = new JSZip();
    const folder = zip.folder('pdf_screenshots');

    imageDataList.forEach((imageData) => {
        folder.file(`page_${imageData.pageNum}.png`, imageData.blob);
    });

    try {
        downloadAllBtn.disabled = true;
        downloadAllBtn.innerHTML = '<span class="btn-icon">⏳</span> ZIP作成中...';

        const content = await zip.generateAsync({ type: 'blob' });
        saveAs(content, 'pdf_screenshots.zip');

        downloadAllBtn.disabled = false;
        downloadAllBtn.innerHTML = '<span class="btn-icon">📦</span> 全て一括ダウンロード (ZIP)';
    } catch (error) {
        console.error('ZIP作成エラー:', error);
        alert('ZIPファイルの作成に失敗しました');
        downloadAllBtn.disabled = false;
        downloadAllBtn.innerHTML = '<span class="btn-icon">📦</span> 全て一括ダウンロード (ZIP)';
    }
}

// Reset app
function resetApp() {
    pdfDocument = null;
    imageDataList = [];
    fileInput.value = '';
    uploadSection.style.display = 'block';
    infoSection.style.display = 'none';
    progressSection.style.display = 'none';
    resultsSection.style.display = 'none';
}
