/* ============================================
   SEO TOOLS
   ============================================ */

TOOLS['meta-length-checker'] = {
    render: function() {
        return '<div class="form-group"><label>Page Title</label><input type="text" id="mlTitle" placeholder="Your Page Title" oninput="mlCheck()"></div>' +
        '<div class="form-group"><label>Meta Description</label><textarea id="mlDesc" class="text-input" rows="3" placeholder="Your page description..." oninput="mlCheck()"></textarea></div>' +
        '<div id="mlResult"></div>' +
        '<div class="form-group mt-2"><label>Google Preview</label><div class="preview-box" style="text-align:left;display:block;padding:15px;background:var(--bg)" id="mlPreview"></div></div>';
    },
    init: function() { mlCheck(); }
};
window.mlCheck = function() {
    var t=val('mlTitle'),d=val('mlDesc');
    var tLen=t.length,dLen=d.length;
    var tOk=tLen>=30&&tLen<=60,dOk=dLen>=120&&dLen<=160;
    setHtml('mlResult',
        '<div class="form-row"><div class="form-group"><div class="result-box"><div class="result-label">Title Length</div><div class="result-value sm">'+tLen+'/60 <span class="badge '+(tOk?'badge-success':'badge-warning')+'">'+(tOk?'Good':tLen<30?'Too Short':'Too Long')+'</span></div>' +
        '<div class="strength-meter"><div class="fill" style="width:'+Math.min(tLen/60*100,100)+'%;background:'+(tOk?'var(--success)':'var(--warning)')+'"></div></div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Description Length</div><div class="result-value sm">'+dLen+'/160 <span class="badge '+(dOk?'badge-success':'badge-warning')+'">'+(dOk?'Good':dLen<120?'Too Short':'Too Long')+'</span></div>' +
        '<div class="strength-meter"><div class="fill" style="width:'+Math.min(dLen/160*100,100)+'%;background:'+(dOk?'var(--success)':'var(--warning)')+'"></div></div></div></div></div>');
    setHtml('mlPreview','<div style="color:#1a0dab;font-size:1.1rem;text-decoration:none">'+(escapeHtml(t)||'Page Title')+'</div><div style="color:#006621;font-size:0.85rem">https://example.com/page</div><div style="color:#545454;font-size:0.85rem;margin-top:4px">'+(escapeHtml(d)||'Page description will appear here...')+'</div>');
};

TOOLS['keyword-density'] = {
    render: function() {
        return '<div class="form-group"><label>Content</label><textarea id="kdText" class="text-input" rows="8" placeholder="Paste your content here..."></textarea></div>' +
        '<div class="form-group"><label>Target Keyword (optional)</label><input type="text" id="kdKeyword" placeholder="Enter keyword to check"></div>' +
        '<button class="btn btn-primary" onclick="kdCalc()">Analyze</button><div id="kdResult" class="mt-2"></div>';
    }, init: function(){}
};
window.kdCalc = function() {
    var text=val('kdText').toLowerCase(),keyword=val('kdKeyword').toLowerCase().trim();
    var words=text.trim().split(/\s+/).filter(function(w){return w.length>0;});
    if(!words.length){setHtml('kdResult','Enter some content');return;}
    var freq={};
    words.forEach(function(w){w=w.replace(/[^a-z0-9]/g,'');if(w.length>2){freq[w]=(freq[w]||0)+1;}});
    var sorted=Object.entries(freq).sort(function(a,b){return b[1]-a[1];});
    var html='';
    if(keyword){
        var kw=keyword.replace(/[^a-z0-9 ]/g,'');
        var kwCount=0;var idx=text.indexOf(kw);while(idx!==-1){kwCount++;idx=text.indexOf(kw,idx+1);}
        var density=(kwCount/words.length*100);
        var badge=density>=1&&density<=3?'badge-success':density>3?'badge-danger':'badge-warning';
        html+='<div class="result-box"><div class="result-label">Keyword: "'+escapeHtml(keyword)+'"</div><div class="result-value sm">Found '+kwCount+' times ('+formatNumber(density,2)+'%) <span class="badge '+badge+'">'+(density>=1&&density<=3?'Good':density>3?'Over-optimized':'Low')+'</span></div></div>';
    }
    html+='<h3 class="text-sm fw-bold mt-2">Top 20 Words</h3><table class="tool-table"><tr><th>Word</th><th>Count</th><th>Density</th></tr>';
    sorted.slice(0,20).forEach(function(w){html+='<tr><td>'+w[0]+'</td><td>'+w[1]+'</td><td>'+formatNumber(w[1]/words.length*100,2)+'%</td></tr>';});
    html+='</table><div class="result-box mt-1"><div class="result-label">Total Words</div><div class="result-value sm">'+words.length+'</div></div>';
    setHtml('kdResult',html);
};

