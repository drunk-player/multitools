/* ============================================
   RANDOM / GENERATOR TOOLS
   ============================================ */

TOOLS['random-number'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Minimum</label><input type="number" id="rnMin" value="1"></div>' +
        '<div class="form-group"><label>Maximum</label><input type="number" id="rnMax" value="100"></div>' +
        '<div class="form-group"><label>Count</label><input type="number" id="rnCount" value="1" min="1" max="100"></div></div>' +
        '<div class="toggle-group"><label><input type="checkbox" id="rnUnique"> Unique numbers only</label></div>' +
        '<button class="btn btn-primary" onclick="rnGen()">Generate</button>' +
        resultBox('Result','rnR')+'<br>'+copyBtn('rnR');
    }, init: function(){}
};
window.rnGen = function() {
    var min=parseInt(val('rnMin')),max=parseInt(val('rnMax')),count=parseInt(val('rnCount'))||1,unique=$('rnUnique').checked;
    if(isNaN(min)||isNaN(max)||min>max){$('rnR').textContent='Invalid range';return;}
    var nums=[];
    if(unique&&count>max-min+1){$('rnR').textContent='Not enough unique numbers in range';return;}
    while(nums.length<count){
        var n=Math.floor(Math.random()*(max-min+1))+min;
        if(!unique||nums.indexOf(n)===-1)nums.push(n);
    }
    $('rnR').textContent=nums.join(', ');
};

TOOLS['random-string'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Length</label><input type="number" id="rsLen" value="16" min="1" max="1000"></div>' +
        '<div class="form-group"><label>Count</label><input type="number" id="rsCount" value="5" min="1" max="50"></div></div>' +
        '<div class="checkbox-group"><label><input type="checkbox" id="rsUpper" checked> Uppercase</label>' +
        '<label><input type="checkbox" id="rsLower" checked> Lowercase</label>' +
        '<label><input type="checkbox" id="rsDigits" checked> Digits</label>' +
        '<label><input type="checkbox" id="rsSymbols"> Symbols</label></div>' +
        '<button class="btn btn-primary" onclick="rsGen()">Generate</button>' +
        '<div class="form-group mt-2"><textarea id="rsOut" rows="6" readonly></textarea></div>'+copyBtn('rsOut');
    }, init: function(){}
};
window.rsGen = function() {
    var len=parseInt(val('rsLen'))||16,count=parseInt(val('rsCount'))||5,chars='';
    if($('rsUpper').checked)chars+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if($('rsLower').checked)chars+='abcdefghijklmnopqrstuvwxyz';
    if($('rsDigits').checked)chars+='0123456789';
    if($('rsSymbols').checked)chars+='!@#$%^&*()_+-=[]{}|;:,.<>?';
    if(!chars){setVal('rsOut','Select at least one option');return;}
    var results=[];
    for(var i=0;i<count;i++){var s='';for(var j=0;j<len;j++)s+=chars[Math.floor(Math.random()*chars.length)];results.push(s);}
    setVal('rsOut',results.join('\n'));
};

TOOLS['coin-flip'] = {
    render: function() {
        return '<div class="text-center"><div id="coinDisplay" style="font-size:5rem;margin:20px 0">🪙</div>' +
        '<button class="btn btn-primary btn-lg" onclick="coinFlip()">Flip Coin</button>' +
        resultBox('Result','coinR') +
        '<div class="form-row mt-2"><div class="form-group"><div class="result-box"><div class="result-label">Heads</div><div class="result-value sm" id="coinH">0</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Tails</div><div class="result-value sm" id="coinT">0</div></div></div></div>' +
        '<button class="btn btn-secondary btn-sm" onclick="coinReset()">Reset</button></div>';
    },
    init: function() { window._coinH=0;window._coinT=0; }
};
window.coinFlip = function() {
    var result=Math.random()<0.5?'Heads':'Tails';
    if(result==='Heads')window._coinH++;else window._coinT++;
    $('coinR').textContent=result;
    $('coinH').textContent=window._coinH;$('coinT').textContent=window._coinT;
    $('coinDisplay').style.animation='spin 0.5s ease';
    setTimeout(function(){$('coinDisplay').style.animation='';},500);
};
window.coinReset = function() {window._coinH=0;window._coinT=0;$('coinH').textContent='0';$('coinT').textContent='0';$('coinR').textContent='—';};

