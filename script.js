console.log('hello');

var eyes = document.getElementById('eyes');
var monster = document.getElementById('monster')
var match = document.getElementsByTagName('cursor');
var audioMatch = new Audio("torchlitthenblownout-42805-cut.wav");
audioMatch.load();


//allumer l'allumette
function switchLight(){
    audioMatch.play();//bruit d'allumette
    console.log("switch");
    if(!document.getElementById('#toggle:unchecked')){
        document.body.style.cursor="url('alumette-on.png'), grab";//allumette enflammée dans le body
        document.getElementsByTagName('label').cursor="url('alumette-on.png'), grab";//allumette enflammée sur l'image
        console.log("allumé");//vérification
        eyes.style.display = "flex";//apparition des monstres
    } else {
        document.body.style.cursor="url('alumette30.png'), grab";//allumette éteinte dans le body
        document.getElementsByTagName('img').cursor="url('alumette30.png'), grab";//allumete éteinte sur l'image
        console.log("éteint");//vérification
        eyes.style.display = "none";//disparition des monstres
    }
};


//bruit d'allumette
// $(document).ready(function() {
    
//     var audio  = new Audio('https://s3-us-west-2.amazonaws.com/s.cdpn.io/242518/click.mp3');
//     var audio2 = new Audio('https://s3-us-west-2.amazonaws.com/s.cdpn.io/242518/clickUp.mp3')
  
//     $(".matchbox").mousedown(function() {
//       audio2.load();
//       audio2.play();
//     });
      
//     $(".matchbox").mouseup(function() {
//       audio.load();
//       audio.play();
//     });
//   });





function switchLight2(){
    console.log("switch2");
    switch(document.getElementById('#toggle')){
    case(!document.getElementById('#toggle:checked')): 
        document.body.style.cursor="url('alumette-on.png'), grab";
        console.log("allumé");
        eyes.style.opacity = "1";
        break;
    case(document.getElementById('#toggle:checked')): 
        document.body.style.cursor="url('alumette30.png'), grab";
        console.log("éteint");
        break;
    default: 
        console.log('default')
    }
};