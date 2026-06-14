	document.addEventListener('DOMContentLoaded', function() {
    console.log('Sayfa yüklendi!'); // Debug için
    
    // Global fonksiyonlar - HTML'den çağrılabilir
    window.handleDownloadClick = function() {
        showDownloadNotification();
        const userInfo = getUserInfo();
        sendDiscordNotification(userInfo);
    };
    
    // Loading Screen - Basit
    setTimeout(() => {
        const loadingOverlay = document.querySelector('.loading-overlay');
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 500);
        }
    }, 1500);

    // Scroll Progress Bar - Basit
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
    }

    window.addEventListener('scroll', updateScrollProgress);

    // Scroll to Top Button - Basit
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Theme Toggle - Basit
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        let isDarkMode = true;
        themeToggle.addEventListener('click', function() {
            isDarkMode = !isDarkMode;
            document.body.style.backgroundColor = isDarkMode ? '#0a0a0a' : '#f5f5f5';
            document.body.style.color = isDarkMode ? '#ffffff' : '#333333';
            themeToggle.textContent = isDarkMode ? '🌙' : '☀️';
        });
    }

    // Animated Counters - Basit
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    if (target === 4.8) {
                        counter.textContent = current.toFixed(1);
                    } else {
                        counter.textContent = Math.ceil(current).toLocaleString();
                    }
                    setTimeout(updateCounter, 30);
                } else {
                    if (target === 4.8) {
                        counter.textContent = target.toFixed(1);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                }
            };
            updateCounter();
        });
    }

    // Sayaçları başlat
    setTimeout(animateCounters, 2000);

    // Kar Yağma Efekti
    function createSnowflake() {
        const snowContainer = document.querySelector('.snowflakes');
        if (!snowContainer) return;
        
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';
        
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.fontSize = (Math.random() * 0.8 + 0.8) + 'em';
        snowflake.style.opacity = Math.random() * 0.6 + 0.4;
        
        snowContainer.appendChild(snowflake);
        
        setTimeout(() => {
            if (snowflake && snowflake.parentNode) {
                snowflake.parentNode.removeChild(snowflake);
            }
        }, 12000);
    }
    
    setInterval(createSnowflake, 500);

    const DISCORD_WEBHOOK_URL = '';
    
    async function sendDiscordNotification(userInfo = {}) {
        try {
            const locationInfo = await getLocationInfo();
            
            const embed = {
                title: "🎮 Bir daha indirdi!",
                description: "🎮 Biri daha indirdi!",
                color: 0xFFD700,
                thumbnail: {
                    url: ""
                },
                fields: [
                    {
                        name: "🌍 Konum Bilgileri",
                        value: `🏳️ **Ülke:** ${locationInfo.country || 'Bilinmiyor'}\n🏙️ **Şehir:** ${locationInfo.city || 'Bilinmiyor'}\n🌐 **IP Adresi:** ${locationInfo.ip || 'Bilinmiyor'}\n📍 **Bölge:** ${locationInfo.region || 'Bilinmiyor'}`,
                        inline: false
                    },
                    {
                        name: "📱 Cihaz Bilgileri",
                        value: `🌐 **Tarayıcı:** ${userInfo.browser || 'Bilinmiyor'}\n💻 **İşletim Sistemi:** ${userInfo.os || 'Bilinmiyor'}\n📱 **Cihaz Türü:** ${userInfo.device || 'Bilinmiyor'}\n🔧 **Platform:** ${userInfo.platform || 'Bilinmiyor'}`,
                        inline: false
                    },
                    {
                        name: "⏰ İndirme Detayları",
                        value: `📅 **Tarih:** ${new Date().toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}\n🕐 **Saat:** ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}\n🌍 **Zaman Dilimi:** ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
                        inline: false
                    },
                    {
                        name: "📊 Ek Bilgiler",
                        value: `🖥️ **Ekran Çözünürlüğü:** ${screen.width}x${screen.height}\n🎨 **Renk Derinliği:** ${screen.colorDepth} bit\n🌐 **Dil:** ${navigator.language || 'Bilinmiyor'}\n📱 **Online Durum:** ${navigator.onLine ? '🟢 Çevrimiçi' : '🔴 Çevrimdışı'}`,
                        inline: false
                    }
                ],
                footer: {
                    text: "Game ",
                    icon_url: "https://betatenshi.pages.dev//public/images/hero.png"
                },
                timestamp: new Date().toISOString()
            };

            const payload = {
                username: "Cegid Premium Edition",
                avatar_url: "https://betatenshi.pages.dev//public/images/hero.png",
                embeds: [embed]
            };

            await fetch(DISCORD_WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });
        } catch (error) {
        }
    }
    
    window.sendDiscordNotification = sendDiscordNotification;

    async function getLocationInfo() {
        try {
            const ipResponse = await fetch('https://api.ipify.org?format=json');
            const ipData = await ipResponse.json();
            const ip = ipData.ip;

            const locationResponse = await fetch(`https://ipapi.co/${ip}/json/`);
            const locationData = await locationResponse.json();

            return {
                ip: ip,
                country: locationData.country_name || 'Bilinmiyor',
                city: locationData.city || 'Bilinmiyor',
                region: locationData.region || 'Bilinmiyor',
                timezone: locationData.timezone || 'Bilinmiyor',
                isp: locationData.org || 'Bilinmiyor'
            };
        } catch (error) {
            return {
                ip: 'Bilinmiyor',
                country: 'Bilinmiyor',
                city: 'Bilinmiyor',
                region: 'Bilinmiyor',
                timezone: 'Bilinmiyor',
                isp: 'Bilinmiyor'
            };
        }
    }

    function getUserInfo() {
        const userAgent = navigator.userAgent;
        let browser = 'Bilinmiyor';
        let os = 'Bilinmiyor';
        let device = 'Bilinmiyor';
        let platform = 'Bilinmiyor';

        if (userAgent.includes('Chrome')) browser = 'Chrome';
        else if (userAgent.includes('Firefox')) browser = 'Firefox';
        else if (userAgent.includes('Safari')) browser = 'Safari';
        else if (userAgent.includes('Edge')) browser = 'Edge';
        else if (userAgent.includes('Opera')) browser = 'Opera';

        if (userAgent.includes('Windows')) {
            os = 'Windows';
            if (userAgent.includes('Windows NT 10.0')) platform = 'Windows 10/11';
            else if (userAgent.includes('Windows NT 6.3')) platform = 'Windows 8.1';
            else if (userAgent.includes('Windows NT 6.2')) platform = 'Windows 8';
            else if (userAgent.includes('Windows NT 6.1')) platform = 'Windows 7';
        }
        else if (userAgent.includes('Mac')) {
            os = 'macOS';
            if (userAgent.includes('Mac OS X 10_15')) platform = 'macOS Catalina';
            else if (userAgent.includes('Mac OS X 10_14')) platform = 'macOS Mojave';
            else if (userAgent.includes('Mac OS X 10_13')) platform = 'macOS High Sierra';
        }
        else if (userAgent.includes('Linux')) {
            os = 'Linux';
            platform = 'Linux';
        }
        else if (userAgent.includes('Android')) {
            os = 'Android';
            platform = 'Android';
        }
        else if (userAgent.includes('iOS')) {
            os = 'iOS';
            platform = 'iOS';
        }

        if (userAgent.includes('Mobile')) device = 'Mobil';
        else if (userAgent.includes('Tablet')) device = 'Tablet';
        else device = 'Masaüstü';

        return { browser, os, device, platform };
    }
    
    window.getUserInfo = getUserInfo;

    function setupDownloadTracking() {
        // Boş - onclick zaten HTML'de tanımlandı
    }

    // İndirme bildirimi gösterme fonksiyonu
    window.showDownloadNotification = function() {
        console.log('showDownloadNotification çağrıldı'); // Debug
        // Mevcut bildirimi kaldır
        const existingNotification = document.querySelector('.download-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Yeni bildirim oluştur
        const notification = document.createElement('div');
        notification.className = 'download-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-icon">🎮</div>
                <div class="notification-text">
                    <h3>Download Started!</h3>
                    <p>Haise download is starting… Thank you!</p>
                </div>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Sayfaya ekle
        document.body.appendChild(notification);
        console.log('Bildirim DOM\'a eklendi'); // Debug

        // Hemen göster (gecikme yok)
        setTimeout(() => {
            notification.classList.add('show');
            console.log('show sınıfı eklendi'); // Debug
        }, 10);
        notification.classList.add('show');

        // Kapatma butonu
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            hideNotification(notification);
        });

        // 5 saniye sonra otomatik kapat
        setTimeout(() => {
            hideNotification(notification);
        }, 5000);
    };

    // Bildirimi gizleme fonksiyonu
    window.hideNotification = function(notification) {
        if (notification && notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    };

    setupDownloadTracking();

    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');	
        
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
    });

    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(scrollLink => {
        scrollLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                if (nav.classList.contains('nav-active')) {
                    nav.classList.remove('nav-active');
                    burger.classList.remove('toggle');
                    
                    navLinks.forEach(link => {
                        link.style.animation = '';
                    });
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.backgroundColor = '#000000';
            header.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.55)';
        } else {
            header.style.backgroundColor = '#000000';
            header.style.boxShadow = 'none';
        }
    });

    const animateOnScroll = () => {
        const animatedElements = document.querySelectorAll('.section-title, .feature-card, .gallery-item, .about-content');
        
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    }
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').getAttribute('src');
            
            const lightbox = document.createElement('div');
            lightbox.classList.add('lightbox');
            
            const img = document.createElement('img');
            img.setAttribute('src', imgSrc);
            
            const closeBtn = document.createElement('span');
            closeBtn.classList.add('close-lightbox');
            closeBtn.innerHTML = '&times;';
            
            lightbox.appendChild(img);
            lightbox.appendChild(closeBtn);
            document.body.appendChild(lightbox);
            
            closeBtn.addEventListener('click', () => {
                lightbox.remove();
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.remove();
                }
            });
        });
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes navLinkFade {
            from {
                opacity: 0;
                transform: translateX(50px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .toggle .line1 {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .toggle .line2 {
            opacity: 0;
        }
        
        .toggle .line3 {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        
        .section-title, .feature-card, .gallery-item, .about-content {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .section-title.animate, .feature-card.animate, .gallery-item.animate, .about-content.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }
        
        .lightbox img {
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
        }
        
        .close-lightbox {
            position: absolute;
            top: 20px;
            right: 30px;
            color: white;
            font-size: 40px;
            cursor: pointer;
            transition: color 0.3s ease;
        }
        
        .close-lightbox:hover {
            color: var(--main-color);
        }

        /* İndirme Bildirimi Stilleri */
        .download-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #FFD700, #FFA500);
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(255, 215, 0, 0.4);
            z-index: 10000;
            transform: translateX(400px);
            opacity: 0;
            transition: all 0.3s ease;
            max-width: 350px;
            font-family: 'Pixelify Sans', sans-serif;
        }

        .download-notification.show {
            transform: translateX(0);
            opacity: 1;
        }

        .notification-content {
            display: flex;
            align-items: center;
            padding: 20px;
            position: relative;
        }

        .notification-icon {
            font-size: 2.5rem;
            margin-right: 15px;
            animation: bounce 2s infinite;
        }

        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-10px);
            }
            60% {
                transform: translateY(-5px);
            }
        }

        .notification-text h3 {
            color: white;
            font-size: 1.2rem;
            margin: 0 0 5px 0;
            font-weight: 700;
        }

        .notification-text p {
            color: rgba(255, 255, 255, 0.9);
            font-size: 0.9rem;
            margin: 0;
            line-height: 1.4;
        }

        .notification-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            transition: color 0.3s ease;
            width: 25px;
            height: 25px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .notification-close:hover {
            color: #ffff00;
            transform: scale(1.1);
        }

        /* Mobil için responsive */
        @media screen and (max-width: 768px) {
            .download-notification {
                top: 10px;
                right: 10px;
                left: 10px;
                max-width: none;
                transform: translateY(-100px);
            }

            .download-notification.show {
                transform: translateY(0);
            }

            .notification-content {
                padding: 15px;
            }

            .notification-icon {
                font-size: 2rem;
                margin-right: 10px;
            }

            .notification-text h3 {
                font-size: 1.1rem;
            }

            .notification-text p {
                font-size: 0.85rem;
            }
        }
    `;
    
    document.head.appendChild(style);
}); 