/* ============================================
   HEALTH TOOLS
   ============================================ */

TOOLS['calorie-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Gender</label><select id="calGender"><option value="male">Male</option><option value="female">Female</option></select></div>' +
        '<div class="form-group"><label>Age</label><input type="number" id="calAge" placeholder="25"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Weight (kg)</label><input type="number" id="calWeight" placeholder="70"></div>' +
        '<div class="form-group"><label>Height (cm)</label><input type="number" id="calHeight" placeholder="175"></div></div>' +
        '<div class="form-group"><label>Activity Level</label><select id="calActivity"><option value="1.2">Sedentary (little/no exercise)</option><option value="1.375">Light (1-3 days/week)</option><option value="1.55" selected>Moderate (3-5 days/week)</option><option value="1.725">Active (6-7 days/week)</option><option value="1.9">Very Active (twice/day)</option></select></div>' +
        '<button class="btn btn-primary" onclick="calCalc()">Calculate</button><div id="calResult"></div>';
    }, init: function(){}
};
window.calCalc = function() {
    var g=val('calGender'),age=parseFloat(val('calAge')),w=parseFloat(val('calWeight')),h=parseFloat(val('calHeight')),act=parseFloat(val('calActivity'));
    if(isNaN(age)||isNaN(w)||isNaN(h))return;
    var bmr=g==='male'?10*w+6.25*h-5*age+5:10*w+6.25*h-5*age-161;
    var tdee=bmr*act;
    setHtml('calResult','<div class="result-box"><div class="result-label">Daily Calories (TDEE)</div><div class="result-value">'+formatNumber(tdee,0)+' kcal</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">BMR (Basal Metabolic Rate)</div><div class="result-value sm">'+formatNumber(bmr,0)+' kcal</div></div>' +
    '<table class="tool-table mt-1"><tr><th>Goal</th><th>Calories/Day</th></tr>' +
    '<tr><td>Lose 0.5 kg/week</td><td>'+formatNumber(tdee-500,0)+' kcal</td></tr>' +
    '<tr><td>Lose 1 kg/week</td><td>'+formatNumber(tdee-1000,0)+' kcal</td></tr>' +
    '<tr><td>Maintain Weight</td><td>'+formatNumber(tdee,0)+' kcal</td></tr>' +
    '<tr><td>Gain 0.5 kg/week</td><td>'+formatNumber(tdee+500,0)+' kcal</td></tr></table>');
};

TOOLS['ideal-weight'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Gender</label><select id="iwGender"><option value="male">Male</option><option value="female">Female</option></select></div>' +
        '<div class="form-group"><label>Height (cm)</label><input type="number" id="iwHeight" placeholder="175"></div></div>' +
        '<button class="btn btn-primary" onclick="iwCalc()">Calculate</button><div id="iwResult"></div>';
    }, init: function(){}
};
window.iwCalc = function() {
    var g=val('iwGender'),h=parseFloat(val('iwHeight'));if(isNaN(h))return;
    var hIn=h/2.54;
    var robinson=g==='male'?52+1.9*(hIn-60):49+1.7*(hIn-60);
    var miller=g==='male'?56.2+1.41*(hIn-60):53.1+1.36*(hIn-60);
    var hamwi=g==='male'?48+2.7*(hIn-60):45.5+2.2*(hIn-60);
    var devine=g==='male'?50+2.3*(hIn-60):45.5+2.3*(hIn-60);
    var bmi=h/100;var bmiLow=18.5*bmi*bmi;var bmiHigh=24.9*bmi*bmi;
    setHtml('iwResult','<div class="result-box"><div class="result-label">Healthy BMI Range</div><div class="result-value">'+formatNumber(bmiLow,1)+' - '+formatNumber(bmiHigh,1)+' kg</div></div>' +
    '<table class="tool-table mt-1"><tr><th>Formula</th><th>Ideal Weight (kg)</th></tr>' +
    '<tr><td>Robinson</td><td>'+formatNumber(robinson,1)+'</td></tr>' +
    '<tr><td>Miller</td><td>'+formatNumber(miller,1)+'</td></tr>' +
    '<tr><td>Hamwi</td><td>'+formatNumber(hamwi,1)+'</td></tr>' +
    '<tr><td>Devine</td><td>'+formatNumber(devine,1)+'</td></tr></table>');
};

