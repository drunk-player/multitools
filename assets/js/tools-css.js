/* ============================================
   CSS & DESIGN TOOLS
   ============================================ */

TOOLS['color-picker'] = {
    render: function() {
        return '<div class="form-group"><label>Pick a Color</label><input type="color" id="cpColor" value="#4f46e5" oninput="cpUpdate()" style="width:100%;height:60px;cursor:pointer;border:1px solid var(--border);border-radius:var(--radius-sm)"></div>' +
        '<div id="cpResult"></div>';
    },
    init: function() { cpUpdate(); }
};
window.cpUpdate = function() {
    var hex=val('cpColor'),r=parseInt(hex.substr(1,2),16),g=parseInt(hex.substr(3,2),16),b=parseInt(hex.substr(5,2),16);
    var max=Math.max(r,g,b)/255,min=Math.min(r,g,b)/255,d=max-min;
    var l=(max+min)/2,s=d===0?0:d/(1-Math.abs(2*l-1)),h=0;
    if(d!==0){if(max===r/255)h=60*((g/255-b/255)/d%6);else if(max===g/255)h=60*((b/255-r/255)/d+2);else h=60*((r/255-g/255)/d+4);}
    if(h<0)h+=360;
    setHtml('cpResult',
        '<div class="result-box"><div class="result-label">HEX</div><div class="result-value sm">'+hex+' <button class="copy-btn" onclick="copyToClipboard(\''+hex+'\',this)">Copy</button></div></div>' +
        '<div class="result-box mt-1"><div class="result-label">RGB</div><div class="result-value sm">rgb('+r+', '+g+', '+b+') <button class="copy-btn" onclick="copyToClipboard(\'rgb('+r+', '+g+', '+b+')\',this)">Copy</button></div></div>' +
        '<div class="result-box mt-1"><div class="result-label">HSL</div><div class="result-value sm">hsl('+Math.round(h)+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%) <button class="copy-btn" onclick="copyToClipboard(\'hsl('+Math.round(h)+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%)\',this)">Copy</button></div></div>');
};

TOOLS['gradient-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Color 1</label><input type="color" id="gradC1" value="#4f46e5" oninput="gradUpdate()"></div>' +
        '<div class="form-group"><label>Color 2</label><input type="color" id="gradC2" value="#06b6d4" oninput="gradUpdate()"></div>' +
        '<div class="form-group"><label>Direction</label><select id="gradDir" onchange="gradUpdate()"><option value="to right">Left → Right</option><option value="to bottom">Top → Bottom</option><option value="to bottom right">Diagonal ↘</option><option value="to top right">Diagonal ↗</option><option value="135deg" selected>135°</option><option value="45deg">45°</option></select></div>' +
        '<div class="form-group"><label>Type</label><select id="gradType" onchange="gradUpdate()"><option value="linear">Linear</option><option value="radial">Radial</option></select></div></div>' +
        '<div class="preview-box" id="gradPreview" style="height:150px;border-radius:var(--radius)"></div>' +
        '<div class="form-group mt-2"><label>CSS</label><textarea id="gradOut" rows="2" readonly></textarea></div>'+copyBtn('gradOut');
    },
    init: function() { gradUpdate(); }
};
window.gradUpdate = function() {
    var c1=val('gradC1'),c2=val('gradC2'),dir=val('gradDir'),type=val('gradType');
    var css=type==='linear'?'linear-gradient('+dir+', '+c1+', '+c2+')':'radial-gradient(circle, '+c1+', '+c2+')';
    $('gradPreview').style.background=css;
    setVal('gradOut','background: '+css+';');
};