TOOLS['heading-checker'] = {
    render: function() {
        return '<div class="form-group"><label>Paste HTML</label><textarea id="hcIn" rows="10" placeholder="<h1>Main Title</h1>\n<h2>Subtitle</h2>\n<p>Content...</p>\n<h2>Another Section</h2>\n<h3>Sub-section</h3>"></textarea></div>' +
        '<button class="btn btn-primary" onclick="hcCheck()">Analyze Headings</button><div id="hcResult" class="mt-2"></div>';
    }, init: function(){}
};
window.hcCheck = function() {
    var html=val('hcIn'),headings=[],issues=[];
    var regex=/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi,match;
    while((match=regex.exec(html))!==null){headings.push({level:parseInt(match[1]),text:match[2].replace(/<[^>]+>/g,'').trim()});}
    if(!headings.length){setHtml('hcResult','No headings found');return;}
    var h1Count=headings.filter(function(h){return h.level===1;}).length;
    if(h1Count===0)issues.push('No H1 tag found');
    if(h1Count>1)issues.push('Multiple H1 tags found ('+h1Count+')');
    for(var i=1;i<headings.length;i++){if(headings[i].level>headings[i-1].level+1)issues.push('Heading level skipped: H'+headings[i-1].level+' → H'+headings[i].level);}
    var resultHtml='<h3 class="text-sm fw-bold">Heading Structure</h3><table class="tool-table"><tr><th>Level</th><th>Text</th></tr>';
    headings.forEach(function(h){resultHtml+='<tr><td><span class="badge badge-info">H'+h.level+'</span></td><td style="padding-left:'+(h.level*15)+'px">'+escapeHtml(h.text)+'</td></tr>';});
    resultHtml+='</table>';
    if(issues.length){resultHtml+='<h3 class="text-sm fw-bold mt-2">Issues</h3>';issues.forEach(function(i){resultHtml+='<div class="result-box mt-1"><div class="result-value sm"><span class="badge badge-warning">Warning</span> '+i+'</div></div>';});}
    else{resultHtml+='<div class="result-box mt-1"><div class="result-value sm"><span class="badge badge-success">OK</span> Heading structure looks good!</div></div>';}
    setHtml('hcResult',resultHtml);
};

TOOLS['open-graph-preview'] = {
    render: function() {
        return '<div class="form-group"><label>OG Title</label><input type="text" id="ogpTitle" placeholder="Page Title" oninput="ogpPreview()"></div>' +
        '<div class="form-group"><label>OG Description</label><textarea id="ogpDesc" class="text-input" rows="2" placeholder="Page description" oninput="ogpPreview()"></textarea></div>' +
        '<div class="form-group"><label>OG Image URL</label><input type="url" id="ogpImg" placeholder="https://example.com/image.jpg" oninput="ogpPreview()"></div>' +
        '<div class="form-group"><label>URL</label><input type="url" id="ogpUrl" placeholder="https://example.com" oninput="ogpPreview()"></div>' +
        '<h3 class="text-sm fw-bold mt-2">Preview</h3>' +
        '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Facebook</button><button class="tab-btn" onclick="pcTab(1,this)">Twitter</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div id="ogpFb" style="max-width:500px;border:1px solid var(--border);border-radius:var(--radius);overflow:hidden"></div></div>' +
        '<div class="tab-content" id="pcTab1"><div id="ogpTw" style="max-width:500px;border:1px solid var(--border);border-radius:12px;overflow:hidden"></div></div>';
    },
    init: function() { ogpPreview(); }
};
window.ogpPreview = function() {
    var t=val('ogpTitle')||'Page Title',d=val('ogpDesc')||'Description will appear here',img=val('ogpImg'),url=val('ogpUrl')||'example.com';
    var domain;try{domain=new URL(url).hostname;}catch(e){domain=url;}
    var imgHtml=img?'<div style="width:100%;height:260px;background:#f0f0f0;background-image:url('+img+');background-size:cover;background-position:center"></div>':'<div style="width:100%;height:260px;background:#e4e6e8;display:flex;align-items:center;justify-content:center;color:#8d949e;font-size:3rem">No Image</div>';
    setHtml('ogpFb',imgHtml+'<div style="padding:10px 12px;background:var(--bg-card)"><div style="color:var(--text-secondary);font-size:0.75rem;text-transform:uppercase">'+escapeHtml(domain)+'</div><div style="font-weight:600;margin:3px 0;font-size:1rem">'+escapeHtml(t)+'</div><div style="color:var(--text-secondary);font-size:0.85rem">'+escapeHtml(d)+'</div></div>');
    setHtml('ogpTw',imgHtml+'<div style="padding:10px 12px;background:var(--bg-card)"><div style="font-weight:700;font-size:0.95rem">'+escapeHtml(t)+'</div><div style="color:var(--text-secondary);font-size:0.85rem;margin:2px 0">'+escapeHtml(d)+'</div><div style="color:var(--text-secondary);font-size:0.8rem">'+escapeHtml(domain)+'</div></div>');
};

