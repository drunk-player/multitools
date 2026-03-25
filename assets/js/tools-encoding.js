/* ============================================
   ENCODING / DECODING TOOLS
   ============================================ */

TOOLS['base64-encode'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Encode</button><button class="tab-btn" onclick="pcTab(1,this)">Decode</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Text to Encode</label><textarea id="b64eIn" rows="5" placeholder="Hello World"></textarea></div><button class="btn btn-primary" onclick="b64Encode()">Encode</button><div class="form-group mt-2"><textarea id="b64eOut" rows="5" readonly></textarea></div>'+copyBtn('b64eOut')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Base64 to Decode</label><textarea id="b64dIn" rows="5" placeholder="SGVsbG8gV29ybGQ="></textarea></div><button class="btn btn-primary" onclick="b64Decode()">Decode</button><div class="form-group mt-2"><textarea id="b64dOut" rows="5" readonly></textarea></div>'+copyBtn('b64dOut')+'</div>';
    }, init: function(){}
};
window.b64Encode = function() { try{setVal('b64eOut',btoa(unescape(encodeURIComponent(val('b64eIn')))));}catch(e){setVal('b64eOut','Error: '+e.message);} };
window.b64Decode = function() { try{setVal('b64dOut',decodeURIComponent(escape(atob(val('b64dIn')))));}catch(e){setVal('b64dOut','Error: '+e.message);} };

TOOLS['url-encode'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Encode</button><button class="tab-btn" onclick="pcTab(1,this)">Decode</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Text to Encode</label><textarea id="ureIn" rows="4" placeholder="Hello World & More"></textarea></div><button class="btn btn-primary" onclick="setVal(\'ureOut\',encodeURIComponent(val(\'ureIn\')))">Encode</button><div class="form-group mt-2"><textarea id="ureOut" rows="4" readonly></textarea></div>'+copyBtn('ureOut')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>URL to Decode</label><textarea id="urdIn" rows="4" placeholder="Hello%20World%20%26%20More"></textarea></div><button class="btn btn-primary" onclick="setVal(\'urdOut\',decodeURIComponent(val(\'urdIn\')))">Decode</button><div class="form-group mt-2"><textarea id="urdOut" rows="4" readonly></textarea></div>'+copyBtn('urdOut')+'</div>';
    }, init: function(){}
};

TOOLS['html-encode'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Encode</button><button class="tab-btn" onclick="pcTab(1,this)">Decode</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>HTML to Encode</label><textarea id="heIn" rows="4" placeholder=\'<div class="test">Hello & "World"</div>\'></textarea></div><button class="btn btn-primary" onclick="htmlEnc()">Encode</button><div class="form-group mt-2"><textarea id="heOut" rows="4" readonly></textarea></div>'+copyBtn('heOut')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Encoded HTML to Decode</label><textarea id="hdIn" rows="4" placeholder="&lt;div&gt;"></textarea></div><button class="btn btn-primary" onclick="htmlDec()">Decode</button><div class="form-group mt-2"><textarea id="hdOut" rows="4" readonly></textarea></div>'+copyBtn('hdOut')+'</div>';
    }, init: function(){}
};
window.htmlEnc = function() {
    var t=val('heIn').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
    setVal('heOut',t);
};
window.htmlDec = function() {
    var d=document.createElement('textarea');d.innerHTML=val('hdIn');setVal('hdOut',d.value);
};

TOOLS['unicode-lookup'] = {
    render: function() {
        return '<div class="form-group"><label>Enter character or search</label><input type="text" id="uniIn" placeholder="A or emoji" oninput="uniLookup()"></div><div id="uniResult"></div>';
    }, init: function(){}
};
window.uniLookup = function() {
    var t=val('uniIn');if(!t){setHtml('uniResult','');return;}
    var html='<table class="tool-table"><tr><th>Char</th><th>Code Point</th><th>Hex</th><th>HTML Entity</th><th>UTF-8 Bytes</th></tr>';
    for(var i=0;i<Math.min(t.length,20);i++){
        var cp=t.codePointAt(i);if(cp===undefined)continue;
        var hex='U+'+cp.toString(16).toUpperCase().padStart(4,'0');
        var entity='&#'+cp+';';
        var bytes=new Blob([String.fromCodePoint(cp)]).size;
        html+='<tr><td style="font-size:1.5rem">'+String.fromCodePoint(cp)+'</td><td>'+cp+'</td><td>'+hex+'</td><td><code>'+entity+'</code></td><td>'+bytes+'</td></tr>';
        if(cp>0xFFFF)i++; // skip surrogate
    }
    setHtml('uniResult',html+'</table>');
};

