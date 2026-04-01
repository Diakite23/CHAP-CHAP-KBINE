const appState = {
    selectedOperator: null,
    phone: null,
    pinCode: '',
    confirmPinCode: '',
    currentTab: 'mix',
    selectedPass: null,
    selectedUnit: null,
    selectedProvider: null,
    paymentPhone: null,
    lastOrderData: null,
    favorites: [],
    recentOrders: []
};

const operatorData = {
    ORANGE: {
        mix: [
            { name: '17min tous reseaux', duration: '1 jour', price: 200 },
            { name: '30 min TR + 100 MO', duration: '3 jours', price: 300 },
            { name: '50 min TR + 100 MO', duration: '3 jours', price: 400 },
            { name: '50 min + 250 MO', duration: '7 jours', price: 500 },
            { name: '90 min + 600 MO', duration: '7 jours', price: 1000 },
            { name: '200 min + 1.5 GO', duration: '7 jours', price: 1500 },
            { name: '250 min + 2.5 GO', duration: '30 jours', price: 3000 },


        ],
        internet: [
            { name: 'Special 1.5 GO Orange', duration: '3 jours', price: 500 },
            { name: 'Special 3 GO Orange', duration: '7 jours', price: 1000 },
            { name: 'Pass Social illimité 24H Orange', duration: '1 jour', price: 800 },
            { name: '220 MO Orange', duration: '2 jours', price: 200 },
            { name: '400 MO Orange', duration: '3 jours', price: 300 },
            { name: '340 MO', duration: '3 jours', price: 400 },
            { name: '750 MO', duration: '7 jour', price: 500 },
            { name: '1.5 GO', duration: '7 jour', price: 1000 },
            { name: '3.5 GO', duration: '30 jour', price: 2500 }, 
            { name: '7.2 GO', duration: '30 jour', price: 5000 },
            { name: '15 GO', duration: '30 jour', price: 10000 },
            { name: '30 GO', duration: '30 jour', price: 15000 },
        ],
    },
    MTN: {
        mix: [
            { name: '20 min, 25 SMS, 25MO MTN', duration: '1 jour', price: 200 },
            { name: '35 min, 30 SMS, 100 MO MTN', duration: '3 jours', price: 300 },
            { name: '65 min, 100 SMS, 250 MO MTN', duration: '7 jours', price: 500 },
            { name: '70 min, 100 SMS, 700 MO MTN', duration: '7 jours', price: 700 },
            { name: '140 min, 100 SMS, 1 GO MTN', duration: '7 jours', price: 1000 },
            { name: '210 min, 120 SMS, 1.5 GO MTN', duration: '10 jours', price: 1500 },
            { name: '280 min, 150 SMS, 3 GO MTN', duration: '15 jours', price: 2500 },
            { name: '700 min, 500 SMS, 6.5 GO MTN', duration: '30 jours', price: 5000 },
            { name: '830 min, 300 SMS, 14 GO MTN', duration: '30 jours', price: 10000 },
            { name: '1665 min, 1000 SMS, 20 GO MTN', duration: '30 jours', price: 20000 },

        ],
        internet: [
            { name: '650 MO MTN', duration: '1 jours', price: 200 },
            { name: '900 MO MTN', duration: '1 jours', price: 300 },
            { name: '1.5 GO MTN', duration: '3 jour', price: 500 },
            { name: '2 GO MTN, 60 mins', duration: '7 jours', price: 700 },
            { name: '4 GO MTN', duration: '7 jours', price: 1000 },
            { name: '5 GO MTN', duration: '7 jours', price: 1500 },
            { name: '7.5 GO MTN', duration: '10 jours', price: 2500 },
        ],
    },
    MOOV: {
        mix: [
            { name: '10 min +15 MO +30 SMS MOOV', duration: '1 jour', price: 150 },
            { name: '15 min +25 MO + 50 SMS MOOV', duration: '1 jour', price: 200 },
            { name: '27 min + 100 MO + 100 SMS MOOV', duration: '3 jours', price: 300 },
            { name: '50 min + 250 MO + 250 SMS MOOV', duration: '7 jours', price: 500 },
            { name: '100 min TR + 600 MO + 500 SMS MOOV', duration: '10 jours', price: 1000 },
            { name: '20 min TR MOOV', duration: '2 jours', price: 200 },
            { name: '12 min MOOV', duration: '1 jours', price: 150 },
            { name: '35 min TR MOOV', duration: '2 jours', price: 300 },
            { name: '70 min TR MOOV', duration: '5 jours', price: 500 },
        ],
        internet: [
            { name: '1.5 Go MOOV', duration: '3 jours', price: 500 },
            { name: '150 Mo MOOV', duration: '2 jours', price: 150 },
            { name: '220 Mo MOOV', duration: '2 jour', price: 200 },
            { name: '340 Mo MOOV', duration: '3 jours', price: 300 },
            { name: '1 Go MOOV', duration: '7 jours', price: 750 },
            { name: '2.5 Go MOOV', duration: '15 jours', price: 1500 },
            { name: '3 Go MOOV', duration: '15 jours', price: 2000 },
            { name: '7.2 Go MOOV', duration: '30 jours', price: 4900 },
            { name: '22 Go MOOV', duration: '30 jours', price: 9900 },
        ],
    },
};

