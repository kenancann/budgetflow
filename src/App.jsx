
import { useState, useEffect } from 'react'
import './App.css'

import Summary from './components/Summary'
import Budget from './components/Budget'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import Filters from './components/Filters'

import {
  loadTransactions,
  saveTransactions,
  loadBudgets,
  saveBudgets
} from './utils/storage'

// Filtrelerin başlangıç değerleri
const initialFilters = {
  type: 'all',
  category: 'all',
  startDate: '',
  endDate: ''
}

// Mevcut yılı ve ayı YYYY-MM biçiminde al
function getCurrentMonth() {

  const today = new Date()
  const year = today.getFullYear()

  const month = String(
    today.getMonth() + 1
  ).padStart(2, '0')

  return `${year}-${month}`
}

function App() {

  // Gelir ve gider kayıtları
  const [transactions, setTransactions] =
    useState(loadTransactions)

  // Aylık bütçe kayıtları
  const [budgets, setBudgets] =
    useState(loadBudgets)

  // Düzenlenen işlem
  const [editingTransaction, setEditingTransaction] =
    useState(null)

  // Kullanıcının seçtiği ay
  const [selectedMonth, setSelectedMonth] =
    useState(getCurrentMonth)

  // Kullanıcının seçtiği filtreler
  const [filters, setFilters] =
    useState(initialFilters)

  // Uygulanan filtreler
  const [appliedFilters, setAppliedFilters] =
    useState(initialFilters)

  // İşlemleri LocalStorage'a kaydet
  useEffect(() => {

    if (transactions === null) {
      return
    }

    const saved = saveTransactions(transactions)

    if (!saved) {
      window.alert(
        'İşlemler tarayıcıya kaydedilemedi. ' +
        'Sayfayı yenilerseniz değişiklikler kaybolabilir.'
      )
    }

  }, [transactions])

  // Bütçeleri LocalStorage'a kaydet
  useEffect(() => {

    if (budgets === null) {
      return
    }

    const saved = saveBudgets(budgets)

    if (!saved) {
      window.alert(
        'Bütçeler tarayıcıya kaydedilemedi. ' +
        'Sayfayı yenilerseniz değişiklikler kaybolabilir.'
      )
    }

  }, [budgets])

  // İşlem verisi okuma hatası
  if (transactions === null) {
    return (
      <main className="container">
        <section className="panel">

          <h2>Veriler yüklenemedi</h2>

          <p className="form-error">
            Kayıtlı işlemler okunamadı.
            Mevcut kayıtların üzerine yazılmadı.
            Tarayıcı ayarlarını kontrol edip
            sayfayı yeniden yükleyin.
          </p>

        </section>
      </main>
    )
  }

  // Seçilen aya ait işlemler
  const monthlyTransactions = transactions.filter(
    (transaction) =>
      transaction.date.startsWith(selectedMonth)
  )

  // Toplam gelir (kuruş)
  const totalIncomeCents = monthlyTransactions
    .filter(
      (transaction) => transaction.type === 'income'
    )
    .reduce(
      (total, transaction) =>
        total + Math.round(transaction.amount * 100),
      0
    )

  // Toplam gider (kuruş)
  const totalExpenseCents = monthlyTransactions
    .filter(
      (transaction) => transaction.type === 'expense'
    )
    .reduce(
      (total, transaction) =>
        total + Math.round(transaction.amount * 100),
      0
    )

  // Tutarları TL'ye dönüştür
  const totalIncome = totalIncomeCents / 100
  const totalExpense = totalExpenseCents / 100

  const balance =
    (totalIncomeCents - totalExpenseCents) / 100

  // Seçilen aya ait bütçeyi bul
  const currentBudget = budgets?.find(
    (budget) => budget.month === selectedMonth
  )

  // Bütçe belirlenmediyse null kullan
  const budgetLimit = currentBudget?.limit ?? null

  // Dinamik kategori seçenekleri
  const availableCategories = [
    ...new Set(
      monthlyTransactions
        .filter((transaction) =>
          filters.type === 'all' ||
          transaction.type === filters.type
        )
        .map((transaction) => transaction.category)
    )
  ]

  // Seçili kategoriye ait kayıt silinirse
  // kategori seçeneğini geçici olarak koru
  if (
    filters.category !== 'all' &&
    !availableCategories.includes(filters.category)
  ) {
    availableCategories.push(filters.category)
  }

  // Kategorileri alfabetik sırala
  availableCategories.sort(
    (a, b) => a.localeCompare(b, 'tr')
  )

  // Uygulanan filtrelere göre işlemleri belirle
  const filteredTransactions =
    monthlyTransactions.filter((transaction) => {

      const matchesType =
        appliedFilters.type === 'all' ||
        transaction.type === appliedFilters.type

      const matchesCategory =
        appliedFilters.category === 'all' ||
        transaction.category === appliedFilters.category

      const matchesStartDate =
        appliedFilters.startDate === '' ||
        transaction.date >= appliedFilters.startDate

      const matchesEndDate =
        appliedFilters.endDate === '' ||
        transaction.date <= appliedFilters.endDate

      return (
        matchesType &&
        matchesCategory &&
        matchesStartDate &&
        matchesEndDate
      )
    })

  // Filtre değerlerini güncelle
  function handleFilterChange(name, value) {

    setFilters((previousFilters) => ({
      ...previousFilters,
      [name]: value,

      ...(name === 'type'
        ? { category: 'all' }
        : {})
    }))
  }

  // Seçilen filtreleri uygula
  function applyFilters() {

    if (
      filters.startDate &&
      filters.endDate &&
      filters.startDate > filters.endDate
    ) {
      return
    }

    setAppliedFilters({ ...filters })
  }

  // Filtreleri temizle
  function resetFilters() {
    setFilters(initialFilters)
    setAppliedFilters(initialFilters)
  }

  // Görüntülenen ayı değiştir
  function handleMonthChange(event) {

    const newMonth = event.target.value

    if (newMonth) {

      setSelectedMonth(newMonth)

      resetFilters()
    }
  }

  // Yeni bütçe ekle veya mevcut bütçeyi güncelle
  function handleSaveBudget(newBudget) {

    setBudgets((previousBudgets) => {

      const existingBudget = previousBudgets.find(
        (budget) => budget.month === newBudget.month
      )

      // Ayın bütçesi zaten varsa güncelle
      if (existingBudget) {

        return previousBudgets.map((budget) =>
          budget.month === newBudget.month
            ? newBudget
            : budget
        )
      }

      // Ayın bütçesi yoksa yeni kayıt oluştur
      return [
        ...previousBudgets,
        newBudget
      ]
    })
  }

  // CREATE: Yeni işlem ekleme
  function addTransaction(newTransaction) {

    setTransactions((previousTransactions) => [
      ...previousTransactions,
      newTransaction
    ])
  }

  // DELETE: İşlem silme
  function deleteTransaction(id) {

    const confirmed = window.confirm(
      'Bu işlemi silmek istediğinize emin misiniz?'
    )

    if (!confirmed) {
      return
    }

    setTransactions((previousTransactions) =>
      previousTransactions.filter(
        (transaction) => transaction.id !== id
      )
    )

    if (editingTransaction?.id === id) {
      setEditingTransaction(null)
    }
  }

  // Düzenlenecek işlemi seçme
  function editTransaction(transaction) {

    setEditingTransaction(transaction)

    document
      .getElementById('transaction-form')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
  }

  // UPDATE: Mevcut işlemi güncelleme
  function updateTransaction(updatedTransaction) {

    setTransactions((previousTransactions) =>
      previousTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction
      )
    )

    setEditingTransaction(null)
  }

  // Düzenlemeyi iptal et
  function cancelEdit() {
    setEditingTransaction(null)
  }

  return (
    <div className="app">

      {/* Üst başlık */}
      <header className="app-header">
        <div className="container header-content">

          <h1>Budget<span>Flow</span></h1>

          <p>Kişisel gelir ve gider yönetimi</p>

        </div>
      </header>

      {/* Ana içerik */}
      <main className="container">

        {/* Finansal özet ve ay seçimi */}
        <div className="dashboard-heading">

          <div>
            <h2>Finansal Özet</h2>

            <p>
              Gelirlerini, giderlerini ve bütçeni takip et.
            </p>
          </div>

          <div className="month-selector">

            <label htmlFor="selected-month">
              Görüntülenen Ay
            </label>

            <input
              id="selected-month"
              type="month"
              value={selectedMonth}
              onChange={handleMonthChange}
            />

          </div>

        </div>

        {/* Finansal özet kartları */}
        <Summary
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />

        {/* Aylık bütçe yönetimi */}
        {budgets === null ? (

          <section className="panel">

            <h2>Aylık Bütçe</h2>

            <p className="form-error">
              Bütçe kayıtları yüklenemedi.
              Mevcut kayıtların üzerine yazılmadı.
            </p>

          </section>

        ) : (

          <Budget
            key={selectedMonth}
            selectedMonth={selectedMonth}
            budgetLimit={budgetLimit}
            totalExpense={totalExpense}
            onSaveBudget={handleSaveBudget}
          />

        )}

        {/* Gelir ve gider formu */}
        <TransactionForm
          key={editingTransaction?.id ?? 'new'}
          onAddTransaction={addTransaction}
          onUpdateTransaction={updateTransaction}
          editingTransaction={editingTransaction}
          onCancelEdit={cancelEdit}
        />

        {/* Filtreleme bölümü */}
        <Filters
          filters={filters}
          categories={availableCategories}
          onFilterChange={handleFilterChange}
          onResetFilters={resetFilters}
          onApplyFilters={applyFilters}
        />

        {/* Filtreleme sonuç bilgisi */}
        <p className="filter-result">
          {monthlyTransactions.length} işlemden{' '}
          {filteredTransactions.length} tanesi gösteriliyor.
        </p>

        {/* İşlem geçmişi */}
        <TransactionList
          transactions={filteredTransactions}
          onDeleteTransaction={deleteTransaction}
          onEditTransaction={editTransaction}
        />

      </main>

      {/* Alt bilgi */}
      <footer className="app-footer">
        <p>BudgetFlow | Kişisel Bütçe Yönetimi</p>
      </footer>

    </div>
  )
}

export default App
