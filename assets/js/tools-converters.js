/* ============================================
   CONVERTER TOOLS
   ============================================ */

// Generic converter factory
function makeConverter(slug, title, units, convertFn) {
    TOOLS[slug] = {
        render: function() {
            var opts = units.map(function(u){ return '<option value="'+u.id+'">'+u.name+'</option>'; }).join('');
            return '<div class="form-group"><label>Value</label><input type="number" id="convVal" placeholder="1" oninput="convCalc_'+slug.replace(/-/g,'')+'()"></div>' +
            '<div class="form-row"><div class="form-group"><label>From</label><select id="convFrom" onchange="convCalc_'+slug.replace(/-/g,'')+'()">'+opts+'</select></div>' +
            '<div class="form-group"><label>To</label><select id="convTo" onchange="convCalc_'+slug.replace(/-/g,'')+'()">'+opts+'</select></div></div>' +
            resultBox('Result','convR') +
            '<div class="mt-2" id="convAll"></div>';
        },
        init: function() {
            if(units.length>1) { $('convTo').selectedIndex=1; }
            window['convCalc_'+slug.replace(/-/g,'')] = function() {
                var v=parseFloat(val('convVal')),from=val('convFrom'),to=val('convTo');
                if(isNaN(v)){$('convR').textContent='—';setHtml('convAll','');return;}
                var result = convertFn(v,from,to);
                $('convR').textContent = formatNumber(result,8) + ' ' + to;
                var html='<table class="tool-table"><tr><th>Unit</th><th>Value</th></tr>';
                units.forEach(function(u){
                    var r=convertFn(v,from,u.id);
                    html+='<tr><td>'+u.name+'</td><td>'+formatNumber(r,8)+'</td></tr>';
                });
                html+='</table>';
                setHtml('convAll',html);
            };
            window['convCalc_'+slug.replace(/-/g,'')]();
        }
    };
}

// Length
makeConverter('length-converter','Length',[
    {id:'m',name:'Meters'},{id:'km',name:'Kilometers'},{id:'cm',name:'Centimeters'},{id:'mm',name:'Millimeters'},
    {id:'mi',name:'Miles'},{id:'yd',name:'Yards'},{id:'ft',name:'Feet'},{id:'in',name:'Inches'},
    {id:'nm',name:'Nautical Miles'},{id:'um',name:'Micrometers'}
], function(v,f,t){
    var toM={m:1,km:1000,cm:0.01,mm:0.001,mi:1609.344,yd:0.9144,ft:0.3048,in:0.0254,nm:1852,um:0.000001};
    return v*toM[f]/toM[t];
});

// Weight
makeConverter('weight-converter','Weight',[
    {id:'kg',name:'Kilograms'},{id:'g',name:'Grams'},{id:'mg',name:'Milligrams'},{id:'lb',name:'Pounds'},
    {id:'oz',name:'Ounces'},{id:'ton',name:'Metric Tons'},{id:'st',name:'Stone'},{id:'ust',name:'US Tons'}
], function(v,f,t){
    var toKg={kg:1,g:0.001,mg:0.000001,lb:0.453592,oz:0.0283495,ton:1000,st:6.35029,ust:907.185};
    return v*toKg[f]/toKg[t];
});

// Temperature (special)
TOOLS['temperature-converter'] = {
    render: function() {
        return '<div class="form-group"><label>Value</label><input type="number" id="tempVal" placeholder="100" oninput="tempCalc()"></div>' +
        '<div class="form-row"><div class="form-group"><label>From</label><select id="tempFrom" onchange="tempCalc()"><option value="c">Celsius</option><option value="f">Fahrenheit</option><option value="k">Kelvin</option></select></div>' +
        '<div class="form-group"><label>To</label><select id="tempTo" onchange="tempCalc()"><option value="f">Fahrenheit</option><option value="c">Celsius</option><option value="k">Kelvin</option></select></div></div>' +
        resultBox('Result','tempR');
    },
    init: function() { tempCalc(); }
};
window.tempCalc = function() {
    var v=parseFloat(val('tempVal')),f=val('tempFrom'),t=val('tempTo');
    if(isNaN(v)){$('tempR').textContent='—';return;}
    var c;
    if(f==='c')c=v; else if(f==='f')c=(v-32)*5/9; else c=v-273.15;
    var r;
    if(t==='c')r=c; else if(t==='f')r=c*9/5+32; else r=c+273.15;
    $('tempR').textContent=formatNumber(r,4)+'° '+t.toUpperCase();
};