function showPage(pageId) {
    window.scrollTo(0, 0);
    document.querySelectorAll('.main-content, .pass-content, .units-content, .summary-content, .payment-content').forEach((section) => {
        section.scrollTop = 0;
    });

    document.querySelectorAll('.page').forEach((page) => {
        const isActive = page.id === pageId;
        page.classList.toggle('active', isActive);
        page.style.display = isActive ? 'flex' : 'none';
    });

    document.body.classList.remove('pass-bg', 'recap-bg', 'payment-bg');

    if (pageId === 'passPage') {
        document.body.classList.add('pass-bg');
    } else if (['summaryPage', 'successPage'].includes(pageId)) {
        document.body.classList.add('recap-bg');
    } else if (['paymentPage', 'processingPage'].includes(pageId)) {
        document.body.classList.add('payment-bg');
    }
}

function setStatus(element, message, type = 'error') {
    if (!message) return;
    if (!element) return;
    element.textContent = message;
    element.style.color = type === 'error' ? '#e74c3c' : '#27ae60';
    setTimeout(() => (element.textContent = ''), 3000);
}

const FAVORITES_KEY = 'meRechargerFavorites';
const RECENT_ORDERS_KEY = 'meRechargerRecentOrders';

function readStoredList(key) {
    try {
        const rawValue = localStorage.getItem(key);
        const parsedValue = rawValue ? JSON.parse(rawValue) : [];
        return Array.isArray(parsedValue) ? parsedValue : [];
    } catch (error) {
        return [];
    }
}

function saveStoredList(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn(`Impossible d'enregistrer ${key}`, error);
    }
}

function normalizePhone(phone = '') {
    return phone.replace(/\s+/g, '').trim();
}

const OPERATOR_PREFIX_MAP = {
    '07': 'ORANGE',
    '05': 'MTN',
    '01': 'MOOV'
};

const PASS_TAB_LABELS = {
    ORANGE: { mix: 'PASS MIX', internet: 'PASS INTERNET' },
    MTN: { mix: 'PACK FREE PLUS APPEL', internet: 'PACK CHIC INTERNET' },
    MOOV: { mix: 'IZY HEURES +', internet: 'FORFAIT INTERNET' }
};

function getPhoneDigits(phone = '') {
    let digits = phone.replace(/\D/g, '');

    if (digits.startsWith('225') && digits.length > 10) {
        digits = digits.slice(3);
    }

    return digits.slice(-10);
}

function detectOperatorFromPhone(phone = '') {
    const digits = getPhoneDigits(phone);
    const prefix = digits.slice(0, 2);
    return OPERATOR_PREFIX_MAP[prefix] || null;
}

function updatePassTabLabels(operator) {
    const labels = PASS_TAB_LABELS[operator] || PASS_TAB_LABELS.ORANGE;
    const tabMixBtn = document.getElementById('tabMixBtn');
    const tabInternetBtn = document.getElementById('tabInternetBtn');

    if (tabMixBtn) tabMixBtn.textContent = labels.mix;
    if (tabInternetBtn) tabInternetBtn.textContent = labels.internet;
}

