
import { useState } from 'react'

// Gelir kategorileri
const incomeCategories = [
  'Maaş',
  'Ek gelir',
  'Yatırım',
  'Hediye',
  'Diğer'
]

// Gider kategorileri
const expenseCategories = [
  'Market',
  'Konut',
  'Ulaşım',
  'Fatura',
  'Yeme & içme',
  'Sağlık',
  'Eğlence',
  'Eğitim',
  'Diğer'
]

// Bugünün tarihini yerel saat dilimine göre al
function getToday() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function TransactionForm({
  onAddTransaction,
  onUpdateTransaction,
  editingTransaction,
  onCancelEdit
}) {

  // Düzenleme modunun kontrolü
  const isEditing = editingTransaction !== null

  // Düzenleme varsa mevcut değerleri kullan
  const [title, setTitle] = useState(
    editingTransaction?.title ?? ''
  )

  const [amount, setAmount] = useState(
    editingTransaction
      ? String(editingTransaction.amount)
      : ''
  )

  const [type, setType] = useState(
    editingTransaction?.type ?? 'expense'
  )

  const [category, setCategory] = useState(
    editingTransaction?.category ?? 'Market'
  )

  const [date, setDate] = useState(
    editingTransaction?.date ?? getToday()
  )

  const [error, setError] = useState('')

  // İşlem türüne göre kategorileri belirle
  const categories =
    type === 'income'
      ? incomeCategories
      : expenseCategories

  // Formu başlangıç durumuna getir
  function resetForm() {
    setTitle('')
    setAmount('')
    setType('expense')
    setCategory('Market')
    setDate(getToday())
    setError('')
  }

  // İşlem türü değiştiğinde çalışır
  function handleTypeChange(event) {
    const selectedType = event.target.value

    setType(selectedType)

    setCategory(
      selectedType === 'income'
        ? incomeCategories[0]
        : expenseCategories[0]
    )
  }

  // Form gönderildiğinde çalışır
  function handleSubmit(event) {

    event.preventDefault()

    const numericAmount = Number(amount)

    // Form doğrulama
    if (
      !title.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0 ||
      !date ||
      !categories.includes(category)
    ) {
      setError('Lütfen tüm alanları geçerli şekilde doldurun.')
      return
    }

    // İşlem nesnesini oluştur
    const transaction = {
      id: isEditing
        ? editingTransaction.id
        : crypto.randomUUID(),

      title: title.trim(),
      amount: numericAmount,
      type: type,
      category: category,
      date: date
    }

    // Ekleme veya güncelleme işlemi
    if (isEditing) {

      onUpdateTransaction(transaction)

    } else {

      onAddTransaction(transaction)

    }

    resetForm()
  }

  return (
    <section className="panel" id="transaction-form">

      <h2>
        {isEditing
          ? 'İşlemi Düzenle'
          : 'Yeni İşlem'}
      </h2>

      {isEditing && (
        <p className="editing-notice">
          Düzenlenen işlem: {editingTransaction.title}
        </p>
      )}

      <form
        className="transaction-form"
        onSubmit={handleSubmit}
      >

        {/* İşlem adı */}
        <div className="form-group">

          <label htmlFor="title">
            İşlem Adı
          </label>

          <input
            id="title"
            type="text"
            placeholder="Örn. Market alışverişi"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />

        </div>

        {/* İşlem tutarı */}
        <div className="form-group">

          <label htmlFor="amount">
            Tutar (₺)
          </label>

          <input
            id="amount"
            type="number"
            placeholder="0.00"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />

        </div>

        {/* İşlem türü */}
        <div className="form-group">

          <label htmlFor="type">
            İşlem Türü
          </label>

          <select
            id="type"
            value={type}
            onChange={handleTypeChange}
          >
            <option value="expense">Gider</option>
            <option value="income">Gelir</option>
          </select>

        </div>

        {/* Kategori */}
        <div className="form-group">

          <label htmlFor="category">
            Kategori
          </label>

          <select
            id="category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >

            {categories.map((item) => (

              <option key={item} value={item}>
                {item}
              </option>

            ))}

          </select>

        </div>

        {/* Tarih */}
        <div className="form-group">

          <label htmlFor="date">
            Tarih
          </label>

          <input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />

        </div>

        {/* Hata mesajı */}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        {/* Form butonları */}
        <div className="form-actions">

          <button
            type="submit"
            className="primary-button"
          >
            {isEditing
              ? 'Değişiklikleri Kaydet'
              : '+ İşlem Ekle'}
          </button>

          {isEditing && (

            <button
              type="button"
              className="cancel-button"
              onClick={onCancelEdit}
            >
              İptal
            </button>

          )}

        </div>

      </form>

    </section>
  )
}

export default TransactionForm