TOOLS['box-shadow-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>X Offset: <span id="bsXVal">5</span>px</label><input type="range" id="bsX" min="-50" max="50" value="5" oninput="bsUpdate()"></div>' +
        '<div class="form-group"><label>Y Offset: <span id="bsYVal">5</span>px</label><input type="range" id="bsY" min="-50" max="50" value="5" oninput="bsUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Blur: <span id="bsBVal">15</span>px</label><input type="range" id="bsB" min="0" max="100" value="15" oninput="bsUpdate()"></div>' +
        '<div class="form-group"><label>Spread: <span id="bsSVal">0</span>px</label><input type="range" id="bsS" min="-50" max="50" value="0" oninput="bsUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Color</label><input type="color" id="bsColor" value="#000000" oninput="bsUpdate()"></div>' +
        '<div class="form-group"><label>Opacity: <span id="bsOVal">20</span>%</label><input type="range" id="bsO" min="0" max="100" value="20" oninput="bsUpdate()"></div>' +
        '<div class="form-group"><label><input type="checkbox" id="bsInset" onchange="bsUpdate()"> Inset</label></div></div>' +
        '<div class="preview-box" id="bsPreview" style="height:120px"><div id="bsBox" style="width:150px;height:80px;background:var(--bg-card);border-radius:10px;border:1px solid var(--border)"></div></div>' +
        '<div class="form-group mt-2"><textarea id="bsOut" rows="2" readonly></textarea></div>'+copyBtn('bsOut');
    },
    init: function() { bsUpdate(); }
};
window.bsUpdate = function() {
    var x=val('bsX'),y=val('bsY'),b=val('bsB'),s=val('bsS'),c=val('bsColor'),o=val('bsO'),inset=$('bsInset').checked;
    $('bsXVal').textContent=x;$('bsYVal').textContent=y;$('bsBVal').textContent=b;$('bsSVal').textContent=s;$('bsOVal').textContent=o;
    var r=parseInt(c.substr(1,2),16),g=parseInt(c.substr(3,2),16),bl=parseInt(c.substr(5,2),16);
    var shadow=(inset?'inset ':'')+x+'px '+y+'px '+b+'px '+s+'px rgba('+r+','+g+','+bl+','+o/100+')';
    $('bsBox').style.boxShadow=shadow;
    setVal('bsOut','box-shadow: '+shadow+';');
};

TOOLS['text-shadow-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>X: <span id="tsXV">2</span>px</label><input type="range" id="tsX" min="-20" max="20" value="2" oninput="tsUpdate()"></div>' +
        '<div class="form-group"><label>Y: <span id="tsYV">2</span>px</label><input type="range" id="tsY" min="-20" max="20" value="2" oninput="tsUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Blur: <span id="tsBV">4</span>px</label><input type="range" id="tsBlur" min="0" max="50" value="4" oninput="tsUpdate()"></div>' +
        '<div class="form-group"><label>Color</label><input type="color" id="tsCol" value="#000000" oninput="tsUpdate()"></div></div>' +
        '<div class="preview-box" id="tsPreview" style="height:100px"><span id="tsText" style="font-size:2.5rem;font-weight:700">Sample Text</span></div>' +
        '<div class="form-group mt-2"><textarea id="tsOut" rows="2" readonly></textarea></div>'+copyBtn('tsOut');
    },
    init: function() { tsUpdate(); }
};
window.tsUpdate = function() {
    var x=val('tsX'),y=val('tsY'),b=val('tsBlur'),c=val('tsCol');
    $('tsXV').textContent=x;$('tsYV').textContent=y;$('tsBV').textContent=b;
    var shadow=x+'px '+y+'px '+b+'px '+c;
    $('tsText').style.textShadow=shadow;
    setVal('tsOut','text-shadow: '+shadow+';');
};

TOOLS['border-radius-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Top Left: <span id="brTLV">10</span>px</label><input type="range" id="brTL" min="0" max="100" value="10" oninput="brUpdate()"></div>' +
        '<div class="form-group"><label>Top Right: <span id="brTRV">10</span>px</label><input type="range" id="brTR" min="0" max="100" value="10" oninput="brUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Bottom Left: <span id="brBLV">10</span>px</label><input type="range" id="brBL" min="0" max="100" value="10" oninput="brUpdate()"></div>' +
        '<div class="form-group"><label>Bottom Right: <span id="brBRV">10</span>px</label><input type="range" id="brBR" min="0" max="100" value="10" oninput="brUpdate()"></div></div>' +
        '<div class="preview-box"><div id="brBox" style="width:200px;height:120px;background:var(--primary);"></div></div>' +
        '<div class="form-group mt-2"><textarea id="brOut" rows="2" readonly></textarea></div>'+copyBtn('brOut');
    },
    init: function() { brUpdate(); }
};
window.brUpdate = function() {
    var tl=val('brTL'),tr=val('brTR'),bl=val('brBL'),br=val('brBR');
    $('brTLV').textContent=tl;$('brTRV').textContent=tr;$('brBLV').textContent=bl;$('brBRV').textContent=br;
    var r=tl+'px '+tr+'px '+br+'px '+bl+'px';
    $('brBox').style.borderRadius=r;
    setVal('brOut','border-radius: '+r+';');
};

