document.querySelectorAll('button[data-page]').forEach(function(btn){btn.addEventListener('click',function(){
document.querySelectorAll('button[data-page]').forEach(function(b){b.classList.toggle('active',b===btn)});
document.querySelectorAll('.page').forEach(function(p){p.classList.toggle('active',p.id===btn.dataset.page)});
window.scrollTo({top:0,behavior:'smooth'});
});});
