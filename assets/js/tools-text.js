/* ============================================
   TEXT TOOLS
   ============================================ */

TOOLS['word-counter'] = {
    render: function() {
        return '<div class="form-group"><label>Enter your text</label><textarea id="wcText" class="text-input" rows="8" placeholder="Type or paste your text here..." oninput="wcCount()"></textarea></div><div id="wcResult"></div>';
    },
    init: function() { wcCount(); }
};
window.wcCount = function() {
    var t=val('wcText');
    var words=t.trim()?t.trim().split(/\s+/).length:0;
    var chars=t.length;
    var charsNoSpace=t.replace(/\s/g,'').length;
    var sentences=t.trim()?t.split(/[.!?]+/).filter(function(s){return s.trim();}).length:0;
    var paragraphs=t.trim()?t.split(/\n\s*\n/).filter(function(s){return s.trim();}).length:0;
    var lines=t.trim()?t.split('\n').length:0;
    setHtml('wcResult',
        '<div class="form-row"><div class="form-group"><div class="result-box"><div class="result-label">Words</div><div class="result-value">'+words+'</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Characters</div><div class="result-value">'+chars+'</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">No Spaces</div><div class="result-value">'+charsNoSpace+'</div></div></div></div>' +
        '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Sentences</div><div class="result-value sm">'+sentences+'</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Paragraphs</div><div class="result-value sm">'+paragraphs+'</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Lines</div><div class="result-value sm">'+lines+'</div></div></div></div>');
};

TOOLS['character-counter'] = {
    render: function() {
        return '<div class="form-group"><label>Enter text</label><textarea id="ccText" class="text-input" rows="6" placeholder="Type here..." oninput="ccCount()"></textarea></div><div id="ccResult"></div>';
    },
    init: function() { ccCount(); }
};
window.ccCount = function() {
    var t=val('ccText');
    setHtml('ccResult','<div class="form-row"><div class="form-group"><div class="result-box"><div class="result-label">With Spaces</div><div class="result-value">'+t.length+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Without Spaces</div><div class="result-value">'+t.replace(/\s/g,'').length+'</div></div></div></div>');
};

TOOLS['case-converter'] = {
    render: function() {
        return '<div class="form-group"><label>Enter text</label><textarea id="caseIn" class="text-input" rows="5" placeholder="Type your text here..."></textarea></div>' +
        '<div class="btn-group"><button class="btn btn-primary btn-sm" onclick="caseConv(\'upper\')">UPPER</button><button class="btn btn-primary btn-sm" onclick="caseConv(\'lower\')">lower</button><button class="btn btn-primary btn-sm" onclick="caseConv(\'title\')">Title Case</button><button class="btn btn-primary btn-sm" onclick="caseConv(\'sentence\')">Sentence case</button><button class="btn btn-primary btn-sm" onclick="caseConv(\'toggle\')">tOGGLE</button><button class="btn btn-primary btn-sm" onclick="caseConv(\'alt\')">aLtErNaTe</button></div>' +
        '<div class="form-group mt-2"><label>Result</label><textarea id="caseOut" class="text-input" rows="5" readonly></textarea></div>'+copyBtn('caseOut');
    }, init: function(){}
};
window.caseConv = function(type) {
    var t=val('caseIn');
    switch(type) {
        case 'upper': t=t.toUpperCase(); break;
        case 'lower': t=t.toLowerCase(); break;
        case 'title': t=t.toLowerCase().replace(/\b\w/g,function(c){return c.toUpperCase();}); break;
        case 'sentence': t=t.toLowerCase().replace(/(^\s*|[.!?]\s+)\w/g,function(c){return c.toUpperCase();}); break;
        case 'toggle': t=t.split('').map(function(c){return c===c.toUpperCase()?c.toLowerCase():c.toUpperCase();}).join(''); break;
        case 'alt': t=t.split('').map(function(c,i){return i%2?c.toUpperCase():c.toLowerCase();}).join(''); break;
    }
    setVal('caseOut',t);
};

TOOLS['lorem-ipsum-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Number of paragraphs</label><input type="number" id="loremN" value="3" min="1" max="50"></div>' +
        '<div class="form-group"><label>Type</label><select id="loremType"><option value="paragraphs">Paragraphs</option><option value="sentences">Sentences</option><option value="words">Words</option></select></div></div>' +
        '<button class="btn btn-primary" onclick="loremGen()">Generate</button>' +
        '<div class="form-group mt-2"><textarea id="loremOut" class="text-input" rows="10" readonly></textarea></div>'+copyBtn('loremOut');
    }, init: function(){}
};
window.loremGen = function() {
    var words='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');
    var n=parseInt(val('loremN'))||3,type=val('loremType'),result=[];
    function randWords(min,max){var c=min+Math.floor(Math.random()*(max-min)),r=[];for(var i=0;i<c;i++)r.push(words[Math.floor(Math.random()*words.length)]);r[0]=r[0].charAt(0).toUpperCase()+r[0].slice(1);return r.join(' ')+'.';}
    if(type==='words'){var w=[];for(var i=0;i<n;i++)w.push(words[Math.floor(Math.random()*words.length)]);result.push(w.join(' '));}
    else if(type==='sentences'){for(var i=0;i<n;i++)result.push(randWords(8,15));}
    else{for(var i=0;i<n;i++){var p=[];for(var j=0;j<4+Math.floor(Math.random()*4);j++)p.push(randWords(8,15));result.push(p.join(' '));}}
    setVal('loremOut',result.join('\n\n'));
};

