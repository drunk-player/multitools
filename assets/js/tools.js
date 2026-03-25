/* ============================================
   MultiTools - Tool Loader & Registry
   ============================================ */
var TOOLS = {};

function initTool(slug) {
    var container = document.getElementById('toolContainer');
    if (!container) return;
    if (TOOLS[slug]) {
        container.innerHTML = '';
        var html = TOOLS[slug].render();
        container.innerHTML = html;
        if (TOOLS[slug].init) TOOLS[slug].init();
        container.classList.add('fade-in');
    } else {
        container.innerHTML = '<p style="text-align:center;padding:40px;color:var(--text-secondary)">Tool not found or still loading.</p>';
    }
}

/* Utility helpers */
function $(id) { return document.getElementById(id); }
function qsa(sel, parent) { return (parent||document).querySelectorAll(sel); }
function on(el, evt, fn) { if(el) el.addEventListener(evt, fn); }
function val(id) { var e=$(id); return e ? e.value : ''; }
function setVal(id, v) { var e=$(id); if(e) e.value=v; }
function setHtml(id, h) { var e=$(id); if(e) e.innerHTML=h; }
function copyBtn(outputId) {
    return '<button class="copy-btn mt-1" onclick="copyToClipboard(document.getElementById(\''+outputId+'\').value||document.getElementById(\''+outputId+'\').textContent,this)">Copy</button>';
}
function resultBox(label, id) {
    return '<div class="result-box"><div class="result-label">'+label+'</div><div class="result-value" id="'+id+'">—</div></div>';
}
function resultBoxSm(label, id) {
    return '<div class="result-box"><div class="result-label">'+label+'</div><div class="result-value sm" id="'+id+'">—</div></div>';
}
