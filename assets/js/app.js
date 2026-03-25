/* ============================================
   MultiTools - Core Application JavaScript
   Search, Theme Toggle, Category Filter
   ============================================ */

(function() {
    'use strict';

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const savedTheme = localStorage.getItem('mt-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeToggle.addEventListener('click', function() {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('mt-theme', next);
        });
    }

    // Search Functionality
    const searchInput = document.getElementById('searchInput');
    const noResults = document.getElementById('noResults');
    const toolCount = document.getElementById('toolCount');

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            const cards = document.querySelectorAll('.tool-card');
            const sections = document.querySelectorAll('.category-section');
            let visible = 0;

            cards.forEach(function(card) {
                const name = card.getAttribute('data-name') || '';
                const desc = card.getAttribute('data-desc') || '';
                const match = !query || name.includes(query) || desc.includes(query);
                card.style.display = match ? '' : 'none';
                if (match) visible++;
            });

            sections.forEach(function(sec) {
                const visibleCards = sec.querySelectorAll('.tool-card:not([style*="display: none"])');
                sec.style.display = visibleCards.length > 0 ? '' : 'none';
            });

            if (noResults) noResults.style.display = visible === 0 ? '' : 'none';
            if (toolCount) toolCount.textContent = visible + ' tool' + (visible !== 1 ? 's' : '') + (query ? ' found' : ' available');

            // Reset active category when searching
            if (query) {
                document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('active'); });
                var allBtn = document.querySelector('.cat-btn[data-cat="all"]');
                if (allBtn) allBtn.classList.add('active');
            }
        });
    }

    // Category Filter
    const categoriesBar = document.getElementById('categoriesBar');
    if (categoriesBar) {
        categoriesBar.addEventListener('click', function(e) {
            const btn = e.target.closest('.cat-btn');
            if (!btn) return;

            document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const cat = btn.getAttribute('data-cat');
            const sections = document.querySelectorAll('.category-section');
            const cards = document.querySelectorAll('.tool-card');

            // Clear search
            if (searchInput) searchInput.value = '';

            if (cat === 'all') {
                sections.forEach(function(s) { s.style.display = ''; });
                cards.forEach(function(c) { c.style.display = ''; });
                if (noResults) noResults.style.display = 'none';
                if (toolCount) toolCount.textContent = cards.length + ' tools available';
            } else {
                sections.forEach(function(s) {
                    s.style.display = s.getAttribute('data-category') === cat ? '' : 'none';
                });
                cards.forEach(function(c) { c.style.display = ''; });
                if (noResults) noResults.style.display = 'none';

                var catSection = document.querySelector('.category-section[data-category="' + cat + '"]');
                if (catSection) {
                    var count = catSection.querySelectorAll('.tool-card').length;
                    if (toolCount) toolCount.textContent = count + ' tool' + (count !== 1 ? 's' : '') + ' in category';
                    catSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    }

    // Utility: Copy to clipboard
    window.copyToClipboard = function(text, btn) {
        navigator.clipboard.writeText(text).then(function() {
            if (btn) {
                var orig = btn.textContent;
                btn.textContent = 'Copied!';
                btn.classList.add('copied');
                setTimeout(function() {
                    btn.textContent = orig;
                    btn.classList.remove('copied');
                }, 1500);
            }
        }).catch(function() {
            // Fallback
            var ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            if (btn) {
                var orig = btn.textContent;
                btn.textContent = 'Copied!';
                btn.classList.add('copied');
                setTimeout(function() {
                    btn.textContent = orig;
                    btn.classList.remove('copied');
                }, 1500);
            }
        });
    };

    // Utility: Format number
    window.formatNumber = function(n, decimals) {
        if (typeof decimals === 'undefined') decimals = 2;
        if (isNaN(n)) return '0';
        return parseFloat(n).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: decimals });
    };

    // Utility: Sanitize HTML
    window.escapeHtml = function(str) {
        var div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    };

})();
