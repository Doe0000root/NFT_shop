const cardwrap = document.querySelector('.card_1');
const cardrestore = document.querySelector('.buttonleft_restore')
const restore_card = document.querySelector('.test')
let data = [
    { id: 'time1', cardName: 'Surgeon, Daily Rife', src: "tree-736885_640.png", price: 190 },
    { id: 'time2', cardName: 'Surgeon, Jane Rife', src: "pexels-pixabay-531880.png", price: 490 },
    { id: 'time3', cardName: 'Surgeon, Ember Rife', src: "3.png", price: 190 },
]




function deleteCard(id){
    data = data.filter((item) => item.id != id);
    renderCards(data);
}

function renderCards(data){
    cardwrap.innerHTML = '';
    data.forEach((item) => {
        cardwrap.insertAdjacentHTML('beforeend', `
        <div class="card_lay" id="parent-id">
                <img class="delete_but" src="OOjs_UI_icon_close.svg.png" alt="" srcset=""  data-id="${item.id}">
                <img class="show_image" src=${item.src} alt="image" srcset="" data-title="test">
                <span class = 'text_card' title="${item.cardName}">${item.cardName}</span>
                <p class="end_text end_text_pad">Ending In:</p>
                <p id =${item.id} class="end_text">03:24:56</p>
                <span class="btn_amount">${item.price}ETH</span>
                <button class="buttonleft1"  onclick="window.location.href='https://apple.com';">
                    Place a bid
                </button>
            </div>
    `)

    })
}
renderCards(data)





let searchInput = document.querySelector('.search_bar input');


searchInput.addEventListener('keydown', function (event) {
    if (event.keyCode === 13) {
        search(this.value);
    }
})

function search(value) {
    if (value.length === 0) {
        renderCards(data);
    } else {
        let serchData = data.filter((item) => item.cardName.toLocaleLowerCase().includes(value.toLocaleLowerCase()));
        renderCards(serchData);
    }
}
