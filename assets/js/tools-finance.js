/* ============================================
   FINANCE TOOLS
   ============================================ */

TOOLS['salary-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Annual Salary</label><input type="number" id="salAnn" placeholder="50000" oninput="salCalc()"></div>' +
        '<div class="form-group"><label>Working Hours/Week</label><input type="number" id="salHrs" value="40" oninput="salCalc()"></div></div>' +
        '<div id="salResult"></div>';
    },
    init: function() { salCalc(); }
};
window.salCalc = function() {
    var ann=parseFloat(val('salAnn'));if(isNaN(ann)){setHtml('salResult','');return;}
    var hrs=parseFloat(val('salHrs'))||40;
    setHtml('salResult','<table class="tool-table"><tr><th>Period</th><th>Amount</th></tr>' +
    '<tr><td>Annual</td><td>$'+formatNumber(ann)+'</td></tr>' +
    '<tr><td>Monthly</td><td>$'+formatNumber(ann/12)+'</td></tr>' +
    '<tr><td>Bi-weekly</td><td>$'+formatNumber(ann/26)+'</td></tr>' +
    '<tr><td>Weekly</td><td>$'+formatNumber(ann/52)+'</td></tr>' +
    '<tr><td>Daily</td><td>$'+formatNumber(ann/260)+'</td></tr>' +
    '<tr><td>Hourly</td><td>$'+formatNumber(ann/(52*hrs))+'</td></tr></table>');
};

TOOLS['tax-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Amount</label><input type="number" id="taxAmt" placeholder="1000"></div>' +
        '<div class="form-group"><label>Tax Rate (%)</label><input type="number" id="taxRate" value="18" step="0.01"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Calculation</label><select id="taxType"><option value="add">Add tax to amount</option><option value="extract">Extract tax from amount</option></select></div></div>' +
        '<button class="btn btn-primary" onclick="taxCalc()">Calculate</button><div id="taxResult"></div>';
    }, init: function(){}
};
window.taxCalc = function() {
    var amt=parseFloat(val('taxAmt')),rate=parseFloat(val('taxRate'));if(isNaN(amt)||isNaN(rate))return;
    var type=val('taxType'),tax,total,net;
    if(type==='add'){tax=amt*rate/100;total=amt+tax;net=amt;}
    else{tax=amt-amt/(1+rate/100);net=amt-tax;total=amt;}
    setHtml('taxResult','<div class="result-box"><div class="result-label">Net Amount</div><div class="result-value">$'+formatNumber(net)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Tax Amount</div><div class="result-value sm">$'+formatNumber(tax)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Total</div><div class="result-value sm">$'+formatNumber(total)+'</div></div></div></div>');
};

TOOLS['invoice-generator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Company Name</label><input type="text" id="invComp" placeholder="Your Company"></div>' +
        '<div class="form-group"><label>Invoice #</label><input type="text" id="invNum" placeholder="INV-001"></div>' +
        '<div class="form-group"><label>Date</label><input type="date" id="invDate"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Client Name</label><input type="text" id="invClient" placeholder="Client Name"></div>' +
        '<div class="form-group"><label>Tax Rate (%)</label><input type="number" id="invTax" value="0" step="0.01"></div></div>' +
        '<h3 class="text-sm fw-bold mt-2">Items</h3><div id="invItems"><div class="form-row inv-row"><div class="form-group" style="flex:3"><input type="text" placeholder="Description" class="inv-desc"></div><div class="form-group" style="flex:1"><input type="number" placeholder="Qty" class="inv-qty" value="1"></div><div class="form-group" style="flex:1"><input type="number" placeholder="Price" class="inv-price"></div></div></div>' +
        '<div class="btn-group mt-1"><button class="btn btn-secondary btn-sm" onclick="invAddRow()">+ Add Item</button><button class="btn btn-primary" onclick="invGen()">Generate Invoice</button></div>' +
        '<div id="invResult" class="mt-2"></div>';
    },
    init: function() { $('invDate').value=new Date().toISOString().split('T')[0]; }
};
window.invAddRow = function() {
    var div=document.createElement('div');div.className='form-row inv-row';
    div.innerHTML='<div class="form-group" style="flex:3"><input type="text" placeholder="Description" class="inv-desc"></div><div class="form-group" style="flex:1"><input type="number" placeholder="Qty" class="inv-qty" value="1"></div><div class="form-group" style="flex:1"><input type="number" placeholder="Price" class="inv-price"></div>';
    $('invItems').appendChild(div);
};
window.invGen = function() {
    var rows=qsa('.inv-row'),items=[],subtotal=0;
    rows.forEach(function(row){
        var desc=row.querySelector('.inv-desc').value,qty=parseFloat(row.querySelector('.inv-qty').value)||0,price=parseFloat(row.querySelector('.inv-price').value)||0;
        if(desc){items.push({desc:desc,qty:qty,price:price,total:qty*price});subtotal+=qty*price;}
    });
    var tax=subtotal*parseFloat(val('invTax'))/100,total=subtotal+tax;
    var html='<div style="border:1px solid var(--border);padding:20px;border-radius:var(--radius)">' +
    '<div style="display:flex;justify-content:space-between"><div><h2>'+escapeHtml(val('invComp')||'Company')+'</h2></div><div style="text-align:right"><h3>INVOICE</h3><p>#'+escapeHtml(val('invNum')||'001')+'</p><p>Date: '+val('invDate')+'</p></div></div>' +
    '<p class="mt-2"><strong>Bill To:</strong> '+escapeHtml(val('invClient')||'Client')+'</p>' +
    '<table class="tool-table mt-2"><tr><th>Description</th><th>Qty</th><th>Price</th><th>Total</th></tr>';
    items.forEach(function(i){html+='<tr><td>'+escapeHtml(i.desc)+'</td><td>'+i.qty+'</td><td>$'+formatNumber(i.price)+'</td><td>$'+formatNumber(i.total)+'</td></tr>';});
    html+='</table><div style="text-align:right;margin-top:15px"><p>Subtotal: $'+formatNumber(subtotal)+'</p>';
    if(tax>0)html+='<p>Tax: $'+formatNumber(tax)+'</p>';
    html+='<p style="font-size:1.2rem"><strong>Total: $'+formatNumber(total)+'</strong></p></div></div>';
    setHtml('invResult',html);
};

