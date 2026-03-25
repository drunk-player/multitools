/* ============================================
   MISC / PRODUCTIVITY TOOLS
   ============================================ */

TOOLS['todo-list'] = {
    render: function() {
        return '<div class="form-group"><input type="text" id="todoInput" placeholder="Add a task..." onkeydown="if(event.key===\'Enter\')todoAdd()"></div>' +
        '<button class="btn btn-primary btn-sm" onclick="todoAdd()">Add Task</button>' +
        '<div id="todoList" class="mt-2"></div>' +
        '<div class="form-row mt-2"><div class="form-group"><div class="result-box"><div class="result-label">Total</div><div class="result-value sm" id="todoTotal">0</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Completed</div><div class="result-value sm" id="todoDone">0</div></div></div></div>' +
        '<button class="btn btn-secondary btn-sm" onclick="todoClear()">Clear Completed</button>';
    },
    init: function() { window._todos=JSON.parse(localStorage.getItem('mt-todos')||'[]');todoRender(); }
};
function todoSave(){localStorage.setItem('mt-todos',JSON.stringify(window._todos));}
function todoRender(){
    var html='';window._todos.forEach(function(t,i){
        html+='<div class="todo-item" style="display:flex;align-items:center;gap:10px;padding:8px;border-bottom:1px solid var(--border)"><input type="checkbox" '+(t.done?'checked':'')+' onchange="todoToggle('+i+')"><span style="flex:1;'+(t.done?'text-decoration:line-through;opacity:0.6':'')+'">'+escapeHtml(t.text)+'</span><button class="copy-btn" onclick="todoDelete('+i+')">x</button></div>';
    });
    setHtml('todoList',html||'<p class="text-secondary text-sm">No tasks yet</p>');
    $('todoTotal').textContent=window._todos.length;
    $('todoDone').textContent=window._todos.filter(function(t){return t.done;}).length;
}
window.todoAdd = function() {var t=val('todoInput').trim();if(!t)return;window._todos.push({text:t,done:false});$('todoInput').value='';todoSave();todoRender();};
window.todoToggle = function(i) {window._todos[i].done=!window._todos[i].done;todoSave();todoRender();};
window.todoDelete = function(i) {window._todos.splice(i,1);todoSave();todoRender();};
window.todoClear = function() {window._todos=window._todos.filter(function(t){return !t.done;});todoSave();todoRender();};

