
let btncards = document.getElementsByClassName('btn-card');
for (const btnCard of btncards) {
    btnCard.addEventListener('click', function () {
        const cardImg = btnCard.parentNode.parentNode.parentNode.children[0].children[0].src;
        const pName = btnCard.parentNode.parentNode.children[1].innerHTML;
        const pPrice = btnCard.parentNode.parentNode.children[2].innerHTML;
        const cardStor = document.getElementById('card-stor');
        const newDiv = document.createElement('div')
        newDiv.innerHTML = `
    <div class="flex justify-between items-center bg-[#f8f8f8] rounded-lg p-3">
                    <img src="${cardImg}" alt="" class="w-16">
                    <div>
                        <h1 class="font-semibold">${pName}</h1>
                        <p class="text-xs">${pPrice}</p>
                    </div>
                </div>

    `
        cardStor.appendChild(newDiv)

        let totalPrice = parseInt(document.getElementById('totalPrice').innerText);
        const price = parseInt(pPrice)
        const total = totalPrice + price ;
        document.getElementById('totalPrice').innerText = total
        console.log(totalPrice, price, total)

        let quantity = parseInt(document.getElementById('quantity').innerText)
        document.getElementById('quantity').innerText = quantity + 1 ;


    })
}

