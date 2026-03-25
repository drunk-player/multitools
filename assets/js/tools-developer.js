/* ============================================
   DEVELOPER TOOLS
   ============================================ */

TOOLS['json-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>JSON Input</label><textarea id="jfIn" rows="8" placeholder=\'{"name":"John","age":30,"city":"New York"}\'></textarea></div>' +
        '<div class="btn-group"><button class="btn btn-primary" onclick="jfFormat()">Format / Beautify</button><button class="btn btn-secondary" onclick="jfMinify()">Minify</button></div>' +
        '<div class="form-group mt-2"><label>Output</label><textarea id="jfOut" rows="10" readonly></textarea></div>'+copyBtn('jfOut')+'<div id="jfErr" class="text-sm mt-1" style="color:var(--danger)"></div>';
    }, init: function(){}
};
window.jfFormat = function() { try{var j=JSON.parse(val('jfIn'));setVal('jfOut',JSON.stringify(j,null,2));$('jfErr').textContent='';}catch(e){$('jfErr').textContent='Error: '+e.message;} };
window.jfMinify = function() { try{var j=JSON.parse(val('jfIn'));setVal('jfOut',JSON.stringify(j));$('jfErr').textContent='';}catch(e){$('jfErr').textContent='Error: '+e.message;} };

TOOLS['json-validator'] = {
    render: function() {
        return '<div class="form-group"><label>JSON</label><textarea id="jvIn" rows="8" placeholder="Paste JSON to validate"></textarea></div>' +
        '<button class="btn btn-primary" onclick="jvCheck()">Validate</button><div id="jvResult" class="mt-2"></div>';
    }, init: function(){}
};
window.jvCheck = function() { try{JSON.parse(val('jvIn'));setHtml('jvResult','<div class="result-box"><div class="result-value sm"><span class="badge badge-success">Valid JSON</span></div></div>');}catch(e){setHtml('jvResult','<div class="result-box"><div class="result-value sm"><span class="badge badge-danger">Invalid</span> '+escapeHtml(e.message)+'</div></div>');} };

TOOLS['json-to-csv'] = {
    render: function() {
        return '<div class="form-group"><label>JSON Array</label><textarea id="j2cIn" rows="6" placeholder=\'[{"name":"John","age":30},{"name":"Jane","age":25}]\'></textarea></div>' +
        '<button class="btn btn-primary" onclick="j2cConv()">Convert to CSV</button>' +
        '<div class="form-group mt-2"><textarea id="j2cOut" rows="6" readonly></textarea></div>'+copyBtn('j2cOut');
    }, init: function(){}
};
window.j2cConv = function() {
    try{var arr=JSON.parse(val('j2cIn'));if(!Array.isArray(arr))throw new Error('Must be an array');
    var keys=Object.keys(arr[0]);var csv=keys.join(',')+'\n';
    arr.forEach(function(r){csv+=keys.map(function(k){var v=String(r[k]||'');return v.includes(',')?'"'+v+'"':v;}).join(',')+'\n';});
    setVal('j2cOut',csv);}catch(e){setVal('j2cOut','Error: '+e.message);}
};

TOOLS['csv-to-json'] = {
    render: function() {
        return '<div class="form-group"><label>CSV Data</label><textarea id="c2jIn" rows="6" placeholder="name,age\nJohn,30\nJane,25"></textarea></div>' +
        '<button class="btn btn-primary" onclick="c2jConv()">Convert to JSON</button>' +
        '<div class="form-group mt-2"><textarea id="c2jOut" rows="6" readonly></textarea></div>'+copyBtn('c2jOut');
    }, init: function(){}
};
window.c2jConv = function() {
    var lines=val('c2jIn').trim().split('\n');if(lines.length<2){setVal('c2jOut','Need header + data');return;}
    var headers=lines[0].split(',').map(function(h){return h.trim();});
    var result=[];for(var i=1;i<lines.length;i++){var vals=lines[i].split(',');var obj={};headers.forEach(function(h,j){obj[h]=vals[j]?vals[j].trim():'';});result.push(obj);}
    setVal('c2jOut',JSON.stringify(result,null,2));
};

TOOLS['html-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>HTML</label><textarea id="hfIn" rows="8" placeholder="<div><p>Hello</p><ul><li>Item</li></ul></div>"></textarea></div>' +
        '<button class="btn btn-primary" onclick="hfFormat()">Format HTML</button>' +
        '<div class="form-group mt-2"><textarea id="hfOut" rows="10" readonly></textarea></div>'+copyBtn('hfOut');
    }, init: function(){}
};
window.hfFormat = function() {
    var html=val('hfIn'),formatted='',indent=0;
    html.replace(/>\s*</g,'><').split(/(<[^>]+>)/g).forEach(function(token){
        if(!token.trim())return;
        if(token.match(/^<\//)){indent--;formatted+='\t'.repeat(Math.max(0,indent))+token+'\n';}
        else if(token.match(/^<[^/]/)&&!token.match(/\/\s*>$/)){formatted+='\t'.repeat(indent)+token+'\n';indent++;}
        else if(token.match(/\/\s*>$/)){formatted+='\t'.repeat(indent)+token+'\n';}
        else{formatted+='\t'.repeat(indent)+token+'\n';}
    });
    setVal('hfOut',formatted.trim());
};

TOOLS['html-minifier'] = {
    render: function() {
        return '<div class="form-group"><label>HTML</label><textarea id="hmIn" rows="8" placeholder="Paste HTML to minify"></textarea></div>' +
        '<button class="btn btn-primary" onclick="hmMin()">Minify</button>' +
        '<div class="form-group mt-2"><textarea id="hmOut" rows="4" readonly></textarea></div>'+copyBtn('hmOut')+'<div id="hmInfo" class="text-sm text-secondary mt-1"></div>';
    }, init: function(){}
};
window.hmMin = function() {
    var orig=val('hmIn'),min=orig.replace(/<!--[\s\S]*?-->/g,'').replace(/\s+/g,' ').replace(/>\s+</g,'><').trim();
    setVal('hmOut',min);
    $('hmInfo').textContent='Reduced from '+orig.length+' to '+min.length+' chars ('+Math.round((1-min.length/orig.length)*100)+'% smaller)';
};

TOOLS['css-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>CSS</label><textarea id="cfIn" rows="8" placeholder="body{margin:0;padding:0}.container{max-width:1200px;margin:0 auto}"></textarea></div>' +
        '<button class="btn btn-primary" onclick="cfFormat()">Format CSS</button>' +
        '<div class="form-group mt-2"><textarea id="cfOut" rows="10" readonly></textarea></div>'+copyBtn('cfOut');
    }, init: function(){}
};
window.cfFormat = function() {
    var css=val('cfIn').replace(/\s*\{\s*/g,' {\n  ').replace(/\s*;\s*/g,';\n  ').replace(/\s*\}\s*/g,'\n}\n').replace(/  \}/g,'}');
    setVal('cfOut',css.trim());
};

