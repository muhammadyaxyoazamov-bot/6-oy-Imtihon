// ===== FILE UPLOAD & MEDIA FUNCTIONALITY =====

// DOM Elements
const imageInput = document.getElementById('imageInput');
const videoInput = document.getElementById('videoInput');
const mediaModal = document.getElementById('mediaModal');
const mediaModalBody = document.getElementById('mediaModalBody');
const mediaModalClose = document.getElementById('mediaModalClose');
const uploadZone = document.getElementById('uploadZone');
const videoPlayCard = document.querySelector('.video-play-card');

// Initialize upload functionality
document.addEventListener('DOMContentLoaded', () => {
    initFileUploads();
    initModal();
    initUploadZone();
    initAllButtons();
});

// ===== FILE UPLOAD =====
function initFileUploads() {
    // Image upload button click
    const imageButtons = document.querySelectorAll('[data-upload="image"]');
    imageButtons.forEach(btn => {
        btn.addEventListener('click', () => imageInput.click());
    });

    // Video upload button click
    const videoButtons = document.querySelectorAll('[data-upload="video"]');
    videoButtons.forEach(btn => {
        btn.addEventListener('click', () => videoInput.click());
    });

    // Handle image selection
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleImageUpload(file);
        }
    });

    // Handle video selection
    videoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleVideoUpload(file);
        }
    });
}

function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        showMediaModal(`<img src="${e.target.result}" alt="Yuklangan rasm" style="max-width: 100%; max-height: 80vh; border-radius: 12px;">`);
    };
    reader.readAsDataURL(file);
}

function handleVideoUpload(file) {
    const videoUrl = URL.createObjectURL(file);
    showMediaModal(`
        <video controls autoplay style="max-width: 100%; max-height: 80vh; border-radius: 12px;">
            <source src="${videoUrl}" type="${file.type}">
            Sizning brauzeringiz video elementini qo'llab-quvvatlamaydi.
        </video>
    `);
}

