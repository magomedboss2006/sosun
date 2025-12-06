// Данные товаров
const productsData = {
    // Комплектующие (оставляем как есть)
    gpu: [
        {
            name: "NVIDIA RTX 4090 24GB",
            specs: ["24GB GDDR6X", "CUDA ядер: 16384", "Тактовая частота: 2.52 GHz", "Память: 384-bit"],
            price: "189 990 ₽"
        },
        {
            name: "AMD Radeon RX 7900 XTX",
            specs: ["24GB GDDR6", "Тактовая частота: 2.3 GHz", "HDMI 2.1", "PCIe 4.0"],
            price: "129 990 ₽"
        },
        {
            name: "NVIDIA RTX 4080 SUPER",
            specs: ["16GB GDDR6X", "DLSS 3", "4K Gaming", "732 GB/s"],
            price: "119 990 ₽"
        },
        {
            name: "NVIDIA RTX 4070 Ti",
            specs: ["12GB GDDR6X", "DLSS 3", "1440p Gaming", "7680 ядер"],
            price: "89 990 ₽"
        },
        {
            name: "AMD Radeon RX 7800 XT",
            specs: ["16GB GDDR6", "Ray Tracing", "FSR 3", "3840 ядер"],
            price: "64 990 ₽"
        },
        {
            name: "NVIDIA RTX 4060 Ti",
            specs: ["8GB GDDR6", "DLSS 3", "1080p Gaming", "4352 ядра"],
            price: "49 990 ₽"
        },
        {
            name: "AMD Radeon RX 7700 XT",
            specs: ["12GB GDDR6", "FSR 3", "3456 ядер", "54 МБ кэш"],
            price: "42 990 ₽"
        },
        {
            name: "NVIDIA RTX 4060",
            specs: ["8GB GDDR6", "3072 ядра", "DLSS 3", "1080p Ultra"],
            price: "38 990 ₽"
        },
        {
            name: "AMD Radeon RX 7600",
            specs: ["8GB GDDR6", "32 МБ Infinity Cache", "2048 ядер", "1080p Gaming"],
            price: "32 990 ₽"
        },
        {
            name: "NVIDIA RTX 3050",
            specs: ["8GB GDDR6", "2560 ядер", "Ray Tracing", "1080p Ready"],
            price: "28 990 ₽"
        },
        {
            name: "AMD Radeon RX 6600",
            specs: ["8GB GDDR6", "1792 ядра", "1080p Gaming", "PCIe 4.0"],
            price: "24 990 ₽"
        },
        {
            name: "NVIDIA GTX 1660 SUPER",
            specs: ["6GB GDDR6", "1408 ядер", "1080p Esports", "192-bit"],
            price: "18 990 ₽"
        }
    ],
    cpu: [
        {
            name: "Intel Core i9-14900K",
            specs: ["24 ядра (8P+16E)", "Тактовая частота: 6.0 GHz", "L3 кэш: 36MB", "TDP: 125W"],
            price: "64 990 ₽"
        },
        {
            name: "AMD Ryzen 9 7950X3D",
            specs: ["16 ядер", "Тактовая частота: 4.2 GHz", "L3 кэш: 128MB", "3D V-Cache"],
            price: "59 990 ₽"
        },
        {
            name: "Intel Core i7-14700K",
            specs: ["20 ядер (8P+12E)", "Тактовая частота: 5.6 GHz", "L3 кэш: 33MB", "DDR5"],
            price: "42 990 ₽"
        },
        {
            name: "AMD Ryzen 7 7800X3D",
            specs: ["8 ядер", "Тактовая частота: 5.0 GHz", "L3 кэш: 96MB", "Игровой"],
            price: "38 990 ₽"
        },
        {
            name: "Intel Core i5-14600K",
            specs: ["14 ядер (6P+8E)", "Тактовая частота: 5.3 GHz", "L3 кэш: 24MB", "DDR4/DDR5"],
            price: "32 990 ₽"
        },
        {
            name: "AMD Ryzen 5 7600X",
            specs: ["6 ядер", "Тактовая частота: 5.3 GHz", "L3 кэш: 32MB", "AM5"],
            price: "24 990 ₽"
        },
        {
            name: "Intel Core i3-14100",
            specs: ["4 ядра", "Тактовая частота: 4.7 GHz", "L3 кэш: 12MB", "Бюджетный"],
            price: "15 990 ₽"
        },
        {
            name: "AMD Ryzen 5 5600X",
            specs: ["6 ядер", "Тактовая частота: 4.6 GHz", "L3 кэш: 32MB", "AM4"],
            price: "14 990 ₽"
        }
    ],
    ram: [
        {
            name: "Kingston Fury Beast 64GB DDR5",
            specs: ["DDR5 6000MHz", "Тайминги: CL36", "RGB подсветка", "2x32GB"],
            price: "22 990 ₽"
        },
        {
            name: "Corsair Vengeance RGB 32GB DDR5",
            specs: ["DDR5 5600MHz", "Тайминги: CL36", "AMD EXPO", "2x16GB"],
            price: "12 990 ₽"
        },
        {
            name: "G.Skill Trident Z5 64GB DDR5",
            specs: ["DDR5 6400MHz", "Тайминги: CL32", "Intel XMP", "RGB"],
            price: "28 990 ₽"
        },
        {
            name: "TeamGroup T-Force Delta 16GB DDR5",
            specs: ["DDR5 5200MHz", "Тайминги: CL38", "RGB подсветка", "1x16GB"],
            price: "6 990 ₽"
        },
        {
            name: "Crucial Pro 32GB DDR4",
            specs: ["DDR4 3200MHz", "Тайминги: CL22", "Без подсветки", "2x16GB"],
            price: "5 490 ₽"
        },
        {
            name: "HyperX Fury 16GB DDR4",
            specs: ["DDR4 2666MHz", "Тайминги: CL16", "Черный радиатор", "2x8GB"],
            price: "3 990 ₽"
        },
        {
            name: "Patriot Viper Steel 64GB DDR4",
            specs: ["DDR4 3600MHz", "Тайминги: CL18", "Стальной радиатор", "2x32GB"],
            price: "11 990 ₽"
        },
        {
            name: "ADATA XPG Lancer 32GB DDR5",
            specs: ["DDR5 6000MHz", "Тайминги: CL30", "RGB Sync", "2x16GB"],
            price: "14 990 ₽"
        },
        {
            name: "G.Skill Ripjaws V 16GB DDR4",
            specs: ["DDR4 3200MHz", "Тайминги: CL16", "Синий радиатор", "2x8GB"],
            price: "4 490 ₽"
        },
        {
            name: "Corsair Dominator 128GB DDR5",
            specs: ["DDR5 5600MHz", "Тайминги: CL40", "Premium", "4x32GB"],
            price: "89 990 ₽"
        },
        {
            name: "Kingston ValueRAM 8GB DDR4",
            specs: ["DDR4 2400MHz", "Тайминги: CL17", "Бюджетная", "1x8GB"],
            price: "2 490 ₽"
        },
        {
            name: "TeamGroup Zeus 32GB DDR4",
            specs: ["DDR4 3200MHz", "Тайминги: CL16", "Золотой радиатор", "2x16GB"],
            price: "6 990 ₽"
        },
        {
            name: "G.Skill Flare X5 32GB DDR5",
            specs: ["DDR5 6000MHz", "Тайминги: CL36", "Для AMD", "2x16GB"],
            price: "11 990 ₽"
        },
        {
            name: "Crucial Ballistix 16GB DDR4",
            specs: ["DDR4 3000MHz", "Тайминги: CL15", "Красный радиатор", "2x8GB"],
            price: "4 990 ₽"
        },
        {
            name: "Corsair Vengeance LPX 64GB DDR4",
            specs: ["DDR4 3600MHz", "Тайминги: CL18", "Низкий профиль", "2x32GB"],
            price: "12 990 ₽"
        }
    ],
    motherboard: [
        {
            name: "ASUS ROG MAXIMUS Z790 HERO",
            specs: ["Socket LGA1700", "DDR5 до 7800MHz", "Wi-Fi 6E", "4xM.2"],
            price: "65 990 ₽"
        },
        {
            name: "Gigabyte X670E AORUS MASTER",
            specs: ["Socket AM5", "DDR5 до 6600MHz", "PCIe 5.0", "10Gb Ethernet"],
            price: "48 990 ₽"
        },
        {
            name: "MSI MPG B650 CARBON WIFI",
            specs: ["Socket AM5", "DDR5 до 6400MHz", "Wi-Fi 6", "3xM.2"],
            price: "28 990 ₽"
        },
        {
            name: "ASRock B760M Steel Legend",
            specs: ["Socket LGA1700", "DDR5 до 6800MHz", "Micro-ATX", "2xM.2"],
            price: "18 990 ₽"
        },
        {
            name: "ASUS TUF GAMING Z790-PLUS",
            specs: ["Socket LGA1700", "DDR5 до 7200MHz", "Military Grade", "4xM.2"],
            price: "32 990 ₽"
        },
        {
            name: "Gigabyte B550 AORUS ELITE",
            specs: ["Socket AM4", "DDR4 до 4733MHz", "PCIe 4.0", "2xM.2"],
            price: "14 990 ₽"
        },
        {
            name: "MSI PRO Z790-A WIFI",
            specs: ["Socket LGA1700", "DDR5 до 7200MHz", "Wi-Fi 6", "Business"],
            price: "26 990 ₽"
        },
        {
            name: "ASRock X670E Taichi",
            specs: ["Socket AM5", "DDR5 до 6600MHz", "24+2+1 Phase", "Thunderbolt 4"],
            price: "52 990 ₽"
        },
        {
            name: "ASUS PRIME B660-PLUS",
            specs: ["Socket LGA1700", "DDR4 до 5333MHz", "ATX", "Budget"],
            price: "12 990 ₽"
        },
        {
            name: "Gigabyte Z690 GAMING X",
            specs: ["Socket LGA1700", "DDR5 до 6000MHz", "2.5Gb LAN", "RGB Fusion"],
            price: "21 990 ₽"
        }
    ],
    psu: [
        {
            name: "Corsair RM1000x 1000W",
            specs: ["80 Plus Gold", "Модульный", "Тихое охлаждение", "10 лет гарантии"],
            price: "18 990 ₽"
        },
        {
            name: "Seasonic Prime TX-850",
            specs: ["80 Plus Titanium", "Модульный", "12 лет гарантии", "135mm Fan"],
            price: "22 990 ₽"
        },
        {
            name: "be quiet! Straight Power 11 750W",
            specs: ["80 Plus Platinum", "Модульный", "Silent Wings 3", "Гибридный режим"],
            price: "14 990 ₽"
        },
        {
            name: "Cooler Master MWE Gold 850W",
            specs: ["80 Plus Gold", "Модульный", "120mm Fan", "Japanese Capacitors"],
            price: "11 990 ₽"
        },
        {
            name: "Thermaltake Toughpower GF3 1200W",
            specs: ["80 Plus Gold", "Модульный", "PCIe 5.0", "140mm Fan"],
            price: "24 990 ₽"
        },
        {
            name: "EVGA SuperNOVA 650 G6",
            specs: ["80 Plus Gold", "Модульный", "Compact", "ECO Mode"],
            price: "9 990 ₽"
        },
        {
            name: "FSP Hydro G Pro 1000W",
            specs: ["80 Plus Gold", "Модульный", "100% Japanese Caps", "Zero RPM"],
            price: "16 990 ₽"
        }
    ],
    storage: [
        {
            name: "Samsung 990 Pro 2TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 7450 МБ/с", "M.2 2280", "2GB DRAM"],
            price: "15 990 ₽"
        },
        {
            name: "WD Black SN850X 4TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 7300 МБ/с", "Игровой SSD", "3D NAND"],
            price: "28 990 ₽"
        },
        {
            name: "Crucial P5 Plus 1TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 6600 МБ/с", "Micron 3D NAND", "Gen4"],
            price: "7 990 ₽"
        },
        {
            name: "Seagate FireCuda 530 2TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 7300 МБ/с", "Phison E18", "5 лет гарантии"],
            price: "16 990 ₽"
        },
        {
            name: "Kingston KC3000 1TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 7000 МБ/с", "3D TLC NAND", "Low Profile"],
            price: "8 490 ₽"
        },
        {
            name: "Samsung 870 EVO 4TB",
            specs: ["SATA III", "Скорость чтения: 560 МБ/с", "2.5\"", "V-NAND 3bit MLC"],
            price: "22 990 ₽"
        },
        {
            name: "WD Blue SN580 2TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 4150 МБ/с", "Бюджетный", "DRAM-less"],
            price: "9 990 ₽"
        },
        {
            name: "Sabrent Rocket 4 Plus 4TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 7100 МБ/с", "Phison E18", "8 Channels"],
            price: "32 990 ₽"
        },
        {
            name: "Crucial MX500 2TB",
            specs: ["SATA III", "Скорость чтения: 560 МБ/с", "2.5\"", "3D NAND"],
            price: "11 990 ₽"
        },
        {
            name: "TeamGroup MP34 1TB",
            specs: ["NVMe PCIe 3.0", "Скорость чтения: 3400 МБ/с", "3D TLC", "Budget NVMe"],
            price: "5 990 ₽"
        },
        {
            name: "Seagate BarraCuda 4TB",
            specs: ["HDD 3.5\"", "5400 RPM", "SATA III", "256MB Cache"],
            price: "8 990 ₽"
        },
        {
            name: "ADATA XPG SX8200 Pro 2TB",
            specs: ["NVMe PCIe 3.0", "Скорость чтения: 3500 МБ/с", "3D NAND", "SLC Caching"],
            price: "9 490 ₽"
        },
        {
            name: "Samsung 980 500GB",
            specs: ["NVMe PCIe 3.0", "Скорость чтения: 3500 МБ/с", "DRAM-less", "M.2 2280"],
            price: "4 490 ₽"
        },
        {
            name: "WD Red Plus 8TB",
            specs: ["HDD 3.5\"", "7200 RPM", "NAS", "256MB Cache"],
            price: "18 990 ₽"
        },
        {
            name: "Kingston NV2 2TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 3500 МБ/с", "QLC NAND", "Budget Gen4"],
            price: "8 990 ₽"
        },
        {
            name: "Seagate IronWolf 12TB",
            specs: ["HDD 3.5\"", "7200 RPM", "NAS", "256MB Cache"],
            price: "24 990 ₽"
        },
        {
            name: "Crucial P3 Plus 1TB",
            specs: ["NVMe PCIe 4.0", "Скорость чтения: 5000 МБ/с", "QLC NAND", "Gen4 Entry"],
            price: "6 490 ₽"
        },
        {
            name: "Toshiba P300 3TB",
            specs: ["HDD 3.5\"", "7200 RPM", "Gaming", "SATA III"],
            price: "6 990 ₽"
        }
    ],

    // Периферия (новые категории)
    mice: [
        { name: "Logitech G502 HERO", specs: ["16000 DPI", "11 кнопок", "RGB", "Проводная"], price: "7 990 ₽" },
        { name: "Razer DeathAdder V3", specs: ["26000 DPI", "5 кнопок", "RGB", "Проводная"], price: "5 990 ₽" },
        { name: "SteelSeries Rival 3", specs: ["8500 DPI", "6 кнопок", "RGB", "Проводная"], price: "3 490 ₽" },
        { name: "Corsair M65 RGB Elite", specs: ["18000 DPI", "8 кнопок", "RGB", "Проводная"], price: "6 490 ₽" }
    ],
    keyboards: [
        { name: "Razer BlackWidow V4", specs: ["Механическая", "RGB", "Anti-Ghosting", "USB"], price: "12 990 ₽" },
        { name: "Corsair K70 RGB MK.2", specs: ["Механическая", "RGB", "Cherry MX", "USB"], price: "14 990 ₽" },
        { name: "HyperX Alloy FPS Pro", specs: ["Механическая", "Red Switch", "Tenkeyless", "USB"], price: "8 990 ₽" }
    ],
    headsets: [
        { name: "HyperX Cloud II", specs: ["7.1 Surround", "Микрофон", "USB/Jack", "RGB"], price: "5 990 ₽" },
        { name: "Razer Kraken V3", specs: ["7.1 Surround", "Микрофон", "RGB", "USB"], price: "6 490 ₽" },
        { name: "SteelSeries Arctis 7", specs: ["Беспроводная", "7.1", "Микрофон", "RGB"], price: "9 990 ₽" }
    ],
    mousepads: [
        { name: "SteelSeries QcK", specs: ["400x450mm", "Ткань", "Игровая", "Без подсветки"], price: "990 ₽" },
        { name: "Razer Goliathus", specs: ["355x254mm", "Ткань", "Игровая", "RGB"], price: "1 490 ₽" },
        { name: "Corsair MM300", specs: ["360x300mm", "Ткань", "Игровая", "Без подсветки"], price: "1 190 ₽" }
    ],

    monitors: [
        { name: "ASUS ROG Swift PG32UQX", specs: ["32\"", "4K", "144Hz", "G-SYNC Ultimate"], price: "179 990 ₽" },
        { name: "LG UltraGear 27GP950", specs: ["27\"", "4K", "160Hz", "HDR600"], price: "99 990 ₽" },
        { name: "Samsung Odyssey G9", specs: ["49\"", "Dual QHD", "240Hz", "Curved"], price: "189 990 ₽" },
        { name: "Acer Predator XB273K", specs: ["27\"", "4K", "144Hz", "IPS"], price: "79 990 ₽" }
    ]
};
// ================ КОРЗИНА ================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Функция обновления счётчика корзины
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.textContent = totalItems;
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Функция добавления товара в корзину
function addToCart(productName, productPrice, category) {
    let product = null;
    for (const cat in productsData) {
        const found = productsData[cat].find(p => p.name === productName);
        if (found) { product = found; break; }
    }

    const existingItem = cart.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productName, price: productPrice, quantity: 1, category: category });
    }

    updateCartCount();
    showNotification('Товар добавлен в корзину!');
}

