/* Home: picture rollover. Project pages: the step-by-step figure. */
(function(){
  "use strict";
  /* reading options, remembered between pages */
  var H=document.documentElement,acc=[].slice.call(document.querySelectorAll(".acc button"));
  function marks(){acc.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.c?H.classList.contains(b.dataset.c):b.dataset.z?H.classList.contains(b.dataset.z):!H.classList.contains("z1")&&!H.classList.contains("z2"))})}
  acc.forEach(function(b){b.addEventListener("click",function(){
    if(b.dataset.c)H.classList.toggle(b.dataset.c);else{H.classList.remove("z1","z2");if(b.dataset.z)H.classList.add(b.dataset.z)}
    try{localStorage.setItem("view",H.className)}catch(e){}
    marks();dispatchEvent(new Event("resize"));
  })});marks();
  /* phone menu and reading options fold out */
  [].forEach.call(document.querySelectorAll(".nv-t button,.acc-t"),function(b){var p=document.getElementById(b.getAttribute("aria-controls"));
    b.addEventListener("click",function(){b.setAttribute("aria-expanded",p.classList.toggle("open"))})});
  if(/\b(z1|z2|sp|hc)\b/.test(H.className)){var ab=document.querySelector(".acc-t");if(ab)ab.click()}
  function Z(){var s=document.querySelector(".shell");return s.currentCSSZoom||+getComputedStyle(s).zoom||1}
  var v=document.querySelector(".view");
  if(v){
    var big=v.querySelector("img"),t=v.querySelector(".view-cap b"),l=v.querySelector(".view-cap span"),go=v.querySelector(".btn"),
        s=v.querySelector(".stat span"),n=v.querySelector(".stat span+span"),tiles=[].slice.call(document.querySelectorAll(".tiles a[data-line]"));
    var show=function(a){
      var im=a.querySelector("img");
      big.src=im.src;big.alt=a.dataset.alt;t.textContent=a.querySelector("strong").firstChild.textContent;
      l.textContent=a.dataset.line;var em=a.querySelector("em");if(em)s.textContent=em.textContent;go.href=a.href;
      n.textContent=(tiles.indexOf(a)+1)+" of "+tiles.length;
      tiles.forEach(function(x){x.classList.toggle("on",x===a)});
    };
    tiles.forEach(function(a){a.addEventListener("mouseenter",function(){show(a)});a.addEventListener("focus",function(){show(a)});
      if("stay" in a.dataset)a.addEventListener("click",function(e){e.preventDefault();show(a);v.scrollIntoView({block:"nearest",behavior:"smooth"})})});
    var first=v.querySelector(".first");
    if(first){tiles.unshift(first);document.querySelector(".tiles").addEventListener("mouseleave",function(){show(first)})}
    show(tiles[0]);
  }

  [].forEach.call(document.querySelectorAll(".fig"),function(fig){
    var flow=fig.querySelector(".flow"),st=[].slice.call(fig.querySelectorAll(".st")),say=fig.querySelector(".say p"),
        ticks=fig.querySelectorAll(".bar i"),play=fig.querySelector("[data-play]"),run=0,
        calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
    function pick(i){
      st.forEach(function(b,k){b.setAttribute("aria-pressed",k===i)});
      [].forEach.call(ticks,function(x,k){x.classList.toggle("on",k<=i)});
      say.textContent="";
      var h=document.createElement("strong");h.textContent=(i+1)+". "+st[i].dataset.title;
      say.appendChild(h);say.appendChild(document.createTextNode(st[i].dataset.text));
    }
    function mid(el){var a=el.getBoundingClientRect(),b=flow.getBoundingClientRect();var z=Z();return[(a.left-b.left+a.width/2)/z-12,(a.top-b.top+a.height/2)/z-14]}
    function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
    function fly(from,to,delay){
      if(calm||!flow.animate)return wait(200);
      var p=new Image();p.src=fig.dataset.page;p.alt="";p.className="fly px";
      var a=mid(from),b=mid(to);p.style.opacity=0;flow.appendChild(p);
      var up=Math.abs(b[0]-a[0])>40?-34:0;
      return p.animate([
        {transform:"translate("+a[0]+"px,"+a[1]+"px)",opacity:1},
        {transform:"translate("+(a[0]+b[0])/2+"px,"+((a[1]+b[1])/2+up)+"px)",opacity:1},
        {transform:"translate("+b[0]+"px,"+b[1]+"px)",opacity:1}],
        {duration:760,delay:delay,easing:"steps(14)"}).finished.then(function(){p.remove()});
    }
    function stop(){run++;flow.classList.remove("playing");play.textContent="Play";
      [].forEach.call(flow.querySelectorAll(".fly"),function(x){x.remove()})}
    st.forEach(function(b,i){b.addEventListener("click",function(){stop();pick(i)})});
    play.addEventListener("click",async function(){
      if(flow.classList.contains("playing")){stop();return}
      var me=++run,outs=[].slice.call(flow.querySelectorAll("li:not(:first-child) .f"));
      flow.classList.add("playing");play.textContent="Stop";outs.forEach(function(f){f.classList.add("wait")});
      for(var i=0;i<st.length;i++){
        pick(i);await wait(1500);if(me!==run)return;
        if(i===st.length-1)break;
        var a=st[i],b=st[i+1],jobs,af=[].slice.call(a.querySelectorAll(".f")),bf=[].slice.call(b.querySelectorAll(".f"));
        if(b.classList.contains("files"))jobs=bf.map(function(f,k){return fly(a.querySelector("img"),f.querySelector("img"),k*170).then(function(){f.classList.remove("wait")})});
        else if(a.classList.contains("files"))jobs=af.map(function(f,k){return fly(f.querySelector("img"),b.querySelector("img"),k*110)});
        else jobs=[0,1,2].map(function(k){return fly(a.querySelector("img"),b.querySelector("img"),k*190)});
        await Promise.all(jobs);if(me!==run)return;
      }
      stop();
    });
    var loop=fig.querySelector(".loop");
    if(loop){var draw=function(){
      var a=st[+loop.dataset.from-1].getBoundingClientRect(),b=st[+loop.dataset.to-1].getBoundingClientRect(),f=flow.getBoundingClientRect(),
          flat=Math.abs(a.left-b.left)>40;
      loop.classList.toggle("flat",flat);
      if(flat){var z=Z();loop.style.left=(b.left+b.width/2-f.left)/z+"px";loop.style.width=(a.left+a.width/2-b.left-b.width/2)/z+"px"}else{loop.style.left="";loop.style.width=""}
    };draw();addEventListener("resize",draw);addEventListener("load",draw)}
    pick(0);
  });

  [].forEach.call(document.querySelectorAll("iframe[data-fit]"),function(fr){
    function fit(){try{var d=fr.contentDocument;if(!d||!d.body)return;var go=function(){var r=d.querySelector(".sx-app")||d.body;fr.style.height=Math.ceil(r.getBoundingClientRect().height+2)+"px"};
      go();if(window.ResizeObserver)new ResizeObserver(go).observe(d.querySelector(".sx-app")||d.body)}catch(e){}}
    fr.addEventListener("load",fit);fit();
  });
  [].forEach.call(document.querySelectorAll("[data-for]"),function(b){b.addEventListener("click",function(){
    var fr=document.getElementById(b.dataset.for),k=b.dataset.src?"src":"w";
    [].forEach.call(b.parentNode.querySelectorAll("[data-for]"),function(x){if(!!x.dataset.src===!!b.dataset.src)x.setAttribute("aria-pressed",x===b)});
    if(k==="src"){if(fr.getAttribute("src")!==b.dataset.src)fr.src=b.dataset.src;var o=document.getElementById(fr.id+"-open");if(o)o.href=b.dataset.src;var t=document.getElementById(fr.id+"-t");if(t)t.textContent=b.textContent}
    else fr.style.width=b.dataset.w;
  })});

  /* Storyline module: scale to fit. Where the page can reach into the player, crop to the slide and drive it from the window buttons */
  [].forEach.call(document.querySelectorAll("iframe.sl"),function(fr){
    var box=fr.parentNode,btns=box.parentNode.querySelectorAll("[data-sl]"),FW=760,FH=664,X=0,Y=0,W=FW,H=FH,ready=false;
    function doc(){try{return fr.contentDocument}catch(e){return null}}
    /* the player's resume prompt, redrawn as a window; its own Yes and No do the work */
    var ask=document.createElement("div");ask.className="sl-ask";ask.hidden=true;
    ask.innerHTML='<div class="win" role="dialog" aria-label="Resume"><p class="win-t">Resume</p><p>Would you like to resume where you left off?</p><p><button type="button" class="btn">Yes</button><button type="button" class="btn">No</button></p></div>';
    if(btns.length)box.appendChild(ask);
    function theirs(i){var d=doc();return d&&d.querySelector('[id$="ResumePromptSlide_btn'+i+'"]')}
    [].forEach.call(ask.querySelectorAll("button"),function(b,i){b.addEventListener("click",function(){var p=theirs(i);if(p)p.click()})});
    function size(){if(!box.clientWidth)return;var z=Z(),sh=fr.closest(".play .shell"),rot=sh&&sh.classList.contains("rot"),cmp=sh&&(rot||innerWidth>innerHeight&&innerHeight<500);
      if(sh&&sh.classList.contains("cmp")!==!!cmp)sh.classList.toggle("cmp",!!cmp);
      var k=Math.min(box.clientWidth/W,((rot?innerWidth:innerHeight)/z-(cmp?52:84))/H);k=Math.max(k,.45);
      fr.style.transform="scale("+k+")";fr.style.left=(Math.max(0,(box.clientWidth-W*k)/2)-X*k)+"px";fr.style.top=-Y*k+"px";
      fr.style.clipPath=X||Y?"inset("+Y+"px "+(FW-X-W)+"px "+(FH-Y-H)+"px "+X+"px)":"";
      box.style.height=matchMedia("(max-width:760px)").matches&&!fr.closest(".play")?"":Math.ceil(H*k)+4+"px"}
    /* keep the frame blank until it is cropped, so the full player never shows first */
    function show(){fr.style.visibility=""}
    if(btns.length){fr.style.visibility="hidden";fr.addEventListener("load",function(){setTimeout(show,4000)})}
    function sync(){var d=doc(),s=d&&d.getElementById("slide"),r=s&&s.getBoundingClientRect();
      if(d&&d.head&&!d.getElementById("sl-css")){var c=d.createElement("style");c.id="sl-css";c.textContent=".cs-ResumePromptSlide{opacity:0!important}";d.head.appendChild(c)}
      if(btns.length&&r&&r.width&&d.getElementById("next")&&(r.x!==X||r.y!==Y||r.width!==W||r.height!==H)){X=r.x;Y=r.y;W=r.width;H=r.height;size();ready=true;show()}
      var y=theirs(0);ask.hidden=!(y&&y.getClientRects().length&&d.defaultView.getComputedStyle(y).visibility!=="hidden");
      [].forEach.call(btns,function(b){var p=ready&&ask.hidden&&d&&d.getElementById(b.dataset.sl),on=!!(p&&p.getClientRects().length&&d.defaultView.getComputedStyle(p).visibility!=="hidden");
        b.hidden=!on;if(on)b.disabled=p.disabled||/disabled/.test(p.className)})}
    [].forEach.call(btns,function(b){b.addEventListener("click",function(){var d=doc(),p=d&&d.getElementById(b.dataset.sl);if(p)p.click()})});
    var turn=box.parentNode.querySelector("[data-rot]");
    if(turn){turn.hidden=!matchMedia("(pointer:coarse)").matches;turn.addEventListener("click",function(){fr.closest(".shell").classList.toggle("rot");size()})}
    size();addEventListener("resize",size);addEventListener("load",size);
    if(btns.length)setInterval(sync,50);
  });
  /* switchable simulations: one shared height (the tallest), and no repeat of the name the tab already shows */
  [].forEach.call(document.querySelectorAll("iframe[data-same]"),function(fr){
    var box=fr.parentNode,max=0,wide=0;box.style.position="relative";box.style.overflow="hidden";
    var all=[fr].concat(fr.dataset.same.split(",").map(function(src){var g=document.createElement("iframe");g.setAttribute("aria-hidden","true");g.tabIndex=-1;
      g.style.cssText="position:absolute;left:0;top:0;height:10px;visibility:hidden;border:0";g.src=src;box.appendChild(g);return g}));
    setInterval(function(){
      if(fr.clientWidth!==wide){wide=fr.clientWidth;max=0}
      all.forEach(function(f){var d=f.contentDocument,r=d&&d.querySelector(".sx-app");if(!r)return;
        if(!d.getElementById("embed-css")){var c=d.createElement("style");c.id="embed-css";c.textContent="h1{display:none!important}";d.head.appendChild(c)}
        max=Math.max(max,Math.ceil(r.getBoundingClientRect().height)+2)});
      if(max)fr.style.height=max+"px";
    },150);
  });
})();
