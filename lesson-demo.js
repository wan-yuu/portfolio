/* Lesson Builder: nine rows in, four files out. */
(function(){
  "use strict";
  var root=document.getElementById("lb");if(!root)return;
  var START=[
    ["Infobox","Water warms and cools slowly, so towns by the sea have milder weather."],
    ["Lesson text","Specific heat is the energy needed to warm 1 kg of a material by 1 °C. Water needs 4,186 J. Copper needs only 385 J."],
    ["Discussion","Why does copper warm faster than water? Answer: It needs far less energy for each degree."],
    ["Warm-up","Leave a cup of water and a sheet of foil in the sun for 3 minutes. Which one feels hotter?"],
    ["Summary","Materials with a high specific heat warm slowly and cool slowly."],
    ["Introduction","A metal bench burns your hand at noon while the pond beside it stays cool."],
    ["Worked example","How much heat warms 0.50 kg of water by 10 °C? Answer: 0.50 × 4,186 × 10 = 20,930 J"],
    ["Practice","Aluminum’s specific heat is 900 J/kg·°C. How much heat warms 2 kg of it by 5 °C? Answer: 2 × 900 × 5 = 9,000 J"],
    ["Quiz","Equal masses get equal heat. Which warms the most? A) Water B) Aluminum C) Copper Answer: C"]
  ],NEEDS=[2,6,7,8],FILES=["Student guide","Teacher guide","Slide deck","Quiz sheet"];
  var text,built,busy=false,cur=0,stash=null,
      $=function(s){return root.querySelector(s)},tell=$(".lb-tell"),sheet=$(".lb-sheet"),doc=$(".lb-doc"),
      go=$("[data-go]"),brk=$("[data-break]"),tabs=[].slice.call(root.querySelectorAll(".lb-tabs button"));
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
  function cut(s){var m=s.split(/\s*Answer:\s*/);return{q:m[0].trim(),a:(m[1]||"").trim()}}
  function fault(i){var c=cut(text[i]);if(!c.q)return"Empty";if(NEEDS.indexOf(i)>-1&&!c.a)return"No answer";return""}
  function firstBad(){for(var i=0;i<9;i++)if(fault(i))return i;return-1}
  function say(t,bad){tell.textContent=t;tell.classList.toggle("bad",!!bad)}
  function grow(t){t.style.height="auto";t.style.height=t.scrollHeight+"px"}
  function mark(i){var c=sheet.querySelector('[data-c="'+i+'"]'),f=fault(i);c.textContent=f||"OK";c.classList.toggle("no",!!f)}
  function drawSheet(){
    sheet.querySelectorAll(".row").forEach(function(x){x.remove()});
    START.forEach(function(r,i){
      sheet.insertAdjacentHTML("beforeend",'<div class="row lb-n">'+(i+1)+'</div><div class="row">'+r[0]+'</div><div class="row lb-ok c4" data-c="'+i+'"></div><div class="row lb-t"><textarea rows="1" data-i="'+i+'" aria-label="'+r[0]+'"></textarea></div>');
      var t=sheet.querySelector('textarea[data-i="'+i+'"]');t.value=text[i];
      t.addEventListener("input",function(){text[i]=t.value;grow(t);mark(i);
        if(i===6&&stash!==null&&!fault(6)){stash=null;brk.textContent="Delete an answer"}
        if(built)say("Changed. Build again to update the files.")});
      grow(t);mark(i);
    });
  }
  function r(i,label,html){return'<div class="r"><i title="From row '+(i+1)+'">'+(i+1)+"</i><div><b>"+label+"</b>"+html+"</div></div>"}
  function quiz(s){var c=cut(s),p=c.q.split(/\s*[A-D]\)\s*/);return{q:p[0],o:p.slice(1),a:c.a}}
  function page(k,t){
    var c=t.map(cut),z=quiz(t[8]),A=function(i){return k===1?'<div class="ans">'+esc(c[i].a)+"</div>":""};
    if(k<2)return"<h3>Specific Heat"+(k?" (teacher copy)":"")+"</h3>"+
      r(5,"Introduction",esc(c[5].q))+r(3,"Warm-up",esc(c[3].q))+r(1,"Lesson",esc(c[1].q))+
      '<div class="r"><i title="From row 1">1</i><div class="box">'+esc(c[0].q)+"</div></div>"+
      r(6,"Worked example",esc(c[6].q)+(k?A(6):"<div>"+esc(c[6].a)+"</div>"))+r(2,"Discuss",esc(c[2].q)+A(2))+r(7,"Practice",esc(c[7].q)+A(7))+r(4,"Summary",esc(c[4].q))+
      (k?r(8,"Quiz answers",'<div class="ans">1. '+esc(z.a)+"</div>"):"");
    if(k===2)return'<div class="slides">'+[["Specific Heat",5],["Warm-up",3],["Lesson",1],["Discuss",2],["Practice",7],["Summary",4]].map(function(s){return'<div class="slide"><b>'+s[0]+"</b>"+esc(c[s[1]].q)+"</div>"}).join("")+"</div>";
    return"<table><tr><th>Question</th>"+z.o.map(function(_,i){return"<th>"+"ABCD"[i]+"</th>"}).join("")+"<th>Answer</th></tr><tr><td>"+esc(z.q)+"</td>"+z.o.map(function(o){return"<td>"+esc(o)+"</td>"}).join("")+'<td class="ans">'+esc(z.a)+"</td></tr></table>";
  }
  var TIPS=["The student guide. The discussion and practice questions have no answers here.","The teacher guide. Same lesson, with every answer in red.","The slide deck. Questions only, so nothing gets spoiled on screen.","The quiz sheet, split into columns and ready to upload."];
  function drawDoc(){
    tabs.forEach(function(b,i){b.setAttribute("aria-selected",!!built&&i===cur)});
    doc.innerHTML=built?page(cur,built):'<p class="none">The four files will show up here.</p>';doc.scrollTop=0;
  }
  function reset(){text=START.map(function(x){return x[1]});built=null;stash=null;cur=0;busy=false;go.disabled=false;
    tabs.forEach(function(b){b.disabled=true});brk.textContent="Delete an answer";drawSheet();drawDoc();
    say("This is one lesson, pasted in as nine rows. Press Build.")}
  go.addEventListener("click",function(){
    if(busy)return;var b=firstBad();
    if(b>-1){say("Not built. Row "+(b+1)+", "+START[b][0].toLowerCase()+": "+(fault(b)==="Empty"?"it’s empty.":"the answer is missing."),true);return}
    busy=true;go.disabled=true;built=null;tabs.forEach(function(t){t.disabled=true});drawDoc();
    var snap=text.slice(),k=0;
    (function step(){
      if(!busy)return;
      if(k<4){say("Building the "+FILES[k].toLowerCase()+"…");setTimeout(function(){if(!busy)return;tabs[k].disabled=false;k++;step()},380);return}
      busy=false;go.disabled=false;built=snap;cur=0;drawDoc();say("Four files, built. Click each one. The gray numbers show which row a part came from.");
    })();
  });
  tabs.forEach(function(b,i){b.addEventListener("click",function(){if(!built)return;cur=i;drawDoc();say(TIPS[i])})});
  brk.addEventListener("click",function(){
    if(busy)return;var t=sheet.querySelector('textarea[data-i="6"]');
    if(stash===null){stash=text[6];text[6]=cut(text[6]).q;brk.textContent="Put it back";say("The answer in row 7 is gone. Now press Build.")}
    else{text[6]=stash;stash=null;brk.textContent="Delete an answer";say("Answer’s back. Press Build.")}
    t.value=text[6];grow(t);mark(6);
  });
  $("[data-reset]").addEventListener("click",reset);
  addEventListener("resize",function(){sheet.querySelectorAll("textarea").forEach(grow)});
  reset();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){sheet.querySelectorAll("textarea").forEach(grow)});
})();