TOOLS['gst-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Amount</label><input type="number" id="gstAmt" placeholder="1000"></div>' +
        '<div class="form-group"><label>GST Rate</label><select id="gstRate"><option value="5">5%</option><option value="12">12%</option><option value="18" selected>18%</option><option value="28">28%</option></select></div></div>' +
        '<div class="form-group"><label>Type</label><select id="gstType"><option value="exc">Amount Excluding GST</option><option value="inc">Amount Including GST</option></select></div>' +
        '<button class="btn btn-primary" onclick="gstCalc()">Calculate</button><div id="gstResult"></div>';
    }, init: function(){}
};
window.gstCalc = function() {
    var amt=parseFloat(val('gstAmt')),rate=parseFloat(val('gstRate')),type=val('gstType');if(isNaN(amt))return;
    var gst,net,total;
    if(type==='exc'){gst=amt*rate/100;net=amt;total=amt+gst;}
    else{gst=amt-amt*100/(100+rate);net=amt-gst;total=amt;}
    setHtml('gstResult','<table class="tool-table"><tr><th>Component</th><th>Amount</th></tr>' +
    '<tr><td>Net Amount</td><td>₹'+formatNumber(net)+'</td></tr>' +
    '<tr><td>CGST ('+rate/2+'%)</td><td>₹'+formatNumber(gst/2)+'</td></tr>' +
    '<tr><td>SGST ('+rate/2+'%)</td><td>₹'+formatNumber(gst/2)+'</td></tr>' +
    '<tr><td>Total GST ('+rate+'%)</td><td>₹'+formatNumber(gst)+'</td></tr>' +
    '<tr><td><strong>Total Amount</strong></td><td><strong>₹'+formatNumber(total)+'</strong></td></tr></table>');
};

TOOLS['sip-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Monthly Investment (₹)</label><input type="number" id="sipAmt" placeholder="5000"></div>' +
        '<div class="form-group"><label>Expected Return Rate (%/year)</label><input type="number" id="sipRate" value="12" step="0.1"></div>' +
        '<div class="form-group"><label>Time Period (years)</label><input type="number" id="sipYears" value="10"></div></div>' +
        '<button class="btn btn-primary" onclick="sipCalc()">Calculate</button><div id="sipResult"></div>';
    }, init: function(){}
};
window.sipCalc = function() {
    var p=parseFloat(val('sipAmt')),r=parseFloat(val('sipRate'))/100/12,n=parseInt(val('sipYears'))*12;
    if(isNaN(p)||isNaN(r)||isNaN(n))return;
    var fv=p*((Math.pow(1+r,n)-1)/r)*(1+r);
    var invested=p*n,returns=fv-invested;
    setHtml('sipResult','<div class="result-box"><div class="result-label">Future Value</div><div class="result-value">₹'+formatNumber(fv,0)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Total Invested</div><div class="result-value sm">₹'+formatNumber(invested,0)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Estimated Returns</div><div class="result-value sm">₹'+formatNumber(returns,0)+'</div></div></div></div>');
};