TOOLS['notepad'] = {
    render: function() {
        return '<div class="form-group"><label>Quick Notes (auto-saved)</label><textarea id="npText" class="text-input" rows="15" placeholder="Start typing..." oninput="npSave()"></textarea></div>' +
        '<div class="btn-group"><button class="btn btn-secondary btn-sm" onclick="npDownload()">Download</button><button class="btn btn-danger btn-sm" onclick="if(confirm(\'Clear notes?\')){$(\'npText\').value=\'\';npSave();}">Clear</button></div>' +
        '<div class="text-sm text-secondary mt-1" id="npStatus"></div>';
    },
    init: function() { $('npText').value=localStorage.getItem('mt-notepad')||'';npStatus(); }
};
window.npSave = function() {localStorage.setItem('mt-notepad',val('npText'));npStatus();};
function npStatus(){var t=val('npText');$('npStatus').textContent=t.split(/\s+/).filter(function(w){return w;}).length+' words | '+t.length+' characters | Saved';}
window.npDownload = function() {var blob=new Blob([val('npText')],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='notes.txt';a.click();};

TOOLS['pomodoro-timer'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Work (min)</label><input type="number" id="pomWork" value="25" min="1"></div>' +
        '<div class="form-group"><label>Break (min)</label><input type="number" id="pomBreak" value="5" min="1"></div>' +
        '<div class="form-group"><label>Long Break (min)</label><input type="number" id="pomLong" value="15" min="1"></div></div>' +
        '<div class="result-box text-center"><div class="result-label" id="pomLabel">Work Session</div><div class="result-value" id="pomDisplay" style="font-size:3rem;font-family:var(--mono)">25:00</div></div>' +
        '<div class="btn-group mt-2" style="justify-content:center"><button class="btn btn-primary" id="pomStart" onclick="pomToggle()">Start</button><button class="btn btn-secondary" onclick="pomSkip()">Skip</button><button class="btn btn-danger" onclick="pomReset()">Reset</button></div>' +
        '<div class="result-box mt-2"><div class="result-label">Sessions Completed</div><div class="result-value sm" id="pomCount">0</div></div>';
    },
    init: function() { window._pom={interval:null,remaining:25*60,running:false,sessions:0,mode:'work'};pomDisplay(); }
};
function pomDisplay(){var r=window._pom.remaining,m=Math.floor(r/60),s=r%60;$('pomDisplay').textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
window.pomToggle = function() {
    var p=window._pom;
    if(p.running){clearInterval(p.interval);p.running=false;$('pomStart').textContent='Resume';return;}
    p.running=true;$('pomStart').textContent='Pause';
    p.interval=setInterval(function(){
        p.remaining--;pomDisplay();
        if(p.remaining<=0){
            clearInterval(p.interval);p.running=false;$('pomStart').textContent='Start';
            if(p.mode==='work'){p.sessions++;$('pomCount').textContent=p.sessions;p.mode=p.sessions%4===0?'longbreak':'break';p.remaining=p.mode==='longbreak'?parseInt(val('pomLong'))*60:parseInt(val('pomBreak'))*60;$('pomLabel').textContent=p.mode==='longbreak'?'Long Break':'Short Break';}
            else{p.mode='work';p.remaining=parseInt(val('pomWork'))*60;$('pomLabel').textContent='Work Session';}
            pomDisplay();try{new Audio('data:audio/wav;base64,UklGRl9v').play();}catch(e){}
        }
    },1000);
};
window.pomSkip = function() {var p=window._pom;clearInterval(p.interval);p.running=false;if(p.mode==='work'){p.mode='break';p.remaining=parseInt(val('pomBreak'))*60;$('pomLabel').textContent='Short Break';}else{p.mode='work';p.remaining=parseInt(val('pomWork'))*60;$('pomLabel').textContent='Work Session';}$('pomStart').textContent='Start';pomDisplay();};
window.pomReset = function() {var p=window._pom;clearInterval(p.interval);p.running=false;p.mode='work';p.remaining=parseInt(val('pomWork'))*60;p.sessions=0;$('pomLabel').textContent='Work Session';$('pomStart').textContent='Start';$('pomCount').textContent='0';pomDisplay();};

TOOLS['typing-test'] = {
    render: function() {
        return '<div class="result-box" id="ttText" style="font-size:1.1rem;line-height:1.8;min-height:80px"></div>' +
        '<div class="form-group mt-2"><textarea id="ttInput" class="text-input" rows="4" placeholder="Start typing here..." oninput="ttCheck()"></textarea></div>' +
        '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">WPM</div><div class="result-value sm" id="ttWpm">0</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Accuracy</div><div class="result-value sm" id="ttAcc">100%</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Time</div><div class="result-value sm" id="ttTime">0s</div></div></div></div>' +
        '<button class="btn btn-secondary" onclick="ttNew()">New Text</button>';
    },
    init: function() { ttNew(); }
};
window.ttNew = function() {
    var texts=['The quick brown fox jumps over the lazy dog near the riverbank on a sunny afternoon.','Programming is the art of telling another human being what one wants the computer to do.','Technology is best when it brings people together and helps solve real world problems.','Success is not final and failure is not fatal. It is the courage to continue that counts.','The only way to do great work is to love what you do and never stop learning new things.'];
    var text=texts[Math.floor(Math.random()*texts.length)];
    setHtml('ttText',text);$('ttInput').value='';window._ttStart=null;window._ttText=text;
    $('ttWpm').textContent='0';$('ttAcc').textContent='100%';$('ttTime').textContent='0s';
};
window.ttCheck = function() {
    if(!window._ttStart)window._ttStart=Date.now();
    var typed=val('ttInput'),target=window._ttText;
    var elapsed=(Date.now()-window._ttStart)/1000/60;
    var words=typed.trim().split(/\s+/).length;
    var wpm=elapsed>0?Math.round(words/elapsed):0;
    var correct=0;for(var i=0;i<typed.length;i++){if(typed[i]===target[i])correct++;}
    var acc=typed.length?Math.round(correct/typed.length*100):100;
    $('ttWpm').textContent=wpm;$('ttAcc').textContent=acc+'%';$('ttTime').textContent=Math.round(elapsed*60)+'s';
    // Highlight
    var html='';for(var i=0;i<target.length;i++){
        if(i<typed.length){html+=typed[i]===target[i]?'<span style="color:var(--success)">'+escapeHtml(target[i])+'</span>':'<span style="color:var(--danger);text-decoration:underline">'+escapeHtml(target[i])+'</span>';}
        else{html+=escapeHtml(target[i]);}
    }
    setHtml('ttText',html);
};

TOOLS['habit-tracker'] = {
    render: function() {
        return '<div class="form-group"><input type="text" id="htInput" placeholder="Add a habit..." onkeydown="if(event.key===\'Enter\')htAdd()"></div>' +
        '<button class="btn btn-primary btn-sm" onclick="htAdd()">Add Habit</button>' +
        '<div id="htList" class="mt-2"></div>';
    },
    init: function() { window._habits=JSON.parse(localStorage.getItem('mt-habits')||'[]');htRender(); }
};
function htSave(){localStorage.setItem('mt-habits',JSON.stringify(window._habits));}
function htRender(){
    var today=new Date().toISOString().split('T')[0];
    var html='<table class="tool-table"><tr><th>Habit</th><th>Today</th><th>Streak</th><th></th></tr>';
    window._habits.forEach(function(h,i){
        var checked=h.dates&&h.dates.indexOf(today)>-1;
        var streak=0;var d=new Date();
        while(true){var ds=d.toISOString().split('T')[0];if(h.dates&&h.dates.indexOf(ds)>-1){streak++;d.setDate(d.getDate()-1);}else break;}
        html+='<tr><td>'+escapeHtml(h.name)+'</td><td><input type="checkbox" '+(checked?'checked':'')+' onchange="htToggle('+i+')"></td><td>'+streak+' days</td><td><button class="copy-btn" onclick="htDelete('+i+')">x</button></td></tr>';
    });
    setHtml('htList',html+'</table>');
}
window.htAdd = function() {var n=val('htInput').trim();if(!n)return;window._habits.push({name:n,dates:[]});$('htInput').value='';htSave();htRender();};
window.htToggle = function(i) {var today=new Date().toISOString().split('T')[0],h=window._habits[i];if(!h.dates)h.dates=[];var idx=h.dates.indexOf(today);if(idx>-1)h.dates.splice(idx,1);else h.dates.push(today);htSave();htRender();};
window.htDelete = function(i) {window._habits.splice(i,1);htSave();htRender();};

TOOLS['text-to-speech'] = {
    render: function() {
        return '<div class="form-group"><label>Text</label><textarea id="ttsText" class="text-input" rows="5" placeholder="Enter text to speak..."></textarea></div>' +
        '<div class="form-row"><div class="form-group"><label>Voice</label><select id="ttsVoice"></select></div>' +
        '<div class="form-group"><label>Speed: <span id="ttsSV">1</span>x</label><input type="range" id="ttsSpeed" min="0.5" max="2" step="0.1" value="1" oninput="$(\'ttsSV\').textContent=this.value"></div>' +
        '<div class="form-group"><label>Pitch: <span id="ttsPV">1</span></label><input type="range" id="ttsPitch" min="0" max="2" step="0.1" value="1" oninput="$(\'ttsPV\').textContent=this.value"></div></div>' +
        '<div class="btn-group"><button class="btn btn-primary" onclick="ttsSpeak()">Speak</button><button class="btn btn-danger" onclick="speechSynthesis.cancel()">Stop</button></div>';
    },
    init: function() {
        function loadVoices(){var voices=speechSynthesis.getVoices(),sel=$('ttsVoice');sel.innerHTML='';voices.forEach(function(v,i){var o=document.createElement('option');o.value=i;o.textContent=v.name+' ('+v.lang+')';sel.appendChild(o);});}
        loadVoices();speechSynthesis.onvoiceschanged=loadVoices;
    }
};
window.ttsSpeak = function() {
    var u=new SpeechSynthesisUtterance(val('ttsText'));
    var voices=speechSynthesis.getVoices();u.voice=voices[parseInt(val('ttsVoice'))]||voices[0];
    u.rate=parseFloat(val('ttsSpeed'));u.pitch=parseFloat(val('ttsPitch'));
    speechSynthesis.cancel();speechSynthesis.speak(u);
};

TOOLS['screen-resolution'] = {
    render: function() { return '<div id="srResult"></div>'; },
    init: function() {
        setHtml('srResult','<table class="tool-table"><tr><th>Property</th><th>Value</th></tr>' +
        '<tr><td>Screen Resolution</td><td>'+screen.width+' x '+screen.height+'</td></tr>' +
        '<tr><td>Available Screen</td><td>'+screen.availWidth+' x '+screen.availHeight+'</td></tr>' +
        '<tr><td>Browser Window</td><td>'+window.innerWidth+' x '+window.innerHeight+'</td></tr>' +
        '<tr><td>Device Pixel Ratio</td><td>'+window.devicePixelRatio+'</td></tr>' +
        '<tr><td>Color Depth</td><td>'+screen.colorDepth+' bit</td></tr>' +
        '<tr><td>Orientation</td><td>'+(screen.orientation?screen.orientation.type:'N/A')+'</td></tr>' +
        '<tr><td>Touch Support</td><td>'+(navigator.maxTouchPoints>0?'Yes ('+navigator.maxTouchPoints+' points)':'No')+'</td></tr>' +
        '<tr><td>User Agent</td><td style="word-break:break-all;font-size:0.8rem">'+navigator.userAgent+'</td></tr>' +
        '<tr><td>Platform</td><td>'+navigator.platform+'</td></tr>' +
        '<tr><td>Language</td><td>'+navigator.language+'</td></tr>' +
        '<tr><td>Cookies Enabled</td><td>'+(navigator.cookieEnabled?'Yes':'No')+'</td></tr>' +
        '<tr><td>Online Status</td><td>'+(navigator.onLine?'Online':'Offline')+'</td></tr></table>');
    }
};

TOOLS['json-to-table'] = {
    render: function() {
        return '<div class="form-group"><label>JSON Array</label><textarea id="j2tIn" rows="8" placeholder=\'[{"name":"John","age":30},{"name":"Jane","age":25}]\'></textarea></div>' +
        '<button class="btn btn-primary" onclick="j2tConv()">Convert</button><div id="j2tResult" class="mt-2" style="overflow-x:auto"></div>';
    }, init: function(){}
};
window.j2tConv = function() {
    try{
        var data=JSON.parse(val('j2tIn'));
        if(!Array.isArray(data)){setHtml('j2tResult','Input must be a JSON array');return;}
        if(!data.length){setHtml('j2tResult','Empty array');return;}
        var keys=Object.keys(data[0]);
        var html='<table class="tool-table"><tr>'+keys.map(function(k){return '<th>'+escapeHtml(k)+'</th>';}).join('')+'</tr>';
        data.forEach(function(row){html+='<tr>'+keys.map(function(k){return '<td>'+escapeHtml(String(row[k]!==undefined?row[k]:''))+'</td>';}).join('')+'</tr>';});
        setHtml('j2tResult',html+'</table>');
    }catch(e){setHtml('j2tResult','Invalid JSON: '+e.message);}
};

TOOLS['csv-viewer'] = {
    render: function() {
        return '<div class="form-group"><label>CSV Data</label><textarea id="csvvIn" rows="8" placeholder="name,age,city\nJohn,30,NYC\nJane,25,LA"></textarea></div>' +
        '<div class="form-group"><label>Delimiter</label><select id="csvvDel"><option value=",">Comma (,)</option><option value=";">Semicolon (;)</option><option value="\t">Tab</option><option value="|">Pipe (|)</option></select></div>' +
        '<button class="btn btn-primary" onclick="csvvShow()">View Table</button><div id="csvvResult" class="mt-2" style="overflow-x:auto"></div>';
    }, init: function(){}
};
window.csvvShow = function() {
    var text=val('csvvIn'),del=val('csvvDel');if(!text)return;
    var rows=text.trim().split('\n').map(function(r){return r.split(del);});
    var html='<table class="tool-table"><tr>'+rows[0].map(function(h){return '<th>'+escapeHtml(h.trim())+'</th>';}).join('')+'</tr>';
    for(var i=1;i<rows.length;i++){html+='<tr>'+rows[i].map(function(c){return '<td>'+escapeHtml(c.trim())+'</td>';}).join('')+'</tr>';}
    setHtml('csvvResult',html+'</table>');
};

TOOLS['character-map'] = {
    render: function() {
        return '<div class="form-group"><label>Category</label><select id="cmCat" onchange="cmShow()"><option value="arrows">Arrows</option><option value="math">Math Symbols</option><option value="currency">Currency</option><option value="emoji">Common Emoji</option><option value="special">Special Characters</option><option value="greek">Greek Letters</option></select></div>' +
        '<div id="cmChars" class="mt-2" style="display:flex;flex-wrap:wrap;gap:5px"></div>';
    },
    init: function() { cmShow(); }
};
window.cmShow = function() {
    var chars={
        arrows:'← → ↑ ↓ ↔ ↕ ⇐ ⇒ ⇑ ⇓ ⇔ ⇕ ➤ ➜ ➡ ⬅ ⬆ ⬇ ↩ ↪ ↰ ↱ ↲ ↳',
        math:'± × ÷ ≠ ≈ ≤ ≥ ∞ √ ∑ ∏ ∫ ∂ ∆ ∇ ∈ ∉ ⊂ ⊃ ∪ ∩ ° π φ θ λ µ',
        currency:'$ € £ ¥ ₹ ₽ ₿ ₩ ₪ ₫ ₴ ₸ ₺ ₼ ₾ ¢ ƒ ₠ ₡ ₢ ₣ ₤ ₥ ₦',
        emoji:'😀 😂 😍 🤔 👍 👎 ❤️ 🔥 ⭐ ✅ ❌ ⚡ 🎉 💡 🔒 📌 📎 ✏️ 🔑 🎯 💬 📱 💻 🌍',
        special:'© ® ™ § ¶ † ‡ • … ‰ ′ ″ ‹ › « » — – ¡ ¿ ◊ ♠ ♣ ♥ ♦',
        greek:'α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω Σ Δ Ω Π'
    };
    var html='';
    chars[val('cmCat')].split(' ').forEach(function(c){
        html+='<div style="width:45px;height:45px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:var(--radius-sm);cursor:pointer;font-size:1.3rem;background:var(--bg-card)" onclick="copyToClipboard(\''+c+'\',this)" title="Click to copy: '+c+'">'+c+'</div>';
    });
    setHtml('cmChars',html);
};

TOOLS['unit-price-compare'] = {
    render: function() {
        return '<h3 class="text-sm fw-bold">Product A</h3>' +
        '<div class="form-row"><div class="form-group"><label>Price</label><input type="number" id="upA" placeholder="10.00" step="0.01"></div>' +
        '<div class="form-group"><label>Quantity / Weight</label><input type="number" id="upAQ" placeholder="500"></div>' +
        '<div class="form-group"><label>Unit</label><select id="upAU"><option>g</option><option>kg</option><option>ml</option><option>L</option><option>oz</option><option>lb</option><option>unit</option></select></div></div>' +
        '<h3 class="text-sm fw-bold">Product B</h3>' +
        '<div class="form-row"><div class="form-group"><label>Price</label><input type="number" id="upB" placeholder="15.00" step="0.01"></div>' +
        '<div class="form-group"><label>Quantity / Weight</label><input type="number" id="upBQ" placeholder="750"></div>' +
        '<div class="form-group"><label>Unit</label><select id="upBU"><option>g</option><option>kg</option><option>ml</option><option>L</option><option>oz</option><option>lb</option><option>unit</option></select></div></div>' +
        '<button class="btn btn-primary" onclick="upCalc()">Compare</button><div id="upResult"></div>';
    }, init: function(){}
};
window.upCalc = function() {
    var pa=parseFloat(val('upA')),qa=parseFloat(val('upAQ')),pb=parseFloat(val('upB')),qb=parseFloat(val('upBQ'));
    if(isNaN(pa)||isNaN(qa)||isNaN(pb)||isNaN(qb))return;
    var unitA=pa/qa,unitB=pb/qb;
    var better=unitA<unitB?'A':unitA>unitB?'B':'Equal';
    setHtml('upResult','<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Product A - Unit Price</div><div class="result-value sm'+(better==='A'?' text-success':'')+'">$'+formatNumber(unitA,4)+'/'+val('upAU')+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Product B - Unit Price</div><div class="result-value sm'+(better==='B'?' text-success':'')+'">$'+formatNumber(unitB,4)+'/'+val('upBU')+'</div></div></div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Better Value</div><div class="result-value"><span class="badge badge-success">Product '+better+'</span> ('+formatNumber(Math.abs(unitA-unitB)/Math.max(unitA,unitB)*100,1)+'% cheaper)</div></div>');
};

TOOLS['age-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Date of Birth</label><input type="date" id="ageDob" onchange="ageCalc()"></div><div id="ageResult"></div>';
    }, init: function(){}
};
window.ageCalc = function() {
    var dob=new Date(val('ageDob')),now=new Date();if(isNaN(dob))return;
    var years=now.getFullYear()-dob.getFullYear(),months=now.getMonth()-dob.getMonth(),days=now.getDate()-dob.getDate();
    if(days<0){months--;days+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}
    if(months<0){years--;months+=12;}
    var totalDays=Math.floor((now-dob)/86400000),totalWeeks=Math.floor(totalDays/7),totalMonths=years*12+months,totalHours=totalDays*24;
    setHtml('ageResult','<div class="result-box"><div class="result-label">Your Age</div><div class="result-value">'+years+' years, '+months+' months, '+days+' days</div></div>' +
    '<table class="tool-table mt-1"><tr><td>Total Days</td><td>'+formatNumber(totalDays,0)+'</td></tr>' +
    '<tr><td>Total Weeks</td><td>'+formatNumber(totalWeeks,0)+'</td></tr>' +
    '<tr><td>Total Months</td><td>'+totalMonths+'</td></tr>' +
    '<tr><td>Total Hours</td><td>'+formatNumber(totalHours,0)+'</td></tr></table>');
};

TOOLS['electricity-cost'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Power (Watts)</label><input type="number" id="ecWatt" placeholder="100"></div>' +
        '<div class="form-group"><label>Hours per Day</label><input type="number" id="ecHours" value="8"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Rate ($/kWh)</label><input type="number" id="ecRate" value="0.12" step="0.01"></div>' +
        '<div class="form-group"><label>Days</label><input type="number" id="ecDays" value="30"></div></div>' +
        '<button class="btn btn-primary" onclick="ecCalc()">Calculate</button><div id="ecResult"></div>';
    }, init: function(){}
};
window.ecCalc = function() {
    var w=parseFloat(val('ecWatt')),h=parseFloat(val('ecHours')),rate=parseFloat(val('ecRate')),days=parseInt(val('ecDays'));if(isNaN(w))return;
    var kwh=w/1000*h*days,cost=kwh*rate;
    setHtml('ecResult','<div class="result-box"><div class="result-label">Total Cost</div><div class="result-value">$'+formatNumber(cost)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Energy Used</div><div class="result-value sm">'+formatNumber(kwh,2)+' kWh</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Daily Cost</div><div class="result-value sm">$'+formatNumber(cost/days)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Monthly Cost</div><div class="result-value sm">$'+formatNumber(cost/days*30)+'</div></div></div></div>');
};

