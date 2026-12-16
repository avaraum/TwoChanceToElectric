// База данных деталей:
// basePrice — цена рабочей детали за 1 шт (руб.)
// weight — вес 1 шт (кг)
// metalsShare — доля металлов, извлекаемых в оборот
const PARTS = {
    pcb:     { name: 'Плата', basePrice: 650, weight: 0.12, metalsShare: 0.30 },
    screen:  { name: 'Экран', basePrice: 900, weight: 0.09, metalsShare: 0.10 },
    battery: { name: 'Аккумулятор', basePrice: 220, weight: 0.06, metalsShare: 0.20 },
    chip:    { name: 'Чип / память', basePrice: 700, weight: 0.02, metalsShare: 0.45 },
    psu:     { name: 'Блок питания / провода', basePrice: 180, weight: 0.35, metalsShare: 0.55 },
    case:    { name: 'Корпус / механика', basePrice: 90, weight: 0.50, metalsShare: 0.35 }
};

function openTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Обработка загрузки фото детали
const photoInput = document.getElementById('partPhoto');
const preview = document.getElementById('photoPreview');
const fileInfo = document.getElementById('fileInfo');
const uploadBox = document.getElementById('uploadBox');

function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        preview.src = e.target.result;
        preview.style.display = 'block';

        const sizeKb = (file.size / 1024).toFixed(1);
        // Проверяем реальные размеры изображения
        const img = new Image();
        img.onload = () => {
            fileInfo.innerHTML = `
                Файл: ${file.name}<br>
                Разрешение: ${img.width}×${img.height} px<br>
                Размер: ${sizeKb} КБ
            `;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

photoInput.addEventListener('change', (e) => {
    handleFile(e.target.files[0]);
});

uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.style.borderColor = '#2e7d32';
});

uploadBox.addEventListener('dragleave', () => {
    uploadBox.style.borderColor = '#9bb89c';
});

uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.style.borderColor = '#9bb89c';
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
});

// Расчёт оценки детали (строго детерминированный)
function calculatePart() {
    const typeKey = document.getElementById('partType').value;
    const stateMult = parseFloat(document.getElementById('partState').value);
    const qty = parseInt(document.getElementById('partQty').value, 10) || 1;
    const photo = photoInput.files[0];

    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');

    if (!photo) {
        resultBox.style.display = 'block';
        resultText.innerHTML = `
            <p style="font-size: 15px; line-height: 1.6;">
                Для оценки детали сначала загрузите её фотографию.
            </p>
        `;
        return;
    }

    const part = PARTS[typeKey];
    const totalWeight = part.weight * qty;

    // Стоимость: базовая цена * коэффициент состояния * количество
    const estimatedPrice = Math.round(part.basePrice * stateMult * qty);

    // Цветные металлы, которые вернутся в оборот
    const metalsRecovered = totalWeight * part.metalsShare;

    // Предотвращённые выбросы CO2 (коэффициент 4 кг CO2 на 1 кг e-waste)
    const co2Saved = totalWeight * 4;

    resultBox.style.display = 'block';
    resultText.innerHTML = `
        <div class="result-row">
            <span>Деталь:</span>
            <b>${part.name}</b>
        </div>
        <div class="result-row">
            <span>Количество:</span>
            <b>${qty} шт.</b>
        </div>
        <div class="result-row">
            <span>Общий вес:</span>
            <b>${totalWeight.toFixed(2)} кг</b>
        </div>
        <div class="result-row">
            <span>Предварительная стоимость:</span>
            <b style="color:#2e7d32; font-size:18px;">${estimatedPrice} руб.</b>
        </div>
        <div class="result-row">
            <span>Возврат металлов в оборот:</span>
            <b>${metalsRecovered.toFixed(2)} кг</b>
        </div>
        <div class="result-row">
            <span>Предотвращено выбросов CO₂:</span>
            <b>${co2Saved.toFixed(1)} кг</b>
        </div>
        <p class="result-note">
            Расчёт основан на типе детали, её состоянии и количестве. Фотография прикреплена к заявке для подтверждения состояния.
        </p>
    `;
}
