/* ============================================
   IMAGE & MEDIA TOOLS
   ============================================ */

TOOLS['image-resizer'] = {
    render: function() {
        return '<div class="form-group"><label>Upload Image</label><input type="file" id="irFile" accept="image/*" onchange="irLoad()"></div>' +
        '<div class="form-row"><div class="form-group"><label>Width</label><input type="number" id="irW" placeholder="800"></div>' +
        '<div class="form-group"><label>Height</label><input type="number" id="irH" placeholder="600"></div>' +
        '<div class="form-group"><label><input type="checkbox" id="irAspect" checked> Keep Aspect Ratio</label></div></div>' +
        '<div class="form-group"><label>Format</label><select id="irFormat"><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></div>' +
        '<div class="form-group"><label>Quality: <span id="irQV">80</span>%</label><input type="range" id="irQ" min="10" max="100" value="80" oninput="$(\'irQV\').textContent=this.value"></div>' +
        '<button class="btn btn-primary" onclick="irResize()">Resize & Download</button>' +
        '<div id="irResult" class="mt-2"></div>' +
        '<canvas id="irCanvas" style="display:none"></canvas>';
    }, init: function(){ window._irImg=null; }
};
window.irLoad = function() {
    var file=$('irFile').files[0];if(!file)return;
    var img=new Image();img.onload=function(){window._irImg=img;$('irW').value=img.width;$('irH').value=img.height;
    setHtml('irResult','<div class="result-box"><div class="result-label">Original Size</div><div class="result-value sm">'+img.width+' x '+img.height+'</div></div>');};
    img.src=URL.createObjectURL(file);
};
window.irResize = function() {
    if(!window._irImg){setHtml('irResult','Upload an image first');return;}
    var img=window._irImg,w=parseInt(val('irW'))||img.width,h=parseInt(val('irH'))||img.height;
    if($('irAspect').checked){var ratio=img.width/img.height;if(val('irW'))h=Math.round(w/ratio);else w=Math.round(h*ratio);}
    var canvas=$('irCanvas');canvas.width=w;canvas.height=h;
    var ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,w,h);
    var format=val('irFormat'),quality=parseInt(val('irQ'))/100;
    canvas.toBlob(function(blob){
        var url=URL.createObjectURL(blob);
        var a=document.createElement('a');a.href=url;a.download='resized-'+w+'x'+h+'.'+format.split('/')[1];a.click();
        setHtml('irResult','<div class="result-box"><div class="result-label">Resized</div><div class="result-value sm">'+w+' x '+h+' ('+formatNumber(blob.size/1024,1)+' KB)</div></div>');
    },format,quality);
};

TOOLS['image-cropper'] = {
    render: function() {
        return '<div class="form-group"><label>Upload Image</label><input type="file" id="icFile" accept="image/*" onchange="icLoad()"></div>' +
        '<div class="form-row"><div class="form-group"><label>X Offset</label><input type="number" id="icX" value="0" min="0"></div>' +
        '<div class="form-group"><label>Y Offset</label><input type="number" id="icY" value="0" min="0"></div>' +
        '<div class="form-group"><label>Crop Width</label><input type="number" id="icCW" placeholder="400"></div>' +
        '<div class="form-group"><label>Crop Height</label><input type="number" id="icCH" placeholder="400"></div></div>' +
        '<button class="btn btn-primary" onclick="icCrop()">Crop & Download</button>' +
        '<div id="icResult" class="mt-2"></div><canvas id="icCanvas" style="display:none"></canvas>';
    }, init: function(){ window._icImg=null; }
};
window.icLoad = function() {
    var file=$('icFile').files[0];if(!file)return;
    var img=new Image();img.onload=function(){window._icImg=img;$('icCW').value=img.width;$('icCH').value=img.height;
    setHtml('icResult','<div class="result-box"><div class="result-value sm">Image loaded: '+img.width+' x '+img.height+'</div></div>');};
    img.src=URL.createObjectURL(file);
};
window.icCrop = function() {
    if(!window._icImg){setHtml('icResult','Upload an image first');return;}
    var img=window._icImg,x=parseInt(val('icX'))||0,y=parseInt(val('icY'))||0,w=parseInt(val('icCW'))||img.width,h=parseInt(val('icCH'))||img.height;
    var canvas=$('icCanvas');canvas.width=w;canvas.height=h;
    canvas.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h);
    canvas.toBlob(function(blob){
        var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cropped.png';a.click();
        setHtml('icResult','<div class="result-box"><div class="result-value sm">Cropped to '+w+' x '+h+'</div></div>');
    });
};