function updateDetectedOperatorUI(operator) {
    const detectedOperatorValue = document.getElementById('detectedOperatorValue');
    const detectedOperatorHint = document.getElementById('detectedOperatorHint');
    const operatorText = operator ? `Réseau détecté : ${operator}` : 'Réseau en attente';

    if (detectedOperatorValue) {
        detectedOperatorValue.textContent = operatorText;
    }

    if (detectedOperatorHint) {
        detectedOperatorHint.textContent = operator
            ? `Le numéro saisi correspond automatiquement au réseau ${operator}.`
            : 'Le réseau sera reconnu automatiquement à partir des préfixes 07, 05 ou 01.';
    }

    const passOperator = document.getElementById('passOperator');
    const unitsOperator = document.getElementById('unitsOperator');

    if (passOperator) passOperator.textContent = operatorText;
    if (unitsOperator) unitsOperator.textContent = operatorText;
}

function syncDetectedOperator(phone = '') {
    const operator = detectOperatorFromPhone(phone);
    appState.selectedOperator = operator;
    updateDetectedOperatorUI(operator);
    updatePassTabLabels(operator);
    return operator;
}

function ensureDetectedOperator() {
    const mainPhoneInput = document.getElementById('mainPhone');
    const currentPhone = mainPhoneInput ? mainPhoneInput.value.trim() : (appState.phone || '').trim();

    if (currentPhone) {
        appState.phone = currentPhone;
        const userPhone = document.getElementById('userPhone');
        if (userPhone) userPhone.textContent = `Téléphone: ${currentPhone}`;
    }

    const operator = syncDetectedOperator(currentPhone);

    if (!operator) {
        alert('Numéro non reconnu. Utilisez un numéro commençant par 07, 05 ou 01.');
        if (mainPhoneInput) mainPhoneInput.focus();
        return null;
    }

    return operator;
}

function syncFavoriteButtonState() {
    const favoriteButton = document.getElementById('favoriteToggleBtn');
    const favoriteToggleText = document.getElementById('favoriteToggleText');
    const mainPhoneInput = document.getElementById('mainPhone');
    const currentPhone = mainPhoneInput ? mainPhoneInput.value.trim() : (appState.phone || '');
    const isFavorite = !!currentPhone && appState.favorites.some((phone) => normalizePhone(phone) === normalizePhone(currentPhone));

    if (favoriteButton) {
        favoriteButton.classList.toggle('is-active', isFavorite);
    }
    if (favoriteToggleText) {
        favoriteToggleText.textContent = isFavorite ? 'Enregistré' : 'Favori';
    }
}

function renderFavorites() {
    const favoriteNumbersList = document.getElementById('favoriteNumbersList');
    if (!favoriteNumbersList) return;

    if (!appState.favorites.length) {
        favoriteNumbersList.innerHTML = '<p class="empty-inline">Ajoutez vos numéros fréquents pour les retrouver ici.</p>';
        syncFavoriteButtonState();
        return;
    }

    favoriteNumbersList.innerHTML = appState.favorites.map((phone) => {
        const safePhone = phone.replace(/'/g, "\\'");
        return `
            <button type="button" class="favorite-chip" onclick="applyFavoriteNumber('${safePhone}')">
                <span>★</span>
                <span>${phone}</span>
            </button>
        `;
    }).join('');

    syncFavoriteButtonState();
}

function applyFavoriteNumber(phone) {
    const mainPhoneInput = document.getElementById('mainPhone');
    if (mainPhoneInput) {
        mainPhoneInput.value = phone;
    }
    appState.phone = phone;
    syncFavoriteButtonState();
    syncDetectedOperator(phone);
}

function toggleFavorite() {
    const mainPhoneInput = document.getElementById('mainPhone');
    const phone = mainPhoneInput ? mainPhoneInput.value.trim() : (appState.phone || '').trim();

    if (!phone) {
        alert('Veuillez saisir un numéro avant de l’ajouter aux favoris.');
        return;
    }

    const normalizedPhone = normalizePhone(phone);
    const isFavorite = appState.favorites.some((item) => normalizePhone(item) === normalizedPhone);

    if (isFavorite) {
        appState.favorites = appState.favorites.filter((item) => normalizePhone(item) !== normalizedPhone);
    } else {
        appState.favorites = [phone, ...appState.favorites.filter((item) => normalizePhone(item) !== normalizedPhone)].slice(0, 6);
    }

    saveStoredList(FAVORITES_KEY, appState.favorites);
    renderFavorites();
}

function renderRecentOrders() {
    const recentOrdersList = document.getElementById('recentOrdersList');
    if (!recentOrdersList) return;

    if (!appState.recentOrders.length) {
        recentOrdersList.innerHTML = '<p class="empty-state">Aucune commande récente pour le moment.</p>';
        return;
    }

    recentOrdersList.innerHTML = appState.recentOrders.map((order) => `
        <div class="recent-order-item">
            <div>
                <h4>${order.label}</h4>
                <p>${order.provider} • ${order.phone}</p>
            </div>
            <div class="recent-order-meta">
                <span>${order.date}</span>
                <strong>${order.total} F</strong>
            </div>
        </div>
    `).join('');
}

function recordRecentOrder() {
    const serviceFee = 30;
    const baseAmount = appState.selectedPass ? appState.selectedPass.price : (appState.selectedUnit ? appState.selectedUnit.amount : 0);
    const label = appState.selectedPass ? appState.selectedPass.name : `Recharge ${baseAmount} FCFA`;
    const recentEntry = {
        label,
        provider: appState.selectedProvider || appState.selectedOperator || 'Réseau mobile',
        phone: appState.paymentPhone || appState.phone || 'Numéro non renseigné',
        total: baseAmount + serviceFee,
        date: new Date().toLocaleString('fr-FR', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        })
    };

    appState.recentOrders = [recentEntry, ...appState.recentOrders].slice(0, 5);
    saveStoredList(RECENT_ORDERS_KEY, appState.recentOrders);
    renderRecentOrders();
}