TOOLS['fd-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Principal Amount</label><input type="number" id="fdAmt" placeholder="100000"></div>' +
        '<div class="form-group"><label>Interest Rate (%/year)</label><input type="number" id="fdRate" value="7" step="0.01"></div>' +
        '<div class="form-group"><label>Period (months)</label><input type="number" id="fdMon" value="12"></div></div>' +
        '<div class="form-group"><label>Compounding</label><select id="fdComp"><option value="4">Quarterly</option><option value="2">Half-yearly</option><option value="12">Monthly</option><option value="1">Annually</option></select></div>' +
        '<button class="btn btn-primary" onclick="fdCalc()">Calculate</button><div id="fdResult"></div>';
    }, init: function(){}
};
window.fdCalc = function() {
    var p=parseFloat(val('fdAmt')),r=parseFloat(val('fdRate'))/100,m=parseInt(val('fdMon')),n=parseInt(val('fdComp'));if(isNaN(p))return;
    var t=m/12,amount=p*Math.pow(1+r/n,n*t),interest=amount-p;
    setHtml('fdResult','<div class="result-box"><div class="result-label">Maturity Amount</div><div class="result-value">₹'+formatNumber(amount,0)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Principal</div><div class="result-value sm">₹'+formatNumber(p,0)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Interest Earned</div><div class="result-value sm">₹'+formatNumber(interest,0)+'</div></div></div></div>');
};

TOOLS['loan-eligibility'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Monthly Income</label><input type="number" id="leIncome" placeholder="50000"></div>' +
        '<div class="form-group"><label>Monthly Expenses</label><input type="number" id="leExpense" placeholder="20000"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Interest Rate (%/year)</label><input type="number" id="leRate" value="10" step="0.1"></div>' +
        '<div class="form-group"><label>Loan Tenure (years)</label><input type="number" id="leTenure" value="20"></div></div>' +
        '<button class="btn btn-primary" onclick="leCalc()">Calculate Eligibility</button><div id="leResult"></div>';
    }, init: function(){}
};
window.leCalc = function() {
    var income=parseFloat(val('leIncome')),expense=parseFloat(val('leExpense')),r=parseFloat(val('leRate'))/100/12,n=parseInt(val('leTenure'))*12;
    if(isNaN(income))return;
    var emi=(income-(expense||0))*0.5; // 50% of disposable income
    var eligible=emi*(Math.pow(1+r,n)-1)/(r*Math.pow(1+r,n));
    setHtml('leResult','<div class="result-box"><div class="result-label">Estimated Loan Eligibility</div><div class="result-value">₹'+formatNumber(eligible,0)+'</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">Max Monthly EMI (50% of surplus)</div><div class="result-value sm">₹'+formatNumber(emi,0)+'</div></div>');
};

TOOLS['savings-goal'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Goal Amount</label><input type="number" id="sgGoal" placeholder="1000000"></div>' +
        '<div class="form-group"><label>Current Savings</label><input type="number" id="sgCurrent" value="0"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Monthly Savings</label><input type="number" id="sgMonthly" placeholder="10000"></div>' +
        '<div class="form-group"><label>Annual Return (%)</label><input type="number" id="sgRate" value="8" step="0.1"></div></div>' +
        '<button class="btn btn-primary" onclick="sgCalc()">Calculate</button><div id="sgResult"></div>';
    }, init: function(){}
};
window.sgCalc = function() {
    var goal=parseFloat(val('sgGoal')),current=parseFloat(val('sgCurrent'))||0,monthly=parseFloat(val('sgMonthly')),rate=parseFloat(val('sgRate'))/100/12;
    if(isNaN(goal)||isNaN(monthly))return;
    var months=0,balance=current;
    while(balance<goal&&months<600){balance=balance*(1+rate)+monthly;months++;}
    var years=Math.floor(months/12),remMonths=months%12;
    setHtml('sgResult','<div class="result-box"><div class="result-label">Time to Reach Goal</div><div class="result-value">'+years+' years '+(remMonths>0?remMonths+' months':'')+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Total Invested</div><div class="result-value sm">$'+formatNumber(current+monthly*months,0)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Interest Earned</div><div class="result-value sm">$'+formatNumber(goal-(current+monthly*months),0)+'</div></div></div></div>');
};

