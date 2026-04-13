
/*
 * File JavaScript xử lý logic giao diện và tương tác
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* 0. Ép trình duyệt cuộn lên đầu trang khi tải lại */
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    /* 1. Chế độ Sáng / Tối (Dark/Light Mode) */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        body.classList.replace('light-theme', 'dark-theme');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.style.removeProperty('--bg-color');
            
            if (body.classList.contains('light-theme')) {
                body.classList.replace('light-theme', 'dark-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                body.classList.replace('dark-theme', 'light-theme');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    /* 2. Cửa sổ bật lên (Modal chi tiết dự án) */
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.close-btn');
    const projectCards = document.querySelectorAll('.project-card[data-modal]');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    const projectData = {
        'modal-game': {
            title: 'Hành Trình Tự Do: Logic & Cảm xúc',
            content: `
                <p><strong>Cấu trúc hệ thống:</strong> Áp dụng ma trận lưới (Grid Matrix) để xử lý va chạm chính xác và tối ưu hiệu suất trên 6 chặng đường trải nghiệm.</p>
                <p><strong>Kỹ thuật Render:</strong> Tính toán ánh sáng dựa trên thuật toán Raycasting tối giản, tạo hiệu ứng đổ bóng Cinematic đặc trưng cho từng khung hình hồi tưởng.</p>
                <p><strong>Cốt lõi kể chuyện:</strong> Triển khai hệ thống Decision Tree (Cây quyết định) để biến mỗi lựa chọn của người chơi thành một mảnh ghép thay đổi cái kết của câu chuyện.</p>
            `
        },
        'modal-art': {
            title: 'Hoa Cà Phê: Khi mỗi người là một bông hoa',
            content: `
                <p><strong>Smart UI Logic:</strong> Triển khai hệ thống Smart Header tự động chuyển đổi trạng thái (Scrolled State) dựa trên tọa độ cuộn trang, giúp tối ưu không gian hiển thị và nhận diện thương hiệu.</p>
        <p><strong>Cơ chế Slider:</strong> Xây dựng bộ Hero Slider vô tận (Infinite Loop) sử dụng thuật toán Modulo để quản lý chỉ số ảnh, kết hợp với CSS Transition để tạo hiệu ứng chuyển cảnh mượt mà.</p>
        <p><strong>Xử lý Carousel:</strong> Thiết kế bộ trình chiếu sản phẩm tùy chỉnh (Product Carousel) dựa trên việc tính toán tỷ lệ phần trăm (Percentage-based Transform), đảm bảo khả năng hiển thị đồng nhất trên mọi thiết bị di động.</p>
            `
        },
        'modal-meta': {
            title: 'CineDiscover: Thuật toán & Trải nghiệm',
            content: `
                <p><strong>Xử lý dữ liệu:</strong> Sử dụng hàm <code>every()</code> để xử lý mảng nâng cao, thực hiện logic lọc đa điều kiện (Logic AND) trên danh sách.</p>
                <p><strong>Tương tác thông minh:</strong> Triển khai cơ chế đồng bộ hóa giao diện thông qua DOM Manipulation và kỹ thuật Debounce để tối ưu hóa tốc độ tìm kiếm.</p>
                <p><strong>Giao diện Adaptive:</strong> Thiết kế hệ thống Adaptive Background tự động thay đổi màu sắc chủ đạo của trang web theo Poster phim trong thời gian thực.</p>
            `
        }
    };

    if (modal && closeBtn) {
        projectCards.forEach(card => {
            card.addEventListener('click', function() {
                const modalId = this.getAttribute('data-modal');
                const data = projectData[modalId];
                
                if (data) {
                    modalTitle.innerHTML = data.title;
                    modalBody.innerHTML = data.content;
                    modal.classList.remove('hidden');
                    body.style.overflow = 'hidden'; 
                }
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            body.style.overflow = 'auto'; 
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                body.style.overflow = 'auto';
            }
        });
    }

    /* 3. Kiểm tra tính hợp lệ của form liên hệ */
    const contactForm = document.getElementById('contactForm');
    let isFormDirty = false; 

    if (contactForm) {
        const emailInput = document.getElementById('email');
        const emailGroup = emailInput.closest('.input-group');

        contactForm.addEventListener('input', () => {
            isFormDirty = true;
            if (emailGroup) emailGroup.classList.remove('invalid');
        });

        window.addEventListener('beforeunload', (e) => {
            if (isFormDirty) {
                e.preventDefault();
                e.returnValue = ''; 
            }
        });

        contactForm.addEventListener('submit', async (e) => { 
            e.preventDefault(); 
            
            const email = emailInput.value.trim();
            const message = document.getElementById('message').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                if (emailGroup) emailGroup.classList.add('invalid');
                emailInput.focus(); 
            } else {
                try {
                    const formData = new FormData();
                    formData.append('email', email);
                    formData.append('message', message);

                    const response = await fetch('https://formspree.io/f/mdaynvgd', {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json'

                        },
                        body: formData 
                    });

                    if (response.ok) {
                        alert('Cảm ơn bạn! Thông tin đã được ghi nhận.');
                        contactForm.reset();
                        isFormDirty = false;
                    } else {
                        alert('Xin lỗi, có lỗi xảy ra (Mã lỗi: ' + response.status + '). Vui lòng thử lại!');
                    }
                } catch (error) {
                    console.error('Lỗi chi tiết:', error);
                    alert('Lỗi kết nối mạng hoặc bị chặn bởi trình duyệt. Đảm bảo bạn đang dùng Live Server!');
                }
            }
        });
    }
    /* 4. Hiệu ứng xuất hiện mượt mà khi cuộn trang */
    const observerOptions = { threshold: 0.1 };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        sectionObserver.observe(section);
    });

    /* 5. Trình phát nhạc góc màn hình */
    const musicWidget = document.getElementById('musicWidget');
    const toggleMusicBtn = document.getElementById('toggleMusicBtn');
    const bgAudio = document.getElementById('bgAudio');
    const playPauseBtn = document.getElementById('playPauseBtn');

    if (toggleMusicBtn && musicWidget) {
        toggleMusicBtn.addEventListener('click', () => {
            musicWidget.classList.toggle('retracted');
        });
    }

    if (playPauseBtn && bgAudio) {
        playPauseBtn.addEventListener('click', () => {
            if (bgAudio.paused) {
                bgAudio.play();
                playPauseBtn.innerHTML = `
                    <svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 6C6.9 6 6 6.9 6 8V16C6 17.1 6.9 18 8 18C9.1 18 10 17.1 10 16V8C10 6.9 9.1 6 8 6ZM16 6C14.9 6 14 6.9 14 8V16C14 17.1 14.9 18 16 18C17.1 18 18 17.1 18 16V8C18 6.9 17.1 6 16 6Z"/>
                    </svg>`;
                playPauseBtn.classList.add('is-playing');
            } else {
                bgAudio.pause();
                playPauseBtn.innerHTML = `
                    <svg class="icon-svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 6.75C7 5.79 8.04 5.19 8.87 5.67L18.06 10.92C18.89 11.4 18.89 12.6 18.06 13.08L8.87 18.33C8.04 18.81 7 18.21 7 17.25V6.75Z"/>
                    </svg>`;
                playPauseBtn.classList.remove('is-playing');
            }
        });
    }

});