function resetPinFlow() {
    appState.pinCode = '';
    appState.confirmPinCode = '';

    const pinInput = document.getElementById('pinInput');
    const confirmPinInput = document.getElementById('confirmPinInput');
    const createPinInfo = document.getElementById('createPinInfo');
    const confirmPinInfo = document.getElementById('confirmPinInfo');

    if (pinInput) pinInput.value = '';
    if (confirmPinInput) confirmPinInput.value = '';
    if (createPinInfo) createPinInfo.textContent = '';
    if (confirmPinInfo) confirmPinInfo.textContent = '';

    updatePinDisplay('pin');
    updatePinDisplay('confirmPin');
}

function handleForgotPin() {
    resetPinFlow();
    showPage('createPinPage');

    const pinInput = document.getElementById('pinInput');
    setStatus(document.getElementById('createPinInfo'), 'Créez un nouveau code PIN.', 'success');

    if (pinInput) {
        setTimeout(() => pinInput.focus(), 50);
    }
}

function changePhoneNumber() {
    resetPinFlow();
    appState.phone = null;
    appState.selectedOperator = null;

    const phoneInput = document.getElementById('phone');
    const mainPhoneInput = document.getElementById('mainPhone');

    if (phoneInput) phoneInput.value = '';
    if (mainPhoneInput) mainPhoneInput.value = '';

    syncDetectedOperator('');
    showPage('loginPage');
    syncFavoriteButtonState();

    if (phoneInput) {
        setTimeout(() => phoneInput.focus(), 50);
    }
}

function handleUnitPurchase() {
    const unitAmountInput = document.getElementById('unitAmountInput');
    const amount = Number(unitAmountInput ? unitAmountInput.value : 0);

    if (!amount || amount < 100) {
        alert('Veuillez saisir un montant valide (minimum 100 F).');
        if (unitAmountInput) unitAmountInput.focus();
        return;
    }

    selectUnit(amount, 'FCFA');
}

function handleLogin() {
    const phoneInput = document.getElementById('phone');
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const digits = getPhoneDigits(phone);

    if (!phone || digits.length !== 10) {
        if (phoneInput) {
            phoneInput.classList.add('error');
            setTimeout(() => phoneInput.classList.remove('error'), 300);
        }
        alert('Veuillez entrer un numéro valide au format ivoirien.');
        return;
    }

    const detectedOperator = syncDetectedOperator(phone);

    if (!detectedOperator) {
        if (phoneInput) {
            phoneInput.classList.add('error');
            setTimeout(() => phoneInput.classList.remove('error'), 300);
        }
        alert('Numéro non reconnu. Utilisez un numéro commençant par 07, 05 ou 01.');
        return;
    }

    appState.phone = phone;
    appState.pinCode = '';
    appState.confirmPinCode = '';

    const pinInput = document.getElementById('pinInput');
    const confirmPinInput = document.getElementById('confirmPinInput');
    const createPinInfo = document.getElementById('createPinInfo');
    const confirmPinInfo = document.getElementById('confirmPinInfo');

    if (pinInput) pinInput.value = '';
    if (confirmPinInput) confirmPinInput.value = '';
    if (createPinInfo) createPinInfo.textContent = '';
    if (confirmPinInfo) confirmPinInfo.textContent = '';

    updatePinDisplay('pin');
    updatePinDisplay('confirmPin');
    showPage('createPinPage');

    const createPage = document.getElementById('createPinPage');
    const confirmPage = document.getElementById('confirmPinPage');
    if (createPage) createPage.style.display = 'flex';
    if (confirmPage) confirmPage.style.display = 'none';

    if (pinInput) {
        setTimeout(() => pinInput.focus(), 50);
    }
}

