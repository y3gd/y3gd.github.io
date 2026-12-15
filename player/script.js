const pickBtn = document.getElementById('pick-folder-btn');
const treeContainer = document.getElementById('tree-container');
const videoPlayer = document.getElementById('video-player');
const placeholder = document.getElementById('player-placeholder');
const currentPathLabel = document.getElementById('current-path');

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mkv', '.mov', '.avi', '.m4v'];
let currentBlobUrl = null;
let activeFileElement = null;

function isVideoFile(filename) {
    const lower = filename.toLowerCase();
    return VIDEO_EXTENSIONS.some(ext => lower.endsWith(ext));
}

// Quét đệ quy toàn bộ cây thư mục
async function scanDirectory(dirHandle, path = '') {
    const folders = [];
    const files = [];

    for await (const entry of dirHandle.values()) {
        const entryPath = path ? `${path}/${entry.name}` : entry.name;
        if (entry.kind === 'directory') {
            const subTree = await scanDirectory(entry, entryPath);
            // Chỉ hiển thị thư mục nếu bên trong có chứa video
            if (subTree.folders.length > 0 || subTree.files.length > 0) {
                folders.push({ name: entry.name, path: entryPath, children: subTree });
            }
        } else if (entry.kind === 'file' && isVideoFile(entry.name)) {
            files.push({ name: entry.name, path: entryPath, handle: entry });
        }
    }

    folders.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    return { folders, files };
}

// Vẽ giao diện cây thư mục giống Drive
function renderTree(node, container, isRoot = false) {
    node.folders.forEach(folder => {
        const folderDiv = document.createElement('div');
        folderDiv.className = 'folder-item';
        if (isRoot) folderDiv.classList.add('open');

        const titleDiv = document.createElement('div');
        titleDiv.className = 'folder-title';
        titleDiv.innerHTML = `<span>📁</span> <span>${folder.name}</span>`;

        const childrenDiv = document.createElement('div');
        childrenDiv.className = 'folder-children';

        titleDiv.addEventListener('click', () => {
            folderDiv.classList.toggle('open');
        });

        folderDiv.appendChild(titleDiv);
        folderDiv.appendChild(childrenDiv);
        container.appendChild(folderDiv);

        renderTree(folder.children, childrenDiv, false);
    });

    node.files.forEach(file => {
        const fileDiv = document.createElement('div');
        fileDiv.className = 'file-item';
        fileDiv.innerHTML = `<span>🎬</span> <span>${file.name}</span>`;
        fileDiv.title = file.name;

        fileDiv.addEventListener('click', () => playVideo(file, fileDiv));
        container.appendChild(fileDiv);
    });
}

// Phát video khi bấm vào tệp
async function playVideo(fileObj, element) {
    try {
        const file = await fileObj.handle.getFile();

        if (currentBlobUrl) {
            URL.revokeObjectURL(currentBlobUrl);
        }

        currentBlobUrl = URL.createObjectURL(file);
        videoPlayer.src = currentBlobUrl;
        videoPlayer.style.display = 'block';
        placeholder.style.display = 'none';
        currentPathLabel.textContent = fileObj.path;

        if (activeFileElement) {
            activeFileElement.classList.remove('active');
        }
        element.classList.add('active');
        activeFileElement = element;

        videoPlayer.play();
    } catch (err) {
        alert('Không thể mở tệp video này: ' + err.message);
    }
}

// Sự kiện bấm nút chọn thư mục gốc
pickBtn.addEventListener('click', async () => {
    if (!('showDirectoryPicker' in window)) {
        alert('Trình duyệt của bạn chưa hỗ trợ chọn thư mục trực tiếp. Hãy dùng Chrome, Edge hoặc Cốc Cốc trên máy tính.');
        return;
    }

    try {
        const rootHandle = await window.showDirectoryPicker();
        treeContainer.innerHTML = '<p class="empty-hint">Đang quét thư mục...</p>';

        const treeData = await scanDirectory(rootHandle, rootHandle.name);
        treeContainer.innerHTML = '';

        if (treeData.folders.length === 0 && treeData.files.length === 0) {
            treeContainer.innerHTML = '<p class="empty-hint">Không tìm thấy tệp video nào trong thư mục này.</p>';
            return;
        }

        renderTree(treeData, treeContainer, true);
    } catch (err) {
        if (err.name !== 'AbortError') {
            console.error(err);
        }
    }
});