TOOLS['schema-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Type</label><select id="schType" onchange="schGen()"><option value="Organization">Organization</option><option value="LocalBusiness">Local Business</option><option value="Article">Article</option><option value="Product">Product</option><option value="Person">Person</option></select></div>' +
        '<div id="schFields"></div>' +
        '<button class="btn btn-primary mt-2" onclick="schGen()">Generate</button>' +
        '<div class="form-group mt-2"><textarea id="schOut" rows="15" readonly></textarea></div>'+copyBtn('schOut');
    },
    init: function() { schUpdateFields(); }
};
window.schUpdateFields = function() {
    var type=val('schType'),fields={
        Organization:'name,url,logo,description',
        LocalBusiness:'name,address,telephone,openingHours',
        Article:'headline,author,datePublished,description',
        Product:'name,description,price,currency',
        Person:'name,jobTitle,email,url'
    };
    var html='';
    fields[type].split(',').forEach(function(f){html+='<div class="form-group"><label>'+f.charAt(0).toUpperCase()+f.slice(1)+'</label><input type="text" id="sch_'+f+'" placeholder="'+f+'" oninput="schGen()"></div>';});
    setHtml('schFields',html);
    schGen();
};
window.schGen = function() {
    var type=val('schType');
    if(!$('schFields').children.length){schUpdateFields();return;}
    var schema={"@context":"https://schema.org","@type":type};
    qsa('#schFields input').forEach(function(inp){if(inp.value)schema[inp.id.replace('sch_','')]=inp.value;});
    setVal('schOut','<script type="application/ld+json">\n'+JSON.stringify(schema,null,2)+'\n<\/script>');
};

TOOLS['twitter-card-gen'] = {
    render: function() {
        return '<div class="form-group"><label>Card Type</label><select id="tcType"><option value="summary">Summary</option><option value="summary_large_image">Summary Large Image</option></select></div>' +
        '<div class="form-group"><label>Title</label><input type="text" id="tcTitle" placeholder="Page Title" oninput="tcGen()"></div>' +
        '<div class="form-group"><label>Description</label><textarea id="tcDesc" class="text-input" rows="2" placeholder="Description" oninput="tcGen()"></textarea></div>' +
        '<div class="form-group"><label>Image URL</label><input type="url" id="tcImg" placeholder="https://example.com/image.jpg" oninput="tcGen()"></div>' +
        '<div class="form-group"><label>Site @handle</label><input type="text" id="tcSite" placeholder="@yoursite" oninput="tcGen()"></div>' +
        '<div class="form-group mt-2"><textarea id="tcOut" rows="8" readonly></textarea></div>'+copyBtn('tcOut');
    },
    init: function() { tcGen(); }
};
window.tcGen = function() {
    var html='<meta name="twitter:card" content="'+val('tcType')+'">\n';
    if(val('tcTitle'))html+='<meta name="twitter:title" content="'+escapeHtml(val('tcTitle'))+'">\n';
    if(val('tcDesc'))html+='<meta name="twitter:description" content="'+escapeHtml(val('tcDesc'))+'">\n';
    if(val('tcImg'))html+='<meta name="twitter:image" content="'+escapeHtml(val('tcImg'))+'">\n';
    if(val('tcSite'))html+='<meta name="twitter:site" content="'+escapeHtml(val('tcSite'))+'">\n';
    setVal('tcOut',html);
};