function updatePinDisplay(type) {
    const pinCode = type === 'pin' ? appState.pinCode : appState.confirmPinCode;
    for (let i = 1; i <= 4; i++) {
        const circle = document.getElementById(`${type}${i}`);
        if (!circle) continue;
        circle.classList.toggle('filled', i <= pinCode.length);
    }
}

function confirmCreatePin() {
    if (appState.pinCode.length !== 4) {
        setStatus(document.getElementById('createPinInfo'), 'Veuillez saisir 4 chiffres.', 'error');
        return;
    }

    const confirmPinInput = document.getElementById('confirmPinInput');
    const confirmPinInfo = document.getElementById('confirmPinInfo');

    showPage('confirmPinPage');

    appState.confirmPinCode = '';
    updatePinDisplay('confirmPin');

    if (confirmPinInput) {
        confirmPinInput.value = '';
        setTimeout(() => confirmPinInput.focus(), 50);
    }

    if (confirmPinInfo) {
        confirmPinInfo.textContent = '';
    }
}

function validatePin() {
    if (appState.confirmPinCode.length !== 4) {
        setStatus(document.getElementById('confirmPinInfo'), 'Veuillez saisir 4 chiffres.', 'error');
        return;
    }

    if (appState.pinCode === appState.confirmPinCode) {
        appState.createdPin = appState.pinCode;
        const userPhone = document.getElementById('userPhone');
        const mainPhone = document.getElementById('mainPhone');
        if (userPhone) userPhone.textContent = `Téléphone: ${appState.phone}`;
        if (mainPhone) mainPhone.value = appState.phone || '';
        syncDetectedOperator(appState.phone || '');
        renderFavorites();
        renderRecentOrders();
        syncFavoriteButtonState();
        showPage('mainPage');
        return;
    }

    setStatus(document.getElementById('confirmPinInfo'), 'Les codes PIN ne correspondent pas. Réessayez.', 'error');
    appState.pinCode = '';
    appState.confirmPinCode = '';
    updatePinDisplay('pin');
    updatePinDisplay('confirmPin');

    const pinInput = document.getElementById('pinInput');
    const confirmPinInput = document.getElementById('confirmPinInput');

    if (pinInput) pinInput.value = '';
    if (confirmPinInput) confirmPinInput.value = '';
    showPage('createPinPage');
    if (pinInput) {
        setTimeout(() => pinInput.focus(), 50);
    }
}

function bindPinFocusArea(pageId, input, stateKey) {
    const page = document.getElementById(pageId);
    const pinContainer = page ? page.querySelector('.pin-container') : null;
    const pinForm = page ? page.querySelector('.pin-form') : null;
    const pinDisplay = page ? page.querySelector('.pin-display') : null;

    const refocusInput = () => {
        const currentValue = appState[stateKey] || '';
        const isActivePage = page && page.classList.contains('active');

        if (input && isActivePage && currentValue.length < 4 && document.activeElement !== input) {
            setTimeout(() => input.focus(), 0);
        }
    };

    if (pinContainer && input && !pinContainer.dataset.boundFocus) {
        pinContainer.addEventListener('click', () => input.focus());
        pinContainer.addEventListener('touchstart', refocusInput, { passive: true });
        pinContainer.dataset.boundFocus = 'true';
    }

    [page, pinForm, pinDisplay].forEach((element) => {
        if (element && !element.dataset.pinTapBound) {
            element.addEventListener('click', refocusInput);
            element.addEventListener('touchstart', refocusInput, { passive: true });
            element.dataset.pinTapBound = 'true';
        }
    });

    if (input && !input.dataset.keepFocusBound) {
        input.addEventListener('blur', () => {
            setTimeout(refocusInput, 0);
        });
        input.dataset.keepFocusBound = 'true';
    }
}

