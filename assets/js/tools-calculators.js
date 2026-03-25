/* ============================================
   CALCULATOR TOOLS
   ============================================ */

TOOLS['basic-calculator'] = {
    render: function() {
        return '<div class="calc-display"><div class="calc-expr" id="calcExpr">&nbsp;</div><div class="calc-result" id="calcResult">0</div></div>' +
        '<div class="calc-grid">' +
        '<button class="calc-btn" onclick="bcClear()">C</button><button class="calc-btn" onclick="bcDel()">DEL</button><button class="calc-btn op" onclick="bcOp(\'%\')">%</button><button class="calc-btn op" onclick="bcOp(\'/\')">÷</button>' +
        '<button class="calc-btn" onclick="bcNum(\'7\')">7</button><button class="calc-btn" onclick="bcNum(\'8\')">8</button><button class="calc-btn" onclick="bcNum(\'9\')">9</button><button class="calc-btn op" onclick="bcOp(\'*\')">×</button>' +
        '<button class="calc-btn" onclick="bcNum(\'4\')">4</button><button class="calc-btn" onclick="bcNum(\'5\')">5</button><button class="calc-btn" onclick="bcNum(\'6\')">6</button><button class="calc-btn op" onclick="bcOp(\'-\')">−</button>' +
        '<button class="calc-btn" onclick="bcNum(\'1\')">1</button><button class="calc-btn" onclick="bcNum(\'2\')">2</button><button class="calc-btn" onclick="bcNum(\'3\')">3</button><button class="calc-btn op" onclick="bcOp(\'+\')">+</button>' +
        '<button class="calc-btn span2" onclick="bcNum(\'0\')">0</button><button class="calc-btn" onclick="bcNum(\'.\')">.</button><button class="calc-btn eq" onclick="bcCalc()">=</button>' +
        '</div>';
    },
    init: function() {
        window._bcExpr = '';
        window._bcCur = '0';
        window._bcOp = null;
        window._bcPrev = null;
        window._bcNew = true;
    }
};
window.bcNum = function(n) {
    if (window._bcNew) { window._bcCur = ''; window._bcNew = false; }
    if (n === '.' && window._bcCur.includes('.')) return;
    window._bcCur += n;
    $('calcResult').textContent = window._bcCur;
};
window.bcOp = function(op) {
    bcCalc();
    window._bcPrev = parseFloat(window._bcCur);
    window._bcOp = op;
    window._bcNew = true;
    $('calcExpr').textContent = window._bcPrev + ' ' + op.replace('*','×').replace('/','/');
};
window.bcCalc = function() {
    if (window._bcOp && window._bcPrev !== null) {
        var b = parseFloat(window._bcCur);
        var r = 0;
        switch(window._bcOp) {
            case '+': r = window._bcPrev + b; break;
            case '-': r = window._bcPrev - b; break;
            case '*': r = window._bcPrev * b; break;
            case '/': r = b !== 0 ? window._bcPrev / b : 'Error'; break;
            case '%': r = window._bcPrev % b; break;
        }
        $('calcExpr').textContent = window._bcPrev + ' ' + window._bcOp.replace('*','×') + ' ' + b + ' =';
        $('calcResult').textContent = typeof r === 'number' ? parseFloat(r.toFixed(10)) : r;
        window._bcCur = String(typeof r === 'number' ? parseFloat(r.toFixed(10)) : 0);
        window._bcOp = null;
        window._bcPrev = null;
        window._bcNew = true;
    }
};
window.bcClear = function() { window._bcCur='0'; window._bcOp=null; window._bcPrev=null; window._bcNew=true; $('calcResult').textContent='0'; $('calcExpr').innerHTML='&nbsp;'; };
window.bcDel = function() { window._bcCur = window._bcCur.slice(0,-1)||'0'; $('calcResult').textContent = window._bcCur; };