TOOLS['readability-score'] = {
    render: function() {
        return '<div class="form-group"><label>Paste your content</label><textarea id="rsText" class="text-input" rows="8" placeholder="Paste a paragraph or article to analyze readability..."></textarea></div>' +
        '<button class="btn btn-primary" onclick="rsCalc()">Analyze</button><div id="rsResult" class="mt-2"></div>';
    }, init: function(){}
};
window.rsCalc = function() {
    var text=val('rsText').trim();if(!text)return;
    var words=text.split(/\s+/).length;
    var sentences=text.split(/[.!?]+/).filter(function(s){return s.trim();}).length||1;
    var syllables=0;text.toLowerCase().replace(/[^a-z]/g,' ').split(/\s+/).forEach(function(w){var s=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'').match(/[aeiouy]{1,2}/g);syllables+=(s?s.length:1);});
    var flesch=206.835-1.015*(words/sentences)-84.6*(syllables/words);
    var fk=0.39*(words/sentences)+11.8*(syllables/words)-15.59;
    var level;
    if(flesch>=90)level='Very Easy';else if(flesch>=80)level='Easy';else if(flesch>=70)level='Fairly Easy';else if(flesch>=60)level='Standard';else if(flesch>=50)level='Fairly Difficult';else if(flesch>=30)level='Difficult';else level='Very Confusing';
    var badge=flesch>=60?'badge-success':flesch>=30?'badge-warning':'badge-danger';
    setHtml('rsResult','<div class="result-box"><div class="result-label">Flesch Reading Ease</div><div class="result-value">'+formatNumber(flesch,1)+' <span class="badge '+badge+'">'+level+'</span></div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Grade Level (Flesch-Kincaid)</div><div class="result-value sm">'+formatNumber(Math.max(0,fk),1)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Avg Words/Sentence</div><div class="result-value sm">'+formatNumber(words/sentences,1)+'</div></div></div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Words</div><div class="result-value sm">'+words+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Sentences</div><div class="result-value sm">'+sentences+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Syllables</div><div class="result-value sm">'+syllables+'</div></div></div></div>');
};

TOOLS['canonical-url'] = {
    render: function() {
        return '<div class="form-group"><label>Canonical URL</label><input type="url" id="canUrl" placeholder="https://example.com/page" oninput="canGen()"></div>' +
        '<div class="form-group mt-2"><label>HTML Tag</label><textarea id="canOut" rows="2" readonly></textarea></div>'+copyBtn('canOut');
    }, init: function(){}
};
window.canGen = function() {
    var url=val('canUrl');
    setVal('canOut',url?'<link rel="canonical" href="'+escapeHtml(url)+'" />':'');
};

TOOLS['favicon-checker'] = {
    render: function() {
        return '<div class="form-group"><label>Website URL</label><input type="url" id="favUrl" placeholder="https://example.com"></div>' +
        '<button class="btn btn-primary" onclick="favCheck()">Check Favicon</button>' +
        '<div id="favResult" class="mt-2"></div>' +
        '<p class="text-sm text-secondary mt-1">Shows the favicon using Google\'s favicon service.</p>';
    }, init: function(){}
};
window.favCheck = function() {
    var url=val('favUrl');if(!url)return;
    try{var domain=new URL(url).hostname;
    setHtml('favResult','<div class="form-row"><div class="form-group"><div class="result-box text-center"><div class="result-label">16x16</div><img src="https://www.google.com/s2/favicons?domain='+domain+'&sz=16" style="margin:10px"></div></div>' +
    '<div class="form-group"><div class="result-box text-center"><div class="result-label">32x32</div><img src="https://www.google.com/s2/favicons?domain='+domain+'&sz=32" style="margin:10px"></div></div>' +
    '<div class="form-group"><div class="result-box text-center"><div class="result-label">64x64</div><img src="https://www.google.com/s2/favicons?domain='+domain+'&sz=64" style="margin:10px"></div></div></div>' +
    '<div class="form-group mt-1"><label>Favicon HTML Tags</label><textarea id="favTags" rows="3" readonly><link rel="icon" type="image/x-icon" href="/favicon.ico">\n<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"></textarea></div>'+copyBtn('favTags'));}
    catch(e){setHtml('favResult','Invalid URL');}
};
