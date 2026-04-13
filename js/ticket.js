function cost(){
    let withdrawal = Number(document.getElementById("withdrawal").value);
    let amount = Number(document.getElementById("balance").textContent);
    let show;
    if (withdrawal > amount){
        show= "denied";
    }else if(withdrawal  > 0){
        show = "aprovedd";
    }else{
        show = "blocked";
    }
    document.getElementById("cost").textContent = show;
}