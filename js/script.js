const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteIcons = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalPrice = document.getElementsByClassName("total");

// listening to clicks on the plus buttons
plusBtns.forEach(plusBtn => {
    plusBtn.addEventListener("click", () => {
        plusBtn.nextElementSibling.textContent = Number(plusBtn.nextElementSibling.textContent) + 1;
        let current = plusBtn.parentElement.parentElement.querySelector(".unit-price").textContent.trim().split(" ")[0];
        const lastTotalPrice = Number(totalPrice[0].textContent.trim().split(" ")[0])+ Number(current);
        totalPrice[0].textContent = " " + lastTotalPrice + " $ ";
    })
})

// listening to clicks on the minus buttons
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

// listening to clicks on the delete buttons
deleteIcons.forEach(deleteIcon => {
    deleteIcon.addEventListener("click", () => {
        const quantity = Number(deleteIcon.parentElement.parentElement.querySelector("div span.quantity").textContent);
        const price = Number(deleteIcon.parentElement.parentElement.querySelector(".unit-price").textContent.split(" ")[0]);
        const amount = quantity * price;
        const lastTotalPrice = Number(totalPrice[0].textContent.trim().split(" ")[0]) - amount;
        document.getElementsByClassName("total")[0].textContent = " " + lastTotalPrice + " $ ";
        deleteIcon.parentElement.parentElement.parentElement.parentElement.remove();
    })
})

// listening to click on the heart buttons
heartBtns.forEach(heartBtn => {
    heartBtn.addEventListener("click", () => {
    // toggle heart color between red and default
        heartBtn.style.color = heartBtn.style.color !== "red" ? "red" : "initial";
    })
})