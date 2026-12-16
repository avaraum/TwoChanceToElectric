// Переключение вкладок
function openTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Нормальный математический расчет
function calculateEco() {
    // Получаем значения из формы
    const weightPerItem = parseFloat(document.getElementById('deviceType').value); // Вес 1 шт в кг
    const stateMultiplier = parseFloat(document.getElementById('deviceState').value); // Коэффициент состояния
    const qty = parseInt(document.getElementById('qty').value) || 1; // Количество
    
    // Считаем общий вес
    const totalWeight = weightPerItem * qty;

    // 1. ЦЕНА
    // Базовый лом: 300 руб/кг. Рабочие детали умножаются на коэффициент состояния.
    const basePricePerKg = 300;
    // Формула: Вес * Базовая цена * (1 + Коэффициент состояния)
    const estimatedPrice = Math.round(totalWeight * basePricePerKg * (1 + stateMultiplier));

    // 2. CO2 (4 кг CO2 на 1 кг e-waste)
    const co2Saved = (totalWeight * 4).toFixed(1);

    // 3. МЕТАЛЛЫ (25% выхода)
    const metalsRecovered = (totalWeight * 0.25).toFixed(2);

    // Вывод результата
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');

    resultBox.style.display = 'block';
    
    resultText.innerHTML = `
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 10px;">
            <span>Общий вес партии:</span>
            <b>${totalWeight.toFixed(2)} кг</b>
        </div>
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 10px;">
            <span>Предварительная стоимость:</span>
            <b style="color: #2e7d32; font-size: 18px;">${estimatedPrice} руб.</b>
        </div>
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #ddd; padding-bottom: 10px; margin-bottom: 10px;">
            <span>Предотвращено выбросов CO₂:</span>
            <b>${co2Saved} кг</b>
        </div>
        <div style="display: flex; justify-content: space-between;">
            <span>Возвращено металлов в оборот:</span>
            <b>${metalsRecovered} кг</b>
        </div>
    `;
}