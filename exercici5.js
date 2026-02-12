let velda = new Audio("./mus/velda.mp3")
document.getElementById("musica1").addEventListener("click", function(){
    velda.play(); 
})
document.getElementById("musica1stop").addEventListener("click", function(){
    velda.pause(); 
})

let hist = new Audio("./mus/hist.mp3")
document.getElementById("musica2").addEventListener("click", function(){
    hist.play(); 
})
document.getElementById("musica2stop").addEventListener("click", function(){
    hist.pause(); 
})

let bum = new Audio("./mus/bum.mp3")
document.getElementById("musica3").addEventListener("click", function(){
    bum.play(); 
})
document.getElementById("musica3stop").addEventListener("click", function(){
    bum.pause(); 
})

let sky = new Audio("./mus/sky.mp3")
document.getElementById("musica4").addEventListener("click", function(){
    sky.play(); 
})
document.getElementById("musica4stop").addEventListener("click", function(){
    sky.pause(); 
})

document.addEventListener("keydown",function(e){
    if(e.key == "a"){
        console.log("a")
        let so = new Audio("./son/aplausos.mp3");
        so.play();
    }
    if(e.key == "e"){
        let so = new Audio("./son/enrique.mp3");
        so.play();
    }     
    if(e.key == "r"){
        let so = new Audio("./son/retroceso.mp3");
        so.play();
    }  
    if(e.key == "z"){
        let so = new Audio("./son/rizz.mp3");
        so.play();
    }  
    if(e.key == "h"){
        let so = new Audio("./son/hola.mp3");
        so.play();
    }  
    if(e.key == "c"){
        let so = new Audio("./son/calvo.mp3");
        so.play();
    }  
    if(e.key == "f"){
        let so = new Audio("./son/fah.mp3");
        so.play();
    }  
    if(e.key == "b"){
        let so = new Audio("./son/bocina.mp3");
        so.play();
    }  
    if(e.key == "m"){
        let so = new Audio("./son/mibombo.mp3");
        so.play();
    }  
    if(e.key == "p"){
        let so = new Audio("./son/ph.mp3");
        so.play();
    }  
    if(e.key == "x"){
        let so = new Audio("./son/explosion.mp3");
        so.play();
    }  
    if(e.key == "g"){
        let so = new Audio("./son/grefg.mp3");
        so.play();
    }  
})
