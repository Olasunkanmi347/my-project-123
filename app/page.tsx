'use client';

import Image from 'next/image';
import { useState } from 'react';

type PageView = 'HOME' | 'SERVICES' | 'ABOUT' | 'PRICING' | 'DELIVERY';

type Service = {
  title: string;
  image: string;
  description: string;
  price: string;
  details: string[];
};

const services: Service[] = [
  {
    title: 'Wedding Gown Care',
    image: '/wedding image.jpeg',
    description: 'Preserve your special-day look with a gentle cleaning, pressing, and protective finishing process.',
    price: 'From ₦79,000',
    details: ['Delicate fabric inspection', 'Stain treatment and garment repair', 'Steam pressing and protective packing'],
  },
  {
    title: 'Wash & Fold Laundry',
    image: '/washing%20marche%201.jpeg',
    description: 'A convenient, fresh, and reliable wash-and-fold option for busy households and professionals.',
    price: 'From ₦20,000',
    details: ['Fast turnaround', 'Eco-safe detergents', 'Carefully folded and bagged'],
  },
  {
    title: 'Dry Cleaning',
    image: '/dry-cleaner3.png',
    description: 'Expert garment care for businesswear, occasion outfits, and everyday essentials.',
    price: 'From ₦14,000',
    details: ['Suit, dress, and coat care', 'Stain removal expertise', 'Quality pressing finish'],
  },
  {
    title: 'Leather Cleaning',
    image: '/leather image.jpeg',
    description: 'Restore leather pieces with deep care designed to preserve texture, shine, and longevity.',
    price: 'From ₦39,000',
    details: ['Premium leather-safe treatment', 'Conditioning and polishing', 'Protective finishing'],
  },
  {
    title: 'Area Rug Cleaning',
    image: '/rug image.jpg',
    description: 'Refresh large rugs and textured home pieces with careful, dust-removing treatment.',
    price: 'From ₦59,000',
    details: ['Deep fabric cleansing', 'Texture-safe handling', 'Pickup scheduling available'],
  },
  {
    title: 'Pickup & Delivery',
    image: '/delivery image.jpg',
    description: 'Let us handle collection and return with a hassle-free service tailored to your schedule.',
    price: 'From ₦12,000',
    details: ['Doorstep collection', 'Live order updates', 'Fast local return times'],
  },
];

const IconPhone = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const IconUser = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconClock = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconStar = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconTruck = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="3" width="15" height="13" />
    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
  </svg>
);

const IconThumbsUp = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

