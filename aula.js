/* Quiz compartilhado: <section class="slide quiz"> com .op[data-certa] e .qz-fb[data-ok][data-no].
   Placar: elemento #pontos no slide "fim". */
(function(){
  const acertos = new Set();
  const cores = ["#0A8A94","#C26A00","#D7141D","#14a06a","#111"];
  function confete(slide, x, y){
    for(let i=0;i<40;i++){
      const c=document.createElement("div"); c.className="confete";
      c.style.background=cores[i%cores.length]; c.style.left=x+"px"; c.style.top=y+"px";
      slide.appendChild(c);
      const a=Math.random()*Math.PI*2, v=200+Math.random()*350;
      c.animate([{transform:"translate(0,0) rotate(0)",opacity:1},
        {transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v+300}px) rotate(${Math.random()*720}deg)`,opacity:0}],
        {duration:1300+Math.random()*600,easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish=()=>c.remove();
    }
  }
  const quizzes=document.querySelectorAll(".quiz");
  quizzes.forEach(q=>{
    const fb=q.querySelector(".qz-fb");
    q.querySelectorAll(".op").forEach(op=>op.addEventListener("click",e=>{
      e.stopPropagation();
      if(q.dataset.feito) return; q.dataset.feito=1;
      const ok=op.hasAttribute("data-certa");
      op.classList.add(ok?"certa":"errada");
      if(!ok) setTimeout(()=>q.querySelector("[data-certa]").classList.add("certa"),500);
      fb.textContent=ok?fb.dataset.ok:fb.dataset.no; fb.classList.add("show");
      if(ok){ acertos.add(q.id); const r=op.getBoundingClientRect(), s=q.getBoundingClientRect(), k=s.width/1600;
        confete(q,(r.left-s.left+r.width/2)/k,(r.top-s.top+r.height/2)/k); }
    }));
  });
  Deck.on("fim",{entra(){ const p=document.getElementById("pontos"); if(p) p.textContent=acertos.size+" de "+quizzes.length+" 🎯"; }});
  window.Aula={confete};
})();
