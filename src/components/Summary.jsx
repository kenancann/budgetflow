
// Para tutarlarını Türkçe sayı biçiminde göster
function formatCurrency(amount) {
  return amount.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' ₺'
}

function Summary({
  totalIncome,
  totalExpense,
  balance
}) {

  return (
    <section className="summary-grid">

      {/* Toplam gelir kartı */}
      <div className="summary-card income">

        <h3>Toplam Gelir</h3>

        <p>{formatCurrency(totalIncome)}</p>

      </div>

      {/* Toplam gider kartı */}
      <div className="summary-card expense">

        <h3>Toplam Gider</h3>

        <p>{formatCurrency(totalExpense)}</p>

      </div>

      {/* Mevcut bakiye kartı */}
      <div
        className={`summary-card balance ${
          balance < 0 ? 'negative' : ''
        }`}
      >

        <h3>Mevcut Bakiye</h3>

        <p>{formatCurrency(balance)}</p>

      </div>

    </section>
  )
}

export default Summary
