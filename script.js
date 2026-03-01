document.getElementById('investment-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const initialAmount = parseFloat(document.getElementById('initial-amount').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value) / 100;
    const years = parseInt(document.getElementById('years').value);
    
    if (isNaN(initialAmount) || isNaN(interestRate) || isNaN(years) || initialAmount <= 0 || interestRate < 0 || years <= 0) {
        document.getElementById('error-message').innerText = 'Por favor, insira valores válidos.';
        document.getElementById('error-message').classList.remove('hidden');
        return;
    }

    const finalAmount = initialAmount * Math.pow(1 + interestRate, years);
    const profit = finalAmount - initialAmount;
    
    document.getElementById('final-amount').innerText = `Montante Final: R$ ${finalAmount.toFixed(2)}`;
    document.getElementById('profit').innerText = `Lucro: R$ ${profit.toFixed(2)}`;
    document.getElementById('result').classList.remove('hidden');
    document.getElementById('error-message').classList.add('hidden');
});