document.addEventListener('click',function(e){var a=e.target.closest('[data-demo]');if(!a)return;e.preventDefault();
var t=document.querySelector('.toast');t.textContent=t.dataset.msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},3200)});
