const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteIcons = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalPrice = document.getElementsByClassName("total");

plusBtns.forEach(plusBtn => {
    plusBtn.addEventListener("click", () => {
        plusBtn.nextElementSibling.textContent = Number(plusBtn.nextElementSibling.textContent) + 1;
        let current = plusBtn.parentElement.parentElement.querySelector(".unit-price").textContent.trim().split(" ")[0];
        const lastTotalPrice = Number(totalPrice[0].textContent.trim().split(" ")[0])+ Number(current);
        totalPrice[0].textContent = " " + lastTotalPrice + " $ ";
    })
})

minusBtns.forEach(minusBtn => {
    minusBtn.addEventListener("click", () => {
        if (Number(minusBtn.previousElementSibling.textContent > 0)) {
            minusBtn.previousElementSibling.textContent = Number(minusBtn.previousElementSibling.textContent) - 1;
            let current = minusBtn.parentElement.parentElement.querySelector(".unit-price").textContent.trim().split(" ")[0];
            const lastTotalPrice = Number(totalPrice[0].textContent.trim().split(" ")[0]) - Number(current);
            totalPrice[0].textContent = " " + lastTotalPrice + " $ ";
        }
    })
})

deleteIcons.forEach(deleteIcon => {
    deleteIcon.addEventListener("click", () => {
        deleteIcon.parentElement.parentElement.parentElement.parentElement.remove();
    })
})

heartBtns.forEach(heartBtn => {
    heartBtn.addEventListener("click", () => {
        heartBtn.style.color = heartBtn.style.color !== "red" ? "red" : "initial";
    })
})