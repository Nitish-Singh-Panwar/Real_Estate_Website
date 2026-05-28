let buttons = document.querySelectorAll(".buy-btn");
buttons.forEach(function(button){
    button.addEventListener("click",
        function(){
            alert("property purchase Request send !");
        })
})