TOOLS['css-unit-converter'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Value</label><input type="number" id="cuVal" value="16" oninput="cuConv()"></div>' +
        '<div class="form-group"><label>Base Font Size (px)</label><input type="number" id="cuBase" value="16" oninput="cuConv()"></div></div>' +
        '<div id="cuResult"></div>';
    },
    init: function() { cuConv(); }
};
window.cuConv = function() {
    var v=parseFloat(val('cuVal')),base=parseFloat(val('cuBase'))||16;
    if(isNaN(v)){setHtml('cuResult','');return;}
    setHtml('cuResult',
        '<table class="tool-table"><tr><th>Unit</th><th>Value</th></tr>' +
        '<tr><td>px</td><td>'+v+'px</td></tr>' +
        '<tr><td>rem</td><td>'+formatNumber(v/base,4)+'rem</td></tr>' +
        '<tr><td>em</td><td>'+formatNumber(v/base,4)+'em</td></tr>' +
        '<tr><td>pt</td><td>'+formatNumber(v*0.75,4)+'pt</td></tr>' +
        '<tr><td>% (of base)</td><td>'+formatNumber(v/base*100,2)+'%</td></tr>' +
        '<tr><td>vw (1920px screen)</td><td>'+formatNumber(v/1920*100,4)+'vw</td></tr>' +
        '<tr><td>vh (1080px screen)</td><td>'+formatNumber(v/1080*100,4)+'vh</td></tr></table>');
};

TOOLS['flexbox-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Direction</label><select id="fxDir" onchange="fxUpdate()"><option>row</option><option>row-reverse</option><option>column</option><option>column-reverse</option></select></div>' +
        '<div class="form-group"><label>Justify Content</label><select id="fxJc" onchange="fxUpdate()"><option>flex-start</option><option>flex-end</option><option>center</option><option>space-between</option><option>space-around</option><option>space-evenly</option></select></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Align Items</label><select id="fxAi" onchange="fxUpdate()"><option>stretch</option><option>flex-start</option><option>flex-end</option><option>center</option><option>baseline</option></select></div>' +
        '<div class="form-group"><label>Wrap</label><select id="fxWrap" onchange="fxUpdate()"><option>nowrap</option><option>wrap</option><option>wrap-reverse</option></select></div>' +
        '<div class="form-group"><label>Gap</label><input type="number" id="fxGap" value="10" min="0" oninput="fxUpdate()"></div></div>' +
        '<div class="playground-container" id="fxPreview" style="min-height:200px;display:flex"></div>' +
        '<div class="form-group mt-2"><textarea id="fxOut" rows="6" readonly></textarea></div>'+copyBtn('fxOut');
    },
    init: function() { fxUpdate(); }
};
window.fxUpdate = function() {
    var dir=val('fxDir'),jc=val('fxJc'),ai=val('fxAi'),wrap=val('fxWrap'),gap=val('fxGap');
    var p=$('fxPreview');
    p.style.flexDirection=dir;p.style.justifyContent=jc;p.style.alignItems=ai;p.style.flexWrap=wrap;p.style.gap=gap+'px';
    p.innerHTML='';for(var i=1;i<=5;i++){var d=document.createElement('div');d.className='playground-item';d.textContent='Item '+i;d.style.padding='15px 25px';p.appendChild(d);}
    setVal('fxOut','display: flex;\nflex-direction: '+dir+';\njustify-content: '+jc+';\nalign-items: '+ai+';\nflex-wrap: '+wrap+';\ngap: '+gap+'px;');
};