function initPinPage() {
    const pinInput = document.getElementById('pinInput');
    const confirmPinInput = document.getElementById('confirmPinInput');

    bindPinFocusArea('createPinPage', pinInput, 'pinCode');
    bindPinFocusArea('confirmPinPage', confirmPinInput, 'confirmPinCode');

    if (pinInput && !pinInput.dataset.bound) {
        pinInput.addEventListener('input', (e) => {
            const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
            e.target.value = value;
            appState.pinCode = value;
            updatePinDisplay('pin');
            if (value.length === 4) {
                setTimeout(confirmCreatePin, 150);
            }
        });
        pinInput.dataset.bound = 'true';
    }

    if (confirmPinInput && !confirmPinInput.dataset.bound) {
        confirmPinInput.addEventListener('input', (e) => {
            const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
            e.target.value = value;
            appState.confirmPinCode = value;
            updatePinDisplay('confirmPin');
            if (value.length === 4) {
                setTimeout(validatePin, 150);
            }
        });
        confirmPinInput.dataset.bound = 'true';
    }
}

function selectOperator(btn, operator) {
    appState.selectedOperator = operator;
    updateDetectedOperatorUI(operator);
    updatePassTabLabels(operator);
}

function goToPassSelection(type = 'mix') {
    const detectedOperator = ensureDetectedOperator();
    if (!detectedOperator) {
        return;
    }

    appState.currentTab = type;
    document.getElementById('passOperator').textContent = `Réseau détecté : ${detectedOperator}`;
    populatePassTypes(detectedOperator);
    updatePassTabLabels(detectedOperator);
    switchTab(type);
    showPage('passPage');
}

function goToUnits() {
    const detectedOperator = ensureDetectedOperator();
    if (!detectedOperator) {
        return;
    }

    document.getElementById('unitsOperator').textContent = `Réseau détecté : ${detectedOperator}`;
    showPage('unitsPage');
}

function goBack() {
    showPage('mainPage');
}

function switchTab(type) {
    appState.currentTab = type;
    document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === type));
    document.getElementById('tabMix').classList.toggle('active', type === 'mix');
    document.getElementById('tabInternet').classList.toggle('active', type === 'internet');
}

function populatePassTypes(operator) {
    const operatorPasses = operatorData[operator];
    if (!operatorPasses) return;

    const passMix = operatorPasses.mix || [];
    const passInternet = operatorPasses.internet || [];

    const passMixList = document.getElementById('passMixList');
    const passInternetList = document.getElementById('passInternetList');
    passMixList.innerHTML = '';
    passInternetList.innerHTML = '';

    passMix.forEach((pass) => {
        passMixList.appendChild(createPassItem(pass));
    });

    passInternet.forEach((pass) => {
        passInternetList.appendChild(createPassItem(pass));
    });
}

function createPassItem(pass) {
    const item = document.createElement('div');
    item.className = 'pass-item';
    item.innerHTML = `
        <div class="pass-header">
            <div class="pass-name">${pass.name}</div>
            <div class="pass-duration">${pass.duration}</div>
        </div>
        <p class="pass-description">Valable pour ${pass.duration} avec activation immédiate.</p>
        <div class="pass-footer">
            <div class="pass-price">
                <span class="pass-final">${pass.price} FCFA</span>
            </div>
            <button class="btn btn-primary" onclick="event.stopPropagation(); purchasePass('${pass.name}', '${pass.duration}', ${pass.price})">Choisir</button>
        </div>
    `;
    return item;
}

function purchasePass(name, duration, price) {
    appState.selectedUnit = null;
    appState.selectedPass = { name, duration, price };
    goToPayment();
}

function selectUnit(amount, currency) {
    const fee = 30; // Frais de service fixes
    appState.selectedPass = null;
    appState.selectedUnit = { amount, fee, totalPrice: amount + fee };
    goToPayment();
}

function selectPaymentNetwork(button, provider) {
    appState.selectedProvider = provider;

    document.querySelectorAll('.payment-btn').forEach((btn) => {
        btn.classList.toggle('active', btn === button);
    });

    setTimeout(() => {
        goToSummary();
    }, 180);
}