// Speed
makeConverter('speed-converter','Speed',[
    {id:'kmh',name:'km/h'},{id:'mph',name:'mph'},{id:'ms',name:'m/s'},{id:'knot',name:'Knots'},{id:'fts',name:'ft/s'},{id:'mach',name:'Mach'}
], function(v,f,t){
    var toMs={kmh:0.277778,mph:0.44704,ms:1,knot:0.514444,fts:0.3048,mach:343};
    return v*toMs[f]/toMs[t];
});

// Area
makeConverter('area-converter','Area',[
    {id:'sqm',name:'Square Meters'},{id:'sqkm',name:'Square Kilometers'},{id:'sqft',name:'Square Feet'},
    {id:'sqyd',name:'Square Yards'},{id:'acre',name:'Acres'},{id:'ha',name:'Hectares'},{id:'sqmi',name:'Square Miles'},{id:'sqin',name:'Square Inches'}
], function(v,f,t){
    var toSqm={sqm:1,sqkm:1e6,sqft:0.092903,sqyd:0.836127,acre:4046.86,ha:10000,sqmi:2.59e6,sqin:0.00064516};
    return v*toSqm[f]/toSqm[t];
});

// Volume
makeConverter('volume-converter','Volume',[
    {id:'l',name:'Liters'},{id:'ml',name:'Milliliters'},{id:'gal',name:'US Gallons'},{id:'qt',name:'Quarts'},
    {id:'pt',name:'Pints'},{id:'cup',name:'Cups'},{id:'floz',name:'Fluid Ounces'},{id:'m3',name:'Cubic Meters'},
    {id:'cm3',name:'Cubic cm'},{id:'ft3',name:'Cubic Feet'},{id:'igal',name:'Imperial Gallons'}
], function(v,f,t){
    var toL={l:1,ml:0.001,gal:3.78541,qt:0.946353,pt:0.473176,cup:0.236588,floz:0.0295735,m3:1000,cm3:0.001,ft3:28.3168,igal:4.54609};
    return v*toL[f]/toL[t];
});

// Time
makeConverter('time-converter','Time',[
    {id:'s',name:'Seconds'},{id:'min',name:'Minutes'},{id:'hr',name:'Hours'},{id:'day',name:'Days'},
    {id:'wk',name:'Weeks'},{id:'mo',name:'Months (30d)'},{id:'yr',name:'Years (365d)'},{id:'ms',name:'Milliseconds'},{id:'us',name:'Microseconds'}
], function(v,f,t){
    var toS={s:1,min:60,hr:3600,day:86400,wk:604800,mo:2592000,yr:31536000,ms:0.001,us:0.000001};
    return v*toS[f]/toS[t];
});

// Data Storage
makeConverter('data-storage-converter','Data Storage',[
    {id:'b',name:'Bytes'},{id:'kb',name:'Kilobytes'},{id:'mb',name:'Megabytes'},{id:'gb',name:'Gigabytes'},
    {id:'tb',name:'Terabytes'},{id:'pb',name:'Petabytes'},{id:'bit',name:'Bits'},{id:'kib',name:'Kibibytes'},{id:'mib',name:'Mebibytes'},{id:'gib',name:'Gibibytes'}
], function(v,f,t){
    var toB={b:1,kb:1000,mb:1e6,gb:1e9,tb:1e12,pb:1e15,bit:0.125,kib:1024,mib:1048576,gib:1073741824};
    return v*toB[f]/toB[t];
});

// Energy
makeConverter('energy-converter','Energy',[
    {id:'j',name:'Joules'},{id:'kj',name:'Kilojoules'},{id:'cal',name:'Calories'},{id:'kcal',name:'Kilocalories'},
    {id:'kwh',name:'Kilowatt-hours'},{id:'btu',name:'BTU'},{id:'ev',name:'Electron Volts'},{id:'ftlb',name:'Foot-pounds'}
], function(v,f,t){
    var toJ={j:1,kj:1000,cal:4.184,kcal:4184,kwh:3600000,btu:1055.06,ev:1.602e-19,ftlb:1.35582};
    return v*toJ[f]/toJ[t];
});

