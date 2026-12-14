# BudgetFlow – Kişisel Bütçe Yönetimi

BudgetFlow, gelir ve gider kayıtlarının aylık olarak takip edilebildiği, harcama limitlerinin belirlenebildiği ve finansal özetlerin görüntülenebildiği bir web uygulamasıdır. Yapay Zekâ Destekli Web Geliştirme eğitimi kapsamında React ve Vite kullanılarak geliştirilmiştir.

Uygulama tamamen tarayıcı üzerinde çalışır. Harici bir sunucu, veritabanı veya API gerektirmez.

## Canlı uygulama

- [Canlı uygulama – BudgetFlow (Netlify)](https://6b1d551e9d2266d703cd770f--budgetflow-kwmc.netlify.app)
- [Kaynak kodlar – GitHub](https://github.com/kenancann/budgetflow)

## Özellikler

- Gelir ve gider ekleme, listeleme, düzenleme ve silme (CRUD).
- Ay bazında toplam gelir, toplam gider ve bakiye hesaplama.
- İşlem türü, dinamik kategori seçenekleri ve tarih aralığına göre filtreleme.
- Filtreleri Uygula ve Filtreleri Temizle butonları.
- Her ay için ayrı harcama limiti belirleme ve güncelleme.
- Kalan bütçe ve bütçe kullanım oranı hesaplama.
- Bütçe kullanımına göre renkli ilerleme çubuğu ve uyarılar (%80, %100 ve limit aşımı).
- LocalStorage ile işlem ve bütçe kayıtlarının saklanması.
- Kullanıcı girdilerinin doğrulanması ve silme onayı.
- Mobil ve masaüstü ekranlara uyumlu tasarım.

## Kullanılan teknolojiler

| Teknoloji | Kullanım amacı |
| --- | --- |
| React | Bileşen tabanlı kullanıcı arayüzü ve state yönetimi |
| Vite | Geliştirme sunucusu ve üretim derlemesi |
| JavaScript ve JSX | Uygulama mantığı ve arayüz yapısı |
| HTML ve saf CSS | Formlar, tablolar ve responsive tasarım |
| LocalStorage | Verilerin tarayıcıda saklanması |
| ESLint | Kaynak kod analizi |
| Node.js ve npm | Geliştirme ortamı ve paket yönetimi |
| VS Code | Kod geliştirme ortamı |
| ChatGPT | Yapay zekâ destekli geliştirme |
| GitHub ve Netlify | Sürüm kontrolü ve canlı yayınlama |

## Kurulum ve çalıştırma

### Ön gereksinimler

- Projedeki Vite sürümüyle uyumlu Node.js ve npm.
- Projenin geliştirildiği ortam: Node.js v26.15.0, npm 11.21.3 ve Vite v8.4.2.

GitHub deposunu bilgisayarınıza klonlayın veya kaynak kodları ZIP olarak indirip çıkartın. Terminalde `budgetflow` proje klasörünü açın.

Bağımlılıkları yükleyin:

```bash
npm install
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Tarayıcıda terminalin gösterdiği adresi açın (genellikle `http://localhost:5173/`).

### Kod kontrolü ve üretim derlemesi

```bash
npm run lint
npm run build
npm run preview
```

Üretim dosyaları `dist/` klasöründe oluşturulur. Preview adresi terminalde gösterilir (genellikle `http://localhost:4173/`).

## Proje yapısı

Temel dosya ve klasörler:

```text
budgetflow/
├── public/
├── src/
│   ├── components/
│   │   ├── Summary.jsx
│   │   ├── Budget.jsx
│   │   ├── TransactionForm.jsx
│   │   ├── Filters.jsx
│   │   └── TransactionList.jsx
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

`App.jsx` uygulama durumunu ve finansal hesaplamaları yönetir. `components/` klasörü arayüz bileşenlerini, `utils/storage.js` ise veri okuma ve kaydetme fonksiyonlarını içerir.

## Veri saklama

İşlem kayıtları `budgetflow_transactions`, aylık bütçeler ise `budgetflow_budgets` anahtarıyla LocalStorage üzerinde JSON formatında saklanır. Bir işlem kaydı `id`, `title`, `amount`, `type`, `category` ve `date` alanlarına; bütçe kaydı ise `month` ve `limit` alanlarına sahiptir.

Veriler aynı tarayıcı profili ve site adresinde korunur. Farklı cihazlar veya site adresleri arasında otomatik senkronizasyon yapılmaz. Tarayıcının site verileri silinirse kayıtlar da silinebilir. Uygulama banka entegrasyonu veya kullanıcı hesabı içermez.

## Yapay zekâ kullanımı

Proje geliştirme sürecinde ChatGPT, yapay zekâ asistanı olarak kullanılmıştır.

- **Fikir üretme ve planlama:** Proje kapsamı, arayüz, veri modeli ve bileşen yapısı belirlendi.
- **Kod geliştirme:** React bileşenleri, CRUD işlemleri, finansal hesaplamalar, filtreleme ve LocalStorage fonksiyonları hazırlandı.
- **Tasarım:** Saf CSS, Grid, Flexbox ve Media Query kullanımıyla responsive arayüz geliştirildi.
- **Hata ayıklama:** PowerShell üzerindeki npm çalıştırma sorunu, dosya kaydetme ve tarih filtreleme kontrolleri değerlendirildi.
- **İyileştirme:** Dinamik kategorilerin korunmasına ve filtrelerin kullanıcı onayıyla uygulanmasına karar verildi.
- **Test ve dokümantasyon:** Test senaryoları, kod kontrolleri ve README içeriği hazırlandı.

Üretilen kodlar geliştirici tarafından tarayıcıda çalıştırılarak ve test edilerek doğrulandı. ChatGPT uygulamanın bir özelliği değildir; geliştirme sürecinde kullanılmıştır.

## Testler

Geliştirici tarafından işlem yönetimi, finansal hesaplamalar, filtreleme, bütçe uyarıları, veri kalıcılığı, geçersiz girişler ve responsive tasarım testleri gerçekleştirildi. ESLint, production build ve preview kontrolleri başarıyla tamamlandı. Netlify üzerinde yayınlanan uygulamanın canlı ortam testleri de geliştirici tarafından gerçekleştirildi ve başarılı olarak bildirildi.

## Netlify ile yayınlama

Uygulama GitHub deposu üzerinden Netlify ile yayınlanmıştır. Vite için kullanılan yayınlama yapılandırması:

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: proje kök dizini
- Production branch: `main`

## Referans projeler

- [React/Vite örnek projesi](https://github.com/ylcnsonur/web-gelistirme-js-sample)
- [Remix örnek projesi](https://github.com/ylcnsonur/remix-framework-project)

## Gelecekteki geliştirmeler

CSV dışa aktarma, kategori bazında harcama grafikleri, karanlık mod ve yıllık finansal özetler ileride değerlendirilebilecek özelliklerdir. Mevcut sürümün kapsamında değildir.