function goToSummary() {
    const serviceFee = 30;
    appState.currentPage = 'summaryPage';
    
    const summaryPassName = document.getElementById('summaryPassName');
    const summaryRecipient = document.getElementById('summaryRecipient');
    const summaryAmount = document.getElementById('summaryAmount');
    const summaryFee = document.getElementById('summaryFee');
    const summaryTotal = document.getElementById('summaryTotal');
    const summaryInstructions = document.getElementById('summaryInstructions');
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    const paymentPhoneInput = document.getElementById('paymentPhoneInput');
    const paymentOperatorIcon = document.getElementById('paymentOperatorIcon');
    
    let passName = '';
    let amount = 0;
    let total = 0;
    let instructions = '';
    
    if (appState.selectedPass) {
        passName = appState.selectedPass.name;
        amount = appState.selectedPass.price;
        total = amount + serviceFee;
    } else if (appState.selectedUnit) {
        passName = `Recharge ${appState.selectedUnit.amount} FCFA`;
        amount = appState.selectedUnit.amount;
        total = amount + serviceFee;
    }
    
    // Instructions USSD selon le réseau choisi
    if (appState.selectedProvider === 'ORANGE') {
        instructions = 'Veuillez confirmer en composant le #120#.';
    } else if (appState.selectedProvider === 'MTN') {
        instructions = 'Veuillez confirmer en composant le *133#.';
    } else if (appState.selectedProvider === 'MOOV') {
        instructions = 'Veuillez confirmer en composant le *155#.';
    } else if (appState.selectedProvider === 'WAVE') {
        instructions = 'Cliquez sur valider pour ouvrir l\'application Wave.';
    }
    
    // Pré-remplir le numéro de paiement
    if (paymentPhoneInput) {
        paymentPhoneInput.value = appState.phone;
    }
    
    // Icône de l'opérateur
    if (paymentOperatorIcon) {
        let iconSrc = '';
        if (appState.selectedProvider === 'ORANGE') {
            iconSrc = 'images/orange.png.png';
        } else if (appState.selectedProvider === 'MTN') {
            iconSrc = 'images/mtn.png.png';
        } else if (appState.selectedProvider === 'MOOV') {
            iconSrc = 'images/moov.png.png';
        } else if (appState.selectedProvider === 'WAVE') {
            iconSrc = 'images/wave.png.png';
        }
        if (iconSrc) {
            paymentOperatorIcon.innerHTML = `<img src="${iconSrc}" alt="${appState.selectedProvider}" style="width: 40px; height: 40px; max-width: 40px; max-height: 40px; object-fit: contain; display: block; margin: 0 auto;">`;
        } else {
            paymentOperatorIcon.innerHTML = '📱';
        }
    }
    
    if (summaryPassName) summaryPassName.textContent = passName;
    if (summaryRecipient) summaryRecipient.textContent = appState.phone;
    if (summaryAmount) summaryAmount.textContent = `${amount} F`;
    if (summaryFee) summaryFee.textContent = `${serviceFee} F`;
    if (summaryTotal) summaryTotal.textContent = `${total} F`;
    if (summaryInstructions) summaryInstructions.textContent = instructions;
    if (confirmBtn) confirmBtn.innerHTML = `<span class="lock-icon">🔒</span> Confirmer ${total} F`;
    
    showPage('summaryPage');
}

function goToPayment() {
    appState.selectedProvider = null;
    document.querySelectorAll('.payment-btn').forEach((btn) => btn.classList.remove('active'));
    showPage('paymentPage');
}

function buildPaymentPayload() {
    const serviceFee = 30;
    const paymentPhoneInput = document.getElementById('paymentPhoneInput');
    const paymentPhone = paymentPhoneInput ? paymentPhoneInput.value.trim() : (appState.paymentPhone || appState.phone || '');
    const amount = appState.selectedPass ? appState.selectedPass.price : (appState.selectedUnit ? appState.selectedUnit.amount : 0);
    const passName = appState.selectedPass ? appState.selectedPass.name : `Recharge ${amount} FCFA`;

    return {
        customerPhone: appState.phone || '',
        paymentPhone,
        operator: appState.selectedOperator || '',
        paymentNetwork: appState.selectedProvider || '',
        passName,
        duration: appState.selectedPass ? appState.selectedPass.duration : 'Immédiat',
        amount,
        serviceFee,
        total: amount + serviceFee
    };
}

