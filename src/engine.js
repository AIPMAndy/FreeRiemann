/* FreeRiemann v0.1.0 | MIT */
(function(root){
  'use strict';
  const num=(x,n,min=0,max=Infinity)=>{if(typeof x!=='number'||!Number.isFinite(x)||x<min||x>max)throw Error(n+' 必须为 '+min+'–'+max+' 范围内的有限数字');return x};
  const str=(x,n)=>{if(typeof x!=='string'||!x.trim())throw Error(n+' 不能为空');return x.trim()};
  const median=a=>{if(!a.length)throw Error('空样本');const s=[...a].sort((a,b)=>a-b),m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2};
  const validDate=(x,n)=>{str(x,n);if(!/^\d{4}-\d{2}-\d{2}$/.test(x)||!Number.isFinite(Date.parse(x))||new Date(x).toISOString().slice(0,10)!==x)throw Error(n+' 需要有效 YYYY-MM-DD');return x};
  function normalize(o,i=0){
    if(!o||typeof o!=='object')throw Error('记录格式错误');
    const id=str(o.id,'ID'),name=str(o.name,'名称'),cohort=str(o.cohort,'同类组'),date=validDate(o.date,'日期'),horizon=num(o.horizon,'观察小时',1,8760),views=num(o.views,'浏览量',0,1e15);
    if(!Number.isInteger(views))throw Error('浏览量必须为整数');
    return {id,name,cohort,date,horizon,views};
  }
  function anomaly(candidate,history){
    const c=normalize(candidate), records=history.map(normalize),seen=new Set();
    for(const h of records){if(seen.has(h.id)||h.id===c.id)throw Error('历史记录 ID 重复或包含目标本身');seen.add(h.id)}
    const peers=records.filter(h=>h.cohort===c.cohort&&h.horizon===c.horizon&&h.date<c.date);
    const n=peers.length;
    if(n<8)return {n,status:'insufficient',reason:'同组、同观察窗口的前序记录少于 8 条；不评分'};
    const a=peers.map(h=>Math.log1p(h.views)),m=median(a),mad=median(a.map(x=>Math.abs(x-m))),scale=Math.max(1.4826*mad,0.25),baseline=Math.expm1(m),z=(Math.log1p(c.views)-m)/scale;
    return {n,status:'ok',baseline,z,ratio:(c.views+1)/(baseline+1),mad,scale,floorUsed:1.4826*mad<0.25,flag:z>=3?'positive':z<=-3?'negative':'normal'};
  }
  function economics(o){
    const p=num(o.p,'成功概率',0,1),sales=num(o.sales,'成功时新增订单数',0,1e9),price=num(o.price,'单笔实收',0,1e9),variable=num(o.variable,'单笔履约成本',0,1e9),cash=num(o.cash,'测试现金成本',0,1e9),hours=num(o.hours,'测试工时',0.01,1e6),wage=num(o.wage,'每小时机会成本',0,1e9);
    if(!Number.isInteger(sales))throw Error('订单数必须为整数');
    const contribution=sales*(price-variable),fixed=cash+hours*wage;
    const calc=q=>q*contribution-fixed,expected=calc(p),lo=Math.max(0,p-0.2),hi=Math.min(1,p+0.2);
    return {contribution,fixed,expected,perHour:expected/hours,low:Math.min(calc(lo),calc(hi)),high:Math.max(calc(lo),calc(hi)),breakEven:contribution>0?fixed/contribution:null,maxLoss:Math.min(calc(0),calc(1)),assumption:'失败时无新增订单；成功概率为主观输入，不由流量异常分数推导'};
  }
  function rank(items){return items.map(x=>({...x,result:economics(x)})).sort((a,b)=>b.result.perHour-a.result.perHour||b.result.expected-a.result.expected)}
  const api={median,anomaly,economics,rank};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FreeRiemann=api;
})(globalThis);