TOOLS['fuel-cost-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Distance (km)</label><input type="number" id="fcDist" placeholder="100"></div>' +
        '<div class="form-group"><label>Fuel Efficiency (km/L)</label><input type="number" id="fcEff" placeholder="15"></div>' +
        '<div class="form-group"><label>Fuel Price ($/L)</label><input type="number" id="fcPrice" placeholder="1.50" step="0.01"></div></div>' +
        '<button class="btn btn-primary" onclick="fcCalc()">Calculate</button><div id="fcResult"></div>';
    }, init: function(){}
};
window.fcCalc = function() {
    var d=parseFloat(val('fcDist')),e=parseFloat(val('fcEff')),p=parseFloat(val('fcPrice'));if(isNaN(d)||isNaN(e)||isNaN(p))return;
    var liters=d/e,cost=liters*p;
    setHtml('fcResult','<div class="result-box"><div class="result-label">Total Cost</div><div class="result-value">$'+formatNumber(cost)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Fuel Needed</div><div class="result-value sm">'+formatNumber(liters,2)+' L</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Cost per km</div><div class="result-value sm">$'+formatNumber(cost/d,3)+'</div></div></div></div>');
};

TOOLS['text-compare'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Text 1</label><textarea id="tc1" rows="8" placeholder="First text..."></textarea></div>' +
        '<div class="form-group"><label>Text 2</label><textarea id="tc2" rows="8" placeholder="Second text..."></textarea></div></div>' +
        '<button class="btn btn-primary" onclick="tcCompare()">Compare</button><div id="tcResult" class="mt-2"></div>';
    }, init: function(){}
};
window.tcCompare = function() {
    var t1=val('tc1'),t2=val('tc2');
    var same=t1===t2,len1=t1.length,len2=t2.length;
    var words1=t1.trim().split(/\s+/).filter(function(w){return w;}),words2=t2.trim().split(/\s+/).filter(function(w){return w;});
    var diffChars=0;for(var i=0;i<Math.max(len1,len2);i++){if(t1[i]!==t2[i])diffChars++;}
    setHtml('tcResult','<div class="result-box"><div class="result-label">Match</div><div class="result-value"><span class="badge '+(same?'badge-success':'badge-danger')+'">'+(same?'Identical':'Different')+'</span></div></div>' +
    '<table class="tool-table mt-1"><tr><th></th><th>Text 1</th><th>Text 2</th></tr>' +
    '<tr><td>Characters</td><td>'+len1+'</td><td>'+len2+'</td></tr>' +
    '<tr><td>Words</td><td>'+words1.length+'</td><td>'+words2.length+'</td></tr>' +
    '<tr><td>Lines</td><td>'+t1.split('\n').length+'</td><td>'+t2.split('\n').length+'</td></tr></table>' +
    '<div class="result-box mt-1"><div class="result-label">Character Differences</div><div class="result-value sm">'+diffChars+'</div></div>');
};