TOOLS['dice-roller'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Number of Dice</label><input type="number" id="diceN" value="2" min="1" max="20"></div>' +
        '<div class="form-group"><label>Sides</label><select id="diceSides"><option value="4">D4</option><option value="6" selected>D6</option><option value="8">D8</option><option value="10">D10</option><option value="12">D12</option><option value="20">D20</option><option value="100">D100</option></select></div></div>' +
        '<button class="btn btn-primary btn-lg" onclick="diceRoll()">Roll Dice</button>' +
        '<div id="diceDisplay" class="mt-2" style="font-size:2rem;text-align:center"></div>' +
        resultBox('Total','diceTotal') +
        '<div id="diceHistory" class="mt-2"></div>';
    },
    init: function() { window._diceHist=[]; }
};
window.diceRoll = function() {
    var n=parseInt(val('diceN'))||2,sides=parseInt(val('diceSides')),results=[],total=0;
    for(var i=0;i<n;i++){var r=Math.floor(Math.random()*sides)+1;results.push(r);total+=r;}
    $('diceDisplay').textContent=results.map(function(r){return '['+r+']';}).join(' ');
    $('diceTotal').textContent=total;
    window._diceHist.unshift({dice:n+'d'+sides,results:results.join(', '),total:total});
    if(window._diceHist.length>10)window._diceHist.pop();
    var html='<table class="tool-table"><tr><th>Dice</th><th>Results</th><th>Total</th></tr>';
    window._diceHist.forEach(function(h){html+='<tr><td>'+h.dice+'</td><td>'+h.results+'</td><td><strong>'+h.total+'</strong></td></tr>';});
    setHtml('diceHistory',html+'</table>');
};

TOOLS['random-color'] = {
    render: function() {
        return '<div class="form-group"><label>Number of Colors</label><input type="number" id="rcCount" value="6" min="1" max="20"></div>' +
        '<button class="btn btn-primary" onclick="rcGen()">Generate Colors</button><div id="rcResult" class="mt-2"></div>';
    }, init: function(){}
};
window.rcGen = function() {
    var count=parseInt(val('rcCount'))||6,html='<div class="color-palette">';
    for(var i=0;i<count;i++){
        var hex='#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');
        html+='<div style="text-align:center;cursor:pointer" onclick="copyToClipboard(\''+hex+'\',this)"><div style="width:80px;height:80px;background:'+hex+';border-radius:var(--radius);border:1px solid var(--border)"></div><div class="text-sm mt-1">'+hex+'</div></div>';
    }
    setHtml('rcResult',html+'</div>');
};

TOOLS['random-picker'] = {
    render: function() {
        return '<div class="form-group"><label>Enter options (one per line)</label><textarea id="rpOptions" class="text-input" rows="6" placeholder="Option 1\nOption 2\nOption 3"></textarea></div>' +
        '<div class="form-group"><label>Pick count</label><input type="number" id="rpCount" value="1" min="1"></div>' +
        '<button class="btn btn-primary" onclick="rpPick()">Pick Random</button>' +
        resultBox('Result','rpR');
    }, init: function(){}
};
window.rpPick = function() {
    var options=val('rpOptions').split('\n').filter(function(l){return l.trim();}),count=parseInt(val('rpCount'))||1;
    if(!options.length){$('rpR').textContent='Enter some options first';return;}
    var picked=[];var available=[].concat(options);
    for(var i=0;i<Math.min(count,options.length);i++){var idx=Math.floor(Math.random()*available.length);picked.push(available.splice(idx,1)[0]);}
    $('rpR').textContent=picked.join(', ');
};

TOOLS['team-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Names (one per line)</label><textarea id="tgNames" class="text-input" rows="6" placeholder="Alice\nBob\nCharlie\nDiana\nEve\nFrank"></textarea></div>' +
        '<div class="form-group"><label>Number of Teams</label><input type="number" id="tgTeams" value="2" min="2" max="20"></div>' +
        '<button class="btn btn-primary" onclick="tgGen()">Generate Teams</button><div id="tgResult" class="mt-2"></div>';
    }, init: function(){}
};
window.tgGen = function() {
    var names=val('tgNames').split('\n').filter(function(n){return n.trim();}),numTeams=parseInt(val('tgTeams'))||2;
    if(names.length<numTeams){setHtml('tgResult','Need at least '+numTeams+' names');return;}
    // Shuffle
    for(var i=names.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=names[i];names[i]=names[j];names[j]=t;}
    var teams=Array.from({length:numTeams},function(){return [];});
    names.forEach(function(n,i){teams[i%numTeams].push(n.trim());});
    var html='<div class="form-row">';
    teams.forEach(function(team,i){html+='<div class="form-group"><div class="result-box"><div class="result-label">Team '+(i+1)+'</div><div class="result-value sm">'+team.join('<br>')+'</div></div></div>';});
    setHtml('tgResult',html+'</div>');
};