// Функция удаления товара из корзины
function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartCount();
    updateCartModal();
}

// Функция обновления модального окна корзины
function updateCartModal() {
    const cartItems = document.getElementById('cart-items');
    const cartTotalPrice = document.getElementById('cart-total-price');

    if (!cartItems || !cartTotalPrice) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Корзина пуста</div>';
        cartTotalPrice.textContent = '0 ₽';
        return;
    }

    let itemsHTML = '';
    let totalPrice = 0;

    cart.forEach(item => {
        const priceNum = parseInt(item.price.replace(/\s/g, '').replace('₽', ''));
        const itemTotal = priceNum * item.quantity;
        totalPrice += itemTotal;

        itemsHTML += `
            <div class="cart-item">
                <div class="cart-item-name">${item.name} × ${item.quantity}</div>
                <div class="cart-item-price">${itemTotal.toLocaleString('ru-RU')} ₽</div>
                <button class="remove-item" onclick="removeFromCart('${item.name}')">
                    Удалить
                </button>
            </div>
        `;
    });

    cartItems.innerHTML = itemsHTML;
    cartTotalPrice.textContent = `${totalPrice.toLocaleString('ru-RU')} ₽`;
}

// Функция показа уведомления
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 115px;
        right: 5px;
        background: #00ff00;
        color: #000;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Добавляем анимации для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ================ ОСНОВНЫЕ ФУНКЦИИ ================