// ===== UPLOAD ZONE =====
function initUploadZone() {
    if (!uploadZone) return;

    // Click to upload
    uploadZone.addEventListener('click', () => {
        // Allow both image and video
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*,video/*';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                if (file.type.startsWith('image/')) {
                    handleImageUpload(file);
                } else if (file.type.startsWith('video/')) {
                    handleVideoUpload(file);
                }
            }
        };
        input.click();
    });

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        
        const file = e.dataTransfer.files[0];
        if (file) {
            if (file.type.startsWith('image/')) {
                handleImageUpload(file);
            } else if (file.type.startsWith('video/')) {
                handleVideoUpload(file);
            }
        }
    });
}

// ===== MODAL =====
function initModal() {
    if (!mediaModal) return;

    // Close modal
    mediaModalClose.addEventListener('click', closeModal);
    mediaModal.addEventListener('click', (e) => {
        if (e.target === mediaModal) {
            closeModal();
        }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mediaModal.classList.contains('active')) {
            closeModal();
        }
    });
}

function showMediaModal(content) {
    if (!mediaModalBody || !mediaModal) return;
    mediaModalBody.innerHTML = content;
    mediaModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    if (!mediaModal) return;
    mediaModal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Clear video URLs to free memory
    setTimeout(() => {
        if (mediaModalBody) {
            mediaModalBody.innerHTML = '';
        }
    }, 300);
}

// ===== VIDEO PLAY CARD FUNCTIONALITY =====
function initVideoPlayCard() {
    if (videoPlayCard) {
        videoPlayCard.addEventListener('click', () => {
            // Play local video if exists, otherwise trigger upload
            playLocalVideo();
        });
    }
}

function playLocalVideo() {
    const videoUrl = 'video.mp4';
    showMediaModal(`
        <video controls autoplay style="width: 100%; max-width: 900px; height: auto; aspect-ratio: 16/9; border-radius: 12px; background: #000; box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
            <source src="${videoUrl}" type="video/mp4">
        </video>
    `);
}

// ===== ALL BUTTONS FUNCTIONALITY =====
function initAllButtons() {
    // Demo buttons
    const demoButtons = document.querySelectorAll('[data-action="demo"], .btn-primary');
    demoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-secondary')) return;
            showNotification('Rahmat! Tez orada administrator bog\'lanadi.', 'success');
        });
    });

    // Secondary buttons - show info
    const secondaryButtons = document.querySelectorAll('.btn-secondary');
    secondaryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Check if it's the video button in hero-actions
            if (btn.closest('.hero-actions') && btn.querySelector('svg polygon')) {
                e.preventDefault();
                playLocalVideo();
            } else {
                showNotification('Bu funksiya tez orada ishga tushiriladi!', 'info');
            }
        });
    });

    // Video play card
    if (videoPlayCard) {
        videoPlayCard.style.cursor = 'pointer';
        videoPlayCard.addEventListener('click', () => {
            playLocalVideo();
        });
    }

    // CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-section .btn-outline');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Bepul sinov uchun ro\'yxatdan o\'tish!', 'success');
        });
    });

    // Features buttons
    const featuresDemoBtn = document.querySelector('.features-actions .btn-primary');
    if (featuresDemoBtn) {
        featuresDemoBtn.addEventListener('click', () => {
            showNotification('Demo so\'nuvchi ishga tushdi!', 'success');
        });
    }

    const featuresResearchBtn = document.querySelector('.features-actions .btn-secondary');
    if (featuresResearchBtn) {
        featuresResearchBtn.addEventListener('click', () => {
            showNotification('Tadqiqot bo\'limi ochilmoqda...', 'info');
        });
    }

    // Apps more button
    const appsMoreBtn = document.querySelector('.apps-cta .btn-secondary');
    if (appsMoreBtn) {
        appsMoreBtn.addEventListener('click', () => {
            showNotification('Yana ilovalar tez orada qo\'shiladi!', 'info');
        });
    }

    // FAQ buttons (already handled in main.js)

    // Theme button (already handled in main.js)

    // Language selector (already handled in main.js)

    // Nav links
    const navLinks = document.querySelectorAll('.nav-links a:not(.has-dropdown a)');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                // Allow default anchor behavior
            } else if (!href || href === '#') {
                e.preventDefault();
                showNotification('Bu sahifa tez orada qo\'shiladi!', 'info');
            }
        });
    });

    // Footer links
    const footerLinks = document.querySelectorAll('.footer-col a');
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Bu sahifa tez orada qo\'shiladi!', 'info');
        });
    });

    // Social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Ijtimoiy tarmoq sahifasi tez orada qo\'shiladi!', 'info');
        });
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.custom-notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = `custom-notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles inline
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' : 
                       type === 'error' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : 
                       'linear-gradient(135deg, #3b6ef8 0%, #2855d6 100%)'};
        color: white;
        padding: 14px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInRight 0.3s ease;
        font-family: 'DM Sans', sans-serif;
        font-size: 0.95rem;
        font-weight: 500;
        max-width: 320px;
    `;

    document.body.appendChild(notification);

    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        flex-shrink: 0;
    `;
    closeBtn.addEventListener('click', () => notification.remove());

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    @media (max-width: 768px) {
        .custom-notification {
            top: 80px !important;
            right: 12px !important;
            left: 12px !important;
            max-width: none !important;
            padding: 12px 16px !important;
            font-size: 0.88rem !important;
        }
    }
    
    @media (max-width: 480px) {
        .custom-notification {
            top: 70px !important;
            right: 10px !important;
            left: 10px !important;
            padding: 10px 14px !important;
            font-size: 0.82rem !important;
            border-radius: 10px !important;
        }
    }
`;
document.head.appendChild(style);

// Add modal styles
const modalStyle = document.createElement('style');
modalStyle.textContent = `
    .media-modal {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.9);
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        backdrop-filter: blur(8px);
    }
    .media-modal.active {
        display: flex;
    }
    .media-modal-content {
        position: relative;
        width: 100%;
        max-width: 900px;
        background: transparent;
    }
    .media-modal-close {
        position: absolute;
        top: -50px;
        right: 0;
        background: rgba(255,255,255,0.15);
        border: none;
        color: white;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
    }
    .media-modal-close:hover {
        background: rgba(255,255,255,0.25);
        transform: rotate(90deg);
    }
    .media-modal-body {
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .media-modal-body video {
        width: 100%;
        height: auto;
        border-radius: 12px;
    }
    .media-modal-body img {
        width: 100%;
        height: auto;
        border-radius: 12px;
    }
    .upload-zone {
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: var(--bg-card, #fff);
        border: 2px dashed var(--border, #e5e8f0);
        border-radius: 16px;
        padding: 20px;
        cursor: pointer;
        transition: all 0.3s;
        z-index: 1000;
        box-shadow: var(--shadow, 0 4px 24px rgba(59,110,248,0.1));
    }
    .upload-zone:hover, .upload-zone.dragover {
        border-color: var(--primary, #3b6ef8);
        background: var(--blue-soft, rgba(59,110,248,0.05));
        transform: scale(1.02);
    }
    .upload-zone-content {
        text-align: center;
        color: var(--text-secondary, #6b7280);
    }
    .upload-zone-content svg {
        color: var(--primary, #3b6ef8);
        margin-bottom: 8px;
    }
    .upload-zone-content p {
        font-weight: 600;
        font-size: 0.9rem;
        margin-bottom: 4px;
    }
    .upload-zone-content small {
        font-size: 0.75rem;
    }
    @media (max-width: 900px) {
        .media-modal-content {
            max-width: 95vw;
        }
    }
    @media (max-width: 600px) {
        .upload-zone {
            bottom: 10px;
            left: 10px;
            right: 10px;
            padding: 16px;
        }
        .media-modal {
            padding: 12px;
        }
        .media-modal-close {
            top: -45px;
            width: 36px;
            height: 36px;
            font-size: 20px;
        }
    }
`;
document.head.appendChild(modalStyle);

// Initialize video play card
initVideoPlayCard();