TOOLS['css-minifier'] = {
    render: function() {
        return '<div class="form-group"><label>CSS</label><textarea id="cmIn" rows="8" placeholder="Paste CSS to minify"></textarea></div>' +
        '<button class="btn btn-primary" onclick="cmMin()">Minify</button>' +
        '<div class="form-group mt-2"><textarea id="cmOut" rows="4" readonly></textarea></div>'+copyBtn('cmOut')+'<div id="cmInfo" class="text-sm text-secondary mt-1"></div>';
    }, init: function(){}
};
window.cmMin = function() {
    var orig=val('cmIn'),min=orig.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}:;,])\s*/g,'$1').replace(/;}/g,'}').trim();
    setVal('cmOut',min);
    $('cmInfo').textContent='Reduced from '+orig.length+' to '+min.length+' chars';
};

TOOLS['js-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>JavaScript</label><textarea id="jsIn" rows="8" placeholder="function hello(){var x=1;if(x){console.log(x)}}"></textarea></div>' +
        '<button class="btn btn-primary" onclick="jsfFormat()">Format JS</button>' +
        '<div class="form-group mt-2"><textarea id="jsOut" rows="10" readonly></textarea></div>'+copyBtn('jsOut');
    }, init: function(){}
};
window.jsfFormat = function() {
    var js=val('jsIn'),result='',indent=0,inStr=false,strChar='';
    for(var i=0;i<js.length;i++){
        var c=js[i];
        if(inStr){result+=c;if(c===strChar&&js[i-1]!=='\\')inStr=false;continue;}
        if(c==='"'||c==="'"){inStr=true;strChar=c;result+=c;continue;}
        if(c==='{'||c==='['){result+=c+'\n';indent++;result+='  '.repeat(indent);}
        else if(c==='}'||c===']'){indent--;result+='\n'+'  '.repeat(indent)+c;}
        else if(c===';'){result+=c+'\n'+'  '.repeat(indent);}
        else if(c===','&&!inStr){result+=c+'\n'+'  '.repeat(indent);}
        else result+=c;
    }
    setVal('jsOut',result);
};

TOOLS['js-minifier'] = {
    render: function() {
        return '<div class="form-group"><label>JavaScript</label><textarea id="jmIn" rows="8" placeholder="Paste JS to minify"></textarea></div>' +
        '<button class="btn btn-primary" onclick="jmMin()">Minify</button>' +
        '<div class="form-group mt-2"><textarea id="jmOut" rows="4" readonly></textarea></div>'+copyBtn('jmOut')+'<div id="jmInfo" class="text-sm text-secondary mt-1"></div>';
    }, init: function(){}
};
window.jmMin = function() {
    var orig=val('jmIn'),min=orig.replace(/\/\/.*$/gm,'').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').replace(/\s*([{}():;,=+\-*/<>!&|])\s*/g,'$1').trim();
    setVal('jmOut',min);$('jmInfo').textContent='Reduced from '+orig.length+' to '+min.length+' chars';
};

TOOLS['sql-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>SQL Query</label><textarea id="sqlIn" rows="6" placeholder="SELECT * FROM users WHERE age > 18 ORDER BY name ASC LIMIT 10"></textarea></div>' +
        '<button class="btn btn-primary" onclick="sqlFormat()">Format SQL</button>' +
        '<div class="form-group mt-2"><textarea id="sqlOut" rows="8" readonly></textarea></div>'+copyBtn('sqlOut');
    }, init: function(){}
};
window.sqlFormat = function() {
    var kw=['SELECT','FROM','WHERE','AND','OR','ORDER BY','GROUP BY','HAVING','LIMIT','OFFSET','JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','OUTER JOIN','ON','SET','VALUES','INSERT INTO','UPDATE','DELETE FROM','CREATE TABLE','ALTER TABLE','DROP TABLE','AS','IN','NOT','BETWEEN','LIKE','IS NULL','IS NOT NULL','UNION','EXCEPT','INTERSECT'];
    var sql=val('sqlIn');
    kw.forEach(function(k){sql=sql.replace(new RegExp('\\b'+k+'\\b','gi'),'\n'+k.toUpperCase());});
    setVal('sqlOut',sql.trim());
};