// Pressure
makeConverter('pressure-converter','Pressure',[
    {id:'pa',name:'Pascal'},{id:'kpa',name:'Kilopascal'},{id:'bar',name:'Bar'},{id:'psi',name:'PSI'},
    {id:'atm',name:'Atmosphere'},{id:'mmhg',name:'mmHg'},{id:'torr',name:'Torr'}
], function(v,f,t){
    var toPa={pa:1,kpa:1000,bar:100000,psi:6894.76,atm:101325,mmhg:133.322,torr:133.322};
    return v*toPa[f]/toPa[t];
});

// Angle
makeConverter('angle-converter','Angle',[
    {id:'deg',name:'Degrees'},{id:'rad',name:'Radians'},{id:'grad',name:'Gradians'},{id:'turn',name:'Turns'},{id:'arcmin',name:'Arc Minutes'},{id:'arcsec',name:'Arc Seconds'}
], function(v,f,t){
    var toDeg={deg:1,rad:180/Math.PI,grad:0.9,turn:360,arcmin:1/60,arcsec:1/3600};
    return v*toDeg[f]/toDeg[t];
});

// Frequency
makeConverter('frequency-converter','Frequency',[
    {id:'hz',name:'Hertz'},{id:'khz',name:'Kilohertz'},{id:'mhz',name:'Megahertz'},{id:'ghz',name:'Gigahertz'},{id:'rpm',name:'RPM'}
], function(v,f,t){
    var toHz={hz:1,khz:1000,mhz:1e6,ghz:1e9,rpm:1/60};
    return v*toHz[f]/toHz[t];
});

// Force
makeConverter('force-converter','Force',[
    {id:'n',name:'Newton'},{id:'kn',name:'Kilonewton'},{id:'dyn',name:'Dyne'},{id:'lbf',name:'Pound-force'},{id:'kgf',name:'Kilogram-force'}
], function(v,f,t){
    var toN={n:1,kn:1000,dyn:0.00001,lbf:4.44822,kgf:9.80665};
    return v*toN[f]/toN[t];
});

// Power
makeConverter('power-converter','Power',[
    {id:'w',name:'Watts'},{id:'kw',name:'Kilowatts'},{id:'hp',name:'Horsepower'},{id:'btuh',name:'BTU/hour'},{id:'ftlbs',name:'Foot-pounds/sec'}
], function(v,f,t){
    var toW={w:1,kw:1000,hp:745.7,btuh:0.29307,ftlbs:1.35582};
    return v*toW[f]/toW[t];
});

// Fuel Efficiency
makeConverter('fuel-efficiency-converter','Fuel Efficiency',[
    {id:'kml',name:'km/L'},{id:'mpg',name:'MPG (US)'},{id:'l100',name:'L/100km'},{id:'mpgi',name:'MPG (Imperial)'}
], function(v,f,t){
    var toKml={kml:1,mpg:0.425144,l100:1,mpgi:0.354006};
    if(f==='l100'){v=100/v;} // convert to kml first
    var r=v*toKml[f]/toKml[t];
    if(t==='l100'){r=100/r;} // convert from kml to l/100km
    return r;
});

// Number System
TOOLS['number-system-converter'] = {
    render: function() {
        return '<div class="form-group"><label>Input</label><input type="text" id="nsVal" placeholder="255" oninput="nsConv()"></div>' +
        '<div class="form-group"><label>Input Base</label><select id="nsBase" onchange="nsConv()"><option value="10">Decimal (10)</option><option value="2">Binary (2)</option><option value="8">Octal (8)</option><option value="16">Hexadecimal (16)</option></select></div>' +
        '<div id="nsResult"></div>';
    },
    init: function() { nsConv(); }
};
window.nsConv = function() {
    var v=val('nsVal').trim(),b=parseInt(val('nsBase'));
    if(!v){setHtml('nsResult','');return;}
    var dec=parseInt(v,b);
    if(isNaN(dec)){setHtml('nsResult','<div class="result-box"><div class="result-value sm">Invalid input</div></div>');return;}
    setHtml('nsResult',
        '<div class="result-box"><div class="result-label">Decimal</div><div class="result-value sm">'+dec+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">Binary</div><div class="result-value sm">'+dec.toString(2)+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">Octal</div><div class="result-value sm">'+dec.toString(8)+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">Hexadecimal</div><div class="result-value sm">'+dec.toString(16).toUpperCase()+'</div></div>');
};

