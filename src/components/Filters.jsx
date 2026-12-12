
function Filters({
  filters,
  categories,
  onFilterChange,
  onResetFilters,
  onApplyFilters
}) {

  // Başlangıç ve bitiş tarihi kontrolü
  const invalidDateRange =
    filters.startDate &&
    filters.endDate &&
    filters.startDate > filters.endDate

  return (
    <section className="panel">

      <h2>İşlemleri Filtrele</h2>

      <div className="filters-grid">

        {/* İşlem türü filtresi */}
        <div className="form-group">

          <label htmlFor="filter-type">
            İşlem Türü
          </label>

          <select
            id="filter-type"
            value={filters.type}
            onChange={(event) =>
              onFilterChange('type', event.target.value)
            }
          >
            <option value="all">Tüm İşlemler</option>
            <option value="income">Gelir</option>
            <option value="expense">Gider</option>
          </select>

        </div>

        {/* Kategori filtresi */}
        <div className="form-group">

          <label htmlFor="filter-category">
            Kategori
          </label>

          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) =>
              onFilterChange('category', event.target.value)
            }
          >

            <option value="all">
              Tüm Kategoriler
            </option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}

          </select>

        </div>

        {/* Başlangıç tarihi */}
        <div className="form-group">

          <label htmlFor="filter-start-date">
            Başlangıç Tarihi
          </label>

          <input
            id="filter-start-date"
            type="date"
            value={filters.startDate}
            onChange={(event) =>
              onFilterChange('startDate', event.target.value)
            }
          />

        </div>

        {/* Bitiş tarihi */}
        <div className="form-group">

          <label htmlFor="filter-end-date">
            Bitiş Tarihi
          </label>

          <input
            id="filter-end-date"
            type="date"
            value={filters.endDate}
            onChange={(event) =>
              onFilterChange('endDate', event.target.value)
            }
          />

        </div>

        {/* Tarih aralığı hata mesajı */}
        {invalidDateRange && (
          <p className="form-error" role="alert">
            Başlangıç tarihi bitiş tarihinden sonra olamaz.
          </p>
        )}

        {/* Filtreleme butonları */}
        <div className="filter-actions">

          <button
            type="button"
            className="reset-filters-button"
            onClick={onResetFilters}
          >
            Filtreleri Temizle
          </button>

          <button
            type="button"
            className="apply-filters-button"
            onClick={onApplyFilters}
            disabled={Boolean(invalidDateRange)}
          >
            Filtreleri Uygula
          </button>

        </div>

      </div>

    </section>
  )
}

export default Filters