TOOLS['scientific-calculator'] = {
    render: function() {
        return '<div class="calc-display"><div class="calc-expr" id="sciExpr">&nbsp;</div><div class="calc-result" id="sciResult">0</div></div>' +
        '<div class="calc-grid" style="grid-template-columns:repeat(5,1fr)">' +
        '<button class="calc-btn op" onclick="sciFn(\'sin\')">sin</button><button class="calc-btn op" onclick="sciFn(\'cos\')">cos</button><button class="calc-btn op" onclick="sciFn(\'tan\')">tan</button><button class="calc-btn op" onclick="sciFn(\'log\')">log</button><button class="calc-btn op" onclick="sciFn(\'ln\')">ln</button>' +
        '<button class="calc-btn op" onclick="sciFn(\'sqrt\')">√</button><button class="calc-btn op" onclick="sciFn(\'pow2\')">x²</button><button class="calc-btn op" onclick="sciFn(\'pow3\')">x³</button><button class="calc-btn op" onclick="sciConst(Math.PI)">π</button><button class="calc-btn op" onclick="sciConst(Math.E)">e</button>' +
        '<button class="calc-btn" onclick="sciNum(\'7\')">7</button><button class="calc-btn" onclick="sciNum(\'8\')">8</button><button class="calc-btn" onclick="sciNum(\'9\')">9</button><button class="calc-btn op" onclick="sciOp(\'/\')">÷</button><button class="calc-btn" onclick="sciClear()">C</button>' +
        '<button class="calc-btn" onclick="sciNum(\'4\')">4</button><button class="calc-btn" onclick="sciNum(\'5\')">5</button><button class="calc-btn" onclick="sciNum(\'6\')">6</button><button class="calc-btn op" onclick="sciOp(\'*\')">×</button><button class="calc-btn" onclick="sciDel()">DEL</button>' +
        '<button class="calc-btn" onclick="sciNum(\'1\')">1</button><button class="calc-btn" onclick="sciNum(\'2\')">2</button><button class="calc-btn" onclick="sciNum(\'3\')">3</button><button class="calc-btn op" onclick="sciOp(\'-\')">−</button><button class="calc-btn op" onclick="sciOp(\'%\')">%</button>' +
        '<button class="calc-btn" onclick="sciNum(\'0\')">0</button><button class="calc-btn" onclick="sciNum(\'.\')">.</button><button class="calc-btn op" onclick="sciToggleSign()">±</button><button class="calc-btn op" onclick="sciOp(\'+\')">+</button><button class="calc-btn eq" onclick="sciCalc()">=</button>' +
        '</div>';
    },
    init: function() { window._sci = {cur:'0',op:null,prev:null,newNum:true}; }
};
window.sciNum = function(n) { var s=window._sci; if(s.newNum){s.cur='';s.newNum=false;} if(n==='.'&&s.cur.includes('.'))return; s.cur+=n; $('sciResult').textContent=s.cur; };
window.sciOp = function(op) { sciCalc(); var s=window._sci; s.prev=parseFloat(s.cur); s.op=op; s.newNum=true; $('sciExpr').textContent=s.prev+' '+op.replace('*','×').replace('/','/'); };
window.sciCalc = function() { var s=window._sci; if(s.op&&s.prev!==null){var b=parseFloat(s.cur),r=0; switch(s.op){case'+':r=s.prev+b;break;case'-':r=s.prev-b;break;case'*':r=s.prev*b;break;case'/':r=b?s.prev/b:'Err';break;case'%':r=s.prev%b;break;} $('sciExpr').textContent=s.prev+' '+s.op.replace('*','×')+' '+b+' ='; var v=typeof r==='number'?parseFloat(r.toFixed(10)):r; $('sciResult').textContent=v; s.cur=String(v);s.op=null;s.prev=null;s.newNum=true;} };
window.sciFn = function(fn) { var s=window._sci; var v=parseFloat(s.cur); var r; switch(fn){case'sin':r=Math.sin(v*Math.PI/180);break;case'cos':r=Math.cos(v*Math.PI/180);break;case'tan':r=Math.tan(v*Math.PI/180);break;case'log':r=Math.log10(v);break;case'ln':r=Math.log(v);break;case'sqrt':r=Math.sqrt(v);break;case'pow2':r=v*v;break;case'pow3':r=v*v*v;break;} r=parseFloat(r.toFixed(10)); $('sciExpr').textContent=fn+'('+v+')'; $('sciResult').textContent=r; s.cur=String(r); s.newNum=true; };
window.sciConst = function(c) { var s=window._sci; s.cur=String(parseFloat(c.toFixed(10))); $('sciResult').textContent=s.cur; s.newNum=true; };
window.sciClear = function() { window._sci={cur:'0',op:null,prev:null,newNum:true}; $('sciResult').textContent='0'; $('sciExpr').innerHTML='&nbsp;'; };
window.sciDel = function() { var s=window._sci; s.cur=s.cur.slice(0,-1)||'0'; $('sciResult').textContent=s.cur; };
window.sciToggleSign = function() { var s=window._sci; s.cur=String(-parseFloat(s.cur)); $('sciResult').textContent=s.cur; };

TOOLS['percentage-calculator'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">% of Number</button><button class="tab-btn" onclick="pcTab(1,this)">Number is % of</button><button class="tab-btn" onclick="pcTab(2,this)">% Change</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-row"><div class="form-group"><label>What is</label><input type="number" id="pcA" placeholder="25"></div><div class="form-group"><label>% of</label><input type="number" id="pcB" placeholder="200"></div></div><button class="btn btn-primary mt-1" onclick="pcCalc0()">Calculate</button>'+resultBox('Result','pcR0')+'</div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-row"><div class="form-group"><label>Number</label><input type="number" id="pcC" placeholder="50"></div><div class="form-group"><label>is what % of</label><input type="number" id="pcD" placeholder="200"></div></div><button class="btn btn-primary mt-1" onclick="pcCalc1()">Calculate</button>'+resultBox('Result','pcR1')+'</div>' +
        '<div class="tab-content" id="pcTab2"><div class="form-row"><div class="form-group"><label>From</label><input type="number" id="pcE" placeholder="100"></div><div class="form-group"><label>To</label><input type="number" id="pcF" placeholder="150"></div></div><button class="btn btn-primary mt-1" onclick="pcCalc2()">Calculate</button>'+resultBox('Result','pcR2')+'</div>';
    }, init: function(){}
};
window.pcTab = function(i,btn) { qsa('.tab-content').forEach(function(t,j){t.classList.toggle('active',j===i);}); qsa('.tab-btn').forEach(function(b){b.classList.remove('active');}); btn.classList.add('active'); };
window.pcCalc0 = function() { var a=parseFloat(val('pcA')),b=parseFloat(val('pcB')); $('pcR0').textContent=isNaN(a)||isNaN(b)?'Enter values':formatNumber(a/100*b); };
window.pcCalc1 = function() { var c=parseFloat(val('pcC')),d=parseFloat(val('pcD')); $('pcR1').textContent=isNaN(c)||isNaN(d)||d===0?'Enter values':formatNumber(c/d*100)+'%'; };
window.pcCalc2 = function() { var e=parseFloat(val('pcE')),f=parseFloat(val('pcF')); $('pcR2').textContent=isNaN(e)||isNaN(f)||e===0?'Enter values':formatNumber((f-e)/e*100)+'% '+(f>=e?'increase':'decrease'); };

