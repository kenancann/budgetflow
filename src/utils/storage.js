
// LocalStorage anahtarı
const TRANSACTIONS_KEY = 'budgetflow_transactions'

// Kayıtlı işlemleri LocalStorage üzerinden oku
export function loadTransactions() {

  try {

    const storedData = localStorage.getItem(
      TRANSACTIONS_KEY
    )

    // Daha önce kayıt oluşturulmadıysa boş dizi döndür
    if (storedData === null) {
      return []
    }

    // JSON metnini JavaScript dizisine dönüştür
    const transactions = JSON.parse(storedData)

    // Verinin dizi olup olmadığını kontrol et
    if (!Array.isArray(transactions)) {
      throw new Error('Geçersiz işlem verisi.')
    }

    return transactions

  } catch (error) {

    console.error('İşlemler yüklenemedi:', error)

    return null
  }
}

// İşlemleri LocalStorage üzerine kaydet
export function saveTransactions(transactions) {

  try {

    localStorage.setItem(
      TRANSACTIONS_KEY,
      JSON.stringify(transactions)
    )

    return true

  } catch (error) {

    console.error('İşlemler kaydedilemedi:', error)

    return false
  }
}

// Aylık bütçelerin LocalStorage anahtarı
const BUDGETS_KEY = 'budgetflow_budgets'

// Kayıtlı bütçeleri yükle
export function loadBudgets() {

  try {

    const storedData = localStorage.getItem(
      BUDGETS_KEY
    )

    // Daha önce bütçe belirlenmediyse
    if (storedData === null) {
      return []
    }

    const budgets = JSON.parse(storedData)

    // Bütçe verilerini doğrula
    if (
      !Array.isArray(budgets) ||
      !budgets.every((budget) =>
        budget &&
        typeof budget.month === 'string' &&
        /^\d{4}-(0[1-9]|1[0-2])$/.test(budget.month) &&
        Number.isFinite(budget.limit) &&
        budget.limit > 0
      )
    ) {
      throw new Error('Geçersiz bütçe verisi.')
    }

    return budgets

  } catch (error) {

    console.error('Bütçeler yüklenemedi:', error)

    return null
  }
}

// Bütçeleri LocalStorage üzerine kaydet
export function saveBudgets(budgets) {

  try {

    localStorage.setItem(
      BUDGETS_KEY,
      JSON.stringify(budgets)
    )

    return true

  } catch (error) {

    console.error('Bütçeler kaydedilemedi:', error)

    return false
  }
}
