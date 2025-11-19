function percentage(){
    var total_marks=document.getElementById("tm").value;
    var obt_marks=document.getElementById("om").value;
    var percent=(obt_marks*100)/total_marks;
    document.getElementById("percent").value=percent;

}
function dispaly(){
    alert("Regestered Successfully");
}