TOOLS['age-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Date of Birth</label><input type="date" id="ageDob"></div>' +
        '<div class="form-group"><label>As of Date (optional)</label><input type="date" id="ageAsOf"></div>' +
        '<button class="btn btn-primary" onclick="ageCalc()">Calculate Age</button>' +
        '<div id="ageResult"></div>';
    },
    init: function() { $('ageAsOf').value = new Date().toISOString().split('T')[0]; }
};
window.ageCalc = function() {
    var dob = new Date(val('ageDob')), asOf = new Date(val('ageAsOf') || new Date());
    if (isNaN(dob.getTime())) { setHtml('ageResult','<div class="result-box"><div class="result-value sm">Please enter a valid date</div></div>'); return; }
    var y=asOf.getFullYear()-dob.getFullYear(), m=asOf.getMonth()-dob.getMonth(), d=asOf.getDate()-dob.getDate();
    if(d<0){m--;var prev=new Date(asOf.getFullYear(),asOf.getMonth(),0).getDate();d+=prev;}
    if(m<0){y--;m+=12;}
    var totalDays=Math.floor((asOf-dob)/(1000*60*60*24));
    var totalWeeks=Math.floor(totalDays/7);
    var totalMonths=y*12+m;
    setHtml('ageResult','<div class="result-box"><div class="result-value">'+y+' years, '+m+' months, '+d+' days</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Total</div><div class="result-value sm">'+formatNumber(totalDays,0)+' days | '+formatNumber(totalWeeks,0)+' weeks | '+formatNumber(totalMonths,0)+' months</div></div>');
};

TOOLS['bmi-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Weight (kg)</label><input type="number" id="bmiW" placeholder="70"></div>' +
        '<div class="form-group"><label>Height (cm)</label><input type="number" id="bmiH" placeholder="175"></div></div>' +
        '<button class="btn btn-primary" onclick="bmiCalc()">Calculate BMI</button>' +
        '<div id="bmiResult"></div>';
    }, init: function(){}
};
window.bmiCalc = function() {
    var w=parseFloat(val('bmiW')),h=parseFloat(val('bmiH'))/100;
    if(!w||!h){setHtml('bmiResult','');return;}
    var bmi=w/(h*h), cat='';
    if(bmi<18.5)cat='<span class="badge badge-warning">Underweight</span>';
    else if(bmi<25)cat='<span class="badge badge-success">Normal</span>';
    else if(bmi<30)cat='<span class="badge badge-warning">Overweight</span>';
    else cat='<span class="badge badge-danger">Obese</span>';
    setHtml('bmiResult','<div class="result-box"><div class="result-label">Your BMI</div><div class="result-value">'+bmi.toFixed(1)+' '+cat+'</div></div>');
};

TOOLS['emi-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Loan Amount</label><input type="number" id="emiP" placeholder="500000"></div>' +
        '<div class="form-row"><div class="form-group"><label>Interest Rate (% per year)</label><input type="number" id="emiR" placeholder="8.5" step="0.1"></div>' +
        '<div class="form-group"><label>Tenure (months)</label><input type="number" id="emiN" placeholder="60"></div></div>' +
        '<button class="btn btn-primary" onclick="emiCalc()">Calculate EMI</button><div id="emiResult"></div>';
    }, init: function(){}
};
window.emiCalc = function() {
    var p=parseFloat(val('emiP')),r=parseFloat(val('emiR'))/12/100,n=parseInt(val('emiN'));
    if(!p||!r||!n){setHtml('emiResult','');return;}
    var emi=p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    var total=emi*n, interest=total-p;
    setHtml('emiResult',
        '<div class="result-box"><div class="result-label">Monthly EMI</div><div class="result-value">₹'+formatNumber(emi)+'</div></div>' +
        '<div class="form-row mt-1"><div class="form-group">'+resultBoxSm('Total Interest','')+'</div><div class="form-group">'+resultBoxSm('Total Payment','')+'</div></div>');
    var boxes = qsa('.result-value.sm', $('emiResult'));
    if(boxes[0]) boxes[0].textContent='₹'+formatNumber(interest);
    if(boxes[1]) boxes[1].textContent='₹'+formatNumber(total);
};

TOOLS['tip-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Bill Amount</label><input type="number" id="tipBill" placeholder="100"></div>' +
        '<div class="form-row"><div class="form-group"><label>Tip %</label><input type="number" id="tipPct" value="15"></div>' +
        '<div class="form-group"><label>Split Between</label><input type="number" id="tipSplit" value="1" min="1"></div></div>' +
        '<button class="btn btn-primary" onclick="tipCalc()">Calculate</button><div id="tipResult"></div>';
    }, init: function(){}
};
window.tipCalc = function() {
    var b=parseFloat(val('tipBill')),p=parseFloat(val('tipPct')),s=parseInt(val('tipSplit'))||1;
    if(!b){return;} var tip=b*p/100,total=b+tip;
    setHtml('tipResult','<div class="result-box"><div class="result-label">Tip Amount</div><div class="result-value">$'+formatNumber(tip)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Total</div><div class="result-value">$'+formatNumber(total)+'</div></div>' +
    (s>1?'<div class="result-box mt-1"><div class="result-label">Per Person</div><div class="result-value">$'+formatNumber(total/s)+'</div></div>':''));
};