TOOLS['grid-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Columns</label><input type="number" id="gridCols" value="3" min="1" max="12" oninput="gridUpdate()"></div>' +
        '<div class="form-group"><label>Rows</label><input type="number" id="gridRows" value="2" min="1" max="12" oninput="gridUpdate()"></div>' +
        '<div class="form-group"><label>Gap (px)</label><input type="number" id="gridGap" value="10" min="0" oninput="gridUpdate()"></div></div>' +
        '<div class="playground-container" id="gridPreview" style="display:grid"></div>' +
        '<div class="form-group mt-2"><textarea id="gridOut" rows="4" readonly></textarea></div>'+copyBtn('gridOut');
    },
    init: function() { gridUpdate(); }
};
window.gridUpdate = function() {
    var c=parseInt(val('gridCols'))||3,r=parseInt(val('gridRows'))||2,g=val('gridGap');
    var p=$('gridPreview');
    p.style.gridTemplateColumns='repeat('+c+', 1fr)';p.style.gridTemplateRows='repeat('+r+', 60px)';p.style.gap=g+'px';
    p.innerHTML='';for(var i=1;i<=c*r;i++){var d=document.createElement('div');d.className='playground-item';d.textContent=i;p.appendChild(d);}
    setVal('gridOut','display: grid;\ngrid-template-columns: repeat('+c+', 1fr);\ngrid-template-rows: repeat('+r+', 60px);\ngap: '+g+'px;');
};

TOOLS['glassmorphism'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Blur: <span id="glBV">10</span>px</label><input type="range" id="glB" min="0" max="30" value="10" oninput="glUpdate()"></div>' +
        '<div class="form-group"><label>Opacity: <span id="glOV">20</span>%</label><input type="range" id="glO" min="0" max="100" value="20" oninput="glUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Border Opacity: <span id="glBdV">30</span>%</label><input type="range" id="glBd" min="0" max="100" value="30" oninput="glUpdate()"></div>' +
        '<div class="form-group"><label>Color</label><input type="color" id="glCol" value="#ffffff" oninput="glUpdate()"></div></div>' +
        '<div class="preview-box" style="background:linear-gradient(135deg,#667eea,#764ba2);height:200px;position:relative"><div id="glBox" style="width:250px;height:120px;border-radius:16px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:1.1rem">Glassmorphism</div></div>' +
        '<div class="form-group mt-2"><textarea id="glOut" rows="5" readonly></textarea></div>'+copyBtn('glOut');
    },
    init: function() { glUpdate(); }
};
window.glUpdate = function() {
    var b=val('glB'),o=val('glO'),bd=val('glBd'),c=val('glCol');
    $('glBV').textContent=b;$('glOV').textContent=o;$('glBdV').textContent=bd;
    var r=parseInt(c.substr(1,2),16),g=parseInt(c.substr(3,2),16),bl=parseInt(c.substr(5,2),16);
    var box=$('glBox');
    box.style.background='rgba('+r+','+g+','+bl+','+o/100+')';
    box.style.backdropFilter='blur('+b+'px)';box.style.webkitBackdropFilter='blur('+b+'px)';
    box.style.border='1px solid rgba('+r+','+g+','+bl+','+bd/100+')';
    setVal('glOut','background: rgba('+r+', '+g+', '+bl+', '+o/100+');\nbackdrop-filter: blur('+b+'px);\n-webkit-backdrop-filter: blur('+b+'px);\nborder: 1px solid rgba('+r+', '+g+', '+bl+', '+bd/100+');\nborder-radius: 16px;');
};