TOOLS['body-fat-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Gender</label><select id="bfGender"><option value="male">Male</option><option value="female">Female</option></select></div>' +
        '<div class="form-group"><label>Age</label><input type="number" id="bfAge" placeholder="25"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Weight (kg)</label><input type="number" id="bfWeight" placeholder="70"></div>' +
        '<div class="form-group"><label>Height (cm)</label><input type="number" id="bfHeight" placeholder="175"></div></div>' +
        '<div class="form-group"><label>Waist (cm)</label><input type="number" id="bfWaist" placeholder="80"></div>' +
        '<button class="btn btn-primary" onclick="bfCalc()">Calculate</button><div id="bfResult"></div>';
    }, init: function(){}
};
window.bfCalc = function() {
    var g=val('bfGender'),age=parseFloat(val('bfAge')),w=parseFloat(val('bfWeight')),h=parseFloat(val('bfHeight'));
    if(isNaN(age)||isNaN(w)||isNaN(h))return;
    var bmi=w/Math.pow(h/100,2);
    var bf=g==='male'?1.20*bmi+0.23*age-16.2:1.20*bmi+0.23*age-5.4;
    var cat;
    if(g==='male'){cat=bf<6?'Essential':bf<14?'Athletic':bf<18?'Fitness':bf<25?'Average':'Obese';}
    else{cat=bf<14?'Essential':bf<21?'Athletic':bf<25?'Fitness':bf<32?'Average':'Obese';}
    setHtml('bfResult','<div class="result-box"><div class="result-label">Estimated Body Fat</div><div class="result-value">'+formatNumber(bf,1)+'%</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Category</div><div class="result-value sm"><span class="badge badge-info">'+cat+'</span></div></div>' +
    '<div class="result-box mt-1"><div class="result-label">BMI</div><div class="result-value sm">'+formatNumber(bmi,1)+'</div></div>');
};