// Roman Numeral
TOOLS['roman-numeral-converter'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Decimal → Roman</button><button class="tab-btn" onclick="pcTab(1,this)">Roman → Decimal</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Decimal Number</label><input type="number" id="romDec" placeholder="2024" min="1" max="3999"></div><button class="btn btn-primary" onclick="toRoman()">Convert</button>'+resultBox('Roman','romR1')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Roman Numeral</label><input type="text" id="romRom" placeholder="MMXXIV" style="text-transform:uppercase"></div><button class="btn btn-primary" onclick="fromRoman()">Convert</button>'+resultBox('Decimal','romR2')+'</div>';
    }, init: function(){}
};
window.toRoman = function() {
    var n=parseInt(val('romDec'));
    if(isNaN(n)||n<1||n>3999){$('romR1').textContent='Enter 1-3999';return;}
    var vals=[1000,900,500,400,100,90,50,40,10,9,5,4,1];
    var syms=['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];
    var r='',i=0;
    while(n>0){while(n>=vals[i]){r+=syms[i];n-=vals[i];}i++;}
    $('romR1').textContent=r;
};
window.fromRoman = function() {
    var s=val('romRom').toUpperCase(),map={I:1,V:5,X:10,L:50,C:100,D:500,M:1000},r=0;
    for(var i=0;i<s.length;i++){var c=map[s[i]],n=map[s[i+1]];r+=(n&&n>c)?-c:c;}
    $('romR2').textContent=isNaN(r)?'Invalid':r;
};

// USD to INR
TOOLS['usd-to-inr'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Amount in USD ($)</label><input type="number" id="usdVal" placeholder="100" oninput="usdInr()"></div>' +
        '<div class="form-group"><label>Exchange Rate (1 USD = ? INR)</label><input type="number" id="usdRate" value="83.50" step="0.01" oninput="usdInr()"></div></div>' +
        '<p class="text-sm text-secondary">Note: Update the rate manually for the latest value.</p>' +
        resultBox('Amount in INR (₹)','usdR') +
        '<div class="mt-2"><h3 class="text-sm fw-bold mb-1">Quick Conversions</h3><div id="usdQuick"></div></div>';
    },
    init: function() { usdInr(); }
};
window.usdInr = function() {
    var v=parseFloat(val('usdVal')),r=parseFloat(val('usdRate'));
    if(isNaN(v)||isNaN(r)){$('usdR').textContent='—';return;}
    $('usdR').textContent='₹ '+formatNumber(v*r);
    var quicks=[1,5,10,50,100,500,1000,5000,10000];
    var html='<table class="tool-table"><tr><th>USD</th><th>INR</th></tr>';
    quicks.forEach(function(q){html+='<tr><td>$'+formatNumber(q,0)+'</td><td>₹'+formatNumber(q*r)+'</td></tr>';});
    html+='</table>';
    setHtml('usdQuick',html);
};

// Currency Converter
TOOLS['currency-converter'] = {
    render: function() {
        var currencies = ['USD','EUR','GBP','INR','JPY','AUD','CAD','CHF','CNY','HKD','NZD','SEK','KRW','SGD','NOK','MXN','BRL','ZAR','RUB','TRY','AED','SAR','THB','MYR','PHP','IDR','VND','BDT','PKR','LKR'];
        var opts = currencies.map(function(c){return '<option value="'+c+'">'+c+'</option>';}).join('');
        return '<div class="form-group"><label>Amount</label><input type="number" id="curAmt" placeholder="100"></div>' +
        '<div class="form-row"><div class="form-group"><label>From</label><select id="curFrom">'+opts+'</select></div>' +
        '<div class="form-group"><label>To</label><select id="curTo">'+opts+'</select></div></div>' +
        '<div class="form-group"><label>Exchange Rate (From → To)</label><input type="number" id="curRate" placeholder="Enter rate" step="0.0001"></div>' +
        '<button class="btn btn-primary" onclick="curConv()">Convert</button>'+resultBox('Result','curR') +
        '<p class="text-sm text-secondary mt-1">Enter the exchange rate manually. Check xe.com or Google for current rates.</p>';
    },
    init: function() { $('curTo').selectedIndex=3; }
};
window.curConv = function() {
    var a=parseFloat(val('curAmt')),r=parseFloat(val('curRate'));
    if(isNaN(a)||isNaN(r)){$('curR').textContent='Enter amount and rate';return;}
    $('curR').textContent=formatNumber(a*r,4)+' '+val('curTo');
};