TOOLS['ascii-table'] = {
    render: function() {
        return '<div class="form-group"><label>Filter</label><input type="text" id="ascFilter" placeholder="Search..." oninput="ascFilter2()"></div>' +
        '<div id="ascTable" style="max-height:500px;overflow-y:auto"></div>';
    },
    init: function() {
        var html='<table class="tool-table"><tr><th>Dec</th><th>Hex</th><th>Oct</th><th>Char</th><th>Description</th></tr>';
        var names={0:'NUL',1:'SOH',2:'STX',3:'ETX',4:'EOT',5:'ENQ',6:'ACK',7:'BEL',8:'BS',9:'TAB',10:'LF',11:'VT',12:'FF',13:'CR',14:'SO',15:'SI',16:'DLE',17:'DC1',18:'DC2',19:'DC3',20:'DC4',21:'NAK',22:'SYN',23:'ETB',24:'CAN',25:'EM',26:'SUB',27:'ESC',28:'FS',29:'GS',30:'RS',31:'US',32:'Space',127:'DEL'};
        for(var i=0;i<128;i++){
            var ch=names[i]||(i>32?String.fromCharCode(i):'');
            var desc=names[i]||'';
            html+='<tr data-s="'+i+' '+ch.toLowerCase()+'"><td>'+i+'</td><td>'+i.toString(16).toUpperCase()+'</td><td>'+i.toString(8)+'</td><td style="font-family:var(--mono)">'+escapeHtml(i>32&&i<127?String.fromCharCode(i):ch)+'</td><td>'+desc+'</td></tr>';
        }
        setHtml('ascTable',html+'</table>');
    }
};
window.ascFilter2 = function() {
    var q=val('ascFilter').toLowerCase();
    qsa('#ascTable tr').forEach(function(tr,i){if(i===0)return;var s=tr.getAttribute('data-s')||'';tr.style.display=!q||s.includes(q)?'':'none';});
};

TOOLS['jwt-encoder'] = {
    render: function() {
        return '<div class="form-group"><label>Header (JSON)</label><textarea id="jweHeader" rows="3">{\n  "alg": "HS256",\n  "typ": "JWT"\n}</textarea></div>' +
        '<div class="form-group"><label>Payload (JSON)</label><textarea id="jwePayload" rows="5">{\n  "sub": "1234567890",\n  "name": "John Doe",\n  "iat": 1516239022\n}</textarea></div>' +
        '<button class="btn btn-primary" onclick="jweEncode()">Create JWT (unsigned)</button>' +
        '<div class="form-group mt-2"><textarea id="jweOut" rows="4" readonly></textarea></div>'+copyBtn('jweOut') +
        '<p class="text-sm text-secondary mt-1">Note: This creates an unsigned JWT for testing only. Do not use in production.</p>';
    }, init: function(){}
};
window.jweEncode = function() {
    try{
        var header=JSON.parse(val('jweHeader'));
        var payload=JSON.parse(val('jwePayload'));
        var h=btoa(JSON.stringify(header)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
        var p=btoa(JSON.stringify(payload)).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_');
        setVal('jweOut',h+'.'+p+'.signature_placeholder');
    }catch(e){setVal('jweOut','Error: '+e.message);}
};

TOOLS['punycode-converter'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Encode</button><button class="tab-btn" onclick="pcTab(1,this)">Decode</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Unicode Domain</label><input type="text" id="punIn" placeholder="münchen.de"></div><button class="btn btn-primary" onclick="punEncode()">Encode</button>'+resultBox('Punycode','punR1')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Punycode Domain</label><input type="text" id="punIn2" placeholder="xn--mnchen-3ya.de"></div><button class="btn btn-primary" onclick="punDecode()">Decode</button>'+resultBox('Unicode','punR2')+'</div>';
    }, init: function(){}
};
window.punEncode = function() {
    try{var url=new URL('http://'+val('punIn'));$('punR1').textContent=url.hostname;}catch(e){$('punR1').textContent='Error: '+e.message;}
};
window.punDecode = function() {
    try{
        var domain=val('punIn2');
        // Simple punycode decode using URL API
        var a=document.createElement('a');a.href='http://'+domain;
        $('punR2').textContent=a.hostname;
    }catch(e){$('punR2').textContent='Error: '+e.message;}
};