TOOLS['water-intake'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Weight (kg)</label><input type="number" id="wiWeight" placeholder="70"></div>' +
        '<div class="form-group"><label>Activity Level</label><select id="wiActivity"><option value="1">Sedentary</option><option value="1.2" selected>Moderate</option><option value="1.4">Active</option><option value="1.6">Very Active</option></select></div></div>' +
        '<button class="btn btn-primary" onclick="wiCalc()">Calculate</button><div id="wiResult"></div>';
    }, init: function(){}
};
window.wiCalc = function() {
    var w=parseFloat(val('wiWeight')),act=parseFloat(val('wiActivity'));if(isNaN(w))return;
    var ml=w*35*act,liters=ml/1000,cups=Math.round(ml/240),glasses=Math.round(ml/250);
    setHtml('wiResult','<div class="result-box"><div class="result-label">Daily Water Intake</div><div class="result-value">'+formatNumber(liters,1)+' liters</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Milliliters</div><div class="result-value sm">'+formatNumber(ml,0)+' ml</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Glasses (250ml)</div><div class="result-value sm">'+glasses+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Cups (240ml)</div><div class="result-value sm">'+cups+'</div></div></div></div>');
};

TOOLS['pregnancy-due-date'] = {
    render: function() {
        return '<div class="form-group"><label>First Day of Last Period</label><input type="date" id="pdDate"></div>' +
        '<button class="btn btn-primary" onclick="pdCalc()">Calculate Due Date</button><div id="pdResult"></div>';
    }, init: function(){}
};
window.pdCalc = function() {
    var d=new Date(val('pdDate'));if(isNaN(d))return;
    var due=new Date(d);due.setDate(due.getDate()+280);
    var now=new Date(),weeks=Math.floor((now-d)/604800000),days=Math.floor(((now-d)%604800000)/86400000);
    var remaining=Math.max(0,Math.floor((due-now)/604800000));
    setHtml('pdResult','<div class="result-box"><div class="result-label">Estimated Due Date</div><div class="result-value">'+due.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Current Week</div><div class="result-value sm">'+weeks+' weeks, '+days+' days</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Weeks Remaining</div><div class="result-value sm">~'+remaining+' weeks</div></div></div></div>');
};

TOOLS['blood-type-compatibility'] = {
    render: function() {
        return '<div class="form-group"><label>Your Blood Type</label><select id="btType" onchange="btCheck()"><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></div><div id="btResult"></div>';
    },
    init: function() { btCheck(); }
};
window.btCheck = function() {
    var compat={'A+':['A+','A-','O+','O-'],'A-':['A-','O-'],'B+':['B+','B-','O+','O-'],'B-':['B-','O-'],'AB+':['A+','A-','B+','B-','AB+','AB-','O+','O-'],'AB-':['A-','B-','AB-','O-'],'O+':['O+','O-'],'O-':['O-']};
    var donateTo={'A+':['A+','AB+'],'A-':['A+','A-','AB+','AB-'],'B+':['B+','AB+'],'B-':['B+','B-','AB+','AB-'],'AB+':['AB+'],'AB-':['AB+','AB-'],'O+':['A+','B+','AB+','O+'],'O-':['All Types']};
    var bt=val('btType');
    setHtml('btResult','<div class="result-box"><div class="result-label">Can Receive From</div><div class="result-value sm">'+compat[bt].map(function(t){return '<span class="badge badge-success">'+t+'</span>';}).join(' ')+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Can Donate To</div><div class="result-value sm">'+donateTo[bt].map(function(t){return '<span class="badge badge-info">'+t+'</span>';}).join(' ')+'</div></div>');
};

TOOLS['heart-rate-zones'] = {
    render: function() {
        return '<div class="form-group"><label>Age</label><input type="number" id="hrAge" placeholder="25"></div>' +
        '<div class="form-group"><label>Resting Heart Rate (optional)</label><input type="number" id="hrResting" placeholder="70"></div>' +
        '<button class="btn btn-primary" onclick="hrCalc()">Calculate Zones</button><div id="hrResult"></div>';
    }, init: function(){}
};
window.hrCalc = function() {
    var age=parseInt(val('hrAge'));if(isNaN(age))return;
    var maxHR=220-age;
    var zones=[{name:'Zone 1 - Recovery',min:50,max:60,color:'#22c55e'},{name:'Zone 2 - Fat Burn',min:60,max:70,color:'#84cc16'},{name:'Zone 3 - Aerobic',min:70,max:80,color:'#f59e0b'},{name:'Zone 4 - Anaerobic',min:80,max:90,color:'#f97316'},{name:'Zone 5 - Maximum',min:90,max:100,color:'#ef4444'}];
    var html='<div class="result-box"><div class="result-label">Maximum Heart Rate</div><div class="result-value">'+maxHR+' bpm</div></div>' +
    '<table class="tool-table mt-1"><tr><th>Zone</th><th>Range</th><th>BPM</th></tr>';
    zones.forEach(function(z){html+='<tr><td><span style="color:'+z.color+'">●</span> '+z.name+'</td><td>'+z.min+'-'+z.max+'%</td><td>'+Math.round(maxHR*z.min/100)+' - '+Math.round(maxHR*z.max/100)+'</td></tr>';});
    setHtml('hrResult',html+'</table>');
};

TOOLS['sleep-calculator'] = {
    render: function() {
        return '<div class="tabs"><button class="tab-btn active" onclick="pcTab(0,this)">Bedtime</button><button class="tab-btn" onclick="pcTab(1,this)">Wake Up</button></div>' +
        '<div class="tab-content active" id="pcTab0"><div class="form-group"><label>Wake Up Time</label><input type="time" id="sleepWake" value="07:00"></div><button class="btn btn-primary" onclick="sleepBed()">Find Bedtimes</button><div id="sleepR1"></div></div>' +
        '<div class="tab-content" id="pcTab1"><div class="form-group"><label>Bedtime</label><input type="time" id="sleepBed2" value="23:00"></div><button class="btn btn-primary" onclick="sleepWakeCalc()">Find Wake Times</button><div id="sleepR2"></div></div>';
    }, init: function(){}
};
window.sleepBed = function() {
    var parts=val('sleepWake').split(':'),h=parseInt(parts[0]),m=parseInt(parts[1]);
    var html='<p class="text-sm text-secondary mt-1">Sleep cycles are ~90 minutes. You should fall asleep at:</p><div class="btn-group mt-1">';
    for(var i=6;i>=3;i--){var d=new Date();d.setHours(h,m,0);d.setMinutes(d.getMinutes()-i*90-15);html+='<div class="result-box" style="flex:1;text-align:center"><div class="result-label">'+i+' cycles ('+i*1.5+'h)</div><div class="result-value sm">'+d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})+'</div></div>';}
    setHtml('sleepR1',html+'</div>');
};
window.sleepWakeCalc = function() {
    var parts=val('sleepBed2').split(':'),h=parseInt(parts[0]),m=parseInt(parts[1]);
    var html='<p class="text-sm text-secondary mt-1">You should wake up at:</p><div class="btn-group mt-1">';
    for(var i=3;i<=6;i++){var d=new Date();d.setHours(h,m,0);d.setMinutes(d.getMinutes()+i*90+15);html+='<div class="result-box" style="flex:1;text-align:center"><div class="result-label">'+i+' cycles ('+i*1.5+'h)</div><div class="result-value sm">'+d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})+'</div></div>';}
    setHtml('sleepR2',html+'</div>');
};

