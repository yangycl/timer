"use strict";
function err(err_message) {
    throw new Error(err_message);
}
const inputele = $("#inputdate").length == 0 ? err("找不到#inputdate") : $("#inputdate");
const buttonele = $("#setup").length == 0 ? err("找不到#setup的button") : $("#setup");
buttonele.on("click", function () {
    const val = inputele.val();
    const inputval = typeof val === "string" ? val : err("inputele.val()不是字串");
    const targetTime = new Date(inputval).getTime();
    const now = Date.now();
    const diff = targetTime - now;
    setTimeout(() => {
        alert("時間到!");
    }, diff);
});
