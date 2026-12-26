/* Quiz Manager: a made-up course site on the left, the panel on the right. */
(function(){
  "use strict";
  var root=document.getElementById("qz");if(!root)return;
  var $=function(s){return root.querySelector(s)},L=$(".qz-l"),P=$(".qz-b"),tell=$(".lb-tell"),views=[].slice.call(root.querySelectorAll("[data-v]")),tools=[].slice.call(root.querySelectorAll("[data-t]"));
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
  function mc(id,q,o,k,e){return{id:id,type:"mc",q:q,o:o,k:k,e:e}}
  function tf(id,q,k,e){return{id:id,type:"tf",q:q,k:k,e:e}}
  var TYPE={mc:"Multiple choice",tf:"True or false",order:"Correct order"},
  BANK={
    "1.1":[mc("Q-301","What does temperature measure?",["The average motion energy of the particles","The mass of the object","The size of the object"],0,"Faster particles mean a higher temperature."),
           tf("Q-302","Heat flows on its own from a colder object to a hotter one.","False","Heat flows from hot to cold.")],
    "1.2":[mc("Q-401","Which unit measures heat?",["Joule","Kelvin","Kilogram"],0,"Heat is energy, and energy is measured in joules."),
           mc("Q-402","Equal masses of these materials absorb the same heat. Which warms the most?",["Water","Aluminum","Copper"],0,"Water has the lowest specific heat of the three."),
           tf("Q-403","A high specific heat means a material warms slowy.","True","It needs more energy for each degree."),
           {id:"Q-404",type:"order",q:"Arrange these from lowest to highest specific heat.",o:["Copper","Iron","Aluminum","Water"],e:"Copper has the lowest and water has the highest."}],
    "1.3":[mc("Q-501","When does heat stop flowing between two objects that touch?",["When their temperatures match","When their masses match","When both reach 0 °C"],0,"With no temperature difference, no heat flows."),
           tf("Q-502","Two objects at the same temperature are in thermal equilibrium.","True","No heat flows between them.")]},
  NAMES={"1.1":"Heat and Temperature","1.2":"Specific Heat","1.3":"Thermal Equilibrium"},TOPICS=["1.1","1.2","1.3"],
  TICKETS=[{n:"T-101",id:"Q-402",t:"Question 2: the key says water, but copper has the lowest specific heat."},{n:"T-102",id:"Q-403",t:"Question 3: “slowly” is misspelled."}];
  var S,timer;
  function copy(x){return JSON.parse(JSON.stringify(x))}
  function fresh(){return{site:{"1.1":copy(BANK["1.1"]),"1.2":[],"1.3":[]},tool:"upload",view:"site",topic:"1.2",up:0,ex:0,doc:"",load:0,fixes:[],now:-1,pasted:false,fill:null,ai:false}}
  function find(id){for(var i=0;i<TOPICS.length;i++){var a=S.site[TOPICS[i]];for(var j=0;j<a.length;j++)if(a[j].id===id)return{x:a[j],n:j+1,t:TOPICS[i]}}return null}
  function loaded(){return S.site["1.2"].length>0}
  function say(t,b){tell.textContent=t;tell.classList.toggle("bad",!!b)}

  /* the Word file, out and back */
  function write(x,n){var tk=TICKETS.filter(function(t){return t.id===x.id})[0];
    return"Question "+n+"  <"+x.id+">\n"+(tk?"Ticket: "+tk.n+"\n":"")+(x.type==="tf"?"True or False: "+x.q+"\nCorrect answer: "+x.k:x.q+"\n"+(x.type==="order"?"Correct order:\n"+x.o.join("\n"):"Choices:\n"+x.o.map(function(o,i){return(i===x.k?"[correct] ":"")+o}).join("\n")))+"\nExplanation:\n"+x.e}
  function read(s){return s.split(/\n(?=Question\s+\d)/).filter(function(b){return b.trim()}).map(function(b){
    var ls=b.split("\n").map(function(l){return l.trim()}).filter(Boolean),h=ls.shift(),id=(h.match(/<\s*(Q-\d+)\s*>/)||[])[1],r={h:(h.match(/^Question\s+\d+/)||["This item"])[0],id:id,q:"",o:[],k:null,e:"",ks:0,err:""},m="q";
    var old=id&&find(id);if(!id){r.err=r.h+" lost its link, so there’s no telling which question it is.";return r}if(!old){r.err=r.h+" points to a question that isn’t on the site.";return r}
    r.type=old.x.type;r.old=old.x;r.n=old.n;
    ls.forEach(function(l){var v;if(/^Ticket:/i.test(l))return;if(/^(Choices|Correct order):$/i.test(l)){m="o";return}if(v=l.match(/^Explanation:\s*(.*)/i)){m="e";r.e=v[1];return}if(v=l.match(/^Correct answer:\s*(.*)/i)){r.k=/^t/i.test(v[1])?"True":/^f/i.test(v[1])?"False":null;return}
      l=m==="q"?l.replace(/^True or False:\s*/i,""):l;if(m==="o"){if(/^\[correct\]/i.test(l)){r.k=r.o.length;r.ks++;l=l.replace(/^\[correct\]\s*/i,"")}r.o.push(l)}else r[m]+=(r[m]?" ":"")+l});
    if(!r.q)r.err=r.h+" has no question text.";else if(r.type==="mc"&&r.ks!==1)r.err=r.h+(r.ks?" has more than one [correct] answer.":" has no [correct] answer.");else if(r.type==="tf"&&!r.k)r.err=r.h+" needs True or False as its answer.";
    r.d=r.err?[]:diff(r.old,r);return r})}
  function diff(a,b){var d=[];if(a.q!==b.q)d.push(["Question",a.q,b.q]);if(a.type!=="tf"&&a.o.join("|")!==b.o.join("|"))d.push([a.type==="order"?"Order":"Choices",a.o.join(", "),b.o.join(", ")]);
    var ka=a.type==="mc"?a.o[a.k]:a.k,kb=a.type==="mc"?b.o[b.k]:b.k;if(a.type!=="order"&&ka!==kb)d.push(["Answer",ka,kb]);if(a.e!==b.e)d.push(["Explanation",a.e,b.e]);return d}
  function fixText(s){return s.replace("[correct] Water\nAluminum\nCopper","Water\nAluminum\n[correct] Copper").replace("Water has the lowest specific heat of the three.","Copper has the lowest specific heat of the three.").replace("slowy","slowly")}

  /* left: the course site */
  function shown(x){return x.type==="mc"?'<ul>'+x.o.map(function(o,i){return'<li class="'+(i===x.k?"key":"")+'">'+"ABCDEF"[i]+". "+esc(o)+(i===x.k?" ✓":"")+"</li>"}).join("")+"</ul>":x.type==="tf"?'<ul><li class="key">'+x.k+" ✓</li></ul>":"<ol>"+x.o.map(function(o){return"<li>"+esc(o)+"</li>"}).join("")+"</ol>"}
  function site(){
    var h='<div class="cs-top"><b>Practice Course</b><span>Grade 9 Science, Unit 1</span></div>';
    if(S.fill!==null){var f=S.fixes[S.fill],o=f.old,ch={};f.d.forEach(function(d){ch[d[0]]=d});
      var row=function(n,v){var c=ch[n];return'<div class="fd'+(c?" ch":"")+'"><b>'+n+(c?"<i>changed</i>":"")+"</b>"+(c?"<s>"+esc(c[1])+"</s>":"")+'<div class="in">'+esc(c?c[2]:v)+"</div></div>"};
      return h+'<div class="cs-ed"><h3>Edit question '+f.n+"<small>"+TYPE[o.type]+"</small></h3>"+row("Question",o.q)+(o.type==="tf"?"":row(o.type==="order"?"Order":"Choices",o.o.join(", ")))+(o.type==="order"?"":row("Answer",o.type==="mc"?o.o[o.k]:o.k))+row("Explanation",o.e)+'<button type="button" class="btn sv" data-a="save">Save</button></div>'}
    h+='<div class="cs-tp" role="group" aria-label="Topics">'+TOPICS.map(function(t){return'<button type="button" data-tp="'+t+'" aria-pressed="'+(t===S.topic)+'"><b>'+t+"</b> "+NAMES[t]+"<span>"+S.site[t].length+"</span></button>"}).join("")+"</div>";
    var tk=loaded()&&S.topic==="1.2"?TICKETS.filter(function(t){return!S["ok"+t.n]}):[];
    return h+(tk.length?'<div class="cs-tk"><b>Tickets</b>'+tk.map(function(t){return"<p><b>"+t.n+"</b> "+t.t+"</p>"}).join("")+"</div>":"")+'<div class="cs-q">'+(S.site[S.topic].length?S.site[S.topic].map(function(x,i){return'<div class="q"><small>'+TYPE[x.type]+"</small><p><b>"+(i+1)+".</b> "+esc(x.q)+"</p>"+shown(x)+"</div>"}).join(""):'<p class="none">No questions yet.</p>')+"</div>"}
  function word(){return S.doc?'<div class="wd"><div class="wd-t"><b>Specific Heat, for review.docx</b><button type="button" class="btn" data-a="write">Write both fixes for me</button></div><textarea spellcheck="false" aria-label="Exported Word file">'+esc(S.doc)+"</textarea></div>":'<p class="none">Nothing exported yet. The Word file shows up here.</p>'}

  /* right: the panel */
  function step(n,t,sub,body,st){return'<div class="ps '+(st||"")+'"><h4><i>'+(st==="done"?"✓":n)+"</i>"+t+"</h4>"+(sub?"<p>"+sub+"</p>":"")+(body||"")+"</div>"}
  function btn(a,t,off,main){return'<button type="button" class="pb'+(main?" main":"")+'" data-a="'+a+'"'+(off?" disabled":"")+">"+t+"</button>"}
  var FILES=[["1.1","1.1 Heat and Temperature.docx"],["1.2","1.2 Specific Heat.docx"],["1.3","1.3 Thermal Equilibrium.docx"]];
  function upload(){var u=S.up;
    return step(1,"Add quiz files","Word files, Google Docs or Sheets, one or many.",u?'<ul class="fl">'+FILES.map(function(f){return"<li>"+f[1]+"</li>"}).join("")+"</ul>":btn("add","Add three files",0,1),u?"done":"active")+
      step(2,"Match files to topics",u>1?"":"Finds the right topic from the file name.",u>1?'<ul class="fl">'+FILES.map(function(f){var dup=u<3&&f[0]==="1.1"||u>2&&f[0]==="1.1",n=BANK[f[0]].length;return"<li><b>"+f[0]+"</b> "+(dup?'<span class="sk">'+n+" already there, skipping</span>":'<span class="ok">'+n+(u>2?" uploaded":" new")+"</span>")+"</li>"}).join("")+"</ul>":btn("match","Match and check for duplicates",u!==1,u===1),u>1?"done":u===1?"active":"")+
      step(3,"Check and upload",u>2?"Six questions uploaded. Two were already there.":"Preflight looks for missing answers and pictures first.",u>2?"":btn("load",u===2.5?"Uploading…":"Start upload",u!==2,u===2),u>2?"done":u>=2?"active":"")}
  function exp(){if(!loaded())return'<p class="pn">There’s nothing to export from 1.2 yet. Upload the quiz first.</p>';var e=S.ex;
    return step(1,"Paste question links","One link per line. A whole topic works too.",e?'<ul class="fl"><li>Topic 1.2, question 2</li><li>Topic 1.2, question 3</li></ul>':btn("paste","Paste both ticket links",0,1),e?"done":"active")+
      step(2,"Download a Word file","Answers, explanations and pictures come along, and each heading keeps its link.",e>1?"":btn("export","Start export",!e,e),e>1?"done":e?"active":"")+
      step(3,"Optional: hand it to AI","Copies the formatting rules, so ChatGPT, Gemini or Claude keeps the links and markers intact.",btn("ai",S.ai?"Rules copied":"Copy AI instructions",e<2),e>1?"active":"")}
  function apply(){if(!S.doc)return'<p class="pn">There’s no file to load yet. Export the questions first.</p>';var l=S.load,F=S.fixes;
    var bad=F.filter(function(f){return f.err}),ch=F.filter(function(f){return!f.err&&f.d.length}),st={0:"To do",1:"Done",2:"Rejected"};
    return step(1,"Load the fix file",l?"Specific Heat, for review.docx":"The Word file you edited, or a Google Doc.",btn("loadfix",l?"Load it again":"Load file",0,!l),l?"done":"active")+
      step(2,"Preview",l?"":"See what will change before you touch anything.",!l?"":bad.length?'<div class="er"><b>Preflight blocked</b>'+bad.map(function(f){return"<p>"+esc(f.err)+"</p>"}).join("")+"</div>":!ch.length?"<p>No changes found. Edit the Word file, then load it again.</p>":'<p class="ok">Preflight passed. '+ch.length+(ch.length>1?" questions":" question")+" changed.</p>"+ch.map(function(f){return'<div class="df"><h5>Question '+f.n+"<span class=\"s"+f.st+'">'+st[f.st]+"</span></h5>"+(f.st?"":f.d.map(function(d){return"<div><b>"+d[0]+"</b><s>"+esc(d[1])+"</s><ins>"+esc(d[2])+"</ins></div>"}).join(""))+"</div>"}).join(""),!l?"":bad.length||!ch.length?"active":"done")+
      step(3,"Fill, then save",S.fill!==null?"The change is filled in on the course site. Press Save there if it’s right.":"It fills in one question at a time. You press Save.",S.fill!==null?btn("reject","Reject this fix"):btn("next",ch.some(function(f){return f.st})?"Next question":"Open the first one",bad.length||!ch.some(function(f){return!f.st}),1),l&&!bad.length&&ch.length?(ch.every(function(f){return f.st})?"done":"active"):"")}

  function draw(t,b){
    views.forEach(function(v){v.setAttribute("aria-pressed",v.dataset.v===S.view)});tools.forEach(function(v){v.setAttribute("aria-pressed",v.dataset.t===S.tool)});
    L.innerHTML=S.view==="site"?site():word();P.innerHTML=S.tool==="upload"?upload():S.tool==="export"?exp():apply();
    var a=P.querySelector(".ps.active:last-of-type")||P.querySelector(".ps.active");if(a){var y=a.offsetTop+a.offsetHeight-P.clientHeight;P.scrollTop=y>0?Math.min(y+8,a.offsetTop):0}
    if(t)say(t,b);if(S.view!==was&&matchMedia("(max-width:760px)").matches)$(".qz-v").scrollIntoView({block:"start"});was=S.view}
  var was="site",HINT={upload:"Upload new creates questions from files.",export:"Export gets questions out so you can edit them. Nothing on the site changes.",apply:"Apply fixes puts your edits back into the same questions."};
  var ACT={
    add:function(){S.up=1;draw("Three files added. Next, find where each one goes.")},
    match:function(){S.up=2;draw("Matched. The questions in 1.1 are already on the site, so they’ll be skipped.")},
    load:function(){S.up=2.5;draw("Uploading…");timer=setTimeout(function(){S.site["1.2"]=copy(BANK["1.2"]);S.site["1.3"]=copy(BANK["1.3"]);S.up=3;S.topic="1.2";S.view="site";draw("Uploaded. Later, two tickets come in about 1.2. Press Export to pull those questions out.")},700)},
    paste:function(){S.ex=1;draw("Two links in. Now download them as one Word file.")},
    export:function(){S.ex=2;S.doc=TICKETS.map(function(t){var f=find(t.id);return write(f.x,f.n)}).join("\n\n");S.load=0;S.fixes=[];S.view="word";draw("Here’s the Word file. Fix it yourself, or press Write both fixes for me. Then go to Apply fixes.")},
    ai:function(){S.ai=true;draw("Copied. You’d paste that into an AI chat along with the Word file.")},
    write:function(){S.doc=fixText(S.doc);S.load=0;S.fixes=[];S.tool="apply";draw("Both fixes are written. Now load the file.")},
    loadfix:function(){S.fixes=read(S.doc);S.fixes.forEach(function(f){f.st=0});S.load=1;S.fill=null;var b=S.fixes.some(function(f){return f.err}),c=S.fixes.some(function(f){return!f.err&&f.d.length});draw(b?"Stopped. Fix the Word file, then load it again.":c?"Matched by link. Old text is crossed out and the new text is below it.":"Loaded, but nothing in it is different from the site.",b)},
    next:function(){for(var i=0;i<S.fixes.length;i++)if(!S.fixes[i].st&&S.fixes[i].d.length){S.fill=i;S.view="site";S.topic="1.2";draw("Question "+S.fixes[i].n+" is filled in with the changes marked. Press Save if it’s right.");L.scrollTop=0;return}},
    save:function(){var f=S.fixes[S.fill],x=f.old;x.q=f.q;x.e=f.e;if(x.type!=="tf")x.o=f.o;if(x.type!=="order")x.k=f.k;f.st=1;TICKETS.forEach(function(t){if(t.id===f.id)S["ok"+t.n]=1});after("Saved. ")},
    reject:function(){S.fixes[S.fill].st=2;after("Rejected. The site still has the old version. ")}
  };
  function after(m){S.fill=null;var left=S.fixes.some(function(f){return!f.st&&!f.err&&f.d.length});draw(m+(left?"Press Next question.":S.fixes.every(function(f){return f.st!==2})?"Same questions, same places, and the others weren’t touched.":"That’s the last one."))}
  root.addEventListener("click",function(e){var b=e.target.closest("button");if(!b||b.disabled)return;var d=b.dataset;
    if(d.a){if(S.up===2.5)return;var inP=P.contains(b);ACT[d.a]();if(inP||d.a==="save"){var n=P.querySelector(".pb.main:not(:disabled)");if(n)n.focus({preventScroll:true})}}
    else if(d.v){S.view=d.v;draw()}
    else if(d.tp){S.topic=d.tp;draw()}
    else if(d.t){if(S.up===2.5)return;S.tool=d.t;S.fill=null;if(d.t!=="apply")S.view="site";else if(S.doc&&!S.load)S.view="word";draw(HINT[d.t])}
    else if("reset"in d){clearTimeout(timer);S=fresh();draw("A practice course with three topics. Two of them are empty. Start by adding the quiz files.")}});
  L.addEventListener("input",function(e){if(e.target.tagName!=="TEXTAREA")return;S.doc=e.target.value;if(S.load){S.load=0;S.fixes=[];P.innerHTML=S.tool==="apply"?apply():P.innerHTML}});
  S=fresh();draw("A practice course with three topics. Two of them are empty. Start by adding the quiz files.");
})();
