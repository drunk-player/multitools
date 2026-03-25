/* ============================================
   DATE & TIME TOOLS
   ============================================ */

TOOLS['date-difference'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Start Date</label><input type="date" id="ddStart"></div>' +
        '<div class="form-group"><label>End Date</label><input type="date" id="ddEnd"></div></div>' +
        '<button class="btn btn-primary" onclick="ddCalc()">Calculate</button><div id="ddResult"></div>';
    },
    init: function() {
        var now=new Date(),d=now.toISOString().split('T')[0];
        $('ddStart').value=d;$('ddEnd').value=d;
    }
};
window.ddCalc = function() {
    var s=new Date(val('ddStart')),e=new Date(val('ddEnd'));
    if(isNaN(s)||isNaN(e))return;
    var diff=Math.abs(e-s),days=Math.floor(diff/86400000),weeks=Math.floor(days/7),months=Math.floor(days/30.44),years=Math.floor(days/365.25);
    var hours=Math.floor(diff/3600000),minutes=Math.floor(diff/60000);
    setHtml('ddResult','<div class="result-box"><div class="result-label">Difference</div><div class="result-value">'+formatNumber(days,0)+' days</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Weeks</div><div class="result-value sm">'+formatNumber(weeks,0)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Months</div><div class="result-value sm">'+formatNumber(months,0)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Years</div><div class="result-value sm">'+formatNumber(years,0)+'</div></div></div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Total Hours / Minutes</div><div class="result-value sm">'+formatNumber(hours,0)+' hrs / '+formatNumber(minutes,0)+' min</div></div>');
};

TOOLS['date-formatter'] = {
    render: function() {
        return '<div class="form-group"><label>Date</label><input type="date" id="dfDate"></div>' +
        '<div id="dfResult"></div>';
    },
    init: function() {
        $('dfDate').value=new Date().toISOString().split('T')[0];
        on($('dfDate'),'change',dfFormat);
        dfFormat();
    }
};
window.dfFormat = function() {
    var d=new Date(val('dfDate')+'T12:00:00');if(isNaN(d))return;
    var formats=[
        ['ISO 8601',d.toISOString().split('T')[0]],
        ['US Format',d.toLocaleDateString('en-US')],
        ['EU Format',d.toLocaleDateString('en-GB')],
        ['Long',d.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})],
        ['Short',d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})],
        ['Day/Month/Year',d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear()],
        ['Unix Timestamp',Math.floor(d.getTime()/1000)]
    ];
    var html='<table class="tool-table"><tr><th>Format</th><th>Result</th></tr>';
    formats.forEach(function(f){html+='<tr><td>'+f[0]+'</td><td>'+f[1]+' <button class="copy-btn" onclick="copyToClipboard(\''+f[1]+'\',this)">Copy</button></td></tr>';});
    setHtml('dfResult',html+'</table>');
};