TOOLS['text-reverser'] = {
    render: function() {
        return '<div class="form-group"><label>Enter text</label><textarea id="revIn" class="text-input" rows="4" placeholder="Hello World"></textarea></div>' +
        '<div class="btn-group"><button class="btn btn-primary btn-sm" onclick="revText(\'chars\')">Reverse Characters</button><button class="btn btn-primary btn-sm" onclick="revText(\'words\')">Reverse Words</button><button class="btn btn-primary btn-sm" onclick="revText(\'lines\')">Reverse Lines</button></div>' +
        '<div class="form-group mt-2"><textarea id="revOut" class="text-input" rows="4" readonly></textarea></div>'+copyBtn('revOut');
    }, init: function(){}
};
window.revText = function(type) {
    var t=val('revIn');
    if(type==='chars') setVal('revOut',t.split('').reverse().join(''));
    else if(type==='words') setVal('revOut',t.split(/\s+/).reverse().join(' '));
    else setVal('revOut',t.split('\n').reverse().join('\n'));
};

TOOLS['text-repeater'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><input type="text" id="repText" placeholder="Hello"></div>' +
        '<div class="form-row"><div class="form-group"><label>Repeat count</label><input type="number" id="repN" value="5" min="1" max="10000"></div>' +
        '<div class="form-group"><label>Separator</label><select id="repSep"><option value=" ">Space</option><option value="\n">New Line</option><option value="">None</option><option value=", ">Comma</option><option value=" - ">Dash</option></select></div></div>' +
        '<button class="btn btn-primary" onclick="repCalc()">Repeat</button>' +
        '<div class="form-group mt-2"><textarea id="repOut" class="text-input" rows="5" readonly></textarea></div>'+copyBtn('repOut');
    }, init: function(){}
};
window.repCalc = function() {
    var t=val('repText'),n=parseInt(val('repN'))||1,s=val('repSep');
    setVal('repOut',Array(Math.min(n,10000)).fill(t).join(s));
};

TOOLS['remove-duplicate-lines'] = {
    render: function() {
        return '<div class="form-group"><label>Input (one item per line)</label><textarea id="dedupIn" class="text-input" rows="6" placeholder="Line 1\nLine 2\nLine 1\nLine 3"></textarea></div>' +
        '<div class="toggle-group"><label><input type="checkbox" id="dedupCase"> Case insensitive</label></div>' +
        '<button class="btn btn-primary" onclick="dedupCalc()">Remove Duplicates</button>' +
        '<div class="form-group mt-2"><label>Result</label><textarea id="dedupOut" class="text-input" rows="6" readonly></textarea></div>'+copyBtn('dedupOut') +
        '<div class="result-box mt-1" id="dedupInfo"></div>';
    }, init: function(){}
};
window.dedupCalc = function() {
    var lines=val('dedupIn').split('\n'),ci=$('dedupCase').checked,seen={},result=[];
    lines.forEach(function(l){var k=ci?l.toLowerCase():l;if(!seen[k]){seen[k]=true;result.push(l);}});
    setVal('dedupOut',result.join('\n'));
    $('dedupInfo').innerHTML='<div class="result-label">Stats</div><div class="result-value sm">'+lines.length+' lines → '+result.length+' unique ('+(lines.length-result.length)+' removed)</div>';
};