TOOLS['regex-tester'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group" style="flex:3"><label>Regular Expression</label><input type="text" id="rxPattern" placeholder="[a-z]+@[a-z]+\\.[a-z]+" oninput="rxTest()"></div>' +
        '<div class="form-group" style="flex:1"><label>Flags</label><input type="text" id="rxFlags" value="gi" placeholder="gi" oninput="rxTest()"></div></div>' +
        '<div class="form-group"><label>Test String</label><textarea id="rxText" class="text-input" rows="5" placeholder="Enter text to test against..." oninput="rxTest()"></textarea></div>' +
        '<div id="rxResult"></div>';
    }, init: function(){}
};
window.rxTest = function() {
    var p=val('rxPattern'),f=val('rxFlags'),t=val('rxText');
    if(!p||!t){setHtml('rxResult','');return;}
    try{
        var rx=new RegExp(p,f),matches=t.match(rx)||[];
        var highlighted=escapeHtml(t).replace(new RegExp(p,f),function(m){return '<mark style="background:#fef08a;padding:1px 2px;border-radius:2px">'+escapeHtml(m)+'</mark>';});
        setHtml('rxResult','<div class="result-box"><div class="result-label">Matches ('+matches.length+')</div><div class="result-value sm">'+matches.map(function(m){return '"'+escapeHtml(m)+'"';}).join(', ')+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">Highlighted</div><div style="font-family:var(--mono);font-size:0.9rem;word-break:break-all">'+highlighted+'</div></div>');
    }catch(e){setHtml('rxResult','<div class="result-box"><div class="result-value sm" style="color:var(--danger)">'+escapeHtml(e.message)+'</div></div>');}
};

TOOLS['cron-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Minute (0-59)</label><input type="text" id="cronMin" value="*" oninput="cronGen()"></div>' +
        '<div class="form-group"><label>Hour (0-23)</label><input type="text" id="cronHr" value="*" oninput="cronGen()"></div>' +
        '<div class="form-group"><label>Day (1-31)</label><input type="text" id="cronDay" value="*" oninput="cronGen()"></div>' +
        '<div class="form-group"><label>Month (1-12)</label><input type="text" id="cronMon" value="*" oninput="cronGen()"></div>' +
        '<div class="form-group"><label>Weekday (0-6)</label><input type="text" id="cronWd" value="*" oninput="cronGen()"></div></div>' +
        resultBox('Cron Expression','cronR')+'<br>'+copyBtn('cronR') +
        '<div class="mt-2"><h3 class="text-sm fw-bold">Common Patterns</h3>' +
        '<div class="btn-group"><button class="btn btn-secondary btn-sm" onclick="cronSet(\'0 * * * *\')">Every Hour</button><button class="btn btn-secondary btn-sm" onclick="cronSet(\'0 0 * * *\')">Daily</button><button class="btn btn-secondary btn-sm" onclick="cronSet(\'0 0 * * 0\')">Weekly</button><button class="btn btn-secondary btn-sm" onclick="cronSet(\'0 0 1 * *\')">Monthly</button><button class="btn btn-secondary btn-sm" onclick="cronSet(\'*/5 * * * *\')">Every 5 min</button><button class="btn btn-secondary btn-sm" onclick="cronSet(\'*/15 * * * *\')">Every 15 min</button></div></div>';
    },
    init: function() { cronGen(); }
};
window.cronGen = function() {
    var expr=val('cronMin')+' '+val('cronHr')+' '+val('cronDay')+' '+val('cronMon')+' '+val('cronWd');
    $('cronR').textContent=expr;
};
window.cronSet = function(expr) {
    var p=expr.split(' ');
    $('cronMin').value=p[0];$('cronHr').value=p[1];$('cronDay').value=p[2];$('cronMon').value=p[3];$('cronWd').value=p[4];
    cronGen();
};

TOOLS['htaccess-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Rules to include</label></div>' +
        '<div class="checkbox-group"><label><input type="checkbox" id="htRewrite" checked> Enable Rewrite Engine</label>' +
        '<label><input type="checkbox" id="htWww"> Force WWW</label>' +
        '<label><input type="checkbox" id="htHttps"> Force HTTPS</label>' +
        '<label><input type="checkbox" id="htTrailing"> Remove Trailing Slash</label>' +
        '<label><input type="checkbox" id="htCache"> Enable Browser Caching</label>' +
        '<label><input type="checkbox" id="htGzip"> Enable GZIP Compression</label>' +
        '<label><input type="checkbox" id="htIndex"> Custom Error Pages</label></div>' +
        '<button class="btn btn-primary mt-2" onclick="htGen()">Generate .htaccess</button>' +
        '<div class="form-group mt-2"><textarea id="htOut" rows="15" readonly></textarea></div>'+copyBtn('htOut');
    }, init: function(){}
};
window.htGen = function() {
    var r=[];
    if($('htRewrite').checked)r.push('RewriteEngine On');
    if($('htWww').checked)r.push('\n# Force WWW\nRewriteCond %{HTTP_HOST} !^www\\. [NC]\nRewriteRule ^(.*)$ http://www.%{HTTP_HOST}/$1 [R=301,L]');
    if($('htHttps').checked)r.push('\n# Force HTTPS\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]');
    if($('htTrailing').checked)r.push('\n# Remove Trailing Slash\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule ^(.*)/$ /$1 [R=301,L]');
    if($('htCache').checked)r.push('\n# Browser Caching\n<IfModule mod_expires.c>\nExpiresActive On\nExpiresByType image/jpeg "access plus 1 year"\nExpiresByType image/png "access plus 1 year"\nExpiresByType text/css "access plus 1 month"\nExpiresByType application/javascript "access plus 1 month"\n</IfModule>');
    if($('htGzip').checked)r.push('\n# GZIP Compression\n<IfModule mod_deflate.c>\nAddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript application/json\n</IfModule>');
    if($('htIndex').checked)r.push('\n# Custom Error Pages\nErrorDocument 404 /404.html\nErrorDocument 500 /500.html');
    setVal('htOut',r.join('\n'));
};

TOOLS['meta-tag-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Page Title</label><input type="text" id="mtTitle" placeholder="My Website" oninput="mtGen()"></div>' +
        '<div class="form-group"><label>Description</label><textarea id="mtDesc" class="text-input" rows="2" placeholder="A brief description of your page" oninput="mtGen()"></textarea></div>' +
        '<div class="form-group"><label>Keywords</label><input type="text" id="mtKeys" placeholder="keyword1, keyword2" oninput="mtGen()"></div>' +
        '<div class="form-group"><label>Author</label><input type="text" id="mtAuthor" placeholder="Your Name" oninput="mtGen()"></div>' +
        '<div class="form-group mt-2"><label>Generated Meta Tags</label><textarea id="mtOut" rows="10" readonly></textarea></div>'+copyBtn('mtOut');
    },
    init: function() { mtGen(); }
};
window.mtGen = function() {
    var t=val('mtTitle'),d=val('mtDesc'),k=val('mtKeys'),a=val('mtAuthor');
    var html='<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n';
    if(t)html+='<title>'+escapeHtml(t)+'</title>\n';
    if(d)html+='<meta name="description" content="'+escapeHtml(d)+'">\n';
    if(k)html+='<meta name="keywords" content="'+escapeHtml(k)+'">\n';
    if(a)html+='<meta name="author" content="'+escapeHtml(a)+'">\n';
    setVal('mtOut',html);
};