TOOLS['expense-splitter'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Total Bill</label><input type="number" id="esTotal" placeholder="1000"></div>' +
        '<div class="form-group"><label>Number of People</label><input type="number" id="esPeople" value="4" min="1"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Tax (%)</label><input type="number" id="esTax" value="0" step="0.01"></div>' +
        '<div class="form-group"><label>Tip (%)</label><input type="number" id="esTip" value="0" step="0.01"></div></div>' +
        '<button class="btn btn-primary" onclick="esCalc()">Split</button><div id="esResult"></div>';
    }, init: function(){}
};
window.esCalc = function() {
    var total=parseFloat(val('esTotal')),people=parseInt(val('esPeople'))||1,tax=parseFloat(val('esTax'))||0,tip=parseFloat(val('esTip'))||0;
    if(isNaN(total))return;
    var taxAmt=total*tax/100,tipAmt=total*tip/100,grandTotal=total+taxAmt+tipAmt,perPerson=grandTotal/people;
    setHtml('esResult','<div class="result-box"><div class="result-label">Per Person</div><div class="result-value">$'+formatNumber(perPerson)+'</div></div>' +
    '<table class="tool-table mt-1"><tr><td>Subtotal</td><td>$'+formatNumber(total)+'</td></tr>' +
    '<tr><td>Tax</td><td>$'+formatNumber(taxAmt)+'</td></tr>' +
    '<tr><td>Tip</td><td>$'+formatNumber(tipAmt)+'</td></tr>' +
    '<tr><td><strong>Grand Total</strong></td><td><strong>$'+formatNumber(grandTotal)+'</strong></td></tr></table>');
};

TOOLS['roi-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Initial Investment</label><input type="number" id="roiInitial" placeholder="10000"></div>' +
        '<div class="form-group"><label>Final Value</label><input type="number" id="roiFinal" placeholder="15000"></div></div>' +
        '<div class="form-group"><label>Time Period (years)</label><input type="number" id="roiYears" value="1" step="0.1"></div>' +
        '<button class="btn btn-primary" onclick="roiCalc()">Calculate ROI</button><div id="roiResult"></div>';
    }, init: function(){}
};
window.roiCalc = function() {
    var initial=parseFloat(val('roiInitial')),final2=parseFloat(val('roiFinal')),years=parseFloat(val('roiYears'))||1;if(isNaN(initial)||isNaN(final2))return;
    var roi=(final2-initial)/initial*100,annualized=(Math.pow(final2/initial,1/years)-1)*100;
    setHtml('roiResult','<div class="result-box"><div class="result-label">Total ROI</div><div class="result-value">'+formatNumber(roi,2)+'%</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Profit/Loss</div><div class="result-value sm">$'+formatNumber(final2-initial)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Annualized ROI</div><div class="result-value sm">'+formatNumber(annualized,2)+'%</div></div></div></div>');
};

TOOLS['mortgage-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Home Price</label><input type="number" id="mortPrice" placeholder="300000"></div>' +
        '<div class="form-group"><label>Down Payment (%)</label><input type="number" id="mortDown" value="20"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Interest Rate (%/year)</label><input type="number" id="mortRate" value="7" step="0.01"></div>' +
        '<div class="form-group"><label>Loan Term (years)</label><input type="number" id="mortTerm" value="30"></div></div>' +
        '<button class="btn btn-primary" onclick="mortCalc()">Calculate</button><div id="mortResult"></div>';
    }, init: function(){}
};
window.mortCalc = function() {
    var price=parseFloat(val('mortPrice')),down=parseFloat(val('mortDown'))/100,r=parseFloat(val('mortRate'))/100/12,n=parseInt(val('mortTerm'))*12;
    if(isNaN(price))return;
    var loan=price*(1-down),payment=loan*(r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1),totalPaid=payment*n,totalInterest=totalPaid-loan;
    setHtml('mortResult','<div class="result-box"><div class="result-label">Monthly Payment</div><div class="result-value">$'+formatNumber(payment)+'</div></div>' +
    '<table class="tool-table mt-1"><tr><td>Loan Amount</td><td>$'+formatNumber(loan,0)+'</td></tr>' +
    '<tr><td>Down Payment</td><td>$'+formatNumber(price*down,0)+'</td></tr>' +
    '<tr><td>Total Interest</td><td>$'+formatNumber(totalInterest,0)+'</td></tr>' +
    '<tr><td>Total Amount Paid</td><td>$'+formatNumber(totalPaid,0)+'</td></tr></table>');
};

