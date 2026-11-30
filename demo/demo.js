/* IONE NAIL 在线演示模式 / Live demo mode
 * 打开 /?demo 进入：不连接任何服务器，全部虚构数据只保存在访问者自己的浏览器里（localStorage）。
 * Open /?demo — no server is contacted; fictional data lives only in the visitor's browser.
 */
(function(){
  var KEY='ione_demo_rows_v1',FKEY='ione_demo_files_v1',SKEY='ione_demo_session';
  var ADMIN='demo@ionenail.xyz';
  var SEED=[{"col":"users","id":"demo@ionenail.xyz","data":{"id":"demo@ionenail.xyz","name":"Lily 店长","role":"admin","perms":[],"active":true}},{"col":"users","id":"amy@ionenail.xyz","data":{"id":"amy@ionenail.xyz","name":"Amy","role":"tech","perms":["consume","works"],"active":true}},{"col":"users","id":"coco@ionenail.xyz","data":{"id":"coco@ionenail.xyz","name":"Coco","role":"reception","perms":["consume","recharge","member"],"active":true}},{"col":"config","id":"settings","data":{"items":[{"name":"美甲","price":"288"},{"name":"美睫","price":"268"},{"name":"美足","price":"258"},{"name":"手部护理","price":"128"},{"name":"脚部护理","price":"158"},{"name":"卸甲","price":"50"},{"name":"修补","price":"30"}],"staff":["Amy","Coco","Mia"],"tagPrices":{"猫眼":50,"法式":60,"手绘":80,"贴钻":40,"延长":100,"晕染":30},"lowBalance":300,"sleepDays":45,"shopName":"IONE NAIL"}},{"col":"members","id":"m1","data":{"id":"m1","name":"林小雨","phone":"13800001234","note":"剩一次手部护理","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m2","data":{"id":"m2","name":"陈思琪","phone":"13900002345","note":"","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m3","data":{"id":"m3","name":"王可欣","phone":"13700003456","note":"喜欢深色系，指甲偏短","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m4","data":{"id":"m4","name":"赵一诺","phone":"13600004567","note":"","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m5","data":{"id":"m5","name":"Amy Chen","phone":"13500005678","note":"对酒精过敏","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m6","data":{"id":"m6","name":"周晓彤","phone":"13800006789","note":"","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m7","data":{"id":"m7","name":"许安然","phone":"13900007890","note":"","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"members","id":"m8","data":{"id":"m8","name":"苏念","phone":"13700008901","note":"","opening":0,"createdAt":1777000000000,"updatedAt":1794000000000}},{"col":"txns","id":"t001","data":{"id":"t001","memberId":"m1","type":"recharge","date":"2026-06-02","amount":5000,"discount":0.85,"payMethod":"微信收款","note":"","createdAt":1}},{"col":"txns","id":"t002","data":{"id":"t002","memberId":"m1","type":"consume","date":"2026-09-05","item":"美足","orig":258,"origText":"","styleTags":[],"paid":219.3,"staff":"Amy","note":"","createdAt":2}},{"col":"txns","id":"t003","data":{"id":"t003","memberId":"m1","type":"consume","date":"2026-09-14","item":"美甲","orig":408,"origText":"288+80手绘+40贴钻","styleTags":["手绘","贴钻","节日"],"paid":346.8,"staff":"Amy","note":"","createdAt":3}},{"col":"txns","id":"t004","data":{"id":"t004","memberId":"m1","type":"consume","date":"2026-10-11","item":"美足","orig":258,"origText":"","styleTags":[],"paid":219.3,"staff":"Amy","note":"","createdAt":4}},{"col":"txns","id":"t005","data":{"id":"t005","memberId":"m1","type":"recharge","date":"2026-10-20","amount":5000,"discount":0.8,"payMethod":"微信收款","note":"","createdAt":5}},{"col":"txns","id":"t006","data":{"id":"t006","memberId":"m1","type":"consume","date":"2026-11-18","item":"美甲","orig":338,"origText":"288+50猫眼","styleTags":["猫眼","秋冬"],"paid":270.4,"staff":"Coco","note":"","createdAt":6}},{"col":"txns","id":"t007","data":{"id":"t007","memberId":"m1","type":"consume","date":"2026-11-25","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":214.4,"staff":"Amy","note":"","createdAt":7}},{"col":"txns","id":"t008","data":{"id":"t008","memberId":"m2","type":"recharge","date":"2026-07-15","amount":3000,"discount":0.9,"payMethod":"支付宝收款","note":"","createdAt":8}},{"col":"txns","id":"t009","data":{"id":"t009","memberId":"m2","type":"consume","date":"2026-09-05","item":"美足","orig":258,"origText":"","styleTags":[],"paid":232.2,"staff":"Amy","note":"","createdAt":9}},{"col":"txns","id":"t010","data":{"id":"t010","memberId":"m2","type":"consume","date":"2026-09-22","item":"美甲","orig":288,"origText":"","styleTags":["纯色","短甲"],"paid":259.2,"staff":"Mia","note":"","createdAt":10}},{"col":"txns","id":"t011","data":{"id":"t011","memberId":"m2","type":"consume","date":"2026-11-27","item":"美足","orig":258,"origText":"","styleTags":[],"paid":232.2,"staff":"Amy","note":"","createdAt":11}},{"col":"txns","id":"t012","data":{"id":"t012","memberId":"m2","type":"consume","date":"2026-11-29","item":"美足","orig":258,"origText":"","styleTags":[],"paid":232.2,"staff":"Mia","note":"","createdAt":12}},{"col":"txns","id":"t013","data":{"id":"t013","memberId":"m3","type":"recharge","date":"2026-05-20","amount":10000,"discount":0.8,"payMethod":"微信收款","note":"","createdAt":13}},{"col":"txns","id":"t014","data":{"id":"t014","memberId":"m3","type":"consume","date":"2026-09-05","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":214.4,"staff":"Amy","note":"","createdAt":14}},{"col":"txns","id":"t015","data":{"id":"t015","memberId":"m3","type":"consume","date":"2026-09-14","item":"美足","orig":258,"origText":"","styleTags":[],"paid":206.4,"staff":"Amy","note":"","createdAt":15}},{"col":"txns","id":"t016","data":{"id":"t016","memberId":"m3","type":"consume","date":"2026-09-22","item":"美足","orig":258,"origText":"","styleTags":[],"paid":206.4,"staff":"Coco","note":"","createdAt":16}},{"col":"txns","id":"t017","data":{"id":"t017","memberId":"m3","type":"consume","date":"2026-10-11","item":"美足","orig":258,"origText":"","styleTags":[],"paid":206.4,"staff":"Mia","note":"","createdAt":17}},{"col":"txns","id":"t018","data":{"id":"t018","memberId":"m3","type":"consume","date":"2026-11-03","item":"美甲","orig":338,"origText":"288+50猫眼","styleTags":["猫眼","秋冬"],"paid":270.4,"staff":"Mia","note":"","createdAt":18}},{"col":"txns","id":"t019","data":{"id":"t019","memberId":"m3","type":"consume","date":"2026-11-09","item":"美足","orig":258,"origText":"","styleTags":[],"paid":206.4,"staff":"Mia","note":"","createdAt":19}},{"col":"txns","id":"t020","data":{"id":"t020","memberId":"m4","type":"recharge","date":"2026-09-01","amount":2000,"discount":0.9,"payMethod":"现金","note":"","createdAt":20}},{"col":"txns","id":"t021","data":{"id":"t021","memberId":"m4","type":"consume","date":"2026-10-02","item":"美甲","orig":408,"origText":"288+80手绘+40贴钻","styleTags":["手绘","贴钻","节日"],"paid":367.2,"staff":"Amy","note":"","createdAt":21}},{"col":"txns","id":"t022","data":{"id":"t022","memberId":"m4","type":"consume","date":"2026-11-09","item":"美足","orig":258,"origText":"","styleTags":[],"paid":232.2,"staff":"Amy","note":"","createdAt":22}},{"col":"txns","id":"t023","data":{"id":"t023","memberId":"m4","type":"consume","date":"2026-11-22","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":241.2,"staff":"Mia","note":"","createdAt":23}},{"col":"txns","id":"t024","data":{"id":"t024","memberId":"m4","type":"consume","date":"2026-11-30","item":"美足","orig":258,"origText":"","styleTags":[],"paid":232.2,"staff":"Coco","note":"","createdAt":24}},{"col":"txns","id":"t025","data":{"id":"t025","memberId":"m5","type":"recharge","date":"2026-08-08","amount":5000,"discount":0.85,"payMethod":"支付宝收款","note":"","createdAt":25}},{"col":"txns","id":"t026","data":{"id":"t026","memberId":"m5","type":"consume","date":"2026-10-02","item":"美甲","orig":288,"origText":"","styleTags":["纯色","短甲"],"paid":244.8,"staff":"Amy","note":"","createdAt":26}},{"col":"txns","id":"t027","data":{"id":"t027","memberId":"m5","type":"consume","date":"2026-10-11","item":"美甲","orig":408,"origText":"288+80手绘+40贴钻","styleTags":["手绘","贴钻","节日"],"paid":346.8,"staff":"Coco","note":"","createdAt":27}},{"col":"txns","id":"t028","data":{"id":"t028","memberId":"m5","type":"consume","date":"2026-10-19","item":"美足","orig":258,"origText":"","styleTags":[],"paid":219.3,"staff":"Coco","note":"","createdAt":28}},{"col":"txns","id":"t029","data":{"id":"t029","memberId":"m5","type":"consume","date":"2026-11-28","item":"美甲","orig":288,"origText":"","styleTags":["纯色","短甲"],"paid":244.8,"staff":"Coco","note":"","createdAt":29}},{"col":"txns","id":"t030","data":{"id":"t030","memberId":"m5","type":"consume","date":"2026-11-30","item":"美甲","orig":408,"origText":"288+80手绘+40贴钻","styleTags":["手绘","贴钻","节日"],"paid":346.8,"staff":"Amy","note":"","createdAt":30}},{"col":"txns","id":"t032","data":{"id":"t032","memberId":"m6","type":"recharge","date":"2026-10-03","amount":1000,"discount":1.0,"payMethod":"现金","note":"","createdAt":32}},{"col":"txns","id":"t033","data":{"id":"t033","memberId":"m6","type":"consume","date":"2026-11-27","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":268.0,"staff":"Coco","note":"","createdAt":33}},{"col":"txns","id":"t034","data":{"id":"t034","memberId":"m6","type":"consume","date":"2026-11-30","item":"美甲","orig":288,"origText":"","styleTags":["纯色","短甲"],"paid":288.0,"staff":"Amy","note":"","createdAt":34}},{"col":"txns","id":"t035","data":{"id":"t035","memberId":"m7","type":"recharge","date":"2026-11-02","amount":3000,"discount":0.9,"payMethod":"微信收款","note":"","createdAt":35}},{"col":"txns","id":"t036","data":{"id":"t036","memberId":"m7","type":"consume","date":"2026-11-03","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":241.2,"staff":"Amy","note":"","createdAt":36}},{"col":"txns","id":"t037","data":{"id":"t037","memberId":"m7","type":"consume","date":"2026-11-14","item":"美甲","orig":288,"origText":"","styleTags":["纯色","红色系"],"paid":259.2,"staff":"Coco","note":"","createdAt":37}},{"col":"txns","id":"t038","data":{"id":"t038","memberId":"m7","type":"consume","date":"2026-11-18","item":"手部护理","orig":128,"origText":"","styleTags":[],"paid":115.2,"staff":"Mia","note":"","createdAt":38}},{"col":"txns","id":"t039","data":{"id":"t039","memberId":"m7","type":"consume","date":"2026-11-22","item":"美甲","orig":338,"origText":"288+50猫眼","styleTags":["猫眼","秋冬"],"paid":304.2,"staff":"Mia","note":"","createdAt":39}},{"col":"txns","id":"t040","data":{"id":"t040","memberId":"m7","type":"consume","date":"2026-11-28","item":"手部护理","orig":128,"origText":"","styleTags":[],"paid":115.2,"staff":"Coco","note":"","createdAt":40}},{"col":"txns","id":"t041","data":{"id":"t041","memberId":"m8","type":"recharge","date":"2026-04-11","amount":2000,"discount":0.9,"payMethod":"微信收款","note":"","createdAt":41}},{"col":"txns","id":"t042","data":{"id":"t042","memberId":"m8","type":"consume","date":"2026-09-05","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":241.2,"staff":"Coco","note":"","createdAt":42}},{"col":"txns","id":"t043","data":{"id":"t043","memberId":"m8","type":"consume","date":"2026-10-19","item":"美甲","orig":408,"origText":"288+80手绘+40贴钻","styleTags":["手绘","贴钻","节日"],"paid":367.2,"staff":"Amy","note":"","createdAt":43}},{"col":"txns","id":"t044","data":{"id":"t044","memberId":"m8","type":"consume","date":"2026-11-14","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":241.2,"staff":"Amy","note":"","createdAt":44}},{"col":"txns","id":"t045","data":{"id":"t045","memberId":"m8","type":"consume","date":"2026-11-18","item":"美甲","orig":288,"origText":"","styleTags":["纯色","红色系"],"paid":259.2,"staff":"Amy","note":"","createdAt":45}},{"col":"txns","id":"t046","data":{"id":"t046","memberId":"m8","type":"consume","date":"2026-11-25","item":"手部护理","orig":128,"origText":"","styleTags":[],"paid":115.2,"staff":"Amy","note":"","createdAt":46}},{"col":"txns","id":"t047","data":{"id":"t047","memberId":"m8","type":"consume","date":"2026-11-28","item":"美睫","orig":268,"origText":"","styleTags":[],"paid":241.2,"staff":"Coco","note":"","createdAt":47}},{"col":"works","id":"w1","data":{"id":"w1","memberId":"m1","date":"2026-11-18","path":"demo/w1.jpg","thumb":"demo/w1_t.jpg","tags":["纯色","红色系","秋冬"],"note":"","items":["美甲"],"staff":"Coco","createdAt":1794000000000}},{"col":"works","id":"w2","data":{"id":"w2","memberId":"m1","date":"2026-09-05","path":"demo/w2.jpg","thumb":"demo/w2_t.jpg","tags":["渐变","粉色系","春夏"],"note":"","items":["美足"],"staff":"Amy","createdAt":1794000000001}},{"col":"works","id":"w3","data":{"id":"w3","memberId":"m3","date":"2026-11-03","path":"demo/w3.jpg","thumb":"demo/w3_t.jpg","tags":["猫眼","秋冬"],"note":"","items":["美甲"],"staff":"Mia","createdAt":1794000000002}},{"col":"works","id":"w4","data":{"id":"w4","memberId":"m1","date":"2026-09-14","path":"demo/w4.jpg","thumb":"demo/w4_t.jpg","tags":["法式","裸色系","新娘"],"note":"","items":["美甲"],"staff":"Amy","createdAt":1794000000003}},{"col":"works","id":"w5","data":{"id":"w5","memberId":"m4","date":"2026-10-02","path":"demo/w5.jpg","thumb":"demo/w5_t.jpg","tags":["猫眼","红色系","节日"],"note":"","items":["美甲"],"staff":"Amy","createdAt":1794000000004}},{"col":"works","id":"w6","data":{"id":"w6","memberId":"m1","date":"2026-10-11","path":"demo/w6.jpg","thumb":"demo/w6_t.jpg","tags":["渐变","晕染","春夏"],"note":"","items":["美足"],"staff":"Amy","createdAt":1794000000005}},{"col":"works","id":"w7","data":{"id":"w7","memberId":"m5","date":"2026-10-11","path":"demo/w7.jpg","thumb":"demo/w7_t.jpg","tags":["手绘","贴钻","节日"],"note":"","items":["美甲"],"staff":"Coco","createdAt":1794000000006}},{"col":"works","id":"w8","data":{"id":"w8","memberId":"m2","date":"2026-09-22","path":"demo/w8.jpg","thumb":"demo/w8_t.jpg","tags":["纯色","裸色系","短甲"],"note":"","items":["美甲"],"staff":"Mia","createdAt":1794000000007}}];
  // 把演示数据的日期整体平移到「今天」，让报表里永远有本月数据 / shift dates so the latest record is today
  function shift(rows){
    var max='';rows.forEach(function(r){if(r.data&&r.data.date&&r.data.date>max)max=r.data.date});
    if(!max)return rows;
    var t=new Date();t.setHours(12,0,0,0);var d0=new Date(max+'T12:00:00');var off=Math.round((t-d0)/864e5);
    var ms=off*864e5;
    rows.forEach(function(r){var d=r.data;if(!d)return;
      if(d.date){var x=new Date(d.date+'T12:00:00');x.setTime(x.getTime()+ms);d.date=x.toISOString().slice(0,10)}
      ['createdAt','updatedAt'].forEach(function(k){if(typeof d[k]==='number'&&d[k]>1e12)d[k]+=ms});
    });
    return rows;
  }
  function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v)return v}catch(e){}return shift(JSON.parse(JSON.stringify(SEED)))}
  var rows=load();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(rows))}catch(e){}}
  save();
  var files={};try{files=JSON.parse(localStorage.getItem(FKEY)||'{}')}catch(e){}
  function saveFiles(){try{localStorage.setItem(FKEY,JSON.stringify(files))}catch(e){}}
  var session={user:{email:ADMIN}};
  try{if(localStorage.getItem(SKEY)==='out')session=null}catch(e){}

  // 演示作品图：用 canvas 现画（手 + 指甲款式）/ demo nail photos drawn on canvas
  var DESIGNS={w1:[['#b0344a'],'solid','#f7eeec'],w2:[['#e8aab4','#fae8e2'],'ombre','#f4f0ec'],w3:[['#46305a'],'cateye','#eeecf2'],w4:[['#eed6c8'],'french','#f6f2ec'],
    w5:[['#96283c'],'cateye','#f2ecea'],w6:[['#d6c4e6','#faecf0'],'ombre','#f2f0f6'],w7:[['#2e2e34'],'dots','#f0eeec'],w8:[['#e2b4a0'],'solid','#f6f0ea']};
  var cache={};
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function draw(id,size){
    var k=id+size;if(cache[k])return cache[k];
    var d=DESIGNS[id]||DESIGNS.w1,cols=d[0],st=d[1];
    var cv=document.createElement('canvas');cv.width=cv.height=size;var c=cv.getContext('2d');var s=size/640;c.scale(s,s);
    c.fillStyle=d[2];c.fillRect(0,0,640,640);
    c.fillStyle='#eccebc';rr(c,150,340,320,360,110);c.fill();
    var F=[[170,150,52,420],[238,95,56,400],[308,75,58,400],[378,100,54,400],[446,270,50,460]];
    F.forEach(function(f){rr(c,f[0],f[1],f[2],f[3]-f[1],f[2]/2);c.fill()});
    c.strokeStyle='rgba(180,140,120,.35)';c.lineWidth=3;
    F.slice(0,4).forEach(function(f){c.beginPath();c.moveTo(f[0]+f[2]+6,f[1]+60);c.lineTo(f[0]+f[2]+6,350);c.stroke()});
    F.forEach(function(f,i){
      var nw=f[2]-14,nh=nw*1.35,nx=f[0]+7,ny=f[1]+9,col=cols[i%cols.length];
      c.save();rr(c,nx,ny,nw,nh,nw/2);c.clip();
      if(st==='ombre'){var g=c.createLinearGradient(0,ny,0,ny+nh);g.addColorStop(0,col);g.addColorStop(1,cols[(i+1)%cols.length]);c.fillStyle=g}else c.fillStyle=col;
      c.fillRect(nx,ny,nw,nh);
      if(st==='french'){c.fillStyle='#faf8f4';c.fillRect(nx,ny,nw,nh*.3)}
      if(st==='cateye'){c.fillStyle='rgba(255,255,255,.45)';c.beginPath();c.moveTo(nx+nw*.2,ny);c.lineTo(nx+nw*.55,ny);c.lineTo(nx+nw*.8,ny+nh);c.lineTo(nx+nw*.45,ny+nh);c.fill()}
      if(st==='dots'){c.fillStyle='#ffe8a0';for(var j=0;j<3;j++){c.beginPath();c.arc(nx+nw/2,ny+nh*(.25+.25*j),5,0,7);c.fill()}}
      c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(nx+nw*.33,ny+nh*.3,nw*.12,nh*.18,0,0,7);c.fill();
      c.restore();
    });
    return cache[k]=cv.toDataURL('image/jpeg',.85);
  }
  function urlFor(p){
    if(files[p])return files[p];
    var m=/^demo\/(w\d+)(_t)?\.jpg$/.exec(p||'');
    return m?draw(m[1],m[2]?320:640):'';
  }

  function query(){
    var f=[],op='select',payload=null,range=null;
    var b={
      select:function(){op=op==='upsert'?op:'select';return b},range:function(a,z){range=[a,z];return b},order:function(){return b},limit:function(){return b},
      upsert:function(o){op='upsert';payload=o;return b},insert:function(o){op='upsert';payload=o;return b},
      update:function(o){op='update';payload=o;return b},delete:function(){op='delete';return b},
      eq:function(k,v){f.push(function(r){return r[k]===v});return b},
      in:function(k,v){f.push(function(r){return v.indexOf(r[k])>=0});return b},
      filter:function(k,o,v){var key=k.split('->>')[1];f.push(function(r){return String(r.data&&r.data[key])===String(v)});return b},
      then:function(res,rej){
        try{
          if(!session)return res({data:null,error:{message:'JWT expired'}});
          var hit=function(r){return f.every(function(x){return x(r)})};
          if(op==='select'){var a=range?range[0]:0,z=range?range[1]:1e9;return res({data:rows.filter(hit).slice(a,z+1),error:null})}
          if(op==='upsert'){[].concat(payload).forEach(function(p){var i=rows.findIndex(function(r){return r.col===p.col&&r.id===p.id});if(i>=0)rows[i]=p;else rows.push(p)});save();return res({data:null,error:null})}
          if(op==='update'){rows.filter(hit).forEach(function(r){Object.assign(r,payload)});save();return res({data:null,error:null})}
          if(op==='delete'){for(var i=rows.length-1;i>=0;i--)if(hit(rows[i]))rows.splice(i,1);save();return res({data:null,error:null})}
        }catch(e){return rej?rej(e):res({error:{message:String(e)}})}
      }};
    return b;
  }
  function readAsDataURL(blob){return new Promise(function(r){var fr=new FileReader();fr.onload=function(){r(fr.result)};fr.readAsDataURL(blob)})}
  var client={
    auth:{
      getSession:async function(){return{data:{session:session}}},
      getUser:async function(){return{data:{user:session&&session.user}}},
      signInWithPassword:async function(){session={user:{email:ADMIN}};try{localStorage.removeItem(SKEY)}catch(e){}return{data:{session:session},error:null}},
      signUp:async function(){return client.auth.signInWithPassword()},
      signOut:async function(){session=null;try{localStorage.setItem(SKEY,'out')}catch(e){}return{error:null}},
      onAuthStateChange:function(){return{data:{subscription:{unsubscribe:function(){}}}}}
    },
    rpc:async function(n,a){if(n==='admin_set_password'&&a&&String(a.p_password||'').length<6)return{data:null,error:{message:'密码至少 6 位'}};return{data:'created',error:null}},
    from:function(){return query()},
    storage:{from:function(){return{
      upload:async function(p,blob){files[p]=await readAsDataURL(blob);saveFiles();return{data:{path:p},error:null}},
      createSignedUrl:async function(p){return{data:{signedUrl:urlFor(p)},error:null}},
      createSignedUrls:async function(ps){return{data:ps.map(function(p){return{path:p,signedUrl:urlFor(p),error:null}}),error:null}},
      getPublicUrl:function(p){return{data:{publicUrl:urlFor(p)}}},
      remove:async function(ps){ps.forEach(function(p){delete files[p]});saveFiles();return{data:null,error:null}}
    }}},
    channel:function(){var ch={on:function(){return ch},subscribe:function(){return ch},unsubscribe:function(){}};return ch},
    removeChannel:function(){}
  };
  window.supabase={createClient:function(){return client}};
  window.IONE_DEMO_RESET=function(){try{localStorage.removeItem(KEY);localStorage.removeItem(FKEY);localStorage.removeItem(SKEY)}catch(e){}location.reload()};

  // 顶部演示提示条 / demo banner
  function banner(){
    var en=(document.documentElement.lang||'').indexOf('en')===0;
    var b=document.createElement('div');b.id='demoBar';b.setAttribute('data-noi18n','');
    b.style.cssText='position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;background:#2b2326;color:#fff;font:13px/1.4 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:8px 10px 8px 14px;border-radius:999px;box-shadow:0 6px 20px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center;white-space:nowrap;max-width:calc(100vw - 24px);overflow:hidden';
    var narrow=window.matchMedia&&matchMedia('(max-width:520px)').matches;
    b.innerHTML=(narrow?(en?'Demo · data stays in your browser':'演示模式 · 数据只存在本机'):(en?'Demo mode · fictional data, saved only in your browser':'演示模式 · 虚构数据，只保存在你的浏览器'))+
      ' <button type="button" style="border:0;border-radius:999px;padding:4px 10px;background:#fff;color:#2b2326;font:inherit;cursor:pointer">'+(en?'Reset':'重置')+'</button>'+
      ' <a href="https://github.com/JoeyT333/ione-nail" target="_blank" rel="noopener" style="color:#f3c4cf;text-decoration:none">GitHub</a>';
    b.querySelector('button').onclick=window.IONE_DEMO_RESET;
    document.body.appendChild(b);
    if(window.matchMedia&&matchMedia('(max-width:760px)').matches)b.style.bottom='calc(76px + env(safe-area-inset-bottom))';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',banner);else banner();
})();