TOOLS['countdown-timer'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Hours</label><input type="number" id="cdH" value="0" min="0"></div>' +
        '<div class="form-group"><label>Minutes</label><input type="number" id="cdM" value="5" min="0" max="59"></div>' +
        '<div class="form-group"><label>Seconds</label><input type="number" id="cdS" value="0" min="0" max="59"></div></div>' +
        '<div class="btn-group"><button class="btn btn-primary" id="cdStart" onclick="cdToggle()">Start</button><button class="btn btn-danger" onclick="cdReset()">Reset</button></div>' +
        '<div class="result-box mt-2 text-center"><div class="result-value" id="cdDisplay" style="font-size:3rem">00:05:00</div></div>';
    },
    init: function() { window._cdInterval=null;window._cdRemaining=300; cdDisplayTime(300); }
};
function cdDisplayTime(s){var h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;$('cdDisplay').textContent=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');}
window.cdToggle = function() {
    if(window._cdInterval){clearInterval(window._cdInterval);window._cdInterval=null;$('cdStart').textContent='Resume';return;}
    if(!window._cdRunning){window._cdRemaining=parseInt(val('cdH'))*3600+parseInt(val('cdM'))*60+parseInt(val('cdS'));window._cdRunning=true;}
    $('cdStart').textContent='Pause';
    window._cdInterval=setInterval(function(){
        window._cdRemaining--;cdDisplayTime(window._cdRemaining);
        if(window._cdRemaining<=0){clearInterval(window._cdInterval);window._cdInterval=null;window._cdRunning=false;$('cdStart').textContent='Start';$('cdDisplay').style.color='var(--danger)';try{new Audio('data:audio/wav;base64,UklGRl9vT19teleVyAAAA').play();}catch(e){}}
    },1000);
};
window.cdReset = function() {clearInterval(window._cdInterval);window._cdInterval=null;window._cdRunning=false;$('cdStart').textContent='Start';$('cdDisplay').style.color='';cdDisplayTime(parseInt(val('cdH'))*3600+parseInt(val('cdM'))*60+parseInt(val('cdS')));};

TOOLS['stopwatch'] = {
    render: function() {
        return '<div class="result-box text-center"><div class="result-value" id="swDisplay" style="font-size:3rem;font-family:var(--mono)">00:00:00.000</div></div>' +
        '<div class="btn-group mt-2" style="justify-content:center"><button class="btn btn-primary" id="swStart" onclick="swToggle()">Start</button><button class="btn btn-secondary" onclick="swLap()">Lap</button><button class="btn btn-danger" onclick="swReset()">Reset</button></div>' +
        '<div id="swLaps" class="mt-2"></div>';
    },
    init: function() { window._sw={start:0,elapsed:0,running:false,interval:null,laps:[]}; }
};
function swFmt(ms){var h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000),ms2=ms%1000;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')+'.'+String(ms2).padStart(3,'0');}
window.swToggle = function() {
    var sw=window._sw;
    if(sw.running){clearInterval(sw.interval);sw.elapsed+=Date.now()-sw.start;sw.running=false;$('swStart').textContent='Resume';}
    else{sw.start=Date.now();sw.running=true;$('swStart').textContent='Pause';sw.interval=setInterval(function(){$('swDisplay').textContent=swFmt(sw.elapsed+Date.now()-sw.start);},10);}
};
window.swLap = function() {var sw=window._sw;if(!sw.running)return;var t=sw.elapsed+Date.now()-sw.start;sw.laps.push(t);var html='<table class="tool-table"><tr><th>#</th><th>Time</th></tr>';sw.laps.forEach(function(l,i){html+='<tr><td>'+(i+1)+'</td><td>'+swFmt(l)+'</td></tr>';});setHtml('swLaps',html+'</table>');};
window.swReset = function() {var sw=window._sw;clearInterval(sw.interval);sw.elapsed=0;sw.running=false;sw.laps=[];$('swDisplay').textContent='00:00:00.000';$('swStart').textContent='Start';setHtml('swLaps','');};

TOOLS['unix-timestamp'] = TOOLS['timestamp-converter'] ? TOOLS['timestamp-converter'] : {render:function(){return '<p>See Timestamp Converter in Developer Tools</p>';},init:function(){}};

TOOLS['day-of-week'] = {
    render: function() {
        return '<div class="form-group"><label>Select a Date</label><input type="date" id="dowDate" onchange="dowCalc()"></div>'+resultBox('Day of the Week','dowR');
    },
    init: function() { $('dowDate').value=new Date().toISOString().split('T')[0]; dowCalc(); }
};
window.dowCalc = function() {
    var d=new Date(val('dowDate')+'T12:00:00');
    $('dowR').textContent=isNaN(d)?'—':d.toLocaleDateString('en-US',{weekday:'long'});
};

TOOLS['work-days-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Start Date</label><input type="date" id="wdStart"></div>' +
        '<div class="form-group"><label>End Date</label><input type="date" id="wdEnd"></div></div>' +
        '<button class="btn btn-primary" onclick="wdCalc()">Calculate</button><div id="wdResult"></div>';
    },
    init: function() { var d=new Date().toISOString().split('T')[0];$('wdStart').value=d;$('wdEnd').value=d; }
};
window.wdCalc = function() {
    var s=new Date(val('wdStart')),e=new Date(val('wdEnd'));if(isNaN(s)||isNaN(e))return;
    var count=0,total=0,cur=new Date(s);
    while(cur<=e){var day=cur.getDay();total++;if(day!==0&&day!==6)count++;cur.setDate(cur.getDate()+1);}
    setHtml('wdResult','<div class="result-box"><div class="result-label">Working Days</div><div class="result-value">'+count+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Total Days / Weekend Days</div><div class="result-value sm">'+total+' / '+(total-count)+'</div></div>');
};

TOOLS['leap-year-checker'] = {
    render: function() {
        return '<div class="form-group"><label>Year</label><input type="number" id="lyYear" placeholder="2024" oninput="lyCheck()"></div>'+resultBox('Result','lyR');
    },
    init: function() { $('lyYear').value=new Date().getFullYear(); lyCheck(); }
};
window.lyCheck = function() {
    var y=parseInt(val('lyYear'));if(isNaN(y)){$('lyR').textContent='—';return;}
    var leap=(y%4===0&&y%100!==0)||(y%400===0);
    $('lyR').innerHTML=y+' is '+(leap?'<span class="badge badge-success">a Leap Year</span>':'<span class="badge badge-warning">NOT a Leap Year</span>');
};

TOOLS['world-clock'] = {
    render: function() {
        return '<div id="wcDisplay"></div>';
    },
    init: function() {
        function updateClocks(){
            var zones=['America/New_York','America/Chicago','America/Denver','America/Los_Angeles','Europe/London','Europe/Paris','Europe/Berlin','Asia/Kolkata','Asia/Tokyo','Asia/Shanghai','Asia/Dubai','Australia/Sydney','Pacific/Auckland','America/Sao_Paulo','Africa/Cairo'];
            var html='<table class="tool-table"><tr><th>City</th><th>Time</th><th>Date</th></tr>';
            zones.forEach(function(tz){
                try{
                    var d=new Date();
                    var time=d.toLocaleTimeString('en-US',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit'});
                    var date=d.toLocaleDateString('en-US',{timeZone:tz,weekday:'short',month:'short',day:'numeric'});
                    html+='<tr><td><strong>'+tz.split('/').pop().replace(/_/g,' ')+'</strong></td><td>'+time+'</td><td>'+date+'</td></tr>';
                }catch(e){}
            });
            html+='</table>';
            if($('wcDisplay'))setHtml('wcDisplay',html);
        }
        updateClocks();
        window._wcInterval=setInterval(updateClocks,1000);
    }
};

TOOLS['week-number'] = {
    render: function() {
        return '<div class="form-group"><label>Date</label><input type="date" id="wnDate" onchange="wnCalc()"></div>'+resultBox('Week Number','wnR');
    },
    init: function() { $('wnDate').value=new Date().toISOString().split('T')[0]; wnCalc(); }
};
window.wnCalc = function() {
    var d=new Date(val('wnDate')+'T12:00:00');if(isNaN(d))return;
    var oneJan=new Date(d.getFullYear(),0,1);var days=Math.floor((d-oneJan)/86400000);
    $('wnR').textContent='Week '+Math.ceil((days+oneJan.getDay()+1)/7);
};

TOOLS['add-subtract-date'] = {
    render: function() {
        return '<div class="form-group"><label>Start Date</label><input type="date" id="asdDate"></div>' +
        '<div class="form-row"><div class="form-group"><label>Operation</label><select id="asdOp"><option value="add">Add</option><option value="sub">Subtract</option></select></div>' +
        '<div class="form-group"><label>Days</label><input type="number" id="asdDays" value="0" min="0"></div>' +
        '<div class="form-group"><label>Months</label><input type="number" id="asdMon" value="0" min="0"></div>' +
        '<div class="form-group"><label>Years</label><input type="number" id="asdYr" value="0" min="0"></div></div>' +
        '<button class="btn btn-primary" onclick="asdCalc()">Calculate</button>'+resultBox('Result Date','asdR');
    },
    init: function() { $('asdDate').value=new Date().toISOString().split('T')[0]; }
};
window.asdCalc = function() {
    var d=new Date(val('asdDate')+'T12:00:00'),op=val('asdOp'),days=parseInt(val('asdDays'))||0,mon=parseInt(val('asdMon'))||0,yr=parseInt(val('asdYr'))||0;
    if(isNaN(d))return;
    var mult=op==='sub'?-1:1;
    d.setFullYear(d.getFullYear()+yr*mult);d.setMonth(d.getMonth()+mon*mult);d.setDate(d.getDate()+days*mult);
    $('asdR').textContent=d.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
};

TOOLS['time-until'] = {
    render: function() {
        return '<div class="form-group"><label>Target Date</label><input type="datetime-local" id="tuDate"></div>' +
        '<button class="btn btn-primary" onclick="tuCalc()">Calculate</button><div id="tuResult"></div>';
    },
    init: function() {
        var d=new Date();d.setDate(d.getDate()+30);
        $('tuDate').value=d.toISOString().slice(0,16);
    }
};
window.tuCalc = function() {
    var target=new Date(val('tuDate')),now=new Date(),diff=target-now;
    if(diff<0){setHtml('tuResult','<div class="result-box"><div class="result-value sm">This date has already passed!</div></div>');return;}
    var days=Math.floor(diff/86400000),hours=Math.floor(diff%86400000/3600000),mins=Math.floor(diff%3600000/60000),secs=Math.floor(diff%60000/1000);
    setHtml('tuResult','<div class="result-box"><div class="result-label">Time Remaining</div><div class="result-value">'+days+'d '+hours+'h '+mins+'m '+secs+'s</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Total Days</div><div class="result-value sm">'+formatNumber(diff/86400000,1)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Total Hours</div><div class="result-value sm">'+formatNumber(diff/3600000,0)+'</div></div></div></div>');
};