TOOLS['discount-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Original Price</label><input type="number" id="discP" placeholder="1000"></div>' +
        '<div class="form-group"><label>Discount %</label><input type="number" id="discD" placeholder="20"></div></div>' +
        '<button class="btn btn-primary" onclick="discCalc()">Calculate</button><div id="discResult"></div>';
    }, init: function(){}
};
window.discCalc = function() {
    var p=parseFloat(val('discP')),d=parseFloat(val('discD'));
    if(!p||isNaN(d))return;
    var saved=p*d/100, final_p=p-saved;
    setHtml('discResult','<div class="result-box"><div class="result-label">You Save</div><div class="result-value">$'+formatNumber(saved)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Final Price</div><div class="result-value">$'+formatNumber(final_p)+'</div></div>');
};

TOOLS['area-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Shape</label><select id="areaShape" onchange="areaFields()"><option value="circle">Circle</option><option value="rectangle">Rectangle</option><option value="triangle">Triangle</option><option value="square">Square</option><option value="trapezoid">Trapezoid</option><option value="ellipse">Ellipse</option></select></div>' +
        '<div id="areaInputs"></div><button class="btn btn-primary mt-1" onclick="areaCalc()">Calculate Area</button>'+resultBox('Area','areaR');
    },
    init: function() { areaFields(); }
};
window.areaFields = function() {
    var s=val('areaShape'),h='';
    switch(s) {
        case 'circle': h='<div class="form-group"><label>Radius</label><input type="number" id="areaA" placeholder="5"></div>'; break;
        case 'rectangle': h='<div class="form-row"><div class="form-group"><label>Length</label><input type="number" id="areaA" placeholder="10"></div><div class="form-group"><label>Width</label><input type="number" id="areaB" placeholder="5"></div></div>'; break;
        case 'triangle': h='<div class="form-row"><div class="form-group"><label>Base</label><input type="number" id="areaA" placeholder="10"></div><div class="form-group"><label>Height</label><input type="number" id="areaB" placeholder="6"></div></div>'; break;
        case 'square': h='<div class="form-group"><label>Side</label><input type="number" id="areaA" placeholder="5"></div>'; break;
        case 'trapezoid': h='<div class="form-row"><div class="form-group"><label>Base 1</label><input type="number" id="areaA"></div><div class="form-group"><label>Base 2</label><input type="number" id="areaB"></div><div class="form-group"><label>Height</label><input type="number" id="areaC"></div></div>'; break;
        case 'ellipse': h='<div class="form-row"><div class="form-group"><label>Semi-axis A</label><input type="number" id="areaA"></div><div class="form-group"><label>Semi-axis B</label><input type="number" id="areaB"></div></div>'; break;
    }
    setHtml('areaInputs',h);
};
window.areaCalc = function() {
    var s=val('areaShape'),a=parseFloat(val('areaA')),b=parseFloat(val('areaB')),c=parseFloat(val('areaC')),r=0;
    switch(s) {
        case 'circle': r=Math.PI*a*a; break;
        case 'rectangle': r=a*b; break;
        case 'triangle': r=0.5*a*b; break;
        case 'square': r=a*a; break;
        case 'trapezoid': r=0.5*(a+b)*c; break;
        case 'ellipse': r=Math.PI*a*b; break;
    }
    $('areaR').textContent = isNaN(r)?'Enter values':formatNumber(r,4)+' sq units';
};

TOOLS['volume-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Shape</label><select id="volShape" onchange="volFields()"><option value="sphere">Sphere</option><option value="cube">Cube</option><option value="cylinder">Cylinder</option><option value="cone">Cone</option><option value="box">Rectangular Box</option></select></div>' +
        '<div id="volInputs"></div><button class="btn btn-primary mt-1" onclick="volCalc()">Calculate Volume</button>'+resultBox('Volume','volR');
    },
    init: function() { volFields(); }
};
window.volFields = function() {
    var s=val('volShape'),h='';
    switch(s) {
        case 'sphere': h='<div class="form-group"><label>Radius</label><input type="number" id="volA"></div>'; break;
        case 'cube': h='<div class="form-group"><label>Side</label><input type="number" id="volA"></div>'; break;
        case 'cylinder': h='<div class="form-row"><div class="form-group"><label>Radius</label><input type="number" id="volA"></div><div class="form-group"><label>Height</label><input type="number" id="volB"></div></div>'; break;
        case 'cone': h='<div class="form-row"><div class="form-group"><label>Radius</label><input type="number" id="volA"></div><div class="form-group"><label>Height</label><input type="number" id="volB"></div></div>'; break;
        case 'box': h='<div class="form-row"><div class="form-group"><label>Length</label><input type="number" id="volA"></div><div class="form-group"><label>Width</label><input type="number" id="volB"></div><div class="form-group"><label>Height</label><input type="number" id="volC"></div></div>'; break;
    }
    setHtml('volInputs',h);
};
window.volCalc = function() {
    var s=val('volShape'),a=parseFloat(val('volA')),b=parseFloat(val('volB')),c=parseFloat(val('volC')),r=0;
    switch(s) {
        case 'sphere': r=(4/3)*Math.PI*a*a*a; break;
        case 'cube': r=a*a*a; break;
        case 'cylinder': r=Math.PI*a*a*b; break;
        case 'cone': r=(1/3)*Math.PI*a*a*b; break;
        case 'box': r=a*b*c; break;
    }
    $('volR').textContent=isNaN(r)?'Enter values':formatNumber(r,4)+' cubic units';
};