TOOLS['neumorphism'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Size: <span id="nmSV">10</span>px</label><input type="range" id="nmS" min="1" max="30" value="10" oninput="nmUpdate()"></div>' +
        '<div class="form-group"><label>Blur: <span id="nmBV">20</span>px</label><input type="range" id="nmB" min="0" max="60" value="20" oninput="nmUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Intensity: <span id="nmIV">15</span>%</label><input type="range" id="nmI" min="0" max="50" value="15" oninput="nmUpdate()"></div>' +
        '<div class="form-group"><label>Background</label><input type="color" id="nmBg" value="#e0e5ec" oninput="nmUpdate()"></div></div>' +
        '<div class="form-group"><label>Shape</label><select id="nmShape" onchange="nmUpdate()"><option value="flat">Flat</option><option value="concave">Concave</option><option value="convex">Convex</option><option value="pressed">Pressed</option></select></div>' +
        '<div class="preview-box" id="nmContainer" style="height:200px"><div id="nmBox" style="width:150px;height:100px;border-radius:20px"></div></div>' +
        '<div class="form-group mt-2"><textarea id="nmOut" rows="4" readonly></textarea></div>'+copyBtn('nmOut');
    },
    init: function() { nmUpdate(); }
};
window.nmUpdate = function() {
    var s=parseInt(val('nmS')),b=parseInt(val('nmB')),intensity=parseInt(val('nmI')),bg=val('nmBg'),shape=val('nmShape');
    $('nmSV').textContent=s;$('nmBV').textContent=b;$('nmIV').textContent=intensity;
    var r=parseInt(bg.substr(1,2),16),g=parseInt(bg.substr(3,2),16),bl=parseInt(bg.substr(5,2),16);
    var dark='rgb('+Math.max(0,r-r*intensity/100)+','+Math.max(0,g-g*intensity/100)+','+Math.max(0,bl-bl*intensity/100)+')';
    var light='rgb('+Math.min(255,r+r*intensity/100)+','+Math.min(255,g+g*intensity/100)+','+Math.min(255,bl+bl*intensity/100)+')';
    var shadow=shape==='pressed'?'inset '+s+'px '+s+'px '+b+'px '+dark+', inset -'+s+'px -'+s+'px '+b+'px '+light:s+'px '+s+'px '+b+'px '+dark+', -'+s+'px -'+s+'px '+b+'px '+light;
    $('nmContainer').style.background=bg;$('nmBox').style.background=bg;$('nmBox').style.boxShadow=shadow;
    setVal('nmOut','background: '+bg+';\nbox-shadow: '+shadow+';\nborder-radius: 20px;');
};

TOOLS['palette-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Base Color</label><input type="color" id="palBase" value="#4f46e5" oninput="palGen()"></div>' +
        '<div class="form-group"><label>Harmony</label><select id="palType" onchange="palGen()"><option value="mono">Monochromatic</option><option value="comp">Complementary</option><option value="triad">Triadic</option><option value="analog">Analogous</option><option value="split">Split Complementary</option></select></div>' +
        '<div class="color-palette" id="palResult"></div>';
    },
    init: function() { palGen(); }
};
window.palGen = function() {
    var hex=val('palBase'),type=val('palType');
    var r=parseInt(hex.substr(1,2),16),g=parseInt(hex.substr(3,2),16),b=parseInt(hex.substr(5,2),16);
    function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;var max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2,s=d===0?0:d/(1-Math.abs(2*l-1)),h=0;if(d!==0){if(max===r)h=60*((g-b)/d%6);else if(max===g)h=60*((b-r)/d+2);else h=60*((r-g)/d+4);}if(h<0)h+=360;return[h,s*100,l*100];}
    function hslToHex(h,s,l){s/=100;l/=100;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h/60%2-1)),m=l-c/2,r=0,g=0,b=0;if(h<60){r=c;g=x;}else if(h<120){r=x;g=c;}else if(h<180){g=c;b=x;}else if(h<240){g=x;b=c;}else if(h<300){r=x;b=c;}else{r=c;b=x;}return'#'+[r+m,g+m,b+m].map(function(v){return Math.round(v*255).toString(16).padStart(2,'0');}).join('');}
    var hsl=rgbToHsl(r,g,b),colors=[];
    switch(type){
        case'mono':for(var i=20;i<=80;i+=12)colors.push(hslToHex(hsl[0],hsl[1],i));break;
        case'comp':colors=[hex,hslToHex((hsl[0]+180)%360,hsl[1],hsl[2]),hslToHex(hsl[0],hsl[1],30),hslToHex((hsl[0]+180)%360,hsl[1],70),hslToHex(hsl[0],hsl[1],80)];break;
        case'triad':colors=[hex,hslToHex((hsl[0]+120)%360,hsl[1],hsl[2]),hslToHex((hsl[0]+240)%360,hsl[1],hsl[2]),hslToHex(hsl[0],hsl[1],30),hslToHex(hsl[0],hsl[1],70)];break;
        case'analog':for(var i=-40;i<=40;i+=20)colors.push(hslToHex((hsl[0]+i+360)%360,hsl[1],hsl[2]));break;
        case'split':colors=[hex,hslToHex((hsl[0]+150)%360,hsl[1],hsl[2]),hslToHex((hsl[0]+210)%360,hsl[1],hsl[2]),hslToHex(hsl[0],hsl[1],40),hslToHex(hsl[0],hsl[1],70)];break;
    }
    var html=colors.map(function(c){return '<div style="text-align:center"><div class="color-swatch" style="background:'+c+';width:60px;height:60px" onclick="copyToClipboard(\''+c+'\',this)" title="Click to copy"></div><div class="text-sm mt-1">'+c+'</div></div>';}).join('');
    setHtml('palResult',html);
};

