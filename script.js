// Получаем окно заказа со страницы
var orderWindow = document.getElementById("orderWindow");

// Открываем окно заказа
function openOrder() {
    orderWindow.style.display = "flex";
}

// Закрываем окно заказа
function closeOrder() {
    orderWindow.style.display = "none";
}

// Подставляем выбранное блюдо в форму
function chooseItem(itemName) {
    openOrder();
    document.getElementById("customerItem").value = itemName;
}

// Находим форму
var orderForm = document.getElementById("orderForm");

// Обрабатываем отправку формы
orderForm.addEventListener("submit", function(event) {
    // Не даём странице перезагрузиться
    event.preventDefault();

    // Получаем значения из полей
    var name = document.getElementById("customerName").value;
    var phone = document.getElementById("customerPhone").value;
    var item = document.getElementById("customerItem").value;
    var count = document.getElementById("customerCount").value;
    var comment = document.getElementById("customerComment").value;

    // Проверяем, заполнены ли основные поля
    if (name == "" || phone == "" || item == "") {
        alert("Пожалуйста, заполни все обязательные поля!");
    } else {
        // Показываем подтверждение заказа
        document.getElementById("orderResult").innerHTML =
            "Спасибо, " + name + "! Твой заказ: " + item +
            ". Количество: " + count +
            ". Мы свяжемся с тобой по номеру " + phone + ".";

        // Показываем заказ в консоли браузера
        console.log("Новый заказ");
        console.log("Имя: " + name);
        console.log("Телефон: " + phone);
        console.log("Заказ: " + item);
        console.log("Количество: " + count);
        console.log("Комментарий: " + comment);

        alert("Заказ оформлен! Спасибо!");
        orderForm.reset();
    }
});