TOOLS['speed-distance-time'] = {
    render: function() {
        return '<div class="form-group"><label>Solve for</label><select id="sdtSolve" onchange="sdtFields()"><option value="speed">Speed</option><option value="distance">Distance</option><option value="time">Time</option></select></div>' +
        '<div id="sdtInputs"></div><button class="btn btn-primary mt-1" onclick="sdtCalc()">Calculate</button>'+resultBox('Result','sdtR');
    },
    init: function() { sdtFields(); }
};
window.sdtFields = function() {
    var s=val('sdtSolve'),h='';
    if(s==='speed') h='<div class="form-row"><div class="form-group"><label>Distance (km)</label><input type="number" id="sdtA"></div><div class="form-group"><label>Time (hours)</label><input type="number" id="sdtB"></div></div>';
    else if(s==='distance') h='<div class="form-row"><div class="form-group"><label>Speed (km/h)</label><input type="number" id="sdtA"></div><div class="form-group"><label>Time (hours)</label><input type="number" id="sdtB"></div></div>';
    else h='<div class="form-row"><div class="form-group"><label>Distance (km)</label><input type="number" id="sdtA"></div><div class="form-group"><label>Speed (km/h)</label><input type="number" id="sdtB"></div></div>';
    setHtml('sdtInputs',h);
};
window.sdtCalc = function() {
    var s=val('sdtSolve'),a=parseFloat(val('sdtA')),b=parseFloat(val('sdtB'));
    if(isNaN(a)||isNaN(b)||b===0){$('sdtR').textContent='Enter values';return;}
    if(s==='speed')$('sdtR').textContent=formatNumber(a/b)+' km/h';
    else if(s==='distance')$('sdtR').textContent=formatNumber(a*b)+' km';
    else $('sdtR').textContent=formatNumber(a/b,4)+' hours';
};

TOOLS['compound-interest'] = {
    render: function() {
        return '<div class="form-group"><label>Principal Amount</label><input type="number" id="ciP" placeholder="10000"></div>' +
        '<div class="form-row"><div class="form-group"><label>Annual Rate (%)</label><input type="number" id="ciR" placeholder="8" step="0.1"></div>' +
        '<div class="form-group"><label>Time (years)</label><input type="number" id="ciT" placeholder="5"></div></div>' +
        '<div class="form-group"><label>Compounded</label><select id="ciN"><option value="1">Annually</option><option value="2">Semi-annually</option><option value="4">Quarterly</option><option value="12">Monthly</option><option value="365">Daily</option></select></div>' +
        '<button class="btn btn-primary" onclick="ciCalc()">Calculate</button><div id="ciResult"></div>';
    }, init: function(){}
};
window.ciCalc = function() {
    var p=parseFloat(val('ciP')),r=parseFloat(val('ciR'))/100,t=parseFloat(val('ciT')),n=parseInt(val('ciN'));
    if(!p||!r||!t)return;
    var a=p*Math.pow(1+r/n,n*t), interest=a-p;
    setHtml('ciResult','<div class="result-box"><div class="result-label">Total Amount</div><div class="result-value">'+formatNumber(a)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Interest Earned</div><div class="result-value sm">'+formatNumber(interest)+'</div></div>');
};

TOOLS['simple-interest'] = {
    render: function() {
        return '<div class="form-group"><label>Principal</label><input type="number" id="siP" placeholder="10000"></div>' +
        '<div class="form-row"><div class="form-group"><label>Rate (% per year)</label><input type="number" id="siR" placeholder="8" step="0.1"></div>' +
        '<div class="form-group"><label>Time (years)</label><input type="number" id="siT" placeholder="3"></div></div>' +
        '<button class="btn btn-primary" onclick="siCalc()">Calculate</button><div id="siResult"></div>';
    }, init: function(){}
};
window.siCalc = function() {
    var p=parseFloat(val('siP')),r=parseFloat(val('siR'))/100,t=parseFloat(val('siT'));
    if(!p||!r||!t)return;
    var i=p*r*t;
    setHtml('siResult','<div class="result-box"><div class="result-label">Interest</div><div class="result-value">'+formatNumber(i)+'</div></div><div class="result-box mt-1"><div class="result-label">Total Amount</div><div class="result-value sm">'+formatNumber(p+i)+'</div></div>');
};

TOOLS['profit-loss-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Cost Price</label><input type="number" id="plCp" placeholder="500"></div>' +
        '<div class="form-group"><label>Selling Price</label><input type="number" id="plSp" placeholder="650"></div></div>' +
        '<button class="btn btn-primary" onclick="plCalc()">Calculate</button><div id="plResult"></div>';
    }, init: function(){}
};
window.plCalc = function() {
    var cp=parseFloat(val('plCp')),sp=parseFloat(val('plSp'));
    if(!cp||!sp)return;
    var diff=sp-cp, pct=diff/cp*100, type=diff>=0?'Profit':'Loss';
    setHtml('plResult','<div class="result-box"><div class="result-label">'+type+'</div><div class="result-value">'+formatNumber(Math.abs(diff))+' <span class="badge '+(diff>=0?'badge-success':'badge-danger')+'">'+formatNumber(Math.abs(pct))+'%</span></div></div>');
};