const IconAward = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const IconShield = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconSparkle = ({ className = 'w-10 h-10' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
  </svg>
);

export default function Page() {
  const [activePage, setActivePage] = useState<PageView>('HOME');
  const [selectedServiceTab, setSelectedServiceTab] = useState<string>(services[0].title);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pickupSubmitted, setPickupSubmitted] = useState(false);

  const currentService =
    services.find((service) => service.title === selectedServiceTab) ?? services[0];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="sticky top-0 z-50 bg-slate-900/95 text-white shadow-md backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => {
              setActivePage('HOME');
              setMobileMenuOpen(false);
            }}
            className="flex items-center space-x-2 text-left"
          >
            <div className="rounded bg-teal-600 p-2 text-xl font-bold text-white">🧥</div>
            <span className="text-xl font-bold tracking-tight">Heritage Laundry and Cleaning</span>
          </button>

          <nav className="hidden items-center space-x-6 text-xs font-bold tracking-wider lg:flex" aria-label="Main navigation">
            {(['HOME', 'SERVICES', 'ABOUT', 'PRICING', 'DELIVERY'] as PageView[]).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setActivePage(page)}
                className={activePage === page ? 'text-teal-400 transition' : 'transition hover:text-teal-400'}
              >
                {page}
              </button>
            ))}
            <a href="#footer" className="transition hover:text-teal-400">CONTACT</a>
          </nav>

          <button
            type="button"
            className="rounded border border-slate-600 px-3 py-2 text-sm font-bold lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? 'CLOSE' : 'MENU'}
          </button>

          {mobileMenuOpen && (
            <nav id="mobile-navigation" className="absolute left-0 top-20 w-full border-t border-slate-700 bg-slate-900 px-4 py-4 lg:hidden" aria-label="Mobile navigation">
              <div className="mx-auto flex max-w-7xl flex-col gap-1">
                {(['HOME', 'SERVICES', 'ABOUT', 'PRICING', 'DELIVERY'] as PageView[]).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setActivePage(page);
                      setMobileMenuOpen(false);
                    }}
                    className="rounded px-3 py-3 text-left text-sm font-bold hover:bg-slate-800"
                  >
                    {page}
                  </button>
                ))}
                <a href="#footer" onClick={() => setMobileMenuOpen(false)} className="rounded px-3 py-3 text-sm font-bold hover:bg-slate-800">CONTACT</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="grow">
        {activePage === 'HOME' && (
          <>
            <section className="relative flex h-[85vh] items-center justify-center overflow-hidden bg-slate-900">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{ backgroundImage: "url('/suit-cleaning.jpg')" }}
              />
              <div className="absolute inset-0 bg-slate-900/60" />

              <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                  Heritage Laundry and Cleaning: Expert Dry Cleaning, Laundry &amp; Linen Services
                </h1>
                <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-200 sm:text-xl">
                  Professional care for your garments and linens, delivered with freshness, speed, and quality.
                </p>
                <button
                  type="button"
                  onClick={() => setActivePage('DELIVERY')}
                  className="rounded bg-teal-600 px-8 py-3.5 font-semibold text-white shadow-lg transition hover:bg-teal-700"
                >
                  GET STARTED
                </button>
              </div>
            </section>

            <section className="relative bg-slate-800 py-20 text-white">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{ backgroundImage: "url('/washing%20marche%201.jpeg')" }}
              />
              <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="mb-12 text-center text-3xl font-bold tracking-wide">OUR PROMISE TO YOU</h2>

                <div className="grid grid-cols-1 gap-6 text-slate-800 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: IconClock, title: 'On-Time', text: 'Fast turnaround with same-week reliability for most garments and linens.' },
                    { icon: IconStar, title: 'Top Rated', text: 'Trusted by households and businesses who value careful, consistent cleaning.' },
                    { icon: IconTruck, title: 'Convenient', text: 'Flexible pickup and delivery options to suit your home or office schedule.' },
                    { icon: IconThumbsUp, title: 'High Quality', text: 'Expert handling and finishing for a polished look every time.' },
                  ].map(({ icon: Icon, title, text }) => (
                    <div key={title} className="rounded bg-white p-8 text-center shadow-md">
                      <Icon className="mx-auto mb-4 h-10 w-10 text-teal-600" />
                      <h3 className="mb-2 text-lg font-bold">{title}</h3>
                      <p className="text-sm text-slate-600">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
              <div className="mb-14 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-teal-600">OUR SERVICES</span>
                <h2 className="mt-1 mb-2 text-3xl font-bold text-blue-950">What We Can Offer You</h2>
                <p className="text-sm text-slate-600">Reliable dry cleaning, garment care, and laundry support for your everyday routine.</p>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <div
                    key={service.title}
                    onClick={() => {
                      setSelectedServiceTab(service.title);
                      setActivePage('SERVICES');
                    }}
                    className="group cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition hover:shadow-xl"
                  >
                    <div className="relative h-60 w-full overflow-hidden">
                      <Image src={service.image} alt={service.title} width={800} height={600} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                      <div className="absolute inset-0 flex items-end bg-slate-900/60 p-5">
                        <h3 className="text-lg font-bold text-white">{service.title}</h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === 'SERVICES' && (
          <div>
            <div className="bg-slate-800 py-16 text-center text-white">
              <h1 className="text-4xl font-bold">SERVICES</h1>
              <p className="mt-2 text-xs text-slate-300">Home &gt; <span className="text-teal-400">Services</span></p>
            </div>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="flex flex-wrap gap-3">
                {services.map((service) => (
                  <button
                    key={service.title}
                    type="button"
                    onClick={() => setSelectedServiceTab(service.title)}
                    className={selectedServiceTab === service.title ? 'rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white' : 'rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-teal-400 hover:text-teal-600'}
                  >
                    {service.title}
                  </button>
                ))}
              </div>

              <div className="mt-10 grid items-center gap-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:grid-cols-2">
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <Image src={currentService.image} alt={currentService.title} width={800} height={620} className="h-105 w-full object-cover" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-600">Popular service</p>
                  <h2 className="mt-3 text-3xl font-bold text-blue-950">{currentService.title}</h2>
                  <p className="mt-4 text-base text-slate-600">{currentService.description}</p>
                  <p className="mt-6 text-2xl font-black text-slate-900">{currentService.price}</p>

                  <ul className="mt-6 space-y-3 text-slate-700">
                    {currentService.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-teal-500" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setActivePage('DELIVERY')}
                    className="mt-8 rounded bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
                  >
                    Schedule Pickup
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {activePage === 'ABOUT' && (
          <div>
            <div className="bg-slate-800 py-16 text-center text-white">
              <h1 className="text-4xl font-bold">ABOUT US</h1>
              <p className="mt-2 text-xs text-slate-300">Home &gt; <span className="text-teal-400">About Us</span></p>
            </div>

            <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 lg:px-8">
              <div className="relative">
                <Image src="/suit-cleaning.jpg" alt="Cleaned garments" width={800} height={600} className="w-full rounded-lg shadow-lg" />
                <div className="absolute bottom-4 right-4 rounded bg-teal-600 p-5 text-white shadow-lg">
                  <span className="block text-3xl font-black">37+</span>
                  <span className="text-xs font-bold uppercase tracking-wider">Years of experience</span>
                </div>
              </div>

              <div>
                <h2 className="mb-4 text-3xl font-bold text-blue-950">What is Heritage Laundry and Cleaning?</h2>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">
                  We are a local garment care company focused on making everyday laundry and dry cleaning easier, faster, and more dependable for families and businesses.
                </p>
                <p className="mb-6 text-sm leading-relaxed text-slate-600">
                  Our mission is to deliver quality care with a friendly, convenient service model that respects both your time and your wardrobe. From wedding dresses to daily essentials, we apply thoughtful attention to every detail.
                </p>

                <div className="space-y-4">
                  {[
                    { icon: IconAward, title: 'Trusted quality', text: 'Premium finishing and careful stain attention for garments that matter.' },
                    { icon: IconShield, title: 'Reliable process', text: 'Clear handling, check-in steps, and customer-focused communication.' },
                    { icon: IconSparkle, title: 'Fresh finish', text: 'A polished result designed to keep clothes looking and feeling their best.' },
                  ].map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex items-start gap-4 rounded-lg border border-teal-100 bg-teal-50 p-4">
                      <Icon className="h-10 w-10 shrink-0 text-teal-600" />
                      <div>
                        <h3 className="font-bold text-slate-900">{title}</h3>
                        <p className="text-sm text-slate-600">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activePage === 'PRICING' && (
          <div>
            <div className="bg-slate-800 py-16 text-center text-white">
              <h1 className="text-4xl font-bold">PRICING</h1>
              <p className="mt-2 text-xs text-slate-300">Home &gt; <span className="text-teal-400">Pricing</span></p>
            </div>

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="grid gap-8 md:grid-cols-3">
                {[
                  { title: 'Basic Laundry', price: '₦25,000', description: 'Per bag with wash, dry, fold, and return', highlight: false },
                  { title: 'Dry Cleaning', price: '₦14,000', description: 'Garment-specific pricing based on item type and care needs', highlight: true },
                  { title: 'Pickup & Delivery', price: '₦12,000', description: 'Convenient local service for homes and offices', highlight: false },
                ].map((plan) => (
                  <div
                    key={plan.title}
                    className={plan.highlight ? 'rounded-2xl bg-slate-900 p-8 text-white shadow-lg' : 'rounded-2xl border border-slate-200 bg-white p-8 shadow-sm'}
                  >
                    <h3 className={plan.highlight ? 'text-xl font-bold text-white' : 'text-xl font-bold text-slate-900'}>{plan.title}</h3>
                    <div className="mt-5 text-4xl font-black">{plan.price}</div>
                    <p className={plan.highlight ? 'mt-4 text-slate-300' : 'mt-4 text-slate-600'}>{plan.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activePage === 'DELIVERY' && (
          <div>
            <div className="bg-slate-800 py-16 text-center text-white">
              <h1 className="text-4xl font-bold">DELIVERY</h1>
              <p className="mt-2 text-xs text-slate-300">Home &gt; <span className="text-teal-400">Delivery</span></p>
            </div>

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="grid gap-10 md:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-8 shadow-sm">
                  <h2 className="text-3xl font-bold text-blue-950">Easy pickup and delivery</h2>
                  <p className="mt-4 text-slate-600">Book a pickup, leave your order at the door, and we’ll handle the rest with careful garment care and timely return delivery.</p>

                  <div className="mt-8 space-y-6">
                    {[
                      'Schedule your preferred pickup time',
                      'We inspect garments and confirm any special care requirements',
                      'Your order is cleaned and finished to a fresh, polished standard',
                      'We return it to your home or office quickly and cleanly',
                    ].map((step, index) => (
                      <div key={step} className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600 font-bold text-white">
                          {index + 1}
                        </div>
                        <p className="pt-2 text-slate-700">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-900 p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold">Request a pickup</h3>
                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setPickupSubmitted(true);
                      event.currentTarget.reset();
                    }}
                  >
                    <input required name="name" type="text" placeholder="Your name" className="w-full rounded border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400" />
                    <input required name="phone" type="tel" placeholder="Phone number" className="w-full rounded border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400" />
                    <textarea required name="details" placeholder="What would you like cleaned?" rows={4} className="w-full rounded border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400" />
                    <button type="submit" className="w-full rounded bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-500">
                      Send Request
                    </button>
                    {pickupSubmitted && (
                      <p role="status" className="rounded border border-teal-500/40 bg-teal-500/10 px-4 py-3 text-sm text-teal-100">
                        Thank you! This demo is ready to connect to your booking system.
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer id="footer" className="bg-slate-900 py-12 text-slate-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded bg-teal-600 p-2 text-lg font-bold text-white">🧥</div>
              <div className="text-xl font-bold text-white">Heritage Laundry and Cleaning</div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-slate-400">Your trusted partner for dependable dry cleaning, laundry, and garment care support.</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-2"><IconPhone className="h-4 w-4 text-teal-400" /> +234 8132910239</div>
              <div className="flex items-center gap-2"><IconUser className="h-4 w-4 text-teal-400" /> eyinjuolasunkanmsi@gmail.com</div>
              <div className="flex items-center gap-2"><IconShield className="h-4 w-4 text-teal-400" /> University of Ibadan</div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Hours</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>Mon – Fri: 8:00 AM – 7:00 PM</li>
              <li>Saturday: 9:00 AM – 5:00 PM</li>
              <li>Sunday: By appointment</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
