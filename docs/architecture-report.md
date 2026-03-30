# Cepnis Hotel Architecture Report

## Reference analysis
- `cepnis-hotel` klasoru baslangicta bostu; kurulum `cepnis-hotel-deneme` icindeki HTML ekranlar ve mimari notlar temel alinarak yapildi.
- Referans malzeme, premium guest deneyimi ile acik zeminli operasyon panellerini ayri ama ortak tasarim sistemi uzerinde tarif ediyordu.
- Mimari notlarda React + Firebase, ortak servis katmani, rol guard, overlap helper, reservation/room/availability/audit servisleri ve DDD benzeri modul yapisi hedefleniyordu.

## Implemented technical architecture
- Framework: Next.js App Router + TypeScript.
- Styling: Tailwind v4 + custom theme tokens in `src/app/globals.css`.
- State management: Zustand ile guest rezervasyon draft state'i.
- Validation: Zod.
- Data flow: server actions + ortak servis katmani.
- Firebase compatibility:
  - `src/lib/firebase/config.ts`
  - `src/lib/firebase/client.ts`
  - Koleksiyon adlari `hotels`, `rooms`, `reservations`, `availability`, `auditLogs`, `settings`, `users`
- Persistence mode:
  - Bu repo icinde calisan demo bellek veritabani `src/lib/data/demo-db.ts`
  - Firestore baglantisi icin env degiskenleri `.env.example` icinde tanimli

## Shared domain modules
- `src/lib/services/reservation-service.ts`
  - guest ve panel rezervasyonlarini ayni servis uzerinden yazar
  - overlap guard uygular
- `src/lib/services/availability-service.ts`
  - blokaj / bakim / hold akisini yonetir
- `src/lib/services/room-service.ts`
  - oda listesi ve durum guncelleme
- `src/lib/services/platform-service.ts`
  - dashboard, kullanici, ayar ve isletme verileri
- `src/lib/services/audit-service.ts`
  - tum kritik aksiyonlar icin audit log akisi
- `src/lib/utils/overlap.ts`
  - `(newStart < existingEnd) && (newEnd > existingStart)` overlap mantigi

## Route structure
- Guest
  - `/`
  - `/reservation/[id]`
- Auth
  - `/portal/login`
- Business panel
  - `/business`
  - `/business/reservations`
  - `/business/reservations/new`
  - `/business/reservations/[id]`
  - `/business/calendar`
  - `/business/rooms`
  - `/business/availability`
  - `/business/customers`
- Developer / super admin panel
  - `/developer`
  - `/developer/businesses`
  - `/developer/roles`
  - `/developer/settings`
  - `/developer/logs`

## Auth and middleware
- `src/middleware.ts`
  - `/business/*` ve `/developer/*` rotalarini cookie tabanli role guard ile korur
- `src/lib/auth/constants.ts`
  - rol yetkileri ve fallback route mantigi
- `src/lib/actions/auth-actions.ts`
  - demo login / logout ve audit log entegrasyonu

## Completed UI surfaces
- Premium guest landing
- Saat bazli rezervasyon formu
- Pasif unavailable date gorunumu
- Reservation status page
- Business dashboard
- Reservation list + detail
- Manual reservation create
- Calendar view
- Room management
- Availability / block management
- Customer ledger
- Developer dashboard
- Business management
- Role management
- System settings
- Audit logs

## Remaining TODO
- Demo bellek veritabanini gercek Firestore repository implementasyonu ile degistirmek
- Firebase Auth custom claims ile cookie/session akisini gercek auth katmanina baglamak
- Firestore transaction veya Cloud Function ile sunucu tarafli atomic write garantisini canli ortama tasimak
- E-posta / SMS bildirimleri
- Dinamik fiyatlama ve OTA entegrasyonu