TOOLS['og-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Title</label><input type="text" id="ogTitle" placeholder="Page Title" oninput="ogGen()"></div>' +
        '<div class="form-group"><label>Description</label><textarea id="ogDesc" class="text-input" rows="2" oninput="ogGen()"></textarea></div>' +
        '<div class="form-group"><label>URL</label><input type="url" id="ogUrl" placeholder="https://example.com" oninput="ogGen()"></div>' +
        '<div class="form-group"><label>Image URL</label><input type="url" id="ogImg" placeholder="https://example.com/image.jpg" oninput="ogGen()"></div>' +
        '<div class="form-group"><label>Type</label><select id="ogType" onchange="ogGen()"><option>website</option><option>article</option><option>product</option></select></div>' +
        '<div class="form-group mt-2"><textarea id="ogOut" rows="8" readonly></textarea></div>'+copyBtn('ogOut');
    },
    init: function() { ogGen(); }
};
window.ogGen = function() {
    var html='<meta property="og:title" content="'+escapeHtml(val('ogTitle'))+'">\n<meta property="og:description" content="'+escapeHtml(val('ogDesc'))+'">\n<meta property="og:url" content="'+escapeHtml(val('ogUrl'))+'">\n<meta property="og:type" content="'+val('ogType')+'">\n';
    if(val('ogImg'))html+='<meta property="og:image" content="'+escapeHtml(val('ogImg'))+'">\n';
    setVal('ogOut',html);
};

TOOLS['robots-txt-generator'] = {
    render: function() {
        return '<div class="form-group"><label>User-agent</label><input type="text" id="rbAgent" value="*"></div>' +
        '<div class="form-group"><label>Disallowed paths (one per line)</label><textarea id="rbDisallow" class="text-input" rows="4" placeholder="/admin/\n/private/"></textarea></div>' +
        '<div class="form-group"><label>Allowed paths (one per line)</label><textarea id="rbAllow" class="text-input" rows="3" placeholder="/public/"></textarea></div>' +
        '<div class="form-group"><label>Sitemap URL</label><input type="url" id="rbSitemap" placeholder="https://example.com/sitemap.xml"></div>' +
        '<button class="btn btn-primary" onclick="rbGen()">Generate</button>' +
        '<div class="form-group mt-2"><textarea id="rbOut" rows="10" readonly></textarea></div>'+copyBtn('rbOut');
    }, init: function(){}
};
window.rbGen = function() {
    var r='User-agent: '+val('rbAgent')+'\n';
    val('rbDisallow').split('\n').filter(function(l){return l.trim();}).forEach(function(l){r+='Disallow: '+l.trim()+'\n';});
    val('rbAllow').split('\n').filter(function(l){return l.trim();}).forEach(function(l){r+='Allow: '+l.trim()+'\n';});
    if(val('rbSitemap'))r+='\nSitemap: '+val('rbSitemap');
    setVal('rbOut',r);
};

TOOLS['sitemap-generator'] = {
    render: function() {
        return '<div class="form-group"><label>URLs (one per line)</label><textarea id="smUrls" class="text-input" rows="6" placeholder="https://example.com/\nhttps://example.com/about\nhttps://example.com/contact"></textarea></div>' +
        '<div class="form-row"><div class="form-group"><label>Change Frequency</label><select id="smFreq"><option>daily</option><option>weekly</option><option>monthly</option><option>yearly</option></select></div>' +
        '<div class="form-group"><label>Priority</label><input type="number" id="smPri" value="0.8" min="0" max="1" step="0.1"></div></div>' +
        '<button class="btn btn-primary" onclick="smGen()">Generate Sitemap</button>' +
        '<div class="form-group mt-2"><textarea id="smOut" rows="12" readonly></textarea></div>'+copyBtn('smOut');
    }, init: function(){}
};
window.smGen = function() {
    var urls=val('smUrls').split('\n').filter(function(l){return l.trim();}),freq=val('smFreq'),pri=val('smPri');
    var xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    urls.forEach(function(u){xml+='  <url>\n    <loc>'+escapeHtml(u.trim())+'</loc>\n    <changefreq>'+freq+'</changefreq>\n    <priority>'+pri+'</priority>\n  </url>\n';});
    xml+='</urlset>';
    setVal('smOut',xml);
};

TOOLS['http-status-codes'] = {
    render: function() {
        var codes = [
            {c:'100',d:'Continue'},{c:'101',d:'Switching Protocols'},{c:'200',d:'OK'},{c:'201',d:'Created'},{c:'204',d:'No Content'},
            {c:'301',d:'Moved Permanently'},{c:'302',d:'Found (Redirect)'},{c:'304',d:'Not Modified'},{c:'307',d:'Temporary Redirect'},{c:'308',d:'Permanent Redirect'},
            {c:'400',d:'Bad Request'},{c:'401',d:'Unauthorized'},{c:'403',d:'Forbidden'},{c:'404',d:'Not Found'},{c:'405',d:'Method Not Allowed'},
            {c:'408',d:'Request Timeout'},{c:'409',d:'Conflict'},{c:'410',d:'Gone'},{c:'413',d:'Payload Too Large'},{c:'415',d:'Unsupported Media Type'},
            {c:'422',d:'Unprocessable Entity'},{c:'429',d:'Too Many Requests'},{c:'500',d:'Internal Server Error'},{c:'501',d:'Not Implemented'},
            {c:'502',d:'Bad Gateway'},{c:'503',d:'Service Unavailable'},{c:'504',d:'Gateway Timeout'}
        ];
        return '<div class="form-group"><label>Search</label><input type="text" id="httpSearch" placeholder="Search status codes..." oninput="httpFilter()"></div>' +
        '<table class="tool-table" id="httpTable"><tr><th>Code</th><th>Status</th><th>Category</th></tr>' +
        codes.map(function(c){var cat=c.c[0]==='1'?'Informational':c.c[0]==='2'?'Success':c.c[0]==='3'?'Redirect':c.c[0]==='4'?'Client Error':'Server Error';
        var badge=c.c[0]==='2'?'badge-success':c.c[0]==='3'?'badge-info':c.c[0]==='4'?'badge-warning':'badge-danger';
        return '<tr data-search="'+c.c+' '+c.d.toLowerCase()+'"><td><strong>'+c.c+'</strong></td><td>'+c.d+'</td><td><span class="badge '+badge+'">'+cat+'</span></td></tr>';}).join('')+'</table>';
    }, init: function(){}
};
window.httpFilter = function() {
    var q=val('httpSearch').toLowerCase();
    qsa('#httpTable tr').forEach(function(tr,i){if(i===0)return;var s=tr.getAttribute('data-search')||'';tr.style.display=!q||s.includes(q)?'':'none';});
};

