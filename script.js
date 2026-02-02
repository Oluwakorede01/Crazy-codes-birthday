const text =`HAPPY BIRTHDAY CRAZY CODES 🎂



Your consistency, discipline and problem solving mindset are inspiring

May your code compile on the first run,
your bugs be minimal,
and your impact remain massive.

Keep building. Keep leading 🚀
`

let index = 0;
const speed = 40;
const messageEl = document.getElementById("message");
const title= document.getElementById('title');

function typeMessage(){
  if(index < text.length){
    messageEl.textContent += text.charAt(index);
    index++;
    setTimeout(typeMessage, speed);
  }
  
}

function replayMessage(){
  index = 0;
  messageEl.textContent = "";
  typeMessage();
}

