
function TransactionList({
  transactions,
  onDeleteTransaction,
  onEditTransaction
}) {

  // Tarihi Türkçe gösterim biçimine dönüştür
  function formatDate(date) {
    return date.split('-').reverse().join('.')
  }

  return (
    <section className="panel">

      <div className="list-heading">
        <h2>İşlem Geçmişi</h2>

        <span className="muted-text">
          {transactions.length} işlem
        </span>
      </div>

      {transactions.length === 0 ? (

        <div className="empty-state">
          <p>Henüz işlem bulunmuyor.</p>
        </div>

      ) : (

        <div className="table-wrapper">

          <table className="transaction-table">

            <thead>
              <tr>
                <th>İşlem Adı</th>
                <th>Tür</th>
                <th>Kategori</th>
                <th>Tarih</th>
                <th>Tutar</th>
                <th>İşlemler</th>
              </tr>
            </thead>

            <tbody>

              {transactions.map((transaction) => (

                <tr key={transaction.id}>

                  <td>{transaction.title}</td>

                  <td>
                    <span
                      className={`type-badge ${transaction.type}`}
                    >
                      {transaction.type === 'income'
                        ? 'Gelir'
                        : 'Gider'}
                    </span>
                  </td>

                  <td>{transaction.category}</td>

                  <td>{formatDate(transaction.date)}</td>

                  <td className={`amount-${transaction.type}`}>

                    {transaction.type === 'income'
                      ? '+'
                      : '-'}

                    {transaction.amount.toLocaleString('tr-TR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })} ₺

                  </td>

                  <td>
                    <div className="action-buttons">

                      <button
                        type="button"
                        className="edit-button"
                        onClick={() =>
                          onEditTransaction(transaction)
                        }
                      >
                        Düzenle
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          onDeleteTransaction(transaction.id)
                        }
                      >
                        Sil
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>
  )
}

export default TransactionList