// Cooking Converter
makeConverter('cooking-converter','Cooking',[
    {id:'cup',name:'Cups'},{id:'tbsp',name:'Tablespoons'},{id:'tsp',name:'Teaspoons'},
    {id:'ml',name:'Milliliters'},{id:'l',name:'Liters'},{id:'floz',name:'Fluid Ounces'},{id:'pt',name:'Pints'},{id:'qt',name:'Quarts'}
], function(v,f,t){
    var toMl={cup:236.588,tbsp:14.787,tsp:4.929,ml:1,l:1000,floz:29.574,pt:473.176,qt:946.353};
    return v*toMl[f]/toMl[t];
});

// Shoe Size
TOOLS['shoe-size-converter'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Size</label><input type="number" id="shoeVal" placeholder="10" step="0.5" oninput="shoeConv()"></div>' +
        '<div class="form-group"><label>System</label><select id="shoeFrom" onchange="shoeConv()"><option value="us">US</option><option value="uk">UK</option><option value="eu">EU</option><option value="cm">CM</option></select></div></div>' +
        '<div id="shoeResult"></div>';
    },
    init: function() { shoeConv(); }
};
window.shoeConv = function() {
    var v=parseFloat(val('shoeVal')),f=val('shoeFrom');
    if(isNaN(v)){setHtml('shoeResult','');return;}
    var cm;
    switch(f){case'us':cm=(v-0.5)*2.54/3*2.54+22;break;case'uk':cm=v*2.54/3*2.54+21.5;break;case'eu':cm=v/1.5+2;break;case'cm':cm=v;break;}
    // Approximate conversions
    var us=(cm-22)/2.54*3/2.54+0.5;
    var uk=(cm-21.5)/2.54*3/2.54;
    var eu=(cm-2)*1.5;
    setHtml('shoeResult',
        '<div class="result-box"><div class="result-label">US</div><div class="result-value sm">'+formatNumber(us,1)+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">UK</div><div class="result-value sm">'+formatNumber(uk,1)+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">EU</div><div class="result-value sm">'+formatNumber(eu,1)+'</div></div>' +
        '<div class="result-box mt-1"><div class="result-label">CM</div><div class="result-value sm">'+formatNumber(cm,1)+'</div></div>');
};

// Timezone Converter
TOOLS['timezone-converter'] = {
    render: function() {
        var tzs = ['UTC','America/New_York','America/Chicago','America/Denver','America/Los_Angeles','Europe/London','Europe/Paris','Europe/Berlin','Asia/Kolkata','Asia/Tokyo','Asia/Shanghai','Asia/Dubai','Australia/Sydney','Pacific/Auckland','America/Sao_Paulo','Africa/Cairo'];
        var opts = tzs.map(function(tz){return '<option value="'+tz+'">'+tz.replace(/_/g,' ')+'</option>';}).join('');
        return '<div class="form-row"><div class="form-group"><label>Date & Time</label><input type="datetime-local" id="tzTime"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>From Timezone</label><select id="tzFrom">'+opts+'</select></div>' +
        '<div class="form-group"><label>To Timezone</label><select id="tzTo">'+opts+'</select></div></div>' +
        '<button class="btn btn-primary" onclick="tzConv()">Convert</button>'+resultBox('Converted Time','tzR');
    },
    init: function() {
        var now=new Date();
        $('tzTime').value=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0')+'T'+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
        $('tzTo').selectedIndex=8;
    }
};
window.tzConv = function() {
    var dt=val('tzTime'),from=val('tzFrom'),to=val('tzTo');
    if(!dt){$('tzR').textContent='Select date/time';return;}
    try{
        var d=new Date(dt);
        var fromStr=d.toLocaleString('en-US',{timeZone:from});
        var toDate=new Date(fromStr);
        var result=d.toLocaleString('en-US',{timeZone:to,weekday:'long',year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});
        $('tzR').textContent=result;
        $('tzR').className='result-value sm';
    }catch(e){$('tzR').textContent='Invalid timezone';}
};
