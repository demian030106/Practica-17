console.log("1.- Inicio");

setTimeout(function(){
    console.log("2.- Pasaron tres segundos");
}, 3000);
console.log("3.- Fin");

function prepararCafe(callback){
    console.log("Preparando cafe");
    setTimeout(function(){
        console.log("Cafe listo");
        callback();
    },3000)
}


prepararCafe(function(){
    console.log("Ahora si, a desayunar")
})