TOOLS['contrast-checker'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Text Color</label><input type="color" id="ccFg" value="#000000" oninput="contrastCheck()"></div>' +
        '<div class="form-group"><label>Background Color</label><input type="color" id="ccBg" value="#ffffff" oninput="contrastCheck()"></div></div>' +
        '<div class="preview-box" id="ccPrev" style="height:120px;flex-direction:column"><p id="ccSample" style="font-size:1.2rem;font-weight:700">Sample Text - The quick brown fox</p><p id="ccSampleSm" style="font-size:0.85rem">Small text for testing contrast</p></div>' +
        '<div id="ccResult" class="mt-2"></div>';
    },
    init: function() { contrastCheck(); }
};
window.contrastCheck = function() {
    var fg=val('ccFg'),bg=val('ccBg');
    $('ccPrev').style.background=bg;$('ccSample').style.color=fg;$('ccSampleSm').style.color=fg;
    function lum(hex){var r=parseInt(hex.substr(1,2),16)/255,g=parseInt(hex.substr(3,2),16)/255,b=parseInt(hex.substr(5,2),16)/255;
    r=r<=0.03928?r/12.92:Math.pow((r+0.055)/1.055,2.4);g=g<=0.03928?g/12.92:Math.pow((g+0.055)/1.055,2.4);b=b<=0.03928?b/12.92:Math.pow((b+0.055)/1.055,2.4);return 0.2126*r+0.7152*g+0.0722*b;}
    var l1=lum(fg),l2=lum(bg),ratio=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
    var aa=ratio>=4.5,aaLarge=ratio>=3,aaa=ratio>=7;
    setHtml('ccResult','<div class="result-box"><div class="result-label">Contrast Ratio</div><div class="result-value">'+ratio.toFixed(2)+':1</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">WCAG AA (Normal)</div><div class="result-value sm"><span class="badge '+(aa?'badge-success':'badge-danger')+'">'+(aa?'PASS':'FAIL')+'</span></div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">WCAG AA (Large)</div><div class="result-value sm"><span class="badge '+(aaLarge?'badge-success':'badge-danger')+'">'+(aaLarge?'PASS':'FAIL')+'</span></div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">WCAG AAA</div><div class="result-value sm"><span class="badge '+(aaa?'badge-success':'badge-danger')+'">'+(aaa?'PASS':'FAIL')+'</span></div></div></div></div>');
};

