/* Collection filter: adds a two-handle price slider that stays in step with the Fra/Til boxes. */
(function(){
  var form=document.getElementById('filters');if(!form||!form.min||!form.max)return;
  var top=Math.max(1,Math.ceil(parseFloat(form.max.max)||0));
  var box=document.createElement('div');box.className='fslide';
  box.innerHTML='<i></i><input type="range" min="0" max="'+top+'" step="1" value="0" aria-label="Fra"><input type="range" min="0" max="'+top+'" step="1" value="'+top+'" aria-label="Til">';
  form.querySelector('.frange').parentNode.insertBefore(box,form.querySelector('.frange'));
  var lo=box.children[1],hi=box.children[2],fill=box.firstChild;
  function paint(){var a=+lo.value/top*100,b=+hi.value/top*100;fill.style.left=a+'%';fill.style.right=(100-b)+'%';}
  function fromSlider(e){
    if(+lo.value>+hi.value){if(e.target===lo)lo.value=hi.value;else hi.value=lo.value;}
    form.min.value=+lo.value>0?lo.value:'';form.max.value=+hi.value<top?hi.value:'';paint();
  }
  function fromBoxes(){
    var a=parseFloat(form.min.value),b=parseFloat(form.max.value);
    lo.value=isNaN(a)?0:Math.min(Math.max(a,0),top);hi.value=isNaN(b)?top:Math.min(Math.max(b,0),top);paint();
  }
  lo.addEventListener('input',fromSlider);hi.addEventListener('input',fromSlider);
  form.min.addEventListener('input',fromBoxes);form.max.addEventListener('input',fromBoxes);
  form.addEventListener('reset',function(){setTimeout(fromBoxes,0);});
  var r=form.querySelector('[data-reset-price]');if(r)r.addEventListener('click',function(){setTimeout(fromBoxes,0);});
  paint();
})();
