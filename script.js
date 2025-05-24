 var btn=document.querySelector("button")
 var img=document.querySelector("img")
  
btn.addEventListener('click',function(){
   
    
    var x=Math.random()*100
    var y=Math.random()*100
    img.style.left=x+'%'
    img.style.top=y+'%'
})