function processPayment() {
    const paymentData = buildPaymentPayload();

    if (!paymentData.paymentPhone) {
        alert('Veuillez entrer un numéro de téléphone pour le paiement.');
        return;
    }

    appState.paymentPhone = paymentData.paymentPhone;
    appState.lastOrderData = paymentData;

    console.log('Prêt à envoyer les données vers l\'API');
    console.log(paymentData);
    // TODO: envoyer `paymentData` à votre future API ici.

    recordRecentOrder();
    goToProcessing(paymentData);
}

function goToProcessing(paymentData = buildPaymentPayload()) {
    const processingTitle = document.getElementById('processingTitle');
    const processingMessage = document.getElementById('processingMessage');
    const spinnerContainer = document.querySelector('#processingPage .spinner-container');

    if (processingTitle) processingTitle.textContent = 'Connexion sécurisée...';
    if (processingMessage) processingMessage.textContent = 'Préparation des données et envoi simulé vers l\'API.';
    if (spinnerContainer) spinnerContainer.style.display = 'flex';

    showPage('processingPage');

    setTimeout(() => {
        showSuccessPage(paymentData);
    }, 2000);
}

function showSuccessPage(paymentData = appState.lastOrderData) {
    if (!paymentData) {
        showPage('mainPage');
        return;
    }

    const successOrderText = document.getElementById('successOrderText');
    const successNetwork = document.getElementById('successNetwork');
    const successPhone = document.getElementById('successPhone');
    const successTotal = document.getElementById('successTotal');

    if (successOrderText) {
        successOrderText.textContent = `${paymentData.passName} envoyé au ${paymentData.paymentPhone}.`;
    }
    if (successNetwork) {
        successNetwork.textContent = paymentData.paymentNetwork || paymentData.operator || 'Non défini';
    }
    if (successPhone) {
        successPhone.textContent = paymentData.paymentPhone;
    }
    if (successTotal) {
        successTotal.textContent = `${paymentData.total} F`;
    }

    showPage('successPage');
}

function returnToHome() {
    appState.selectedPass = null;
    appState.selectedUnit = null;
    appState.selectedProvider = null;
    appState.paymentPhone = null;
    appState.lastOrderData = null;
    showPage('mainPage');
}

function logout() {
    appState.selectedOperator = null;
    appState.phone = null;
    appState.otpSent = false;
    appState.currentTab = 'mix';
    syncDetectedOperator('');

    const phoneInput = document.getElementById('phone');
    const mainPhoneInput = document.getElementById('mainPhone');
    const otpGroup = document.getElementById('otpGroup');

    if (phoneInput) {
        phoneInput.value = '';
    }
    if (mainPhoneInput) {
        mainPhoneInput.value = '';
    }
    if (otpGroup) {
        otpGroup.classList.add('hidden');
    }

    document.querySelectorAll('.otp-input').forEach((input) => (input.value = ''));

    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.textContent = 'Continuer';
    }

    const userPhone = document.getElementById('userPhone');
    if (userPhone) {
        userPhone.textContent = '';
    }

    document.querySelectorAll('.operator-btn').forEach((b) => b.classList.remove('active'));
    syncFavoriteButtonState();
    renderRecentOrders();

    showPage('loginPage');
}

document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const mainPhoneInput = document.getElementById('mainPhone');

    appState.favorites = readStoredList(FAVORITES_KEY);
    appState.recentOrders = readStoredList(RECENT_ORDERS_KEY);

    if (loginBtn && !loginBtn.dataset.bound) {
        loginBtn.addEventListener('click', (event) => {
            event.preventDefault();
            handleLogin();
        });
        loginBtn.dataset.bound = 'true';
    }

    if (mainPhoneInput && !mainPhoneInput.dataset.favoriteBound) {
        mainPhoneInput.addEventListener('input', () => {
            appState.phone = mainPhoneInput.value.trim();
            syncFavoriteButtonState();
            syncDetectedOperator(mainPhoneInput.value);
        });
        mainPhoneInput.dataset.favoriteBound = 'true';
    }

    renderFavorites();
    renderRecentOrders();
    initPinPage();
    syncDetectedOperator(appState.phone || '');
    showPage('loginPage');
});