TOOLS['margin-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Cost</label><input type="number" id="margC" placeholder="50"></div>' +
        '<div class="form-group"><label>Revenue/Selling Price</label><input type="number" id="margR" placeholder="80"></div></div>' +
        '<button class="btn btn-primary" onclick="margCalc()">Calculate</button><div id="margResult"></div>';
    }, init: function(){}
};
window.margCalc = function() {
    var c=parseFloat(val('margC')),r=parseFloat(val('margR'));
    if(!c||!r)return;
    var profit=r-c,margin=profit/r*100,markup=profit/c*100;
    setHtml('margResult','<div class="result-box"><div class="result-label">Profit Margin</div><div class="result-value">'+formatNumber(margin)+'%</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Markup</div><div class="result-value sm">'+formatNumber(markup)+'%</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Profit</div><div class="result-value sm">'+formatNumber(profit)+'</div></div>');
};

TOOLS['average-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Enter numbers (comma-separated)</label><input type="text" id="avgNums" placeholder="10, 20, 30, 40, 50"></div>' +
        '<button class="btn btn-primary" onclick="avgCalc()">Calculate</button><div id="avgResult"></div>';
    }, init: function(){}
};
window.avgCalc = function() {
    var nums=val('avgNums').split(',').map(function(s){return parseFloat(s.trim());}).filter(function(n){return !isNaN(n);});
    if(!nums.length){setHtml('avgResult','');return;}
    nums.sort(function(a,b){return a-b;});
    var sum=nums.reduce(function(a,b){return a+b;},0);
    var mean=sum/nums.length;
    var median=nums.length%2?nums[Math.floor(nums.length/2)]:(nums[nums.length/2-1]+nums[nums.length/2])/2;
    var freq={};nums.forEach(function(n){freq[n]=(freq[n]||0)+1;});
    var maxFreq=Math.max.apply(null,Object.values(freq));
    var modes=Object.keys(freq).filter(function(k){return freq[k]===maxFreq;});
    var range=nums[nums.length-1]-nums[0];
    setHtml('avgResult',
        '<div class="result-box"><div class="result-label">Mean (Average)</div><div class="result-value">'+formatNumber(mean,4)+'</div></div>' +
        '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Median</div><div class="result-value sm">'+formatNumber(median,4)+'</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Mode</div><div class="result-value sm">'+modes.join(', ')+'</div></div></div>' +
        '<div class="form-group"><div class="result-box"><div class="result-label">Range</div><div class="result-value sm">'+formatNumber(range,4)+'</div></div></div></div>' +
        '<div class="result-box mt-1"><div class="result-label">Sum / Count</div><div class="result-value sm">'+formatNumber(sum,4)+' / '+nums.length+'</div></div>');
};

TOOLS['gpa-calculator'] = {
    render: function() {
        return '<div id="gpaRows"><div class="form-row mb-1"><div class="form-group"><label>Course</label><input type="text" placeholder="Course 1" class="gpaCourse"></div><div class="form-group"><label>Grade</label><select class="gpaGrade"><option value="4">A (4.0)</option><option value="3.7">A- (3.7)</option><option value="3.3">B+ (3.3)</option><option value="3">B (3.0)</option><option value="2.7">B- (2.7)</option><option value="2.3">C+ (2.3)</option><option value="2">C (2.0)</option><option value="1.7">C- (1.7)</option><option value="1">D (1.0)</option><option value="0">F (0.0)</option></select></div><div class="form-group"><label>Credits</label><input type="number" value="3" class="gpaCredits" min="1"></div></div></div>' +
        '<div class="btn-group"><button class="btn btn-secondary" onclick="gpaAdd()">+ Add Course</button><button class="btn btn-primary" onclick="gpaCalc()">Calculate GPA</button></div>'+resultBox('GPA','gpaR');
    }, init: function(){}
};
window.gpaAdd = function() {
    var row = document.createElement('div'); row.className='form-row mb-1';
    row.innerHTML='<div class="form-group"><input type="text" placeholder="Course" class="gpaCourse"></div><div class="form-group"><select class="gpaGrade"><option value="4">A (4.0)</option><option value="3.7">A- (3.7)</option><option value="3.3">B+ (3.3)</option><option value="3">B (3.0)</option><option value="2.7">B- (2.7)</option><option value="2.3">C+ (2.3)</option><option value="2">C (2.0)</option><option value="1.7">C- (1.7)</option><option value="1">D (1.0)</option><option value="0">F (0.0)</option></select></div><div class="form-group"><input type="number" value="3" class="gpaCredits" min="1"></div>';
    $('gpaRows').appendChild(row);
};
window.gpaCalc = function() {
    var grades=qsa('.gpaGrade'),credits=qsa('.gpaCredits'),totalPts=0,totalCr=0;
    for(var i=0;i<grades.length;i++){var g=parseFloat(grades[i].value),c=parseFloat(credits[i].value)||0;totalPts+=g*c;totalCr+=c;}
    $('gpaR').textContent=totalCr?formatNumber(totalPts/totalCr,2)+' / 4.0':'Add courses';
};