TOOLS['lottery-number'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Numbers to Pick</label><input type="number" id="lotCount" value="6" min="1" max="20"></div>' +
        '<div class="form-group"><label>Range (1 to ...)</label><input type="number" id="lotMax" value="49" min="2"></div></div>' +
        '<div class="toggle-group"><label><input type="checkbox" id="lotBonus"> Add Bonus Number (1-10)</label></div>' +
        '<button class="btn btn-primary btn-lg" onclick="lotGen()">Generate Numbers</button>' +
        '<div id="lotResult" class="mt-2 text-center"></div>';
    }, init: function(){}
};
window.lotGen = function() {
    var count=parseInt(val('lotCount'))||6,max=parseInt(val('lotMax'))||49,bonus=$('lotBonus').checked;
    if(count>max){setHtml('lotResult','Count cannot exceed range');return;}
    var nums=[];while(nums.length<count){var n=Math.floor(Math.random()*max)+1;if(nums.indexOf(n)===-1)nums.push(n);}
    nums.sort(function(a,b){return a-b;});
    var html='<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">';
    nums.forEach(function(n){html+='<div style="width:50px;height:50px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:700">'+n+'</div>';});
    if(bonus){var b=Math.floor(Math.random()*10)+1;html+='<div style="width:50px;height:50px;border-radius:50%;background:var(--warning);color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:700">'+b+'</div>';}
    setHtml('lotResult',html+'</div>');
};

TOOLS['decision-maker'] = {
    render: function() {
        return '<div class="form-group"><label>Your Question</label><input type="text" id="dmQuestion" placeholder="Should I...?"></div>' +
        '<button class="btn btn-primary btn-lg" onclick="dmDecide()">Ask the Oracle</button>' +
        resultBox('Answer','dmR');
    }, init: function(){}
};
window.dmDecide = function() {
    var answers=['Yes, definitely!','No way!','Absolutely!','Not a chance.','Maybe...','Go for it!','Better not.','Signs point to yes.','Ask again later.','Without a doubt!','Don\'t count on it.','Most likely.','Very doubtful.','Yes!','No.','It is certain.','My sources say no.','Outlook good.','Reply hazy, try again.','Concentrate and ask again.'];
    $('dmR').textContent=answers[Math.floor(Math.random()*answers.length)];
    $('dmR').style.animation='fadeIn 0.3s ease';
};

TOOLS['spin-wheel'] = {
    render: function() {
        return '<div class="form-group"><label>Options (one per line)</label><textarea id="swOptions" class="text-input" rows="5" placeholder="Pizza\nBurger\nSushi\nTacos\nPasta"></textarea></div>' +
        '<button class="btn btn-primary btn-lg" onclick="swSpin()">Spin the Wheel!</button>' +
        '<div class="result-box mt-2 text-center"><div class="result-label">Winner</div><div class="result-value" id="swResult" style="font-size:2rem">—</div></div>';
    }, init: function(){}
};
window.swSpin = function() {
    var options=val('swOptions').split('\n').filter(function(l){return l.trim();});
    if(!options.length){$('swResult').textContent='Enter some options!';return;}
    var count=0,interval=setInterval(function(){
        $('swResult').textContent=options[Math.floor(Math.random()*options.length)].trim();
        count++;if(count>20){clearInterval(interval);$('swResult').style.animation='fadeIn 0.3s ease';}
    },100);
};

