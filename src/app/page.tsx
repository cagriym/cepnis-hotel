import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BookingBar } from "@/components/guest/booking-bar";
import { BookingForm } from "@/components/guest/booking-form";
import { MiniAvailabilityCalendar } from "@/components/guest/mini-availability-calendar";
import { ButtonLink } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { defaultHotelId } from "@/lib/data/seed";
import { getPublicUnavailableDates } from "@/lib/services/availability-service";
import { getHotel } from "@/lib/services/platform-service";
import { listReservations } from "@/lib/services/reservation-service";
import { listRooms } from "@/lib/services/room-service";
import { formatCurrency, formatDateRange } from "@/lib/utils/date";

const heroImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80";
const roomImages = [
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
];

export default async function HomePage() {
  const [hotel, rooms, reservations, unavailableDates] = await Promise.all([
    getHotel(defaultHotelId),
    listRooms(defaultHotelId),
    listReservations(defaultHotelId),
    getPublicUnavailableDates(defaultHotelId),
  ]);

  const activeRooms = rooms.filter((room) => room.status === "active").slice(0, 2);
  const latestReservations = reservations.slice(0, 3);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#313842_0%,#1f242b_45%,#1a1f25_100%)] px-4 py-8 text-white lg:px-8">
      <div className="mx-auto max-w-[1120px] overflow-hidden rounded-none bg-transparent">
        <header className="rounded-t-2xl bg-[#222831] px-8 py-5 shadow-[0_30px_60px_rgba(0,0,0,0.18)]">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            <div className="hidden md:block" />
            <BrandLogo className="justify-center" compact />
            <nav className="flex items-center justify-center gap-6 text-sm text-white/85 md:justify-end">
              <Link href="/" className="text-[#d7b56d]">Home</Link>
              <a href="#rooms">Rooms</a>
              <a href="#reservation-form">Book</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
        </header>

        <section className="relative overflow-visible rounded-b-none bg-[#111827]">
          <div
            className="relative h-[520px] bg-cover bg-center"
            style={{ backgroundImage: `linear-gradient(rgba(20,24,31,0.35), rgba(20,24,31,0.52)), url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.35)_100%)]" />
            <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
              <h1 className="font-serif-display text-5xl text-[#f3d79d] drop-shadow-[0_6px_24px_rgba(0,0,0,0.35)] md:text-7xl">
                Experience Elegance
              </h1>
              <p className="mt-4 text-2xl text-white/92">Your Luxury Getaway Awaits</p>
            </div>
            <BookingBar />
          </div>
        </section>

        <section id="rooms" className="bg-[#f7f4ee] px-10 pb-10 pt-16 text-[#1f242b] shadow-[0_30px_60px_rgba(0,0,0,0.12)]">
          <div className="grid gap-4 lg:grid-cols-2">
            {activeRooms.map((room, index) => {
              const roomUnavailable =
                unavailableDates.find((item) => item.roomId === room.id)?.dates ?? [];
              return (
                <div
                  key={room.id}
                  className="rounded-xl border border-[#d8c8a6] bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                >
                  <div className="grid gap-4 md:grid-cols-[1.15fr_1fr]">
                    <div
                      className="min-h-[220px] rounded-lg bg-cover bg-center"
                      style={{ backgroundImage: `url(${roomImages[index] ?? roomImages[0]})` }}
                    />
                    <div className="flex flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="font-serif-display text-3xl">{room.type === "Deluxe" ? "Deluxe Sea View" : "King Suite"}</h2>
                          <p className="mt-2 text-xl font-semibold text-[#111827]">
                            {formatCurrency(room.basePrice, hotel.currency)} <span className="text-sm font-normal text-[#6b7280]">/ Night</span>
                          </p>
                          <p className="mt-2 text-sm leading-6 text-[#6b7280]">{room.summary}</p>
                        </div>
                        <StatusBadge status={room.status === "active" ? "active" : room.status} />
                      </div>
                      <div className="mt-4">
                        <MiniAvailabilityCalendar unavailableDates={roomUnavailable} />
                      </div>
                      <div className="mt-4">
                        <ButtonLink
                          href="#reservation-form"
                          variant="secondary"
                          className="w-full justify-center rounded-md border border-[#cfb374] bg-[#d9bc7a] text-[#1f242b] shadow-none"
                        >
                          Check Availability
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-0 bg-[#f7f4ee] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="bg-[#1f242b] px-10 py-12 text-white">
            <p className="text-xs uppercase tracking-[0.35em] text-[#d7b56d]">{hotel.heroStat}</p>
            <h2 className="mt-4 font-serif-display text-4xl text-[#f0d9a0]">
              Reservation timeline and hotel operations work on the same source of truth.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-8 text-white/72">
              Guest booking requests, manual reservations, room closures and hold windows are
              validated by the same overlap guard before they enter the system.
            </p>
            <div className="mt-8 space-y-3">
              {latestReservations.map((reservation) => {
                const room = rooms.find((item) => item.id === reservation.roomId);
                return (
                  <div key={reservation.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold">{reservation.guestName}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-white/55">
                          {room?.name}
                        </p>
                      </div>
                      <StatusBadge status={reservation.status} />
                    </div>
                    <p className="mt-3 text-sm text-white/70">
                      {formatDateRange(reservation.checkIn, reservation.checkOut)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div id="reservation-form" className="bg-white px-8 py-12 text-[#1f242b]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#b89249]">Reservation Form</p>
            <h2 className="mt-3 font-serif-display text-4xl">Complete your booking request</h2>
            <p className="mt-4 text-sm leading-7 text-[#6b7280]">
              This form is connected to the same reservation service used by the business panel.
            </p>
            <div className="mt-8 rounded-2xl border border-[#eadfc7] bg-[#faf7ef] p-6">
              <BookingForm rooms={activeRooms} />
            </div>
          </div>
        </section>

        <footer
          id="contact"
          className="grid gap-8 rounded-b-2xl bg-[#222831] px-10 py-10 text-white lg:grid-cols-[1.2fr_0.8fr_0.9fr_0.7fr]"
        >
          <div>
            <BrandLogo />
            <div className="mt-5 space-y-3 text-sm text-white/72">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#d7b56d]" />
                Kirse Mah. Ataturk 5. Kisim Bulvani No:110, Samsun
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#d7b56d]" />
                0362 457 82 62
              </p>
              <p>info@cepnishotel.com.tr</p>
            </div>
          </div>
          <div>
            <p className="font-serif-display text-2xl text-[#f0d9a0]">Useful Links</p>
            <div className="mt-5 space-y-3 text-sm text-white/72">
              <p>Home</p>
              <p>Rooms</p>
              <p>Blog</p>
              <p>Contact</p>
            </div>
          </div>
          <div>
            <p className="font-serif-display text-2xl text-[#f0d9a0]">Location</p>
            <div className="mt-5 h-28 rounded-lg border border-white/10 bg-[linear-gradient(135deg,#c7d2fe_0%,#f5f3ff_100%)]" />
          </div>
          <div className="space-y-4">
            <ButtonLink href="/portal/login" className="w-full justify-center rounded-md bg-[#d7b56d] text-[#1f242b] shadow-none">
              Panel Login
            </ButtonLink>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">
              {hotel.location}
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