TOOLS['jwt-decoder'] = {
    render: function() {
        return '<div class="form-group"><label>JWT Token</label><textarea id="jwtIn" rows="4" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"></textarea></div>' +
        '<button class="btn btn-primary" onclick="jwtDec()">Decode</button><div id="jwtResult" class="mt-2"></div>';
    }, init: function(){}
};
window.jwtDec = function() {
    try{var parts=val('jwtIn').split('.');if(parts.length!==3)throw new Error('Invalid JWT');
    var header=JSON.parse(atob(parts[0]));var payload=JSON.parse(atob(parts[1]));
    setHtml('jwtResult','<div class="result-box"><div class="result-label">Header</div><pre>'+escapeHtml(JSON.stringify(header,null,2))+'</pre></div>' +
    '<div class="result-box mt-1"><div class="result-label">Payload</div><pre>'+escapeHtml(JSON.stringify(payload,null,2))+'</pre></div>' +
    '<div class="result-box mt-1"><div class="result-label">Signature</div><div class="result-value sm text-mono">'+parts[2]+'</div></div>');}
    catch(e){setHtml('jwtResult','<div class="result-box"><div class="result-value sm" style="color:var(--danger)">'+e.message+'</div></div>');}
};

TOOLS['hash-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Input Text</label><textarea id="hashIn" class="text-input" rows="4" placeholder="Enter text to hash"></textarea></div>' +
        '<button class="btn btn-primary" onclick="hashGen()">Generate Hashes</button><div id="hashResult" class="mt-2"></div>';
    }, init: function(){}
};
window.hashGen = async function() {
    var t=val('hashIn');if(!t)return;
    var enc=new TextEncoder();var data=enc.encode(t);
    var algos=['SHA-1','SHA-256','SHA-384','SHA-512'];
    var html='';
    for(var i=0;i<algos.length;i++){
        var hash=await crypto.subtle.digest(algos[i],data);
        var arr=Array.from(new Uint8Array(hash));
        var hex=arr.map(function(b){return b.toString(16).padStart(2,'0');}).join('');
        html+='<div class="result-box'+(i>0?' mt-1':'')+'"><div class="result-label">'+algos[i]+'</div><div class="result-value sm text-mono" style="word-break:break-all">'+hex+' <button class="copy-btn" onclick="copyToClipboard(\''+hex+'\',this)">Copy</button></div></div>';
    }
    setHtml('hashResult',html);
};

TOOLS['uuid-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Number of UUIDs</label><input type="number" id="uuidN" value="5" min="1" max="100"></div>' +
        '<button class="btn btn-primary" onclick="uuidGen()">Generate</button>' +
        '<div class="form-group mt-2"><textarea id="uuidOut" rows="8" readonly></textarea></div>'+copyBtn('uuidOut');
    }, init: function(){}
};
window.uuidGen = function() {
    var n=parseInt(val('uuidN'))||5,r=[];
    for(var i=0;i<Math.min(n,100);i++){
        if(typeof crypto.randomUUID==='function'){r.push(crypto.randomUUID());}
        else{r.push('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var v=Math.random()*16|0;return(c==='x'?v:(v&0x3|0x8)).toString(16);}));}
    }
    setVal('uuidOut',r.join('\n'));
};

TOOLS['password-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Length: <span id="pwLenVal">16</span></label><input type="range" id="pwLen" min="4" max="128" value="16" oninput="$(\'pwLenVal\').textContent=this.value;pwGen()"></div>' +
        '<div class="checkbox-group"><label><input type="checkbox" id="pwUpper" checked onchange="pwGen()"> Uppercase (A-Z)</label>' +
        '<label><input type="checkbox" id="pwLower" checked onchange="pwGen()"> Lowercase (a-z)</label>' +
        '<label><input type="checkbox" id="pwDigit" checked onchange="pwGen()"> Digits (0-9)</label>' +
        '<label><input type="checkbox" id="pwSymbol" checked onchange="pwGen()"> Symbols (!@#$...)</label></div>' +
        '<div class="form-group mt-2"><input type="text" id="pwOut" readonly style="font-family:var(--mono);font-size:1.1rem;letter-spacing:1px"></div>' +
        '<div class="btn-group"><button class="btn btn-primary" onclick="pwGen()">Regenerate</button>'+copyBtn('pwOut')+'</div>' +
        '<div id="pwStrength" class="mt-2"></div>';
    },
    init: function() { pwGen(); }
};
window.pwGen = function() {
    var len=parseInt(val('pwLen')),chars='';
    if($('pwUpper').checked)chars+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if($('pwLower').checked)chars+='abcdefghijklmnopqrstuvwxyz';
    if($('pwDigit').checked)chars+='0123456789';
    if($('pwSymbol').checked)chars+='!@#$%^&*()_+-=[]{}|;:,.<>?';
    if(!chars){setVal('pwOut','Select at least one option');return;}
    var pw='';var arr=new Uint32Array(len);crypto.getRandomValues(arr);
    for(var i=0;i<len;i++)pw+=chars[arr[i]%chars.length];
    setVal('pwOut',pw);
    var score=0;if(len>=8)score++;if(len>=12)score++;if(len>=16)score++;if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))score++;if(/\d/.test(pw))score++;if(/[^a-zA-Z0-9]/.test(pw))score++;
    var labels=['Very Weak','Weak','Fair','Good','Strong','Very Strong'];
    var colors=['#ef4444','#f97316','#f59e0b','#84cc16','#22c55e','#10b981'];
    var pct=Math.min(score/6*100,100);
    setHtml('pwStrength','<div class="strength-meter"><div class="fill" style="width:'+pct+'%;background:'+colors[Math.min(score,5)]+'"></div></div><span class="text-sm">'+(labels[Math.min(score,5)])+'</span>');
};