TOOLS['name-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Gender</label><select id="ngGender"><option value="any">Any</option><option value="male">Male</option><option value="female">Female</option></select></div>' +
        '<div class="form-group"><label>Count</label><input type="number" id="ngCount" value="10" min="1" max="50"></div></div>' +
        '<button class="btn btn-primary" onclick="ngGen()">Generate Names</button>' +
        '<div class="form-group mt-2"><textarea id="ngOut" rows="8" readonly></textarea></div>'+copyBtn('ngOut');
    }, init: function(){}
};
window.ngGen = function() {
    var mFirst=['James','John','Robert','Michael','David','William','Richard','Joseph','Thomas','Daniel','Matthew','Christopher','Andrew','Joshua','Ryan','Nathan','Brandon','Justin','Samuel','Benjamin','Tyler','Luke','Ethan','Noah','Mason'];
    var fFirst=['Mary','Patricia','Jennifer','Linda','Barbara','Elizabeth','Susan','Jessica','Sarah','Karen','Emily','Ashley','Amanda','Olivia','Sophia','Emma','Isabella','Mia','Charlotte','Amelia','Abigail','Harper','Ella','Grace','Lily'];
    var last=['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez','Hernandez','Lopez','Wilson','Anderson','Thomas','Taylor','Moore','Jackson','Martin','Lee','Perez','Thompson','White','Harris','Clark'];
    var gender=val('ngGender'),count=parseInt(val('ngCount'))||10,names=[];
    for(var i=0;i<count;i++){
        var first;
        if(gender==='male')first=mFirst[Math.floor(Math.random()*mFirst.length)];
        else if(gender==='female')first=fFirst[Math.floor(Math.random()*fFirst.length)];
        else first=Math.random()<0.5?mFirst[Math.floor(Math.random()*mFirst.length)]:fFirst[Math.floor(Math.random()*fFirst.length)];
        names.push(first+' '+last[Math.floor(Math.random()*last.length)]);
    }
    setVal('ngOut',names.join('\n'));
};

TOOLS['qr-code-generator'] = {
    render: function() {
        return '<div class="form-group"><label>Text or URL</label><textarea id="qrText" class="text-input" rows="3" placeholder="https://example.com"></textarea></div>' +
        '<div class="form-group"><label>Size</label><select id="qrSize"><option value="150">Small (150x150)</option><option value="250" selected>Medium (250x250)</option><option value="400">Large (400x400)</option></select></div>' +
        '<button class="btn btn-primary" onclick="qrGen()">Generate QR Code</button>' +
        '<div class="text-center mt-2"><div id="qrResult"></div></div>' +
        '<p class="text-sm text-secondary mt-1">Uses Google Charts API to generate QR codes.</p>';
    }, init: function(){}
};
window.qrGen = function() {
    var text=val('qrText'),size=val('qrSize');
    if(!text){setHtml('qrResult','Enter text or URL');return;}
    var url='https://chart.googleapis.com/chart?cht=qr&chs='+size+'x'+size+'&chl='+encodeURIComponent(text)+'&choe=UTF-8';
    setHtml('qrResult','<img src="'+url+'" alt="QR Code" style="border-radius:var(--radius-sm);border:1px solid var(--border)">');
};

TOOLS['placeholder-image'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Width</label><input type="number" id="phW" value="400" min="10" max="2000"></div>' +
        '<div class="form-group"><label>Height</label><input type="number" id="phH" value="300" min="10" max="2000"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Background</label><input type="color" id="phBg" value="#cccccc"></div>' +
        '<div class="form-group"><label>Text Color</label><input type="color" id="phFg" value="#333333"></div></div>' +
        '<div class="form-group"><label>Text</label><input type="text" id="phText" placeholder="Leave empty for dimensions"></div>' +
        '<button class="btn btn-primary" onclick="phGen()">Generate</button><div class="text-center mt-2" id="phResult"></div>';
    }, init: function(){}
};
window.phGen = function() {
    var w=parseInt(val('phW')),h=parseInt(val('phH')),bg=val('phBg').replace('#',''),fg=val('phFg').replace('#',''),text=val('phText')||w+'x'+h;
    var url='https://via.placeholder.com/'+w+'x'+h+'/'+bg+'/'+fg+'?text='+encodeURIComponent(text);
    setHtml('phResult','<img src="'+url+'" alt="Placeholder" style="max-width:100%;border-radius:var(--radius-sm);border:1px solid var(--border)"><br><div class="form-group mt-1"><input type="text" value="'+url+'" readonly id="phUrl"></div>'+copyBtn('phUrl'));
};