TOOLS['ip-info'] = {
    render: function() {
        return '<div id="ipResult"><p>Loading your IP information...</p></div>';
    },
    init: function() {
        setHtml('ipResult','<table class="tool-table"><tr><th>Property</th><th>Value</th></tr>' +
        '<tr><td>Browser</td><td>'+navigator.userAgent.split(' ').pop()+'</td></tr>' +
        '<tr><td>Platform</td><td>'+navigator.platform+'</td></tr>' +
        '<tr><td>Language</td><td>'+navigator.language+'</td></tr>' +
        '<tr><td>Screen</td><td>'+screen.width+'x'+screen.height+'</td></tr>' +
        '<tr><td>Color Depth</td><td>'+screen.colorDepth+' bit</td></tr>' +
        '<tr><td>Cookies</td><td>'+(navigator.cookieEnabled?'Enabled':'Disabled')+'</td></tr>' +
        '<tr><td>Java</td><td>Disabled</td></tr>' +
        '<tr><td>Online</td><td>'+(navigator.onLine?'Yes':'No')+'</td></tr>' +
        '<tr><td>Touch</td><td>'+(navigator.maxTouchPoints>0?'Yes':'No')+'</td></tr>' +
        '<tr><td>Connection</td><td>'+(navigator.connection?navigator.connection.effectiveType:'N/A')+'</td></tr></table>' +
        '<p class="text-sm text-secondary mt-1">IP address detection requires an external API which is not included for privacy. This shows browser-detectable information only.</p>');
    }
};

TOOLS['lorem-pixel'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Width</label><input type="number" id="lpW" value="400"></div>' +
        '<div class="form-group"><label>Height</label><input type="number" id="lpH" value="300"></div></div>' +
        '<div class="form-group"><label>Category</label><select id="lpCat"><option value="">Random</option><option value="nature">Nature</option><option value="city">City</option><option value="people">People</option><option value="tech">Technology</option><option value="animals">Animals</option></select></div>' +
        '<button class="btn btn-primary" onclick="lpGen()">Generate</button>' +
        '<div class="text-center mt-2" id="lpResult"></div>';
    }, init: function(){}
};
window.lpGen = function() {
    var w=val('lpW')||400,h=val('lpH')||300;
    var url='https://picsum.photos/'+w+'/'+h+'?random='+Date.now();
    setHtml('lpResult','<img src="'+url+'" alt="Random Image" style="max-width:100%;border-radius:var(--radius);border:1px solid var(--border)"><br>' +
    '<div class="form-group mt-1"><input type="text" value="'+url+'" readonly id="lpUrl"></div>'+copyBtn('lpUrl'));
};