TOOLS['fraction-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Numerator 1</label><input type="number" id="frN1" placeholder="1"></div><div class="form-group"><label>Denominator 1</label><input type="number" id="frD1" placeholder="3"></div>' +
        '<div class="form-group"><label>Operation</label><select id="frOp"><option value="+">+</option><option value="-">−</option><option value="*">×</option><option value="/">÷</option></select></div>' +
        '<div class="form-group"><label>Numerator 2</label><input type="number" id="frN2" placeholder="1"></div><div class="form-group"><label>Denominator 2</label><input type="number" id="frD2" placeholder="4"></div></div>' +
        '<button class="btn btn-primary" onclick="frCalc()">Calculate</button>'+resultBox('Result','frR');
    }, init: function(){}
};
window.frCalc = function() {
    var n1=parseInt(val('frN1')),d1=parseInt(val('frD1')),n2=parseInt(val('frN2')),d2=parseInt(val('frD2')),op=val('frOp');
    if(!d1||!d2){$('frR').textContent='Enter values';return;}
    var rn,rd;
    switch(op){
        case'+':rn=n1*d2+n2*d1;rd=d1*d2;break;
        case'-':rn=n1*d2-n2*d1;rd=d1*d2;break;
        case'*':rn=n1*n2;rd=d1*d2;break;
        case'/':rn=n1*d2;rd=d1*n2;break;
    }
    var g=gcd(Math.abs(rn),Math.abs(rd));rn/=g;rd/=g;
    if(rd<0){rn=-rn;rd=-rd;}
    $('frR').textContent=rn+'/'+rd+' = '+formatNumber(rn/rd,6);
};
function gcd(a,b){return b?gcd(b,a%b):a;}

TOOLS['square-root-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Number</label><input type="number" id="sqrtN" placeholder="144"></div>' +
        '<div class="form-group"><label>Root (default: 2 for square root)</label><input type="number" id="sqrtR" value="2" min="2"></div>' +
        '<button class="btn btn-primary" onclick="sqrtCalc()">Calculate</button>'+resultBox('Result','sqrtRes');
    }, init: function(){}
};
window.sqrtCalc = function() {
    var n=parseFloat(val('sqrtN')),r=parseInt(val('sqrtR'))||2;
    if(isNaN(n)){$('sqrtRes').textContent='Enter a number';return;}
    var result=Math.pow(n,1/r);
    $('sqrtRes').textContent=(r===2?'√':'∛')+n+' = '+formatNumber(result,8);
};

TOOLS['power-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Base</label><input type="number" id="powBase" placeholder="2"></div>' +
        '<div class="form-group"><label>Exponent</label><input type="number" id="powExp" placeholder="10"></div></div>' +
        '<button class="btn btn-primary" onclick="powCalc()">Calculate</button>'+resultBox('Result','powR');
    }, init: function(){}
};
window.powCalc = function() {
    var b=parseFloat(val('powBase')),e=parseFloat(val('powExp'));
    if(isNaN(b)||isNaN(e))return;
    $('powR').textContent=b+'^'+e+' = '+formatNumber(Math.pow(b,e),10);
};

TOOLS['ratio-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>A</label><input type="number" id="ratA" placeholder="3"></div><div class="form-group"><label>B</label><input type="number" id="ratB" placeholder="4"></div>' +
        '<div class="form-group"><label>=</label></div>' +
        '<div class="form-group"><label>C</label><input type="number" id="ratC" placeholder="6"></div><div class="form-group"><label>D (solve)</label><input type="number" id="ratD" placeholder="?" disabled></div></div>' +
        '<button class="btn btn-primary" onclick="ratCalc()">Solve</button>'+resultBox('D =','ratR');
    }, init: function(){}
};
window.ratCalc = function() {
    var a=parseFloat(val('ratA')),b=parseFloat(val('ratB')),c=parseFloat(val('ratC'));
    if(!a||isNaN(b)||isNaN(c)){$('ratR').textContent='Enter A, B, C';return;}
    $('ratR').textContent=formatNumber(b*c/a,4);
};

TOOLS['percentage-change'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Old Value</label><input type="number" id="pchOld" placeholder="100"></div>' +
        '<div class="form-group"><label>New Value</label><input type="number" id="pchNew" placeholder="130"></div></div>' +
        '<button class="btn btn-primary" onclick="pchCalc()">Calculate</button>'+resultBox('Percentage Change','pchR');
    }, init: function(){}
};
window.pchCalc = function() {
    var o=parseFloat(val('pchOld')),n=parseFloat(val('pchNew'));
    if(!o||isNaN(n)){return;}
    var ch=(n-o)/Math.abs(o)*100;
    $('pchR').textContent=formatNumber(Math.abs(ch))+'% '+(ch>=0?'increase':'decrease');
};