TOOLS['chmod-calculator'] = {
    render: function() {
        return '<div class="form-row">' +
        '<div class="form-group"><label>Owner</label><div class="checkbox-group" style="flex-direction:column"><label><input type="checkbox" class="chmod-cb" data-pos="0" onchange="chmodCalc()"> Read (4)</label><label><input type="checkbox" class="chmod-cb" data-pos="1" onchange="chmodCalc()"> Write (2)</label><label><input type="checkbox" class="chmod-cb" data-pos="2" onchange="chmodCalc()"> Execute (1)</label></div></div>' +
        '<div class="form-group"><label>Group</label><div class="checkbox-group" style="flex-direction:column"><label><input type="checkbox" class="chmod-cb" data-pos="3" onchange="chmodCalc()"> Read (4)</label><label><input type="checkbox" class="chmod-cb" data-pos="4" onchange="chmodCalc()"> Write (2)</label><label><input type="checkbox" class="chmod-cb" data-pos="5" onchange="chmodCalc()"> Execute (1)</label></div></div>' +
        '<div class="form-group"><label>Others</label><div class="checkbox-group" style="flex-direction:column"><label><input type="checkbox" class="chmod-cb" data-pos="6" onchange="chmodCalc()"> Read (4)</label><label><input type="checkbox" class="chmod-cb" data-pos="7" onchange="chmodCalc()"> Write (2)</label><label><input type="checkbox" class="chmod-cb" data-pos="8" onchange="chmodCalc()"> Execute (1)</label></div></div></div>' +
        resultBox('Numeric','chmodNum')+'<br>'+resultBoxSm('Symbolic','chmodSym');
    },
    init: function() { chmodCalc(); }
};
window.chmodCalc = function() {
    var cbs=qsa('.chmod-cb'),vals=[4,2,1,4,2,1,4,2,1],owner=0,group=0,others=0;
    cbs.forEach(function(cb,i){if(cb.checked){if(i<3)owner+=vals[i];else if(i<6)group+=vals[i];else others+=vals[i];}});
    $('chmodNum').textContent='' +owner+group+others;
    var sym='';
    ['owner','group','others'].forEach(function(who,wi){
        var v=[owner,group,others][wi];sym+=(v&4?'r':'-')+(v&2?'w':'-')+(v&1?'x':'-');
    });
    $('chmodSym').textContent=sym;
};

