const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check previously selected theme
if (localStorage.getItem('portfolio-theme') === 'dark') {
    body.classList.add('dark-mode');
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {

        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('portfolio-theme', 'dark');
        } else {
            localStorage.setItem('portfolio-theme', 'light');
        }

    });
}

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {

        e.preventDefault();

        const name = document.getElementById('name').value;

        formStatus.textContent =
            `Thanks, ${name}! Your message has been received.`;

        contactForm.reset();

    });
}

const folderButtons = document.querySelectorAll('.folder-btn');
const categoryPanels = document.querySelectorAll('.category-panel');
const folderPathText = document.getElementById('current-folder-path');

if (folderButtons.length > 0) {

    folderButtons.forEach((btn) => {

        btn.addEventListener('click', () => {

            // Remove active state from all folders
            folderButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });

            // Hide all category panels
            categoryPanels.forEach((panel) => {
                panel.classList.remove('active');
            });

            // Activate selected folder
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const targetCategory =
                btn.getAttribute('data-category');

            const targetPanel =
                document.getElementById(targetCategory);

            if (targetPanel) {
                targetPanel.classList.add('active');
            }

            // Update retro directory path
            const folderName =
                btn.querySelector('.folder-label').textContent;

            if (folderPathText) {
                folderPathText.textContent =
                    `C:\\Portfolio\\Work\\${folderName}\\`;
            }

        });

    });

}

const projectContent =
    document.getElementById('project-detail-content');

const projectPath =
    document.getElementById('project-path');

if (projectContent) {

    loadProject();

}

function loadProject() {

    // Get project ID from the browser URL
    const urlParams = new URLSearchParams(window.location.search);

    const projectId = urlParams.get('id');

    // Check that the project data file is loaded
    if (typeof PROJECT_DETAILS === 'undefined') {

        projectContent.textContent =
            'Project data could not be loaded.';

        return;

    }

    // Support the original Cultural Table project ID
    const selectedId =
        projectId === 'nm420' ? 'cultural-table' : projectId;

    // Find the selected project
    const project = PROJECT_DETAILS[selectedId];

    // Show a message if the project does not exist
    if (!project || !Object.hasOwn(PROJECT_DETAILS, selectedId)) {

        projectContent.textContent =
            'Project not found. Please return to All Folders.';

        return;

    }

    // Update browser tab title
    document.title = `${project.title} | Wendy's Portfolio`;

    // Clear previous content
    projectContent.innerHTML = '';

    // Get short project name
    const projectName = project.title
        .split(':')[0]
        .replace(/,\s*\d{4}$/, '')
        .trim();

    // Update retro directory path
    if (projectPath) {

        projectPath.textContent =
            `C:\\Portfolio\\Work\\${project.category}\\${projectName}\\`;

    }

    const projectHeader = document.createElement('div');

    projectHeader.className = 'process-header';

    // Project category tag
    const tag = document.createElement('span');

    tag.className = 'project-tag';

    tag.textContent = project.tag || project.category;

    projectHeader.appendChild(tag);

    // Project title
    const title = document.createElement('h1');

    title.textContent = project.title;

    projectHeader.appendChild(title);

    // Dashed divider
    const divider = document.createElement('hr');

    divider.className = 'dashed-divider';

    projectHeader.appendChild(divider);

    // Project description
    const description = document.createElement('p');

    description.textContent = project.summary || '';

    projectHeader.appendChild(description);

    projectContent.appendChild(projectHeader);

    const gallery = document.createElement('div');

    gallery.className = 'process-gallery';

    // Check whether project has media
    if (Array.isArray(project.images) &&
        project.images.length > 0) {

        project.images.forEach((item, index) => {

            if (!item.src) return;

            const figure = document.createElement('figure');

            figure.className = 'process-media';

            // Detect the file format
            const extension = item.src
                .split(/[?#]/)[0]
                .split('.')
                .pop()
                .toLowerCase();

            if (extension === 'pdf') {

                const pdf = document.createElement('iframe');

                pdf.src = item.src;

                pdf.className = 'process-pdf';

                pdf.title = item.alt || 'Project PDF';

                pdf.loading = 'lazy';

                figure.appendChild(pdf);

                // Open PDF in a new tab
                const pdfLink = document.createElement('a');

                pdfLink.href = item.src;

                pdfLink.target = '_blank';

                pdfLink.rel = 'noopener noreferrer';

                pdfLink.className = 'btn-secondary';

                pdfLink.textContent = 'Open Full PDF ↗';

                figure.appendChild(pdfLink);

            }

            else if (
                ['mp4', 'webm', 'ogg', 'ogv'].includes(extension)
            ) {

                const video = document.createElement('video');

                video.src = item.src;

                video.controls = true;

                video.playsInline = true;

                video.preload = 'metadata';

                video.className = 'process-video';

                video.setAttribute(
                    'aria-label',
                    item.alt || project.title
                );

                figure.appendChild(video);

            }

            else if (
                ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg']
                    .includes(extension)
            ) {

                const image = document.createElement('img');

                image.src = item.src;

                image.alt = item.alt || project.title;

                image.loading = index === 0 ? 'eager' : 'lazy';

                image.className = 'process-image';

                figure.appendChild(image);

            }

            else {

                const fileLink = document.createElement('a');

                fileLink.href = item.src;

                fileLink.target = '_blank';

                fileLink.rel = 'noopener noreferrer';

                fileLink.className = 'btn-secondary';

                fileLink.textContent =
                    item.alt || 'Open Project File ↗';

                figure.appendChild(fileLink);

            }

            if (item.caption) {

                const caption =
                    document.createElement('figcaption');

                caption.textContent = item.caption;

                figure.appendChild(caption);

            }

            gallery.appendChild(figure);

        });

    } else {

        // Message for unfinished projects
        const comingSoon = document.createElement('div');

        comingSoon.className = 'process-coming-soon';

        comingSoon.textContent =
            'Project visuals coming soon!';

        gallery.appendChild(comingSoon);

    }

    projectContent.appendChild(gallery);

}