TOOLS['standard-deviation'] = {
    render: function() {
        return '<div class="form-group"><label>Numbers (comma-separated)</label><input type="text" id="sdNums" placeholder="10, 20, 30, 40, 50"></div>' +
        '<button class="btn btn-primary" onclick="sdCalc()">Calculate</button><div id="sdResult"></div>';
    }, init: function(){}
};
window.sdCalc = function() {
    var nums=val('sdNums').split(',').map(function(s){return parseFloat(s.trim());}).filter(function(n){return !isNaN(n);});
    if(nums.length<2){setHtml('sdResult','<div class="result-box"><div class="result-value sm">Enter at least 2 numbers</div></div>');return;}
    var mean=nums.reduce(function(a,b){return a+b;},0)/nums.length;
    var variance=nums.reduce(function(a,b){return a+Math.pow(b-mean,2);},0)/nums.length;
    var sd=Math.sqrt(variance);
    var sampleVar=nums.reduce(function(a,b){return a+Math.pow(b-mean,2);},0)/(nums.length-1);
    var sampleSd=Math.sqrt(sampleVar);
    setHtml('sdResult','<div class="result-box"><div class="result-label">Population Std Dev</div><div class="result-value">'+formatNumber(sd,6)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Sample Std Dev</div><div class="result-value sm">'+formatNumber(sampleSd,6)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Variance (Pop/Sample)</div><div class="result-value sm">'+formatNumber(variance,6)+' / '+formatNumber(sampleVar,6)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Mean</div><div class="result-value sm">'+formatNumber(mean,6)+'</div></div>');
};

TOOLS['factorial-calculator'] = {
    render: function() {
        return '<div class="form-group"><label>Number (n)</label><input type="number" id="factN" placeholder="10" min="0" max="170"></div>' +
        '<button class="btn btn-primary" onclick="factCalc()">Calculate n!</button>'+resultBox('Result','factR');
    }, init: function(){}
};
window.factCalc = function() {
    var n=parseInt(val('factN'));
    if(isNaN(n)||n<0||n>170){$('factR').textContent='Enter 0-170';return;}
    var r=1;for(var i=2;i<=n;i++)r*=i;
    $('factR').textContent=n+'! = '+r.toLocaleString();
};

TOOLS['quadratic-solver'] = {
    render: function() {
        return '<p class="text-sm text-secondary mb-1">Solve ax² + bx + c = 0</p>' +
        '<div class="form-row"><div class="form-group"><label>a</label><input type="number" id="qA" placeholder="1"></div>' +
        '<div class="form-group"><label>b</label><input type="number" id="qB" placeholder="-5"></div>' +
        '<div class="form-group"><label>c</label><input type="number" id="qC" placeholder="6"></div></div>' +
        '<button class="btn btn-primary" onclick="qCalc()">Solve</button><div id="qResult"></div>';
    }, init: function(){}
};
window.qCalc = function() {
    var a=parseFloat(val('qA')),b=parseFloat(val('qB')),c=parseFloat(val('qC'));
    if(!a){setHtml('qResult','<div class="result-box"><div class="result-value sm">a cannot be 0</div></div>');return;}
    var disc=b*b-4*a*c;
    var html='<div class="result-box"><div class="result-label">Discriminant</div><div class="result-value sm">'+formatNumber(disc,4)+'</div></div>';
    if(disc>0){var x1=(-b+Math.sqrt(disc))/(2*a),x2=(-b-Math.sqrt(disc))/(2*a);html+='<div class="result-box mt-1"><div class="result-label">Two Real Roots</div><div class="result-value sm">x₁ = '+formatNumber(x1,6)+', x₂ = '+formatNumber(x2,6)+'</div></div>';}
    else if(disc===0){var x=-b/(2*a);html+='<div class="result-box mt-1"><div class="result-label">One Real Root</div><div class="result-value sm">x = '+formatNumber(x,6)+'</div></div>';}
    else{var re=-b/(2*a),im=Math.sqrt(-disc)/(2*a);html+='<div class="result-box mt-1"><div class="result-label">Complex Roots</div><div class="result-value sm">x = '+formatNumber(re,4)+' ± '+formatNumber(im,4)+'i</div></div>';}
    setHtml('qResult',html);
};

TOOLS['electricity-cost'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Watts</label><input type="number" id="elW" placeholder="1000"></div>' +
        '<div class="form-group"><label>Hours per day</label><input type="number" id="elH" placeholder="8"></div></div>' +
        '<div class="form-group"><label>Cost per kWh ($)</label><input type="number" id="elC" placeholder="0.12" step="0.01"></div>' +
        '<button class="btn btn-primary" onclick="elCalc()">Calculate</button><div id="elResult"></div>';
    }, init: function(){}
};
window.elCalc = function() {
    var w=parseFloat(val('elW')),h=parseFloat(val('elH')),c=parseFloat(val('elC'));
    if(!w||!h||!c)return;
    var daily=w/1000*h*c,monthly=daily*30,yearly=daily*365;
    setHtml('elResult','<div class="result-box"><div class="result-label">Daily Cost</div><div class="result-value">$'+formatNumber(daily)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Monthly</div><div class="result-value sm">$'+formatNumber(monthly)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Yearly</div><div class="result-value sm">$'+formatNumber(yearly)+'</div></div></div></div>');
};

TOOLS['fuel-cost-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Distance (km)</label><input type="number" id="fcDist" placeholder="500"></div>' +
        '<div class="form-group"><label>Mileage (km/l)</label><input type="number" id="fcMile" placeholder="15"></div></div>' +
        '<div class="form-group"><label>Fuel Price (per liter)</label><input type="number" id="fcPrice" placeholder="100" step="0.01"></div>' +
        '<button class="btn btn-primary" onclick="fcCalc()">Calculate</button><div id="fcResult"></div>';
    }, init: function(){}
};
window.fcCalc = function() {
    var d=parseFloat(val('fcDist')),m=parseFloat(val('fcMile')),p=parseFloat(val('fcPrice'));
    if(!d||!m||!p)return;
    var liters=d/m,cost=liters*p;
    setHtml('fcResult','<div class="result-box"><div class="result-label">Fuel Needed</div><div class="result-value">'+formatNumber(liters)+' liters</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Total Cost</div><div class="result-value">'+formatNumber(cost)+'</div></div>');
};
