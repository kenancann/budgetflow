
import { useState } from 'react'

// Para tutarlarını biçimlendir
function formatCurrency(amount) {
  return amount.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' ₺'
}

function Budget({
  selectedMonth,
  budgetLimit,
  totalExpense,
  onSaveBudget
}) {

  // Bütçe formunun state değerleri
  const [limit, setLimit] = useState(
    budgetLimit === null ? '' : String(budgetLimit)
  )

  const [error, setError] = useState('')

  // Bütçe belirlenmiş mi?
  const hasBudget = budgetLimit !== null

  // Seçilen ayın adını oluştur
  const monthName = new Date(
    `${selectedMonth}-01T00:00:00`
  ).toLocaleDateString('tr-TR', {
    month: 'long',
    year: 'numeric'
  })

  // Hesaplamaları kuruş üzerinden yap
  const limitCents = Math.round((budgetLimit ?? 0) * 100)

  const expenseCents = Math.round(totalExpense * 100)

  // Kalan bütçeyi hesapla
  const remainingBudget =
    (limitCents - expenseCents) / 100

  // Bütçe kullanım yüzdesi
  const usagePercentage = limitCents > 0
    ? (expenseCents / limitCents) * 100
    : 0

  // İlerleme çubuğu en fazla %100 genişliğinde olabilir
  const progressWidth = Math.min(usagePercentage, 100)

  // Bütçe durumunu belirle
  let budgetStatus = 'safe'
  let statusMessage = 'Harcamalar bütçe sınırları içerisinde.'

  if (expenseCents > limitCents) {

    budgetStatus = 'exceeded'
    statusMessage = 'Dikkat! Aylık bütçe limitiniz aşıldı.'

  } else if (expenseCents === limitCents) {

    budgetStatus = 'warning'
    statusMessage = 'Aylık bütçe limitinize ulaştınız.'

  } else if (usagePercentage >= 80) {

    budgetStatus = 'warning'
    statusMessage = 'Dikkat! Bütçe limitinize yaklaşıyorsunuz.'

  }

  // Bütçeyi kaydet
  function handleSubmit(event) {

    event.preventDefault()

    const numericLimit = Number(limit)
    const numericLimitCents = Math.round(numericLimit * 100)

    // Bütçe tutarını doğrula
    if (
      !Number.isFinite(numericLimit) ||
      !Number.isSafeInteger(numericLimitCents) ||
      numericLimitCents <= 0
    ) {
      setError('Lütfen geçerli bir bütçe tutarı girin.')
      return
    }

    // Bütçeyi ana bileşene gönder
    onSaveBudget({
      month: selectedMonth,
      limit: numericLimitCents / 100
    })

    setError('')
  }

  return (
    <section className="panel">

      {/* Bütçe başlığı */}
      <div className="budget-heading">
        <h2>Aylık Bütçe</h2>
        <span className="muted-text">{monthName}</span>
      </div>

      {/* Bütçe belirleme formu */}
      <form
        className="budget-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">

          <label htmlFor="budget-limit">
            Aylık Harcama Limiti (₺)
          </label>

          <input
            id="budget-limit"
            type="number"
            placeholder="Örn. 20000"
            min="0.01"
            step="0.01"
            value={limit}
            onChange={(event) =>
              setLimit(event.target.value)
            }
            required
          />

        </div>

        <button
          type="submit"
          className="primary-button budget-save-button"
        >
          {hasBudget
            ? 'Bütçeyi Güncelle'
            : 'Bütçeyi Kaydet'}
        </button>

      </form>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {/* Bütçe belirlenmediyse bilgi mesajı */}
      {!hasBudget ? (

        <p className="muted-text">
          Henüz bu ay için bir bütçe belirlenmedi.
        </p>

      ) : (

        <div className="budget-details">

          {/* Bütçe özet değerleri */}
          <div className="budget-stats">

            <div className="budget-stat">
              <h3>Bütçe Limiti</h3>
              <p>{formatCurrency(budgetLimit)}</p>
            </div>

            <div className="budget-stat">
              <h3>Harcanan</h3>
              <p className="amount-expense">
                {formatCurrency(totalExpense)}
              </p>
            </div>

            <div className="budget-stat">
              <h3>Kalan Bütçe</h3>
              <p className={
                remainingBudget < 0
                  ? 'amount-expense'
                  : 'amount-income'
              }>
                {formatCurrency(remainingBudget)}
              </p>
            </div>

          </div>

          {/* Bütçe kullanım yüzdesi */}
          <div className="budget-progress-info">

            <span>Bütçe kullanım oranı</span>

            <strong>
              %{usagePercentage.toLocaleString('tr-TR', {
                maximumFractionDigits: 1
              })}
            </strong>

          </div>

          {/* İlerleme çubuğu */}
          <div
            className="budget-progress"
            role="progressbar"
            aria-label="Bütçe kullanım oranı"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressWidth}
          >

            <div
              className={`budget-progress-fill ${budgetStatus}`}
              style={{ width: `${progressWidth}%` }}
            />

          </div>

          {/* Bütçe durum mesajı */}
          <p
            className={`budget-status ${budgetStatus}`}
            role="status"
          >
            {statusMessage}
          </p>

        </div>

      )}

    </section>
  )
}

export default Budget