TOOLS['css-filter-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Blur: <span id="cfBV">0</span>px</label><input type="range" id="cfB" min="0" max="20" value="0" oninput="cfUpdate()"></div>' +
        '<div class="form-group"><label>Brightness: <span id="cfBrV">100</span>%</label><input type="range" id="cfBr" min="0" max="300" value="100" oninput="cfUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Contrast: <span id="cfCV">100</span>%</label><input type="range" id="cfC" min="0" max="300" value="100" oninput="cfUpdate()"></div>' +
        '<div class="form-group"><label>Saturate: <span id="cfSV">100</span>%</label><input type="range" id="cfS" min="0" max="300" value="100" oninput="cfUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Hue Rotate: <span id="cfHV">0</span>°</label><input type="range" id="cfH" min="0" max="360" value="0" oninput="cfUpdate()"></div>' +
        '<div class="form-group"><label>Grayscale: <span id="cfGV">0</span>%</label><input type="range" id="cfG" min="0" max="100" value="0" oninput="cfUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Sepia: <span id="cfSpV">0</span>%</label><input type="range" id="cfSp" min="0" max="100" value="0" oninput="cfUpdate()"></div>' +
        '<div class="form-group"><label>Invert: <span id="cfIV">0</span>%</label><input type="range" id="cfI" min="0" max="100" value="0" oninput="cfUpdate()"></div></div>' +
        '<div class="preview-box"><div id="cfPrev" style="width:200px;height:100px;background:linear-gradient(135deg,#4f46e5,#06b6d4);border-radius:10px"></div></div>' +
        '<div class="form-group mt-2"><textarea id="cfOut" rows="2" readonly></textarea></div>'+copyBtn('cfOut');
    },
    init: function() { cfUpdate(); }
};
window.cfUpdate = function() {
    var b=val('cfB'),br=val('cfBr'),c=val('cfC'),s=val('cfS'),h=val('cfH'),g=val('cfG'),sp=val('cfSp'),inv=val('cfI');
    $('cfBV').textContent=b;$('cfBrV').textContent=br;$('cfCV').textContent=c;$('cfSV').textContent=s;$('cfHV').textContent=h;$('cfGV').textContent=g;$('cfSpV').textContent=sp;$('cfIV').textContent=inv;
    var f='blur('+b+'px) brightness('+br+'%) contrast('+c+'%) saturate('+s+'%) hue-rotate('+h+'deg) grayscale('+g+'%) sepia('+sp+'%) invert('+inv+'%)';
    $('cfPrev').style.filter=f;
    setVal('cfOut','filter: '+f+';');
};

TOOLS['animation-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Animation</label><select id="animType" onchange="animUpdate()"><option value="bounce">Bounce</option><option value="fade">Fade In</option><option value="slide">Slide In</option><option value="spin">Spin</option><option value="pulse">Pulse</option><option value="shake">Shake</option></select></div>' +
        '<div class="form-group"><label>Duration (s)</label><input type="number" id="animDur" value="1" step="0.1" min="0.1" oninput="animUpdate()"></div>' +
        '<div class="form-group"><label>Iteration</label><select id="animIter" onchange="animUpdate()"><option value="1">Once</option><option value="3">3 times</option><option value="infinite">Infinite</option></select></div></div>' +
        '<div class="preview-box" style="height:150px"><div id="animBox" style="width:80px;height:80px;background:var(--primary);border-radius:10px"></div></div>' +
        '<div class="form-group mt-2"><textarea id="animOut" rows="10" readonly></textarea></div>'+copyBtn('animOut');
    },
    init: function() { animUpdate(); }
};
window.animUpdate = function() {
    var type=val('animType'),dur=val('animDur'),iter=val('animIter');
    var keyframes={
        bounce:'@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-30px)}}',
        fade:'@keyframes fadeIn{from{opacity:0}to{opacity:1}}',
        slide:'@keyframes slideIn{from{transform:translateX(-100%);opacity:0}to{transform:translateX(0);opacity:1}}',
        spin:'@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
        pulse:'@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}',
        shake:'@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}'
    };
    var names={bounce:'bounce',fade:'fadeIn',slide:'slideIn',spin:'spin',pulse:'pulse',shake:'shake'};
    var css=keyframes[type]+'\n\n.animated {\n  animation: '+names[type]+' '+dur+'s ease '+iter+';\n}';
    $('animBox').style.animation=names[type]+' '+dur+'s ease '+iter;
    setVal('animOut',css);
};