TOOLS['pace-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Distance</label><input type="number" id="paceD" placeholder="5" step="0.01"></div>' +
        '<div class="form-group"><label>Unit</label><select id="paceU"><option value="km">km</option><option value="mi">miles</option></select></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Hours</label><input type="number" id="paceH" value="0" min="0"></div>' +
        '<div class="form-group"><label>Minutes</label><input type="number" id="paceM" placeholder="25" min="0"></div>' +
        '<div class="form-group"><label>Seconds</label><input type="number" id="paceS" value="0" min="0"></div></div>' +
        '<button class="btn btn-primary" onclick="paceCalc()">Calculate Pace</button><div id="paceResult"></div>';
    }, init: function(){}
};
window.paceCalc = function() {
    var d=parseFloat(val('paceD')),totalSec=(parseInt(val('paceH'))||0)*3600+(parseInt(val('paceM'))||0)*60+(parseInt(val('paceS'))||0),unit=val('paceU');
    if(isNaN(d)||d<=0||totalSec<=0)return;
    var paceSec=totalSec/d,paceMin=Math.floor(paceSec/60),paceRemSec=Math.round(paceSec%60);
    var speedKmh=unit==='km'?d/(totalSec/3600):d*1.60934/(totalSec/3600);
    setHtml('paceResult','<div class="result-box"><div class="result-label">Pace</div><div class="result-value">'+paceMin+':'+String(paceRemSec).padStart(2,'0')+' per '+unit+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Speed</div><div class="result-value sm">'+formatNumber(speedKmh,2)+' km/h / '+formatNumber(speedKmh/1.60934,2)+' mph</div></div>');
};

TOOLS['bac-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Gender</label><select id="bacGender"><option value="male">Male</option><option value="female">Female</option></select></div>' +
        '<div class="form-group"><label>Weight (kg)</label><input type="number" id="bacWeight" placeholder="70"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Drinks</label><input type="number" id="bacDrinks" placeholder="3" min="0"></div>' +
        '<div class="form-group"><label>Hours Drinking</label><input type="number" id="bacHours" placeholder="2" step="0.5"></div></div>' +
        '<button class="btn btn-primary" onclick="bacCalc()">Calculate BAC</button><div id="bacResult"></div>' +
        '<p class="text-sm text-secondary mt-2">1 standard drink = 14g pure alcohol (12oz beer, 5oz wine, 1.5oz spirits). For educational purposes only.</p>';
    }, init: function(){}
};
window.bacCalc = function() {
    var g=val('bacGender'),w=parseFloat(val('bacWeight')),drinks=parseFloat(val('bacDrinks')),hours=parseFloat(val('bacHours'));
    if(isNaN(w)||isNaN(drinks))return;
    var r=g==='male'?0.68:0.55;
    var bac=(drinks*14)/(w*1000*r)*100-0.015*(hours||0);
    bac=Math.max(0,bac);
    var status=bac<0.02?'Sober':bac<0.05?'Mild Effects':bac<0.08?'Impaired':bac<0.15?'Intoxicated':'Dangerous';
    var badge=bac<0.05?'badge-success':bac<0.08?'badge-warning':'badge-danger';
    setHtml('bacResult','<div class="result-box"><div class="result-label">Estimated BAC</div><div class="result-value">'+formatNumber(bac,4)+'%</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Status</div><div class="result-value sm"><span class="badge '+badge+'">'+status+'</span></div></div>');
};