TOOLS['image-to-base64'] = {
    render: function() {
        return '<div class="form-group"><label>Upload Image</label><input type="file" id="i2bFile" accept="image/*" onchange="i2bConv()"></div>' +
        '<div class="form-group mt-2"><label>Base64 Output</label><textarea id="i2bOut" rows="6" readonly></textarea></div>'+copyBtn('i2bOut') +
        '<div class="form-group mt-1"><label>HTML Tag</label><textarea id="i2bHtml" rows="2" readonly></textarea></div>'+copyBtn('i2bHtml') +
        '<div id="i2bInfo" class="text-sm text-secondary mt-1"></div>';
    }, init: function(){}
};
window.i2bConv = function() {
    var file=$('i2bFile').files[0];if(!file)return;
    var reader=new FileReader();
    reader.onload=function(e){
        setVal('i2bOut',e.target.result);
        setVal('i2bHtml','<img src="'+e.target.result+'" alt="image" />');
        $('i2bInfo').textContent='Size: '+formatNumber(file.size/1024,1)+' KB | Base64 length: '+e.target.result.length+' chars';
    };
    reader.readAsDataURL(file);
};

TOOLS['svg-to-png'] = {
    render: function() {
        return '<div class="form-group"><label>SVG Code</label><textarea id="s2pIn" rows="8" placeholder=\'<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#4f46e5"/></svg>\'></textarea></div>' +
        '<div class="form-group"><label>Scale</label><select id="s2pScale"><option value="1">1x</option><option value="2" selected>2x</option><option value="3">3x</option><option value="4">4x</option></select></div>' +
        '<button class="btn btn-primary" onclick="s2pConv()">Convert & Download</button>' +
        '<div id="s2pResult" class="mt-2"></div><canvas id="s2pCanvas" style="display:none"></canvas>';
    }, init: function(){}
};
window.s2pConv = function() {
    var svg=val('s2pIn'),scale=parseInt(val('s2pScale'))||2;
    if(!svg){setHtml('s2pResult','Enter SVG code');return;}
    var blob=new Blob([svg],{type:'image/svg+xml'});
    var img=new Image();
    img.onload=function(){
        var canvas=$('s2pCanvas');canvas.width=img.width*scale;canvas.height=img.height*scale;
        var ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
        canvas.toBlob(function(pngBlob){
            var a=document.createElement('a');a.href=URL.createObjectURL(pngBlob);a.download='converted.png';a.click();
            setHtml('s2pResult','<div class="result-box"><div class="result-value sm">Converted at '+scale+'x ('+canvas.width+' x '+canvas.height+')</div></div>');
        });
    };
    img.src=URL.createObjectURL(blob);
};

TOOLS['color-palette-from-image'] = {
    render: function() {
        return '<div class="form-group"><label>Upload Image</label><input type="file" id="cpiFile" accept="image/*" onchange="cpiExtract()"></div>' +
        '<div id="cpiResult" class="mt-2"></div><canvas id="cpiCanvas" style="display:none"></canvas>';
    }, init: function(){}
};
window.cpiExtract = function() {
    var file=$('cpiFile').files[0];if(!file)return;
    var img=new Image();
    img.onload=function(){
        var canvas=$('cpiCanvas');var size=100;canvas.width=size;canvas.height=size;
        var ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,size,size);
        var data=ctx.getImageData(0,0,size,size).data;
        var colors={};
        for(var i=0;i<data.length;i+=4){
            var r=Math.round(data[i]/32)*32,g=Math.round(data[i+1]/32)*32,b=Math.round(data[i+2]/32)*32;
            var hex='#'+[r,g,b].map(function(c){return Math.min(255,c).toString(16).padStart(2,'0');}).join('');
            colors[hex]=(colors[hex]||0)+1;
        }
        var sorted=Object.entries(colors).sort(function(a,b){return b[1]-a[1];}).slice(0,8);
        var html='<div class="color-palette">';
        sorted.forEach(function(c){html+='<div style="text-align:center;cursor:pointer" onclick="copyToClipboard(\''+c[0]+'\',this)"><div style="width:60px;height:60px;background:'+c[0]+';border-radius:var(--radius);border:1px solid var(--border)"></div><div class="text-sm mt-1">'+c[0]+'</div></div>';});
        setHtml('cpiResult',html+'</div>');
    };
    img.src=URL.createObjectURL(file);
};