TOOLS['transform-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Rotate: <span id="trRV">0</span>°</label><input type="range" id="trR" min="-180" max="180" value="0" oninput="trUpdate()"></div>' +
        '<div class="form-group"><label>Scale: <span id="trSV">1</span></label><input type="range" id="trS" min="0.1" max="3" value="1" step="0.1" oninput="trUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Translate X: <span id="trXV">0</span>px</label><input type="range" id="trX" min="-100" max="100" value="0" oninput="trUpdate()"></div>' +
        '<div class="form-group"><label>Translate Y: <span id="trYV">0</span>px</label><input type="range" id="trY" min="-100" max="100" value="0" oninput="trUpdate()"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Skew X: <span id="trSkXV">0</span>°</label><input type="range" id="trSkX" min="-45" max="45" value="0" oninput="trUpdate()"></div>' +
        '<div class="form-group"><label>Skew Y: <span id="trSkYV">0</span>°</label><input type="range" id="trSkY" min="-45" max="45" value="0" oninput="trUpdate()"></div></div>' +
        '<div class="preview-box" style="height:200px"><div id="trBox" style="width:120px;height:80px;background:var(--primary);border-radius:10px;transition:transform 0.2s"></div></div>' +
        '<div class="form-group mt-2"><textarea id="trOut" rows="2" readonly></textarea></div>'+copyBtn('trOut');
    },
    init: function() { trUpdate(); }
};
window.trUpdate = function() {
    var r=val('trR'),s=val('trS'),x=val('trX'),y=val('trY'),skx=val('trSkX'),sky=val('trSkY');
    $('trRV').textContent=r;$('trSV').textContent=s;$('trXV').textContent=x;$('trYV').textContent=y;$('trSkXV').textContent=skx;$('trSkYV').textContent=sky;
    var t='rotate('+r+'deg) scale('+s+') translate('+x+'px, '+y+'px) skew('+skx+'deg, '+sky+'deg)';
    $('trBox').style.transform=t;
    setVal('trOut','transform: '+t+';');
};

TOOLS['triangle-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Direction</label><select id="triDir" onchange="triUpdate()"><option value="up">Up</option><option value="down">Down</option><option value="left">Left</option><option value="right">Right</option></select></div>' +
        '<div class="form-group"><label>Size (px)</label><input type="number" id="triSize" value="50" oninput="triUpdate()"></div>' +
        '<div class="form-group"><label>Color</label><input type="color" id="triColor" value="#4f46e5" oninput="triUpdate()"></div></div>' +
        '<div class="preview-box" style="height:150px"><div id="triBox"></div></div>' +
        '<div class="form-group mt-2"><textarea id="triOut" rows="6" readonly></textarea></div>'+copyBtn('triOut');
    },
    init: function() { triUpdate(); }
};
window.triUpdate = function() {
    var dir=val('triDir'),size=val('triSize'),color=val('triColor'),s=size+'px',css='';
    var box=$('triBox');box.style.width='0';box.style.height='0';
    switch(dir){
        case'up':css='border-left:'+s+' solid transparent;border-right:'+s+' solid transparent;border-bottom:'+s+' solid '+color;break;
        case'down':css='border-left:'+s+' solid transparent;border-right:'+s+' solid transparent;border-top:'+s+' solid '+color;break;
        case'left':css='border-top:'+s+' solid transparent;border-bottom:'+s+' solid transparent;border-right:'+s+' solid '+color;break;
        case'right':css='border-top:'+s+' solid transparent;border-bottom:'+s+' solid transparent;border-left:'+s+' solid '+color;break;
    }
    box.style.cssText='width:0;height:0;'+css;
    setVal('triOut','width: 0;\nheight: 0;\n'+css.split(';').filter(function(s){return s.trim();}).join(';\n')+';\n');
};

TOOLS['clip-path-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Shape</label><select id="clipShape" onchange="clipUpdate()"><option value="circle(50%)">Circle</option><option value="ellipse(50% 40%)">Ellipse</option><option value="polygon(50% 0%, 0% 100%, 100% 100%)">Triangle</option><option value="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)">Rectangle</option><option value="polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)">Pentagon</option><option value="polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)">Hexagon</option><option value="polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)">Octagon</option><option value="polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)">Star</option></select></div>' +
        '<div class="preview-box" style="height:200px"><div id="clipBox" style="width:200px;height:200px;background:linear-gradient(135deg,#4f46e5,#06b6d4)"></div></div>' +
        '<div class="form-group mt-2"><textarea id="clipOut" rows="2" readonly></textarea></div>'+copyBtn('clipOut');
    },
    init: function() { clipUpdate(); }
};
window.clipUpdate = function() {
    var shape=val('clipShape');
    $('clipBox').style.clipPath=shape;
    setVal('clipOut','clip-path: '+shape+';');
};