function showProducts(category) {
    const categorySection = document.querySelector('.category-selection');
    const productsSection = document.getElementById('products-section');

    if (!categorySection || !productsSection) return;

    categorySection.style.display = 'none';
    productsSection.style.display = 'block';

    const categoryTitles = {
        gpu: 'Видеокарты',
        cpu: 'Процессоры',
        ram: 'Оперативная память',
        motherboard: 'Материнские платы',
        psu: 'Блоки питания',
        storage: 'Накопители',
        mice: 'Мыши',
        keyboards: 'Клавиатуры',
        headsets: 'Наушники',
        mousepads: 'Коврики',
        monitors: 'Мониторы'
    };

    document.getElementById('category-title').textContent = categoryTitles[category] || 'Товары';

    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    if (productsData[category] && productsData[category].length > 0) {
        productsData[category].forEach(product => {
            const productElement = `
                <div class="product-item">
                    <h3>${product.name}</h3>
                    <ul class="product-specs">
                        ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
                    </ul>
                    <div class="product-price">${product.price}</div>
                    <button class="btn add-to-cart" 
                            onclick="addToCart('${product.name}', '${product.price}', '${category}')">
                        В корзину
                    </button>
                </div>
            `;
            productsGrid.innerHTML += productElement;
        });
    } else {
        productsGrid.innerHTML = '<p>Товары скоро появятся</p>';
    }
}

