function convertCurrency(){
    let amount = document.getElementById('amount').value;
    let from = document.getElementById('from').value;
    let to = document.getElementById('to').value;

    if(amount === "" || amount <= 0){
        alert("Введите корректную сумму");
        return;
    }

    fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
        .then(res => res.json())
        .then(data => {
            let rate = data.rates[to];
            let result = (amount * rate).toFixed(2);

            document.getElementById('result').innerHTML =
                `${amount} ${from} = ${result} ${to}`;
        })
        .catch(() => alert('Ошибка загрузки курса'));
}