// Site Protection - Comprehensive Anti-Scraping & Anti-Debug
(function() {
    'use strict';

    // ===== DEVELOPER TOOLS BLOCKING =====
    document.addEventListener('keydown', function(e) {
        // F12
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+I (Inspect)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 73) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+C (Inspect Element)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 67) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 74) {
            e.preventDefault();
            return false;
        }
        // Ctrl+Shift+K (Console)
        if (e.ctrlKey && e.shiftKey && e.keyCode === 75) {
            e.preventDefault();
            return false;
        }
        // Ctrl+U (View Source)
        if (e.ctrlKey && e.keyCode === 85) {
            e.preventDefault();
            return false;
        }
    });

    // ===== RIGHT-CLICK BLOCKING =====
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });

    // ===== TEXT SELECTION BLOCKING =====
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });

    document.addEventListener('mousedown', function(e) {
        if (e.button === 2) {
            e.preventDefault();
            return false;
        }
    });

    // ===== DEVTOOLS DETECTION =====
    let devtoolsOpen = false;
    const threshold = 160;

    setInterval(function() {
        if (window.outerHeight - window.innerHeight > threshold ||
            window.outerWidth - window.innerWidth > threshold) {
            if (!devtoolsOpen) {
                devtoolsOpen = true;
                console.clear();
            }
        } else {
            devtoolsOpen = false;
        }
    }, 500);

    // ===== ANTI-SCRAPING MEASURES =====
    
    // Block HTTrack
    if (typeof window.httrack !== 'undefined' || 
        typeof window.WinWinHTTrack !== 'undefined') {
        document.body.innerHTML = '';
        window.location.href = 'about:blank';
    }

    // Block Wget User Agent
    if (navigator.userAgent.indexOf('Wget') !== -1) {
        document.body.innerHTML = '';
    }

    // Block Curl User Agent
    if (navigator.userAgent.indexOf('curl') !== -1) {
        document.body.innerHTML = '';
    }

    // Block common scraper user agents
    const scraperAgents = ['scrapy', 'python', 'java', 'perl', 'ruby', 'php', 'node', 'bot', 'crawler', 'spider', 'scraper'];
    const userAgent = navigator.userAgent.toLowerCase();
    for (let agent of scraperAgents) {
        if (userAgent.indexOf(agent) !== -1) {
            document.body.innerHTML = '';
            break;
        }
    }

    // ===== IFRAME PROTECTION =====
    if (window.self !== window.top) {
        try {
            window.top.location = window.self.location;
        } catch (e) {
            // Silently fail if cross-origin
        }
    }

    // ===== DISABLE COPY/PASTE =====
    document.addEventListener('copy', function(e) {
        e.preventDefault();
        return false;
    });

    document.addEventListener('cut', function(e) {
        e.preventDefault();
        return false;
    });

    document.addEventListener('paste', function(e) {
        e.preventDefault();
        return false;
    });

    // ===== DISABLE DRAG & DROP =====
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });

    document.addEventListener('drop', function(e) {
        e.preventDefault();
        return false;
    });

    // ===== DISABLE SAVE PAGE =====
    document.addEventListener('keydown', function(e) {
        // Ctrl+S (Save)
        if (e.ctrlKey && e.keyCode === 83) {
            e.preventDefault();
            return false;
        }
    });

    // ===== DISABLE PRINT =====
    document.addEventListener('keydown', function(e) {
        // Ctrl+P (Print)
        if (e.ctrlKey && e.keyCode === 80) {
            e.preventDefault();
            return false;
        }
    });

    // ===== DISABLE DEVELOPER CONSOLE METHODS =====
    if (typeof console !== 'undefined') {
        console.log = function() {};
        console.warn = function() {};
        console.error = function() {};
        console.info = function() {};
        console.debug = function() {};
    }

    // ===== DISABLE EVAL =====
    window.eval = function() {
        return null;
    };

    // ===== DISABLE FUNCTION CONSTRUCTOR =====
    Function.prototype.constructor = function() {
        return null;
    };

    // ===== DISABLE DEBUGGER =====
    setInterval(function() {
        debugger;
    }, 100);

})();