function showCategories() {
    const categorySection = document.querySelector('.category-selection');
    const productsSection = document.getElementById('products-section');
    if (!categorySection || !productsSection) return;
    categorySection.style.display = 'block';
    productsSection.style.display = 'none';
}

// ================ DOMContentLoaded ================
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM загружен');

    // Обновляем счётчик корзины
    updateCartCount();

    // 1. Обработчики для карточек категорий
    const categoryCards = document.querySelectorAll('.category-card');
    console.log('Карточек .category-card найдено:', categoryCards.length);

    categoryCards.forEach(card => {
        card.addEventListener('click', function () {
            const category = this.getAttribute('data-category');
            console.log('Клик по категории (.category-card):', category);
            showProducts(category);
        });
    });

    // 2. Кнопка "Назад к категориям"
    const backBtn = document.getElementById('back-to-categories');
    if (backBtn) {
        backBtn.addEventListener('click', function () {
            console.log('Клик по кнопке "Назад к категориям"');
            showCategories();
        });
    }

    // 3. Проверяем URL для автооткрытия
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFromUrl = urlParams.get('category');

    if (categoryFromUrl && productsData[categoryFromUrl]) {
        console.log('Автооткрытие категории из URL:', categoryFromUrl);
        showProducts(categoryFromUrl);
    }

    // 4. Логика корзины (модальное окно)
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.querySelector('.close-cart');

    if (cartIcon && cartModal) {
        // Открытие корзины
        cartIcon.addEventListener('click', function (e) {
            e.preventDefault();
            updateCartModal();
            cartModal.style.display = 'flex';
        });

        // Закрытие корзины
        closeCart.addEventListener('click', function () {
            cartModal.style.display = 'none';
        });

        // Закрытие по клику вне окна
        cartModal.addEventListener('click', function (e) {
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });

    }
});