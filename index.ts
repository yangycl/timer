function err (err_message:string):never{
    throw new Error(err_message);
}
const inputele:JQuery|never = $("#inputdate").length == 0?err("找不到#inputdate"):$("#inputdate");
const buttonele:JQuery|never = $("#setup").length == 0 ? err("找不到#setup的button") : $("#setup");
buttonele.on("click",function(){
    const val = inputele.val();
    const inputval: string = typeof val === "string" ? val : err("inputele.val()不是字串");
    const targetTime :number = new Date(inputval).getTime();
    const now :number = Date.now();
    const diff = targetTime - now;
    setTimeout(() => {
        alert("時間到!");
    }, diff);
});