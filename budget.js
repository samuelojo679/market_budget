
let balance = JSON.parse(localStorage.getItem('Balance')) || 0;
let list = JSON.parse(localStorage.getItem('item')) || [];

function enter() {
    let display = document.getElementById("display");

    balance = Number(document.getElementById("budget").value);


    display.textContent = balance;
      localStorage.setItem('Balance', JSON.stringify(balance))
    document.getElementById("budget").value = "";
    document.getElementById("display").textContent = balance;

}

function show() {
    let items = document.getElementById("items").value;
    let price = Number(document.getElementById("amount").value);

    if (balance < price) {
        alert("Insufficient Balance");
        return;
    }

    balance = balance - price;


    list.push({
        name: items,
        price: price
    });
    localStorage.setItem('item', JSON.stringify(list))
  


    displaylist();

    document.getElementById("display").textContent = balance;

    document.getElementById("items").value = "";
    document.getElementById("amount").value = "";
}

function displaylist() {
    let show = document.getElementById("show");

    show.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        show.innerHTML +=
            (i + 1) + ". " + list[i].name + " - $" + list[i].price +
            '<button class="delete-item" type="button" onclick="deleteitem(' + i + ')">' +
            'Delete item' +
            '</button><br>';
    }
}

function deleteitem(index) {
    let deletedprice = list[index].price;

    balance = balance + deletedprice;

    list.splice(index, 1);
    localStorage.setItem('item', JSON.stringify(list))


    displaylist();

    document.getElementById("display").textContent = balance;
}
displaylist()
document.getElementById("display").textContent = balance;