/* Lesson Builder: five lessons in a sheet, four files out of each. Needs lessons.js; equations by MathJax. */
(function(){
  "use strict";
  var root=document.getElementById("lb"),SRC=window.LESSONS;if(!root||!SRC)return;
  var FILES=["Student guide","Teacher guide","Slide deck","Quiz sheet"],
      HEADS=["Goals","Introduction","Lesson","Infobox","Worked example","Practice","Summary","Teacher note"],
      COLS=[["lesson","B","Lesson"],["quiz","C","Quiz"]];
  var $=function(s){return root.querySelector(s)},tell=$(".lb-tell"),grid=$(".lx-grid"),ed=$(".lx-ed textarea"),ref=$(".lx-ref"),doc=$(".lb-doc"),
      go=$("[data-go]"),all=$("[data-all]"),brk=$("[data-break]"),tabs=[].slice.call(root.querySelectorAll(".lb-tabs button"));
  var text,built,row=0,col=0,cur=0,slide=0,busy=0,stash=null;

  /* reading a cell */
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  function fmt(s){return esc(s).replace(/(\d) (?=(?:°C|kg|kPa|mol|mA|[JNLVAΩg])(?:[\s.,?;:)\/]|$))/g,"$1\u00a0").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/(\\\((?:(?!\\\)).)*\\\))([.,?])/g,'<span class="nw">$1$2</span>')}
  function sections(s){var o={},k=null;s.split("\n").forEach(function(l){var m=l.match(/^#\s*(.+?)\s*$/);if(m){k=m[1];o[k]=[]}else if(k&&l.trim())o[k].push(l.trim())});return o}
  function after(l,w){return l.indexOf(w)===0?l.slice(w.length).trim():null}
  function items(ls){var out=[],c=null;(ls||[]).forEach(function(l){var m=l.match(/^\d+\.\s+(.*)/),a=after(l,"Answer:"),w=after(l,"Why:"),o=l.match(/^([A-D])\)\s*(.*)/);
    if(m){c={q:m[1],o:[],a:"",w:""};out.push(c)}else if(!c)return;else if(a!==null)c.a=a;else if(w!==null)c.w=w;else if(o)c.o.push(o[2]);else c.q+=" "+l});return out}
  function fault(i,k){
    if(k==="lesson"){var s=sections(text[i].lesson);
      for(var h=0;h<HEADS.length;h++)if(!s[HEADS[h]]||!s[HEADS[h]].length)return"No "+HEADS[h].toLowerCase();
      if(!s["Worked example"].some(function(l){return after(l,"Answer:")}))return"Worked example has no answer";
      var p=items(s.Practice);if(!p.length)return"Practice isn’t numbered";
      for(var j=0;j<p.length;j++)if(!p[j].a)return"Practice "+(j+1)+" has no answer"}
    else{var q=items(text[i].quiz.split("\n"));if(!q.length)return"No questions";
      for(var n=0;n<q.length;n++){if(q[n].o.length!==4)return"Question "+(n+1)+" needs 4 choices";if(!/^[A-D]$/.test(q[n].a))return"Question "+(n+1)+" has no answer"}}
    return""}
  function bad(i){return fault(i,"lesson")||fault(i,"quiz")}

  /* figures */
  function svg(w,h,alt,b){return'<svg viewBox="0 0 '+w+" "+h+'" role="img" aria-label="'+esc(alt)+'" xmlns="http://www.w3.org/2000/svg">'+b+"</svg>"}
  function T(x,y,s,a){return'<text x="'+x+'" y="'+y+'" '+(a||"")+">"+s+"</text>"}
  function L(a,b,c,d,x){return'<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" '+(x||'class="ax"')+"/>"}
  function arrow(x1,x2,y,c){var d=x2>x1?-1:1;return'<path d="M'+x1+" "+y+"H"+(x2+d*12)+'" stroke="'+c+'" stroke-width="6" fill="none"/><path d="M'+x2+" "+y+"l"+d*16+" -10v20z"+'" fill="'+c+'"/>'}
  var FIG={
    heat:function(){var d=[["Water",4186],["Aluminum",900],["Iron",450],["Copper",385]];return svg(560,218,"Bar chart of specific heat in joules per kilogram per degree Celsius: water 4,186, aluminum 900, iron 450, copper 385",
      d.map(function(r,i){var y=14+i*44,w=r[1]/4186*370;return T(84,y+21,r[0],'text-anchor="end"')+'<rect x="94" y="'+y+'" width="'+w+'" height="30" fill="'+(i?"#c9782b":"#17627a")+'"/>'+T(102+w,y+21,r[1].toLocaleString("en-US"),'class="b"')}).join("")+L(94,6,94,184)+T(94,208,"Specific heat, J/(kg·°C)"))},
    boyle:function(){var X=function(v){return 70+v*100},Y=function(p){return 230-p},p="";for(var v=.95;v<=4.4;v+=.05)p+=(p?"L":"M")+X(v).toFixed(1)+" "+Y(200/v).toFixed(1);
      return svg(560,284,"Curve of pressure against volume passing through 200 kilopascals at 1 liter, 100 at 2 liters and 50 at 4 liters",
      [50,100,150,200].map(function(k){return L(70,Y(k),530,Y(k),'class="gr"')+T(62,Y(k)+5,k,'text-anchor="end"')}).join("")+[1,2,3,4].map(function(k){return T(X(k),250,k,'text-anchor="middle"')}).join("")+
      L(70,14,70,230)+L(70,230,530,230)+'<path d="'+p+'" fill="none" stroke="#17627a" stroke-width="3.5"/>'+[[1,200],[2,100],[4,50]].map(function(q){return'<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="6" fill="#c9782b"/>'+T(X(q[0])+11,Y(q[1])-9,q[0]+" L, "+q[1]+" kPa",'class="b"')}).join("")+
      T(300,276,"Volume (L)",'text-anchor="middle"')+T(18,122,"Pressure (kPa)",'text-anchor="middle" transform="rotate(-90 18 122)"'))},
    moles:function(){var N=function(x,y){return'<circle cx="'+x+'" cy="'+y+'" r="19" fill="#17627a" stroke="#0b3c4b"/>'+T(x,y+5,"N",'text-anchor="middle" fill="#fff" class="b"')},H=function(x,y){return'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff" stroke="#444" stroke-width="1.5"/>'+T(x,y+5,"H",'text-anchor="middle"')},
      A=function(y){return H(424,y+19)+H(476,y+19)+H(450,y+31)+N(450,y)};
      return svg(560,212,"One nitrogen molecule plus three hydrogen molecules gives two ammonia molecules",N(48,95)+N(82,95)+T(127,103,"+",'text-anchor="middle" class="big"')+[45,95,145].map(function(y){return H(178,y)+H(201,y)}).join("")+arrow(255,350,95,"#444")+A(48)+A(130)+T(65,202,"1 molecule",'text-anchor="middle"')+T(190,202,"3 molecules",'text-anchor="middle"')+T(450,202,"2 molecules",'text-anchor="middle"'))},
    force:function(){return svg(560,206,"A box with a 30 newton arrow to the right and a 10 newton arrow to the left. Below, the net force arrow is 20 newtons to the right",
      '<rect x="214" y="28" width="104" height="76" fill="#e9edf0" stroke="#333" stroke-width="2"/>'+L(60,105,520,105,'stroke="#333" stroke-width="2"')+arrow(318,498,66,"#17627a")+arrow(214,154,66,"#c9782b")+T(400,46,"30 N push",'text-anchor="middle" class="b"')+T(150,46,"10 N friction",'text-anchor="middle" class="b"')+arrow(214,334,156,"#333")+T(346,162,"20 N net force",'class="b"'))},
    ohm:function(){var X=function(i){return 70+i*440},Y=function(v){return 230-v*20};return svg(560,284,"Straight lines of voltage against current for a 10 ohm resistor, reaching 10 volts at 1 ampere, and a 5 ohm resistor, reaching 5 volts at 1 ampere",
      [2,4,6,8,10].map(function(k){return L(70,Y(k),520,Y(k),'class="gr"')+T(62,Y(k)+5,k,'text-anchor="end"')}).join("")+[0,.2,.4,.6,.8,1].map(function(k){return T(X(k),250,k.toFixed(1),'text-anchor="middle"')}).join("")+L(70,18,70,230)+L(70,230,520,230)+
      L(X(0),Y(0),X(1),Y(10),'stroke="#c9782b" stroke-width="3.5"')+L(X(0),Y(0),X(1),Y(5),'stroke="#17627a" stroke-width="3.5"')+T(X(.66),Y(7.7),"10 Ω",'text-anchor="end" class="b"')+T(X(.76),Y(2.7),"5 Ω",'class="b"')+T(295,276,"Current (A)",'text-anchor="middle"')+T(18,124,"Voltage (V)",'text-anchor="middle" transform="rotate(-90 18 124)"'))}
  };
  function figure(l,cap){var m=l.match(/^\[Figure:\s*(\w+)\s*\|\s*(.*)\]$/);if(!m||!FIG[m[1]])return"";return"<figure>"+FIG[m[1]]()+(cap?"<figcaption><b>Figure 1.</b> "+fmt(m[2])+"</figcaption>":"")+"</figure>"}

  /* the document template */
  function body(ls){var h="",tb=[];function flush(){if(tb.length){h+='<table class="sym"><tr><th scope="col">Symbol</th><th scope="col">Meaning</th><th scope="col">Unit</th></tr>'+tb.join("")+"</table>";tb=[]}}
    ls.forEach(function(l){if(l[0]==="|"){tb.push("<tr>"+l.slice(1).split("|").map(function(c){return"<td>"+fmt(c.trim())+"</td>"}).join("")+"</tr>");return}flush();
      if(/^\[Figure:/.test(l))h+=figure(l,1);else if(/^\\\[/.test(l))h+='<div class="eq">'+esc(l)+"</div>";else h+="<p>"+fmt(l)+"</p>"});flush();return h}
  function ans(s){return'<div class="key"><b>Answer</b> '+fmt(s)+"</div>"}
  function lines(n){return'<div class="lines" aria-hidden="true">'+new Array(n+1).join("<i></i>")+"</div>"}
  function sec(t,h,c){return'<section class="'+(c||"")+'"><h4>'+t+"</h4>"+h+"</section>"}
  function bullets(ls){return"<ul>"+ls.map(function(l){return"<li>"+fmt(l.replace(/^-\s*/,""))+"</li>"}).join("")+"</ul>"}
  function worked(ls){var h="";ls.forEach(function(l){var s=after(l,"Step:"),a=after(l,"Answer:");
    if(s!==null){var p=s.indexOf("|");h+='<div class="step"><p>'+fmt(p<0?s:s.slice(0,p).trim())+"</p>"+(p<0?"":'<div class="eq">\\['+esc(s.slice(p+1).trim())+"\\]</div>")+"</div>"}
    else if(a!==null)h+='<p class="done"><b>Answer:</b> '+fmt(a)+"</p>";else h+="<p>"+fmt(l)+"</p>"});return h}
  function think(ls,k){return ls.map(function(l){var t=after(l,"Think:"),a=after(l,"Answer:");return t!==null?'<p class="think"><b>Think about it.</b> '+fmt(t)+"</p>"+(k?"":lines(2)):a!==null?(k?ans(a):""):"<p>"+fmt(l)+"</p>"}).join("")}
  function guide(b,k){
    var s=sections(b.lesson),q=items(b.quiz.split("\n")),ib=s.Infobox.join(" "),c=ib.indexOf(":");
    return'<article class="ls"><header><span>'+esc(b.subject)+(k?" · Teacher guide":" · Student guide")+"</span><h3>"+esc(b.title)+"</h3></header>"+
      (k?'<div class="tn"><p><b>Time:</b> '+esc(b.time)+"</p><p><b>Watch for:</b> "+fmt(s["Teacher note"].join(" "))+"</p></div>":'<div class="who"><span>Name</span><span>Section</span><span>Date</span></div>')+
      sec("What you’ll learn",bullets(s.Goals),"goals")+sec("Introduction",think(s.Introduction,k))+sec("Lesson",body(s.Lesson))+
      '<aside><h4>'+fmt(c>0?ib.slice(0,c):"Did you know?")+"</h4><p>"+fmt(c>0?ib.slice(c+1).trim():ib)+"</p></aside>"+
      sec("Worked example",worked(s["Worked example"]),"we")+
      sec("Practice","<ol>"+items(s.Practice).map(function(p){return"<li>"+fmt(p.q)+(k?ans(p.a):lines(3))+"</li>"}).join("")+"</ol>")+
      sec("Summary",bullets(s.Summary))+
      sec("Check yourself",'<ol class="mc">'+q.map(function(z){return"<li><p>"+fmt(z.q)+"</p><ul>"+z.o.map(function(o,i){var ok=k&&"ABCD"[i]===z.a;return'<li class="'+(ok?"ok":"")+'"><b>'+"ABCD"[i]+"</b><span>"+fmt(o)+(ok?" ✓":"")+"</span></li>"}).join("")+"</ul>"+(k&&z.w?'<div class="key"><b>Why</b> '+fmt(z.w)+"</div>":"")+"</li>"}).join("")+"</ol>")+"</article>"}
  function deck(b){
    var s=sections(b.lesson),eq=s.Lesson.filter(function(l){return/^\\\[/.test(l)}),fg=s.Lesson.filter(function(l){return/^\[Figure:/.test(l)})[0],p=function(l){return"<p>"+fmt(l)+"</p>"},d=[];
    var plain=function(ls){return ls.filter(function(l){return!/^(Answer|Think|Step):/.test(l)})},th=s.Introduction.filter(function(l){return/^Think:/.test(l)})[0];
    d.push(["",'<div class="tt"><small>'+esc(b.subject)+"</small><b>"+esc(b.title)+"</b></div>","ti"]);
    d.push(["What you’ll learn",bullets(s.Goals)]);
    d.push(["Think about it",plain(s.Introduction).slice(0,1).map(p).join("")+(th?'<p class="hi">'+fmt(after(th,"Think:"))+"</p>":"")]);
    if(eq.length)d.push(["The main idea",'<div class="eq">'+esc(eq[eq.length-1])+"</div>"+p(s.Summary[0].replace(/^-\s*/,""))]);
    if(fg)d.push(["Look at the figure",figure(fg,0),"fg"]);
    d.push(["Work it out together",plain(s["Worked example"]).map(p).join("")]);
    items(s.Practice).forEach(function(z,i){d.push(["Practice "+(i+1),p(z.q)])});
    items(b.quiz.split("\n")).forEach(function(z,i){d.push(["Question "+(i+1),p(z.q)+'<ul class="ch">'+z.o.map(function(o,j){return"<li><b>"+"ABCD"[j]+"</b> <span>"+fmt(o)+"</span></li>"}).join("")+"</ul>"])});
    d.push(["Summary",bullets(s.Summary)]);return d}
  function slides(b){var d=deck(b);slide=Math.max(0,Math.min(slide,d.length-1));var x=d[slide];
    return'<div class="dk"><div class="sl '+(x[2]||"")+'">'+(x[0]?"<h4>"+x[0]+"</h4>":"")+'<div class="in">'+x[1]+'</div></div><div class="nav"><button type="button" class="btn" data-s="-1"'+(slide?"":" disabled")+'>Back</button><span aria-live="polite">Slide '+(slide+1)+" of "+d.length+'</span><button type="button" class="btn" data-s="1"'+(slide<d.length-1?"":" disabled")+">Next</button></div></div>"}
  function table(b){return'<div class="qs"><table><thead><tr><th>#</th><th>Question</th><th>A</th><th>B</th><th>C</th><th>D</th><th>Key</th><th>Feedback</th></tr></thead><tbody>'+items(b.quiz.split("\n")).map(function(z,i){return"<tr><td>"+(i+1)+"</td><td>"+fmt(z.q)+"</td>"+z.o.map(function(o){return"<td>"+fmt(o)+"</td>"}).join("")+'<td class="k">'+z.a+"</td><td>"+fmt(z.w)+"</td></tr>"}).join("")+"</tbody></table></div>"}

  /* equations */
  var queue=Promise.resolve();
  function math(){var m=window.MathJax;if(!m||!m.typesetPromise)return;queue=queue.then(function(){m.typesetClear([doc]);return m.typesetPromise([doc])}).catch(function(){})}
  window.lbMath=math;

  /* drawing */
  function say(t,b){tell.textContent=t;tell.classList.toggle("bad",!!b)}
  function drawGrid(){
    var f=document.activeElement&&grid.contains(document.activeElement);
    grid.innerHTML='<div class="h"></div><div class="h">A<span>Title</span></div><div class="h">B<span>Lesson</span></div><div class="h">C<span>Quiz</span></div><div class="h">D<span>Status</span></div>'+text.map(function(t,i){var b=bad(i);
      return'<div class="n">'+(i+1)+'</div><div class="t">'+esc(t.title)+"</div>"+COLS.map(function(c,j){return'<button type="button" class="c" data-r="'+i+'" data-k="'+j+'" aria-pressed="'+(i===row&&j===col)+'" aria-label="'+esc(c[2]+" for "+t.title)+'"><span>'+esc(t[c[0]].slice(0,190))+"</span></button>"}).join("")+
      '<div class="s '+(b?"no":built[i]?"ok":"")+'">'+(b||(built[i]?"Built":"Ready"))+"</div>"}).join("");
    if(f){var a=grid.querySelector('[aria-pressed="true"]');if(a)a.focus()}
    go.textContent="Build row "+(row+1)}
  function drawEd(){ed.value=text[row][COLS[col][0]];ref.textContent=COLS[col][1]+(row+1);ed.setAttribute("aria-label",COLS[col][2]+" for "+text[row].title);ed.scrollTop=0}
  function drawDoc(keep){var b=built[row];
    tabs.forEach(function(t,i){t.disabled=!b;t.setAttribute("aria-selected",!!b&&i===cur)});
    doc.classList.toggle("empty",!b);doc.innerHTML=!b?'<p class="none">'+esc(text[row].title)+" hasn’t been built yet.</p>":cur<2?guide(b,cur===1):cur===2?slides(b):table(b);
    if(!keep)doc.scrollTop=0;if(b)math()}
  function pick(r,c){var ch=r!==row;row=r;col=c;if(ch){slide=0;unstash()}drawGrid();drawEd();if(ch){drawDoc();say(built[r]?text[r].title+" is built. Click through its four files.":text[r].title+" is ready. Press Build row "+(r+1)+".")}}
  function unstash(){stash=null;brk.textContent="Delete an answer"}
  function build(list){
    if(busy)return;for(var i=0;i<list.length;i++){var b=bad(list[i]);if(b){if(list[i]!==row){row=list[i];unstash()}col=fault(row,"lesson")?0:1;slide=0;drawGrid();drawEd();drawDoc();say("Not built. Row "+(row+1)+", "+text[row].title+": "+b.charAt(0).toLowerCase()+b.slice(1)+".",true);return}}
    var me=++busy,k=0,n=list.length;go.disabled=all.disabled=true;
    (function step(){if(me!==busy)return;
      if(k<n*4){say("Row "+(list[k/4|0]+1)+": building the "+FILES[k%4].toLowerCase()+"…");if(k%4===3){var r=list[k/4|0];built[r]=Object.assign({},text[r])}k++;setTimeout(step,n>1?90:300);return}
      busy=0;go.disabled=all.disabled=false;cur=0;slide=0;drawGrid();drawDoc();say(n>1?"Twenty files from five rows. Pick a row, then click through its files.":"Four files, built. Click through them.")})()}
  function reset(){busy=0;text=SRC.map(function(l){return Object.assign({},l)});built=[];row=col=cur=slide=0;unstash();go.disabled=all.disabled=false;drawGrid();drawEd();drawDoc();say("Five lessons, one per row. Click a cell to read or edit it, then press Build.")}

  var TIPS=["The student guide, with space to write and no answers.","The teacher guide. Same lesson, plus answers, a timing and what to watch for.","The slide deck. Questions only, so nothing gets spoiled on screen.","The quiz sheet, one question per row, ready to upload."];
  grid.addEventListener("click",function(e){var b=e.target.closest(".c");if(b&&!busy)pick(+b.dataset.r,+b.dataset.k)});
  ed.addEventListener("input",function(){text[row][COLS[col][0]]=ed.value;if(stash!==null&&!fault(row,"lesson"))unstash();drawGrid();if(built[row])say("Changed. Build row "+(row+1)+" again to update its files.")});
  go.addEventListener("click",function(){build([row])});all.addEventListener("click",function(){build(text.map(function(_,i){return i}))});
  tabs.forEach(function(b,i){b.addEventListener("click",function(){if(!built[row])return;cur=i;drawDoc();say(TIPS[i])})});
  doc.addEventListener("click",function(e){var b=e.target.closest("[data-s]");if(!b)return;var d=b.dataset.s;slide+=+d;drawDoc(1);var n=doc.querySelector('[data-s="'+d+'"]');if(n.disabled)n=doc.querySelector("[data-s]:not(:disabled)");n.focus()});
  brk.addEventListener("click",function(){if(busy)return;col=0;
    if(stash===null){var t=text[row].lesson,p=t.indexOf("# Practice"),a=p<0?-1:t.indexOf("\nAnswer:",p);if(a<0)return;stash=t;var e=t.indexOf("\n",a+1);text[row].lesson=t.slice(0,a)+t.slice(e);brk.textContent="Put it back";say("The first practice answer in row "+(row+1)+" is gone. Now try to build it.")}
    else{text[row].lesson=stash;unstash();say("Answer’s back. Press Build row "+(row+1)+".")}
    drawGrid();drawEd()});
  $("[data-reset]").addEventListener("click",reset);
  reset();
})();
