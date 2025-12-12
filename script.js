var text = document.getElementById('description');

var num= document.getElementById('count');
//const
const maxChar = 250;

document.addEventListener('input', function(){
    const currentLen =text.value.length;

num.textContent = `${currentLen}/${maxChar}`;

if(currentLen >= maxChar){
    text.classList.add('limit');
    count.classList.add('limit')
}else{
    count.classList.remove('limit');
}

});
