var guage = document.querySelector('.guage')
var plus = document.querySelector('.btn1')
var check = document.querySelector('.btn2')
var minus = document.querySelector('.btn3')
var snd = document.querySelector('.snd')







guage.style.height = '63px'
var count = 0
var count2 = 0

function down(){
    count-=21
    var count2 = count+63
    guage.style.height = count2 + 'px'
    console.log(count)
    snd.src = 'snd-up1.wav'
}

function up(){
    count+=21
    count2 = count+63
    guage.style.height = count2 + 'px'
    console.log(count)
    snd.src = 'snd-up1.wav'

}


function limitPlus(){
    if (count == 294){

        plus.removeEventListener('click', up)
    }

    if (count != 294){
        plus.addEventListener('click', up)
    }
}

function limitMinus(){
    if (count == 0){
        minus.removeEventListener('click', down)
    }
    if (count != 0){
        minus.addEventListener('click', down)
    }
}





setInterval(limitMinus)
setInterval(limitPlus)