TOOLS['string-encoder'] = {
    render: function() {
        return '<div class="form-group"><label>Input String</label><textarea id="seIn" rows="4" placeholder="Hello World"></textarea></div>' +
        '<button class="btn btn-primary" onclick="seEncode()">Encode All</button><div id="seResult" class="mt-2"></div>';
    }, init: function(){}
};
window.seEncode = function() {
    var t=val('seIn');if(!t)return;
    var hex=Array.from(t).map(function(c){return c.charCodeAt(0).toString(16).padStart(2,'0');}).join(' ');
    var oct=Array.from(t).map(function(c){return c.charCodeAt(0).toString(8);}).join(' ');
    var dec=Array.from(t).map(function(c){return c.charCodeAt(0);}).join(' ');
    var bin=Array.from(t).map(function(c){return c.charCodeAt(0).toString(2).padStart(8,'0');}).join(' ');
    var b64=btoa(unescape(encodeURIComponent(t)));
    var uri=encodeURIComponent(t);
    var items=[['Hexadecimal',hex],['Octal',oct],['Decimal',dec],['Binary',bin],['Base64',b64],['URL Encoded',uri]];
    var html='';
    items.forEach(function(item){
        html+='<div class="result-box mt-1"><div class="result-label">'+item[0]+'</div><div class="result-value sm text-mono" style="word-break:break-all">'+escapeHtml(item[1])+' <button class="copy-btn" onclick="copyToClipboard(\''+item[1].replace(/'/g,"\\'")+'\',this)">Copy</button></div></div>';
    });
    setHtml('seResult',html);
};

TOOLS['md5-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Input Text</label><textarea id="md5In" rows="4" placeholder="Enter text to hash"></textarea></div>' +
        '<button class="btn btn-primary" onclick="md5Gen()">Generate Hash</button>' +
        '<p class="text-sm text-secondary mt-1">Uses Web Crypto API (SHA-256). MD5 is not available in browsers natively.</p>' +
        '<div id="md5Result" class="mt-2"></div>';
    }, init: function(){}
};
window.md5Gen = async function() {
    var t=val('md5In');if(!t)return;
    var enc=new TextEncoder();var data=enc.encode(t);
    var algos=['SHA-1','SHA-256','SHA-384','SHA-512'];
    var html='';
    for(var i=0;i<algos.length;i++){
        var hash=await crypto.subtle.digest(algos[i],data);
        var arr=Array.from(new Uint8Array(hash));
        var hex=arr.map(function(b){return b.toString(16).padStart(2,'0');}).join('');
        html+='<div class="result-box'+(i>0?' mt-1':'')+'"><div class="result-label">'+algos[i]+'</div><div class="result-value sm text-mono" style="word-break:break-all">'+hex+' <button class="copy-btn" onclick="copyToClipboard(\''+hex+'\',this)">Copy</button></div></div>';
    }
    setHtml('md5Result',html);
};

TOOLS['rot13-cipher'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="rot13In" rows="4" placeholder="Hello World"></textarea></div>' +
        '<div class="form-row"><div class="form-group"><label>Shift (ROT-N)</label><input type="number" id="rot13N" value="13" min="1" max="25"></div></div>' +
        '<button class="btn btn-primary" onclick="rot13Calc()">Encode/Decode</button>' +
        '<div class="form-group mt-2"><textarea id="rot13Out" rows="4" readonly></textarea></div>'+copyBtn('rot13Out');
    }, init: function(){}
};
window.rot13Calc = function() {
    var t=val('rot13In'),n=parseInt(val('rot13N'))||13;
    var result=t.split('').map(function(c){
        var code=c.charCodeAt(0);
        if(code>=65&&code<=90)return String.fromCharCode((code-65+n)%26+65);
        if(code>=97&&code<=122)return String.fromCharCode((code-97+n)%26+97);
        return c;
    }).join('');
    setVal('rot13Out',result);
};