TOOLS['sort-lines'] = {
    render: function() {
        return '<div class="form-group"><label>Input</label><textarea id="sortIn" class="text-input" rows="6" placeholder="banana\napple\ncherry"></textarea></div>' +
        '<div class="btn-group"><button class="btn btn-primary btn-sm" onclick="sortLines(\'asc\')">A → Z</button><button class="btn btn-primary btn-sm" onclick="sortLines(\'desc\')">Z → A</button><button class="btn btn-primary btn-sm" onclick="sortLines(\'num\')">Numeric</button><button class="btn btn-primary btn-sm" onclick="sortLines(\'len\')">By Length</button><button class="btn btn-primary btn-sm" onclick="sortLines(\'rand\')">Randomize</button></div>' +
        '<div class="form-group mt-2"><textarea id="sortOut" class="text-input" rows="6" readonly></textarea></div>'+copyBtn('sortOut');
    }, init: function(){}
};
window.sortLines = function(type) {
    var lines=val('sortIn').split('\n');
    switch(type){
        case 'asc': lines.sort(function(a,b){return a.localeCompare(b);}); break;
        case 'desc': lines.sort(function(a,b){return b.localeCompare(a);}); break;
        case 'num': lines.sort(function(a,b){return parseFloat(a)-parseFloat(b);}); break;
        case 'len': lines.sort(function(a,b){return a.length-b.length;}); break;
        case 'rand': lines.sort(function(){return Math.random()-0.5;}); break;
    }
    setVal('sortOut',lines.join('\n'));
};

TOOLS['find-and-replace'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="frText" class="text-input" rows="5" placeholder="Enter your text..."></textarea></div>' +
        '<div class="form-row"><div class="form-group"><label>Find</label><input type="text" id="frFind" placeholder="search term"></div>' +
        '<div class="form-group"><label>Replace with</label><input type="text" id="frReplace" placeholder="replacement"></div></div>' +
        '<div class="toggle-group"><label><input type="checkbox" id="frCase"> Case insensitive</label><label><input type="checkbox" id="frRegex"> Use Regex</label></div>' +
        '<button class="btn btn-primary" onclick="frCalc()">Replace All</button>' +
        '<div class="form-group mt-2"><textarea id="frOut" class="text-input" rows="5" readonly></textarea></div>'+copyBtn('frOut')+'<div id="frInfo" class="text-sm text-secondary mt-1"></div>';
    }, init: function(){}
};
window.frCalc = function() {
    var t=val('frText'),f=val('frFind'),r=val('frReplace'),ci=$('frCase').checked,rx=$('frRegex').checked;
    if(!f){setVal('frOut',t);return;}
    var flags='g'+(ci?'i':'');
    try{
        var regex=rx?new RegExp(f,flags):new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),flags);
        var matches=(t.match(regex)||[]).length;
        setVal('frOut',t.replace(regex,r));
        $('frInfo').textContent=matches+' replacement(s) made';
    }catch(e){$('frInfo').textContent='Invalid regex: '+e.message;}
};