TOOLS['aspect-ratio-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Width</label><input type="number" id="arW" placeholder="1920" oninput="arCalc()"></div>' +
        '<div class="form-group"><label>Height</label><input type="number" id="arH" placeholder="1080" oninput="arCalc()"></div></div>' +
        '<div id="arResult"></div>' +
        '<h3 class="text-sm fw-bold mt-2">Common Ratios</h3>' +
        '<div class="btn-group"><button class="btn btn-secondary btn-sm" onclick="arSet(16,9)">16:9</button><button class="btn btn-secondary btn-sm" onclick="arSet(4,3)">4:3</button><button class="btn btn-secondary btn-sm" onclick="arSet(1,1)">1:1</button><button class="btn btn-secondary btn-sm" onclick="arSet(21,9)">21:9</button><button class="btn btn-secondary btn-sm" onclick="arSet(3,2)">3:2</button><button class="btn btn-secondary btn-sm" onclick="arSet(9,16)">9:16</button></div>' +
        '<div id="arSizes" class="mt-2"></div>';
    }, init: function(){}
};
window.arCalc = function() {
    var w=parseInt(val('arW')),h=parseInt(val('arH'));if(isNaN(w)||isNaN(h)||w<=0||h<=0){setHtml('arResult','');return;}
    function gcd(a,b){return b?gcd(b,a%b):a;}
    var g=gcd(w,h);
    setHtml('arResult','<div class="result-box"><div class="result-label">Aspect Ratio</div><div class="result-value">'+(w/g)+':'+(h/g)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Decimal</div><div class="result-value sm">'+formatNumber(w/h,4)+'</div></div>');
};
window.arSet = function(rw,rh) {
    var w=parseInt(val('arW'))||1920;
    $('arW').value=w;$('arH').value=Math.round(w*rh/rw);arCalc();
};

TOOLS['video-embed-gen'] = {
    render: function() {
        return '<div class="form-group"><label>Video URL</label><input type="text" id="veUrl" placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ" oninput="veGen()"></div>' +
        '<div class="form-row"><div class="form-group"><label>Width</label><input type="number" id="veW" value="560" oninput="veGen()"></div>' +
        '<div class="form-group"><label>Height</label><input type="number" id="veH" value="315" oninput="veGen()"></div></div>' +
        '<div class="form-group"><label>Embed Code</label><textarea id="veOut" rows="3" readonly></textarea></div>'+copyBtn('veOut') +
        '<div id="vePreview" class="mt-2"></div>';
    }, init: function(){}
};
window.veGen = function() {
    var url=val('veUrl'),w=val('veW')||560,h=val('veH')||315;
    if(!url){setVal('veOut','');setHtml('vePreview','');return;}
    var embedUrl='';
    var ytMatch=url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]+)/);
    var vimeoMatch=url.match(/vimeo\.com\/(\d+)/);
    if(ytMatch)embedUrl='https://www.youtube.com/embed/'+ytMatch[1];
    else if(vimeoMatch)embedUrl='https://player.vimeo.com/video/'+vimeoMatch[1];
    else{setVal('veOut','Unsupported URL');return;}
    var code='<iframe width="'+w+'" height="'+h+'" src="'+embedUrl+'" frameborder="0" allowfullscreen></iframe>';
    setVal('veOut',code);
    setHtml('vePreview','<iframe width="'+Math.min(w,560)+'" height="'+Math.min(h,315)+'" src="'+embedUrl+'" frameborder="0" allowfullscreen style="border-radius:var(--radius);border:1px solid var(--border)"></iframe>');
};

TOOLS['css-sprite-coords'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Sprite Width</label><input type="number" id="scW" value="32" min="1"></div>' +
        '<div class="form-group"><label>Sprite Height</label><input type="number" id="scH" value="32" min="1"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Column (0-based)</label><input type="number" id="scCol" value="0" min="0"></div>' +
        '<div class="form-group"><label>Row (0-based)</label><input type="number" id="scRow" value="0" min="0"></div></div>' +
        '<button class="btn btn-primary" onclick="scCalc()">Calculate</button>' +
        '<div class="form-group mt-2"><textarea id="scOut" rows="4" readonly></textarea></div>'+copyBtn('scOut');
    }, init: function(){}
};
window.scCalc = function() {
    var w=parseInt(val('scW'))||32,h=parseInt(val('scH'))||32,col=parseInt(val('scCol'))||0,row=parseInt(val('scRow'))||0;
    var x=-col*w,y=-row*h;
    setVal('scOut','background-position: '+x+'px '+y+'px;\nwidth: '+w+'px;\nheight: '+h+'px;');
};