TOOLS['inflation-calculator'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Current Amount</label><input type="number" id="infAmt" placeholder="100000"></div>' +
        '<div class="form-group"><label>Annual Inflation Rate (%)</label><input type="number" id="infRate" value="6" step="0.1"></div>' +
        '<div class="form-group"><label>Years</label><input type="number" id="infYears" value="10"></div></div>' +
        '<button class="btn btn-primary" onclick="infCalc()">Calculate</button><div id="infResult"></div>';
    }, init: function(){}
};
window.infCalc = function() {
    var amt=parseFloat(val('infAmt')),rate=parseFloat(val('infRate'))/100,years=parseInt(val('infYears'));if(isNaN(amt))return;
    var future=amt/Math.pow(1+rate,years),needed=amt*Math.pow(1+rate,years);
    setHtml('infResult','<div class="result-box"><div class="result-label">Your $'+formatNumber(amt,0)+' today will be worth</div><div class="result-value">$'+formatNumber(future,0)+' in '+years+' years</div></div>' +
    '<div class="result-box mt-1"><div class="result-label">To maintain today\'s purchasing power, you\'ll need</div><div class="result-value sm">$'+formatNumber(needed,0)+' in '+years+' years</div></div>');
};

TOOLS['net-worth-calculator'] = {
    render: function() {
        return '<h3 class="text-sm fw-bold">Assets</h3>' +
        '<div class="form-row"><div class="form-group"><label>Cash & Savings</label><input type="number" id="nwCash" value="0"></div>' +
        '<div class="form-group"><label>Investments</label><input type="number" id="nwInv" value="0"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Property</label><input type="number" id="nwProp" value="0"></div>' +
        '<div class="form-group"><label>Other Assets</label><input type="number" id="nwOther" value="0"></div></div>' +
        '<h3 class="text-sm fw-bold mt-2">Liabilities</h3>' +
        '<div class="form-row"><div class="form-group"><label>Mortgage</label><input type="number" id="nwMort" value="0"></div>' +
        '<div class="form-group"><label>Loans</label><input type="number" id="nwLoan" value="0"></div></div>' +
        '<div class="form-row"><div class="form-group"><label>Credit Card Debt</label><input type="number" id="nwCC" value="0"></div>' +
        '<div class="form-group"><label>Other Debts</label><input type="number" id="nwOtherD" value="0"></div></div>' +
        '<button class="btn btn-primary" onclick="nwCalc()">Calculate Net Worth</button><div id="nwResult"></div>';
    }, init: function(){}
};
window.nwCalc = function() {
    var assets=(parseFloat(val('nwCash'))||0)+(parseFloat(val('nwInv'))||0)+(parseFloat(val('nwProp'))||0)+(parseFloat(val('nwOther'))||0);
    var liab=(parseFloat(val('nwMort'))||0)+(parseFloat(val('nwLoan'))||0)+(parseFloat(val('nwCC'))||0)+(parseFloat(val('nwOtherD'))||0);
    var nw=assets-liab;
    setHtml('nwResult','<div class="result-box"><div class="result-label">Net Worth</div><div class="result-value" style="color:'+(nw>=0?'var(--success)':'var(--danger)')+'">$'+formatNumber(nw,0)+'</div></div>' +
    '<div class="form-row mt-1"><div class="form-group"><div class="result-box"><div class="result-label">Total Assets</div><div class="result-value sm">$'+formatNumber(assets,0)+'</div></div></div>' +
    '<div class="form-group"><div class="result-box"><div class="result-label">Total Liabilities</div><div class="result-value sm">$'+formatNumber(liab,0)+'</div></div></div></div>');
};

TOOLS['currency-denomination'] = {
    render: function() {
        return '<div class="form-row"><div class="form-group"><label>Amount</label><input type="number" id="denomAmt" placeholder="1234"></div>' +
        '<div class="form-group"><label>Currency</label><select id="denomCur"><option value="inr">INR (₹)</option><option value="usd">USD ($)</option></select></div></div>' +
        '<button class="btn btn-primary" onclick="denomCalc()">Calculate</button><div id="denomResult"></div>';
    }, init: function(){}
};
window.denomCalc = function() {
    var amt=parseFloat(val('denomAmt')),cur=val('denomCur');if(isNaN(amt)||amt<0)return;
    var denoms=cur==='inr'?[2000,500,200,100,50,20,10,5,2,1]:[100,50,20,10,5,2,1,0.25,0.10,0.05,0.01];
    var sym=cur==='inr'?'₹':'$',remaining=amt,html='<table class="tool-table"><tr><th>Denomination</th><th>Count</th><th>Value</th></tr>';
    denoms.forEach(function(d){var count=Math.floor(remaining/d);if(count>0){html+='<tr><td>'+sym+d+'</td><td>'+count+'</td><td>'+sym+formatNumber(count*d)+'</td></tr>';remaining-=count*d;remaining=Math.round(remaining*100)/100;}});
    setHtml('denomResult',html+'</table>');
};