TOOLS['text-to-slug'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><input type="text" id="slugIn" placeholder="Hello World! This is a Test" oninput="slugConv()"></div>'+
        resultBox('Slug','slugR')+'<br>'+copyBtn('slugR');
    }, init: function(){}
};
window.slugConv = function() {
    var t=val('slugIn').toLowerCase().trim().replace(/[^\w\s-]/g,'').replace(/[\s_]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
    $('slugR').textContent=t||'—';
};

TOOLS['markdown-to-html'] = {
    render: function() {
        return '<div class="form-group"><label>Markdown</label><textarea id="mdIn" rows="8" placeholder="# Hello\n\n**Bold** and *italic*\n\n- List item\n- Another item\n\n[Link](https://example.com)"></textarea></div>' +
        '<button class="btn btn-primary" onclick="mdConv()">Convert</button>' +
        '<div class="form-group mt-2"><label>HTML Output</label><textarea id="mdOut" rows="6" readonly></textarea></div>'+copyBtn('mdOut') +
        '<div class="form-group mt-2"><label>Preview</label><div class="preview-box" id="mdPreview" style="display:block;text-align:left"></div></div>';
    }, init: function(){}
};
window.mdConv = function() {
    var md=val('mdIn');
    var html=md
        .replace(/^### (.*$)/gm,'<h3>$1</h3>')
        .replace(/^## (.*$)/gm,'<h2>$1</h2>')
        .replace(/^# (.*$)/gm,'<h1>$1</h1>')
        .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
        .replace(/\*(.*?)\*/g,'<em>$1</em>')
        .replace(/`(.*?)`/g,'<code>$1</code>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>')
        .replace(/^- (.*$)/gm,'<li>$1</li>')
        .replace(/(<li>.*<\/li>)/s,'<ul>$1</ul>')
        .replace(/\n\n/g,'<br><br>')
        .replace(/\n/g,'<br>');
    setVal('mdOut',html);
    $('mdPreview').innerHTML=html;
};

TOOLS['text-diff'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Text 1</label><textarea id="diffA" class="text-input" rows="8" placeholder="Original text..."></textarea></div>' +
        '<div class="form-group"><label>Text 2</label><textarea id="diffB" class="text-input" rows="8" placeholder="Modified text..."></textarea></div></div>' +
        '<button class="btn btn-primary" onclick="diffCalc()">Compare</button><div id="diffResult" class="mt-2"></div>';
    }, init: function(){}
};
window.diffCalc = function() {
    var a=val('diffA').split('\n'),b=val('diffB').split('\n'),html='<pre style="line-height:1.8">';
    var max=Math.max(a.length,b.length);
    for(var i=0;i<max;i++){
        var la=a[i]||'',lb=b[i]||'';
        if(la===lb) html+='<span style="color:var(--text-secondary)">  '+escapeHtml(la)+'</span>\n';
        else{
            if(la) html+='<span style="background:#fee2e2;color:#991b1b;display:block">- '+escapeHtml(la)+'</span>';
            if(lb) html+='<span style="background:#d1fae5;color:#065f46;display:block">+ '+escapeHtml(lb)+'</span>';
        }
    }
    html+='</pre>';
    setHtml('diffResult',html);
};

TOOLS['reading-time'] = {
    render: function() {
        return '<div class="form-group"><label>Paste your text</label><textarea id="rtText" class="text-input" rows="6" placeholder="Paste text to estimate reading time..." oninput="rtCalc()"></textarea></div><div id="rtResult"></div>';
    }, init: function(){}
};
window.rtCalc = function() {
    var t=val('rtText').trim();
    var words=t?t.split(/\s+/).length:0;
    var readMin=Math.ceil(words/200), readSec=Math.round(words/200*60);
    var speakMin=Math.ceil(words/130), speakSec=Math.round(words/130*60);
    setHtml('rtResult','<div class="form-row"><div class="form-group"><div class="result-box"><div class="result-label">Reading Time (~200 wpm)</div><div class="result-value sm">'+(readMin>0?readMin+' min':'< 1 min')+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Speaking Time (~130 wpm)</div><div class="result-value sm">'+(speakMin>0?speakMin+' min':'< 1 min')+'</div></div></div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Word Count</div><div class="result-value sm">'+words+'</div></div>');
};

TOOLS['text-to-binary'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Text → Binary</button><button class="tab-btn" onclick="pcTab(1,this)">Binary → Text</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Text</label><textarea id="t2bIn" class="text-input" rows="3" placeholder="Hello"></textarea></div><button class="btn btn-primary" onclick="t2bConv()">Convert</button><div class="form-group mt-2"><textarea id="t2bOut" rows="3" readonly></textarea></div>'+copyBtn('t2bOut')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Binary</label><textarea id="b2tIn" rows="3" placeholder="01001000 01100101 01101100 01101100 01101111"></textarea></div><button class="btn btn-primary" onclick="b2tConv()">Convert</button><div class="form-group mt-2"><textarea id="b2tOut" class="text-input" rows="3" readonly></textarea></div>'+copyBtn('b2tOut')+'</div>';
    }, init: function(){}
};
window.t2bConv = function() { setVal('t2bOut',val('t2bIn').split('').map(function(c){return c.charCodeAt(0).toString(2).padStart(8,'0');}).join(' ')); };
window.b2tConv = function() { setVal('b2tOut',val('b2tIn').trim().split(/\s+/).map(function(b){return String.fromCharCode(parseInt(b,2));}).join('')); };

TOOLS['morse-code'] = {
    render: function() {
        var morseMap = "{'A':'.-','B':'-...','C':'-.-.','D':'-..','E':'.','F':'..-.','G':'--.','H':'....','I':'..','J':'.---','K':'-.-','L':'.-..','M':'--','N':'-.','O':'---','P':'.--.','Q':'--.-','R':'.-.','S':'...','T':'-','U':'..-','V':'...-','W':'.--','X':'-..-','Y':'-.--','Z':'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.'}";
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Text → Morse</button><button class="tab-btn" onclick="pcTab(1,this)">Morse → Text</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Text</label><input type="text" id="morseIn" placeholder="HELLO WORLD"></div><button class="btn btn-primary" onclick="toMorse()">Convert</button><div class="form-group mt-2"><textarea id="morseOut" rows="3" readonly></textarea></div>'+copyBtn('morseOut')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Morse Code (letters separated by space, words by /)</label><input type="text" id="morseIn2" placeholder=".... . .-.. .-.. --- / .-- --- .-. .-.. -.."></div><button class="btn btn-primary" onclick="fromMorse()">Convert</button><div class="form-group mt-2"><textarea id="morseOut2" class="text-input" rows="3" readonly></textarea></div>'+copyBtn('morseOut2')+'</div>';
    }, init: function(){}
};
window._morseMap={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.'};
window.toMorse = function() {
    var t=val('morseIn').toUpperCase();
    setVal('morseOut',t.split('').map(function(c){return c===' '?'/':window._morseMap[c]||c;}).join(' '));
};
window.fromMorse = function() {
    var rev={};Object.keys(window._morseMap).forEach(function(k){rev[window._morseMap[k]]=k;});
    setVal('morseOut2',val('morseIn2').split(' ').map(function(c){return c==='/'?' ':rev[c]||'?';}).join(''));
};

TOOLS['reverse-words'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="rwIn" class="text-input" rows="4" placeholder="Hello World"></textarea></div>' +
        '<button class="btn btn-primary" onclick="rwCalc()">Reverse Words</button>' +
        '<div class="form-group mt-2"><textarea id="rwOut" class="text-input" rows="4" readonly></textarea></div>'+copyBtn('rwOut');
    }, init: function(){}
};
window.rwCalc = function() { setVal('rwOut',val('rwIn').split(/\s+/).reverse().join(' ')); };

TOOLS['extract-emails'] = {
    render: function() {
        return '<div class="form-group"><label>Paste text containing emails</label><textarea id="eeIn" class="text-input" rows="6" placeholder="Contact us at hello@example.com or support@test.org"></textarea></div>' +
        '<button class="btn btn-primary" onclick="eeCalc()">Extract Emails</button>' +
        '<div class="form-group mt-2"><textarea id="eeOut" class="text-input" rows="4" readonly></textarea></div>'+copyBtn('eeOut')+'<div id="eeCount" class="text-sm text-secondary mt-1"></div>';
    }, init: function(){}
};
window.eeCalc = function() {
    var emails=val('eeIn').match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)||[];
    var unique=[...new Set(emails)];
    setVal('eeOut',unique.join('\n'));
    $('eeCount').textContent=unique.length+' unique email(s) found';
};

TOOLS['extract-urls'] = {
    render: function() {
        return '<div class="form-group"><label>Paste text containing URLs</label><textarea id="euIn" class="text-input" rows="6" placeholder="Visit https://example.com or http://test.org/page"></textarea></div>' +
        '<button class="btn btn-primary" onclick="euCalc()">Extract URLs</button>' +
        '<div class="form-group mt-2"><textarea id="euOut" class="text-input" rows="4" readonly></textarea></div>'+copyBtn('euOut');
    }, init: function(){}
};
window.euCalc = function() {
    var urls=val('euIn').match(/https?:\/\/[^\s<>"{}|\\^`\[\]]+/g)||[];
    setVal('euOut',[...new Set(urls)].join('\n'));
};

TOOLS['add-line-numbers'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="alnIn" class="text-input" rows="6" placeholder="First line\nSecond line\nThird line"></textarea></div>' +
        '<div class="form-row"><div class="form-group"><label>Start at</label><input type="number" id="alnStart" value="1" min="0"></div><div class="form-group"><label>Separator</label><input type="text" id="alnSep" value=". "></div></div>' +
        '<button class="btn btn-primary" onclick="alnCalc()">Add Numbers</button>' +
        '<div class="form-group mt-2"><textarea id="alnOut" class="text-input" rows="6" readonly></textarea></div>'+copyBtn('alnOut');
    }, init: function(){}
};
window.alnCalc = function() {
    var start=parseInt(val('alnStart'))||1,sep=val('alnSep');
    setVal('alnOut',val('alnIn').split('\n').map(function(l,i){return (start+i)+sep+l;}).join('\n'));
};

TOOLS['remove-empty-lines'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="relIn" class="text-input" rows="6" placeholder="Line 1\n\n\nLine 2\n\nLine 3"></textarea></div>' +
        '<button class="btn btn-primary" onclick="relCalc()">Remove Empty Lines</button>' +
        '<div class="form-group mt-2"><textarea id="relOut" class="text-input" rows="6" readonly></textarea></div>'+copyBtn('relOut');
    }, init: function(){}
};
window.relCalc = function() { setVal('relOut',val('relIn').split('\n').filter(function(l){return l.trim();}).join('\n')); };

TOOLS['text-truncator'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="truncIn" class="text-input" rows="4" placeholder="Enter long text..."></textarea></div>' +
        '<div class="form-row"><div class="form-group"><label>Max Length</label><input type="number" id="truncLen" value="100"></div><div class="form-group"><label>Truncate by</label><select id="truncBy"><option value="chars">Characters</option><option value="words">Words</option></select></div><div class="form-group"><label>Suffix</label><input type="text" id="truncSuf" value="..."></div></div>' +
        '<button class="btn btn-primary" onclick="truncCalc()">Truncate</button>' +
        '<div class="form-group mt-2"><textarea id="truncOut" class="text-input" rows="4" readonly></textarea></div>'+copyBtn('truncOut');
    }, init: function(){}
};
window.truncCalc = function() {
    var t=val('truncIn'),len=parseInt(val('truncLen'))||100,by=val('truncBy'),suf=val('truncSuf');
    if(by==='words'){var w=t.split(/\s+/);setVal('truncOut',w.slice(0,len).join(' ')+(w.length>len?suf:''));}
    else setVal('truncOut',t.length>len?t.substring(0,len)+suf:t);
};

TOOLS['string-length'] = {
    render: function() {
        return '<div class="form-group"><label>String</label><input type="text" id="slIn" placeholder="Enter string" oninput="slCalc()"></div><div id="slResult"></div>';
    }, init: function(){}
};
window.slCalc = function() {
    var s=val('slIn');
    setHtml('slResult','<div class="form-row"><div class="form-group"><div class="result-box"><div class="result-label">Characters</div><div class="result-value sm">'+s.length+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Bytes (UTF-8)</div><div class="result-value sm">'+new Blob([s]).size+'</div></div></div></div>');
};

TOOLS['remove-whitespace'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="rwsIn" class="text-input" rows="5" placeholder="Text   with    extra   spaces"></textarea></div>' +
        '<div class="btn-group"><button class="btn btn-primary btn-sm" onclick="rwsCalc(\'extra\')">Remove Extra Spaces</button><button class="btn btn-primary btn-sm" onclick="rwsCalc(\'all\')">Remove All Spaces</button><button class="btn btn-primary btn-sm" onclick="rwsCalc(\'trim\')">Trim Lines</button><button class="btn btn-primary btn-sm" onclick="rwsCalc(\'tabs\')">Tabs to Spaces</button></div>' +
        '<div class="form-group mt-2"><textarea id="rwsOut" class="text-input" rows="5" readonly></textarea></div>'+copyBtn('rwsOut');
    }, init: function(){}
};
window.rwsCalc = function(type) {
    var t=val('rwsIn');
    switch(type){
        case 'extra': setVal('rwsOut',t.replace(/  +/g,' ')); break;
        case 'all': setVal('rwsOut',t.replace(/\s+/g,'')); break;
        case 'trim': setVal('rwsOut',t.split('\n').map(function(l){return l.trim();}).join('\n')); break;
        case 'tabs': setVal('rwsOut',t.replace(/\t/g,'    ')); break;
    }
};

TOOLS['text-to-handwriting'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><input type="text" id="hwIn" placeholder="Hello World" oninput="hwConv()"></div>' +
        '<div id="hwResult"></div>';
    }, init: function(){}
};
window.hwConv = function() {
    var t=val('hwIn');
    var styles = {
        'Bold': function(c){var o=c.charCodeAt(0);if(o>=65&&o<=90)return String.fromCodePoint(0x1D400+o-65);if(o>=97&&o<=122)return String.fromCodePoint(0x1D41A+o-97);return c;},
        'Italic': function(c){var o=c.charCodeAt(0);if(o>=65&&o<=90)return String.fromCodePoint(0x1D434+o-65);if(o>=97&&o<=122)return String.fromCodePoint(0x1D44E+o-97);return c;},
        'Script': function(c){var o=c.charCodeAt(0);if(o>=65&&o<=90)return String.fromCodePoint(0x1D49C+o-65);if(o>=97&&o<=122)return String.fromCodePoint(0x1D4B6+o-97);return c;},
        'Monospace': function(c){var o=c.charCodeAt(0);if(o>=65&&o<=90)return String.fromCodePoint(0x1D670+o-65);if(o>=97&&o<=122)return String.fromCodePoint(0x1D68A+o-97);return c;},
        'Circled': function(c){var o=c.charCodeAt(0);if(o>=65&&o<=90)return String.fromCodePoint(0x24B6+o-65);if(o>=97&&o<=122)return String.fromCodePoint(0x24D0+o-97);return c;},
        'Squared': function(c){var o=c.charCodeAt(0);if(o>=65&&o<=90)return String.fromCodePoint(0x1F130+o-65);return c;}
    };
    var html='';
    Object.keys(styles).forEach(function(name){
        var converted=t.split('').map(function(c){return c===' '?' ':styles[name](c);}).join('');
        html+='<div class="result-box mt-1"><div class="result-label">'+name+'</div><div class="result-value sm">'+converted+' <button class="copy-btn" onclick="copyToClipboard(\''+converted.replace(/'/g,"\\'")+'\',this)">Copy</button></div></div>';
    });
    setHtml('hwResult',html);
};

TOOLS['invisible-character'] = {
    render: function() {
        return '<p class="text-sm text-secondary mb-2">Click to copy invisible/zero-width characters</p>' +
        '<div class="btn-group">' +
        '<button class="btn btn-secondary" onclick="copyToClipboard(\'\\u200B\',this)">Zero Width Space (U+200B)</button>' +
        '<button class="btn btn-secondary" onclick="copyToClipboard(\'\\u200C\',this)">Zero Width Non-Joiner (U+200C)</button>' +
        '<button class="btn btn-secondary" onclick="copyToClipboard(\'\\u200D\',this)">Zero Width Joiner (U+200D)</button>' +
        '<button class="btn btn-secondary" onclick="copyToClipboard(\'\\uFEFF\',this)">Zero Width No-Break (U+FEFF)</button>' +
        '<button class="btn btn-secondary" onclick="copyToClipboard(\'\\u00AD\',this)">Soft Hyphen (U+00AD)</button>' +
        '<button class="btn btn-secondary" onclick="copyToClipboard(\'\\u2060\',this)">Word Joiner (U+2060)</button>' +
        '</div>';
    }, init: function(){}
};