TOOLS['file-size-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Resolution</label><select id="fsRes"><option value="1920x1080">1920x1080 (Full HD)</option><option value="3840x2160">3840x2160 (4K)</option><option value="1280x720">1280x720 (720p)</option><option value="custom">Custom</option></select></div>' +
        '<div class="form-group"><label>FPS</label><input type="number" id="fsFps" value="30"></div>' +
        '<div class="form-group"><label>Duration (sec)</label><input type="number" id="fsDur" value="60"></div></div>' +
        '<div class="form-group"><label>Bitrate (Mbps)</label><input type="number" id="fsBit" value="8" step="0.1"></div>' +
        '<button class="btn btn-primary" onclick="fsCalc()">Calculate</button><div id="fsResult"></div>';
    }, init: function(){}
};
window.fsCalc = function() {
    var dur=parseFloat(val('fsDur'))||60,bitrate=parseFloat(val('fsBit'))||8;
    var sizeBytes=bitrate*1000000/8*dur;
    var mb=sizeBytes/1048576,gb=sizeBytes/1073741824;
    setHtml('fsResult','<div class="result-box"><div class="result-label">Estimated File Size</div><div class="result-value">'+(gb>=1?formatNumber(gb,2)+' GB':formatNumber(mb,1)+' MB')+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Details</div><div class="result-value sm">'+formatNumber(sizeBytes,0)+' bytes | '+formatNumber(mb,1)+' MB | '+formatNumber(gb,3)+' GB</div></div>');
};

TOOLS['screenshot-mockup'] = {
    render: function() {
        return '<div class="form-group"><label>Upload Screenshot</label><input type="file" id="smFile" accept="image/*" onchange="smLoad()"></div>' +
        '<div class="form-group"><label>Device</label><select id="smDevice" onchange="smRender()"><option value="macbook">MacBook</option><option value="iphone">iPhone</option><option value="browser">Browser Window</option></select></div>' +
        '<div class="form-group"><label>Background</label><input type="color" id="smBg" value="#f3f4f6" onchange="smRender()"></div>' +
        '<div class="text-center mt-2"><canvas id="smCanvas" style="max-width:100%;border-radius:var(--radius)"></canvas></div>' +
        '<button class="btn btn-primary mt-2" onclick="smDownload()" id="smDl" style="display:none">Download Mockup</button>';
    }, init: function(){ window._smImg=null; }
};
window.smLoad = function() {
    var file=$('smFile').files[0];if(!file)return;
    var img=new Image();img.onload=function(){window._smImg=img;smRender();};img.src=URL.createObjectURL(file);
};
window.smRender = function() {
    if(!window._smImg)return;
    var img=window._smImg,device=val('smDevice'),bg=val('smBg'),canvas=$('smCanvas'),ctx=canvas.getContext('2d');
    var padding=60,barH=device==='browser'?40:device==='macbook'?30:0;
    canvas.width=img.width+padding*2;canvas.height=img.height+padding*2+barH;
    ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);
    if(device==='browser'||device==='macbook'){
        var x=padding,y=padding,w=img.width,h=img.height+barH;
        ctx.fillStyle='#e5e7eb';ctx.beginPath();ctx.roundRect(x,y,w,h,8);ctx.fill();
        ctx.fillStyle='#f3f4f6';ctx.fillRect(x,y,w,barH);
        var dots=['#ef4444','#f59e0b','#22c55e'];
        dots.forEach(function(c,i){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x+15+i*20,y+barH/2,5,0,Math.PI*2);ctx.fill();});
        ctx.drawImage(img,x,y+barH,img.width,img.height);
        ctx.strokeStyle='#d1d5db';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x,y,w,h,8);ctx.stroke();
    }else{
        ctx.drawImage(img,padding,padding,img.width,img.height);
    }
    $('smDl').style.display='inline-block';
};
window.smDownload = function() {
    var a=document.createElement('a');a.href=$('smCanvas').toDataURL('image/png');a.download='mockup.png';a.click();
};
