/* Quiz Manager: load, pull out, put back. */
(function(){
  "use strict";
  var root=document.getElementById("qm");if(!root)return;
  var Q=[{id:"Q-401",q:"Which unit measures heat?",o:["Joule","Kelvin","Kilogram"],k:0},
         {id:"Q-402",q:"Equal masses get equal heat. Which warms the most?",o:["Water","Aluminum","Copper"],k:0},
         {id:"Q-403",q:"When does heat stop flowing between two objects?",o:["When their temperatures match","When their masses match","It never stops"],k:0}];
  var step=0,fix=0,L=root.querySelector("[data-l]"),R=root.querySelector("[data-r]"),tell=root.querySelector(".lb-tell"),B=[].slice.call(root.querySelectorAll(".qm-steps .btn"));
  var head=function(i,t){return'<h3><img class="px" src="img/'+i+'.png" alt="">'+t+"</h3>"};
  function card(x,i){
    var key=i===1&&step>=5?fix:x.k,mid=i===1&&step===4;
    return'<div class="q"><small>'+x.id+"</small><b>"+(i+1)+".</b> "+x.q+"<ul>"+x.o.map(function(o,j){
      var c=mid?(j===fix?"new":j===x.k?"was":""):j===key?"key":"";return'<li class="'+c+'">'+"ABC"[j]+". "+o+"</li>"}).join("")+"</ul>"+
      (mid?'<button type="button" class="btn" data-a="save"><b>Save</b></button><button type="button" class="btn" data-a="no">Reject</button>':"")+"</div>"}
  function file(){return Q.map(function(x,i){return'<div class="q"><b>Question '+(i+1)+"</b><br>"+x.q+"<ul>"+x.o.map(function(o,j){return"<li>"+(j===x.k?"[correct] ":"")+o+"</li>"}).join("")+"</ul></div>"}).join("")}
  function draw(){
    L.innerHTML=head("platform","Quiz platform")+(step===0?'<p class="empty">No questions yet.</p>':Q.map(card).join(""));
    R.innerHTML=step===0?head("word","Specific Heat quiz.docx")+file():
      step===1?head("ticket","Tickets")+'<div class="tk"><b>Question 2, wrong answer</b>The key says water. Copper has the lowest specific heat, so copper should warm the most.</div>':
      step===2||step===3?head("word","For review.docx")+'<div class="q"><small>Q-402</small><b>'+Q[1].q+"</b>"+Q[1].o.map(function(o,j){return'<label><input type="radio" name="qmk" value="'+j+'"'+(j===fix?" checked":"")+"> "+o+"</label>"}).join("")+"</div>":
      step===4?head("word","For review.docx")+'<p class="empty">Matched to Q-402 by its ID.</p>':
      head("ticket","Tickets")+'<p class="empty">All clear.</p>';
    var on=[0,1,3].indexOf(step);B.forEach(function(b,i){b.disabled=i!==on});
    tell.textContent=["A quiz written in Word. Press 1 to load it.","Loaded. Later, a ticket comes in about question 2. Press 2 to pull it out.","Here’s the question in a Word file. Pick the right answer.","Good. Press 3 to send the fix back.","The change is filled in and highlighted. Nothing is saved until you say so.","Saved, in the same spot. Questions 1 and 3 weren’t touched."][step];
  }
  B.forEach(function(b,i){b.addEventListener("click",function(){step=[1,2,4][i];draw()})});
  R.addEventListener("change",function(e){fix=+e.target.value;step=fix===2?3:2;draw();var r=R.querySelector("input:checked");if(r)r.focus();
    if(fix!==2)tell.textContent="That’s still not it. Check the ticket: copper should warm the most."});
  L.addEventListener("click",function(e){var a=e.target.closest("[data-a]");if(!a)return;if(a.dataset.a==="save")step=5;else{step=3}draw();if(step===3)tell.textContent="Rejected. The platform still has the old version. Press 3 to try again."});
  root.querySelector("[data-reset]").addEventListener("click",function(){step=0;fix=0;draw()});
  draw();
})();