TOOLS['color-converter'] = {
    render: function() {
        return '<div class="form-group"><label>Color Input</label><input type="text" id="ccIn" placeholder="#4f46e5 or rgb(79,70,229) or hsl(243,76%,59%)" oninput="ccConv()"></div>' +
        '<div class="color-preview" id="ccPreview"></div>' +
        '<div id="ccResult"></div>';
    }, init: function(){}
};
window.ccConv = function() {
    var input=val('ccIn').trim(),r,g,b;
    var hexMatch=input.match(/^#?([0-9a-f]{6})$/i);
    var rgbMatch=input.match(/rgb[a]?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if(hexMatch){var h=hexMatch[1];r=parseInt(h.substr(0,2),16);g=parseInt(h.substr(2,2),16);b=parseInt(h.substr(4,2),16);}
    else if(rgbMatch){r=parseInt(rgbMatch[1]);g=parseInt(rgbMatch[2]);b=parseInt(rgbMatch[3]);}
    else{setHtml('ccResult','');return;}
    var hex='#'+[r,g,b].map(function(c){return c.toString(16).padStart(2,'0');}).join('');
    var max=Math.max(r,g,b)/255,min=Math.min(r,g,b)/255,d=max-min;
    var l=(max+min)/2,s=d===0?0:d/(1-Math.abs(2*l-1)),h2=0;
    if(d!==0){if(max===r/255)h2=60*((g/255-b/255)/d%6);else if(max===g/255)h2=60*((b/255-r/255)/d+2);else h2=60*((r/255-g/255)/d+4);}
    if(h2<0)h2+=360;
    $('ccPreview').style.background=hex;
    setHtml('ccResult',
        '<div class="result-box"><div class="result-label">HEX</div><div class="result-value sm">'+hex+' <button class="copy-btn" onclick="copyToClipboard(\''+hex+'\',this)">Copy</button></div></div>' +
        '<div class="result-box mt-1"><div class="result-label">RGB</div><div class="result-value sm">rgb('+r+', '+g+', '+b+') <button class="copy-btn" onclick="copyToClipboard(\'rgb('+r+', '+g+', '+b+')\',this)">Copy</button></div></div>' +
        '<div class="result-box mt-1"><div class="result-label">HSL</div><div class="result-value sm">hsl('+Math.round(h2)+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%) <button class="copy-btn" onclick="copyToClipboard(\'hsl('+Math.round(h2)+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%)\',this)">Copy</button></div></div>');
};

TOOLS['timestamp-converter'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Timestamp → Date</button><button class="tab-btn" onclick="pcTab(1,this)">Date → Timestamp</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Unix Timestamp</label><input type="number" id="tsIn" placeholder="1700000000"></div><button class="btn btn-primary" onclick="tsToDate()">Convert</button><div id="tsR1" class="mt-2"></div></div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Date & Time</label><input type="datetime-local" id="tsDate"></div><button class="btn btn-primary" onclick="dateToTs()">Convert</button>'+resultBox('Timestamp','tsR2')+'</div>' +
        '<div class="result-box mt-2"><div class="result-label">Current Timestamp</div><div class="result-value sm" id="tsCurrent"></div></div>';
    },
    init: function() {
        $('tsCurrent').textContent=Math.floor(Date.now()/1000);
        setInterval(function(){if($('tsCurrent'))$('tsCurrent').textContent=Math.floor(Date.now()/1000);},1000);
    }
};
window.tsToDate = function() {
    var ts=parseInt(val('tsIn'));if(isNaN(ts))return;
    var d=new Date(ts*(ts>9999999999?1:1000));
    setHtml('tsR1','<div class="result-box"><div class="result-label">Local</div><div class="result-value sm">'+d.toLocaleString()+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">UTC</div><div class="result-value sm">'+d.toUTCString()+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">ISO 8601</div><div class="result-value sm">'+d.toISOString()+'</div></div>');
};
window.dateToTs = function() {
    var d=new Date(val('tsDate'));
    $('tsR2').textContent=isNaN(d)?'Invalid':Math.floor(d.getTime()/1000);
};

TOOLS['diff-checker'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Original</label><textarea id="dcA" rows="10" placeholder="Original code..."></textarea></div>' +
        '<div class="form-group"><label>Modified</label><textarea id="dcB" rows="10" placeholder="Modified code..."></textarea></div></div>' +
        '<button class="btn btn-primary" onclick="dcCalc()">Compare</button><div id="dcResult" class="mt-2"></div>';
    }, init: function(){}
};
window.dcCalc = function() {
    var a=val('dcA').split('\n'),b=val('dcB').split('\n'),html='<pre style="line-height:1.8;font-size:0.85rem">';
    var max=Math.max(a.length,b.length);
    for(var i=0;i<max;i++){
        if(i<a.length&&i<b.length&&a[i]===b[i])html+='<span style="color:var(--text-secondary)">  '+escapeHtml(a[i])+'</span>\n';
        else{if(i<a.length)html+='<span style="background:#fee2e2;color:#991b1b;display:block">- '+escapeHtml(a[i])+'</span>';
        if(i<b.length)html+='<span style="background:#d1fae5;color:#065f46;display:block">+ '+escapeHtml(b[i])+'</span>';}
    }
    setHtml('dcResult',html+'</pre>');
};

TOOLS['xml-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>XML</label><textarea id="xmlIn" rows="8" placeholder="<root><item><name>Test</name></item></root>"></textarea></div>' +
        '<button class="btn btn-primary" onclick="xmlFmt()">Format XML</button>' +
        '<div class="form-group mt-2"><textarea id="xmlOut" rows="10" readonly></textarea></div>'+copyBtn('xmlOut');
    }, init: function(){}
};
window.xmlFmt = function() {
    var xml=val('xmlIn'),formatted='',indent=0;
    xml.replace(/>\s*</g,'><').split(/(<[^>]+>)/g).forEach(function(t){
        if(!t.trim())return;
        if(t.match(/^<\//)){indent--;formatted+='  '.repeat(Math.max(0,indent))+t+'\n';}
        else if(t.match(/^</)&&!t.match(/\/\s*>$/)){formatted+='  '.repeat(indent)+t+'\n';if(!t.match(/^<\?/))indent++;}
        else if(t.match(/\/\s*>$/)){formatted+='  '.repeat(indent)+t+'\n';}
        else{formatted+='  '.repeat(indent)+t+'\n';}
    });
    setVal('xmlOut',formatted.trim());
};

TOOLS['yaml-to-json'] = {
    render: function() {
        return '<div class="form-group"><label>YAML</label><textarea id="y2jIn" rows="8" placeholder="name: John\nage: 30\nhobbies:\n  - reading\n  - coding"></textarea></div>' +
        '<button class="btn btn-primary" onclick="y2jConv()">Convert to JSON</button>' +
        '<div class="form-group mt-2"><textarea id="y2jOut" rows="8" readonly></textarea></div>'+copyBtn('y2jOut');
    }, init: function(){}
};
window.y2jConv = function() {
    try{
        var lines=val('y2jIn').split('\n'),result={},current=result,stack=[{obj:result,indent:-1}],lastKey='';
        lines.forEach(function(line){
            if(!line.trim()||line.trim().startsWith('#'))return;
            var indent=line.search(/\S/);var trimmed=line.trim();
            while(stack.length>1&&stack[stack.length-1].indent>=indent)stack.pop();
            current=stack[stack.length-1].obj;
            if(trimmed.startsWith('- ')){
                var val2=trimmed.substring(2).trim();
                if(!Array.isArray(current[lastKey]))current[lastKey]=[];
                current[lastKey].push(isNaN(val2)?val2:Number(val2));
            }else if(trimmed.includes(':')){
                var parts=trimmed.split(':');var key=parts[0].trim();var v=parts.slice(1).join(':').trim();
                lastKey=key;
                if(v){current[key]=v==='true'?true:v==='false'?false:v==='null'?null:isNaN(v)?v.replace(/^["']|["']$/g,''):Number(v);}
                else{current[key]={};stack.push({obj:current[key],indent:indent});}
            }
        });
        setVal('y2jOut',JSON.stringify(result,null,2));
    }catch(e){setVal('y2jOut','Error: '+e.message);}
};

TOOLS['json-to-yaml'] = {
    render: function() {
        return '<div class="form-group"><label>JSON</label><textarea id="j2yIn" rows="8" placeholder=\'{"name":"John","age":30}\'></textarea></div>' +
        '<button class="btn btn-primary" onclick="j2yConv()">Convert to YAML</button>' +
        '<div class="form-group mt-2"><textarea id="j2yOut" rows="8" readonly></textarea></div>'+copyBtn('j2yOut');
    }, init: function(){}
};
window.j2yConv = function() {
    try{var obj=JSON.parse(val('j2yIn'));
    function toYaml(o,indent){var r='',pad='  '.repeat(indent);
        if(Array.isArray(o)){o.forEach(function(v){if(typeof v==='object'&&v!==null)r+=pad+'- \n'+toYaml(v,indent+1);else r+=pad+'- '+v+'\n';});}
        else if(typeof o==='object'&&o!==null){Object.keys(o).forEach(function(k){var v=o[k];if(typeof v==='object'&&v!==null){r+=pad+k+':\n'+toYaml(v,indent+1);}else r+=pad+k+': '+v+'\n';});}
        return r;}
    setVal('j2yOut',toYaml(obj,0));}catch(e){setVal('j2yOut','Error: '+e.message);}
};

TOOLS['html-to-jsx'] = {
    render: function() {
        return '<div class="form-group"><label>HTML</label><textarea id="h2jIn" rows="8" placeholder=\'<div class="container" style="color: red;" tabindex="0" for="name">\n  <img src="test.png" />\n</div>\'></textarea></div>' +
        '<button class="btn btn-primary" onclick="h2jConv()">Convert to JSX</button>' +
        '<div class="form-group mt-2"><textarea id="h2jOut" rows="8" readonly></textarea></div>'+copyBtn('h2jOut');
    }, init: function(){}
};
window.h2jConv = function() {
    var html=val('h2jIn');
    var jsx=html.replace(/\bclass=/g,'className=').replace(/\bfor=/g,'htmlFor=').replace(/\btabindex=/g,'tabIndex=')
        .replace(/\bstroke-width=/g,'strokeWidth=').replace(/\bfill-rule=/g,'fillRule=').replace(/\bclip-rule=/g,'clipRule=')
        .replace(/style="([^"]*)"/g,function(_,s){
            var obj=s.split(';').filter(function(p){return p.trim();}).map(function(p){var kv=p.split(':');var k=kv[0].trim().replace(/-([a-z])/g,function(_,l){return l.toUpperCase();});return k+': "'+kv.slice(1).join(':').trim()+'"';}).join(', ');
            return 'style={{'+obj+'}}';
        });
    setVal('h2jOut',jsx);
};

TOOLS['markdown-table-gen'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Columns</label><input type="number" id="mtgCols" value="3" min="1" max="10"></div>' +
        '<div class="form-group"><label>Rows</label><input type="number" id="mtgRows" value="3" min="1" max="20"></div></div>' +
        '<button class="btn btn-primary" onclick="mtgGen()">Generate Table</button>' +
        '<div class="form-group mt-2"><textarea id="mtgOut" rows="8" readonly></textarea></div>'+copyBtn('mtgOut');
    }, init: function(){}
};
window.mtgGen = function() {
    var c=parseInt(val('mtgCols'))||3,r=parseInt(val('mtgRows'))||3;
    var header='| '+Array(c).fill('Header').map(function(h,i){return h+' '+(i+1);}).join(' | ')+' |';
    var sep='| '+Array(c).fill('---').join(' | ')+' |';
    var rows=[];for(var i=0;i<r;i++){rows.push('| '+Array(c).fill('Cell').map(function(h,j){return h+' '+(i+1)+'-'+(j+1);}).join(' | ')+' |');}
    setVal('mtgOut',header+'\n'+sep+'\n'+rows.join('\n'));
};

TOOLS['json-path-finder'] = {
    render: function() {
        return '<div class="form-group"><label>JSON</label><textarea id="jpfIn" rows="8" placeholder=\'{"user":{"name":"John","address":{"city":"NYC"}}}\'></textarea></div>' +
        '<button class="btn btn-primary" onclick="jpfFind()">Find Paths</button><div id="jpfResult" class="mt-2"></div>';
    }, init: function(){}
};
window.jpfFind = function() {
    try{var obj=JSON.parse(val('jpfIn'));var paths=[];
    function walk(o,path){
        if(typeof o!=='object'||o===null){paths.push({path:path,value:o,type:typeof o});return;}
        if(Array.isArray(o)){o.forEach(function(v,i){walk(v,path+'['+i+']');});}
        else{Object.keys(o).forEach(function(k){walk(o[k],path+'.'+k);});}
    }
    walk(obj,'$');
    var html='<table class="tool-table"><tr><th>Path</th><th>Value</th><th>Type</th></tr>';
    paths.forEach(function(p){html+='<tr><td><code>'+escapeHtml(p.path)+'</code></td><td>'+escapeHtml(String(p.value))+'</td><td><span class="badge badge-info">'+p.type+'</span></td></tr>';});
    setHtml('jpfResult',html+'</table>');}catch(e){setHtml('jpfResult','<div class="result-box"><div class="result-value sm" style="color:var(--danger)">'+e.message+'</div></div>');}
};

TOOLS['url-parser'] = {
    render: function() {
        return '<div class="form-group"><label>URL</label><input type="text" id="upIn" placeholder="https://user:pass@example.com:8080/path?q=hello&lang=en#section" oninput="upParse()"></div><div id="upResult"></div>';
    }, init: function(){}
};
window.upParse = function() {
    try{var u=new URL(val('upIn'));
    var params='';u.searchParams.forEach(function(v,k){params+='<tr><td><code>'+escapeHtml(k)+'</code></td><td>'+escapeHtml(v)+'</td></tr>';});
    setHtml('upResult',
        '<table class="tool-table"><tr><th>Component</th><th>Value</th></tr>' +
        '<tr><td>Protocol</td><td>'+u.protocol+'</td></tr>' +
        '<tr><td>Host</td><td>'+u.host+'</td></tr>' +
        '<tr><td>Hostname</td><td>'+u.hostname+'</td></tr>' +
        '<tr><td>Port</td><td>'+(u.port||'(default)')+'</td></tr>' +
        '<tr><td>Pathname</td><td>'+u.pathname+'</td></tr>' +
        '<tr><td>Search</td><td>'+u.search+'</td></tr>' +
        '<tr><td>Hash</td><td>'+(u.hash||'(none)')+'</td></tr>' +
        '<tr><td>Origin</td><td>'+u.origin+'</td></tr></table>' +
        (params?'<h3 class="text-sm fw-bold mt-2">Query Parameters</h3><table class="tool-table"><tr><th>Key</th><th>Value</th></tr>'+params+'</table>':''));}
    catch(e){setHtml('upResult','');}
};

TOOLS['ip-address-lookup'] = {
    render: function() {
        return '<button class="btn btn-primary" onclick="ipLookup()">Detect My Info</button><div id="ipResult" class="mt-2"></div>';
    },
    init: function() { ipLookup(); }
};
window.ipLookup = function() {
    var info = {
        'User Agent': navigator.userAgent,
        'Platform': navigator.platform,
        'Language': navigator.language,
        'Languages': navigator.languages?navigator.languages.join(', '):'N/A',
        'Online': navigator.onLine?'Yes':'No',
        'Cookies Enabled': navigator.cookieEnabled?'Yes':'No',
        'Screen Resolution': screen.width+'x'+screen.height,
        'Window Size': window.innerWidth+'x'+window.innerHeight,
        'Color Depth': screen.colorDepth+' bit',
        'Device Pixel Ratio': window.devicePixelRatio,
        'Timezone': Intl.DateTimeFormat().resolvedOptions().timeZone,
        'Touch Support': ('ontouchstart' in window)?'Yes':'No'
    };
    var html='<table class="tool-table"><tr><th>Property</th><th>Value</th></tr>';
    Object.keys(info).forEach(function(k){html+='<tr><td>'+k+'</td><td style="word-break:break-all">'+info[k]+'</td></tr>';});
    setHtml('ipResult',html+'</table>');
};
