(function(){
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function jd(id){var e=document.getElementById(id);return e?JSON.parse(e.textContent):null}
// click-to-load YouTube (no-cookie domain)
$$('.embed button').forEach(function(b){b.addEventListener('click',function(){
 var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.id+'?autoplay=1&rel=0';
 f.title=b.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;
 b.parentNode.replaceChild(f,b);f.focus&&f.focus();});});
// film filter
var fs=$('#film-search');
if(fs){var ft=$('#film-topic'),cnt=$('#film-count');
 function filt(){var q=fs.value.trim().toLowerCase(),t=ft.value,n=0;
  $$('.film').forEach(function(c){var ok=(!t||c.dataset.topics.indexOf(' '+t+' ')>-1)&&(!q||c.dataset.text.indexOf(q)>-1);c.hidden=!ok;if(ok)n++;});
  cnt.textContent=n+' of '+$$('.film').length+' films';}
 fs.addEventListener('input',filt);ft.addEventListener('change',filt);filt();}
// compare
var cd=jd('compare-data');
if(cd){var box=$('#cmp-pick'),out=$('#cmp-out'),msg=$('#cmp-msg');
 cd.models.forEach(function(m,i){var l=document.createElement('label');l.innerHTML='<input type="checkbox" value="'+i+'"> '+m.name;box.appendChild(l);});
 function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
 function render(){var sel=$$('input:checked',box).map(function(x){return cd.models[+x.value]});
  $$('input',box).forEach(function(x){x.disabled=!x.checked&&sel.length>=3;});
  if(sel.length<2){out.innerHTML='';msg.textContent='Pick two or three models.';return;}
  msg.textContent=sel.length+' models selected. A dash means the manufacturer document we read does not give that value.';
  var keys=[];sel.forEach(function(m){Object.keys(m.specs).forEach(function(k){if(keys.indexOf(k)<0)keys.push(k)})});
  var h='<table><thead><tr><th scope="col">Parameter</th>'+sel.map(function(m){return '<th scope="col">'+esc(m.name)+'</th>'}).join('')+'</tr></thead><tbody>';
  keys.forEach(function(k){h+='<tr><th scope="row">'+esc(k)+'</th>'+sel.map(function(m){var v=m.specs[k];
   if(!v)return '<td>&mdash;</td>';var s=cd.sources[v.s];
   return '<td>'+esc(v.v)+'<span class="src"><a href="'+esc(s.url)+'" rel="noopener">'+esc(s.title)+'</a>, '+esc(v.loc)+'</span></td>'}).join('')+'</tr>'});
  out.innerHTML=h+'</tbody></table>';}
 box.addEventListener('change',render);render();}
// quiz
var qd=jd('quiz-data');
if(qd){var qa=$('#quiz'),done=0,right=0,sc=$('#score');
 qd.forEach(function(q,i){var d=document.createElement('div');d.className='q';
  var h='<fieldset><legend>'+(i+1)+'. '+q.q+'</legend>';
  q.o.forEach(function(o,j){h+='<label class="opt"><input type="radio" name="q'+i+'" value="'+j+'"> '+o+'</label>'});
  d.innerHTML=h+'</fieldset><div class="ans" hidden aria-live="polite"></div>';qa.appendChild(d);
  $$('input',d).forEach(function(r){r.addEventListener('change',function(){
   var a=$('.ans',d);if(!a.hidden)return;var ok=+r.value===q.a;done++;if(ok)right++;
   a.hidden=false;a.className='ans'+(ok?'':' bad');
   a.innerHTML='<strong>'+(ok?'Correct.':'Not quite. Correct answer: '+q.o[q.a]+'.')+'</strong> '+q.e+' <a href="'+q.u+'" rel="noopener">Source</a>';
   $$('input',d).forEach(function(x){x.disabled=true});
   sc.textContent='Score: '+right+' of '+done+' answered, '+qd.length+' questions in total.';});});});}
})();
