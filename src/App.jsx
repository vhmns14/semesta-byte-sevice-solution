import React, { useState } from "react";

export default function LaptopServiceSite() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const business = {
    brand: "Semesta Byte",
    tagline: "Servis Laptop • Jual–Beli • Upgrade • Panggilan Rumah/Kantor",
    phone: "+6285136966390",
    address: "Pangebatan, RT 01 RW 07 Desa pangebatan Kec. Karanglewas",
    hours: "Senin–Minggu, 09:00–21:00 WIB",
    instagram: "https://instagram.com/username",
    tiktok: "https://tiktok.com/@username",
    mapsEmbed:
      "https://www.google.com/maps/place/Padepokan+Cowong+Sewu/@-7.4362754,109.2097126,659m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e655e752995c1ed:0x412650b2fb4ca775!8m2!3d-7.4362807!4d109.2122875!16s%2Fg%2F11c61ktkbx?entry=ttu&g_ep=EgoyMDI1MDkyNC4wIKXMDSoASAFQAw%3D%3D",
  };

  const whatsappLink = (prefill) => {
    const text = encodeURIComponent(
      prefill || `Halo ${business.brand}, saya ingin konsultasi servis/jual-beli laptop.`
    );    
    console.log(prefill);
    console.log(text);
      console.log(business.phone.replace(/[^\d]/g, ""));
    // return `https://wa.me/628136966390${business.phone.replace(/[^\d]/g, "")}?text=${text}`;
    return `https://wa.me/${business.phone.replace(/[^\d]/g, "")}?text=${text}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const prefill = `Halo ${business.brand}!\n\nNama: ${name}\nNomor: ${phone}\nKebutuhan: ${message}`;
    window.open(whatsappLink(prefill), "_blank", "noopener,noreferrer");
  };

  const features = [
    {
      title: "Servis & Perbaikan",
      desc: "Ganti keyboard, layar, baterai, thermal paste, cleaning, reinstall OS, data recovery, dan lainnya.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="currentColor" d="M20 18v-8a2 2 0 0 0-2-2h-3V6a3 3 0 1 0-6 0v2H6a2 2 0 0 0-2 2v8h16Zm-9-8V6a1 1 0 0 1 2 0v4h-2Zm-5 8v-8h12v8H6Z"/></svg>
      ),
    },
    {
      title: "Upgrade Performa",
      desc: "Upgrade SSD, RAM, dan optimasi sistem agar laptop kentang jadi ngebut lagi.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="currentColor" d="M3 7h18v10H3V7Zm2 2v6h14V9H5Zm3 8h8v2H8v-2Z"/></svg>
      ),
    },
    {
      title: "Jual–Beli Laptop",
      desc: "Stok laptop bekas berkualitas + terima tukar tambah dan buyback dengan harga fair.",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="currentColor" d="M3 6h18v2H3V6Zm2 4h14l-1.2 8.4a2 2 0 0 1-2 .6H8.2a2 2 0 0 1-2-.6L5 10Zm5 10h4v2H10v-2Z"/></svg>
      ),
    },
    {
      title: "Kunjungan/Antar-Jemput",
      desc: "Ambil–antar gratis area tertentu. Booking teknisi ke rumah/kantor (by appointment).",
      icon: (
        <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="currentColor" d="M3 13h2l1-3h10l1 3h2v6h-2v-2H5v2H3v-6Zm4-7h10v2H7V6Z"/></svg>
      ),
    },
  ];

  const priceList = [
    { name: "Install Ulang + Driver + Optimasi", price: "Rp150.000–250.000" },
    { name: "Pembersihan Total + Thermal Paste", price: "Rp150.000–200.000" },
    { name: "Ganti Baterai/Keyboard/LCD*", price: "*Tergantung tipe & ketersediaan" },
    { name: "Upgrade SSD 240–512GB", price: "Mulai Rp300.000" },
    { name: "Data Recovery Dasar", price: "Mulai Rp200.000" },
  ];

  const faqs = [
    { q: "Apakah ada garansi servis?", a: "Ada, garansi 14–30 hari tergantung jenis layanan. Syarat & ketentuan berlaku." },
    { q: "Berapa lama proses servis?", a: "Mulai 2–24 jam untuk layanan umum. Sparepart inden mengikuti stok." },
    { q: "Apakah bisa pick-up & delivery?", a: "Bisa. Gratis untuk radius tertentu, di luar itu ada biaya transport." },
    { q: "Menerima panggilan on-site?", a: "Ya, dengan jadwal janji temu dan survey kebutuhan terlebih dahulu." },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-neutral-950/70">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <img src="/photo_2025-09-27_09-53-49.jpg" alt="Logo" className="w-10 h-10 rounded-xl border border-white/20 shadow" loading="lazy" />
            <div>
              <p className="font-semibold leading-none">{business.brand}</p>
              <p className="text-xs text-neutral-400">{business.tagline}</p>
            </div>
          </a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#services" className="hover:text-white/90 text-neutral-300">Layanan</a>
            <a href="#prices" className="hover:text-white/90 text-neutral-300">Harga</a>
            <a href="#reviews" className="hover:text-white/90 text-neutral-300">Ulasan</a>
            <a href="#faq" className="hover:text-white/90 text-neutral-300">FAQ</a>
            <a href="#contact" className="hover:text-white/90 text-neutral-300">Kontak</a>
          </nav>
          <a
            href={whatsappLink()}
            className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-400 text-neutral-900 transition shadow-lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat WhatsApp
          </a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.15),transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Laptop lemot? Rusak? Mau upgrade atau ganti unit?
            </h1>
            <p className="mt-4 text-neutral-300 md:text-lg">
              {business.brand} siap bantu: servis cepat, upgrade performa mantap, dan jual–beli laptop bekas berkualitas. Garansi jelas, harga wajar, bisa pick-up/antar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Halo, saya mau booking servis/cek kerusakan.")}
                className="rounded-2xl px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-neutral-900 font-semibold shadow-lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Booking Servis
              </a>
              <a
                href="#prices"
                className="rounded-2xl px-5 py-3 border border-white/20 hover:bg-white/5"
              >
                Lihat Harga
              </a>
            </div>
            <div className="mt-6 text-sm text-neutral-400 flex flex-col gap-1">
              <p><span className="text-neutral-200 font-medium">Alamat:</span> {business.address}</p>
              <p><span className="text-neutral-200 font-medium">Jam Operasional:</span> {business.hours}</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 to-transparent rounded-3xl blur-2xl" />
            <div className="relative aspect-video rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl p-4 grid place-items-center">
              <img src="/photo_2025-09-27_09-53-49.jpg" alt="Logo Hero" className="max-h-40 object-contain" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold">Layanan Utama</h2>
        <p className="mt-2 text-neutral-400">Pilih solusi sesuai kebutuhan Anda.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-5 hover:from-white/10 transition">
              <div className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center">{f.icon}</div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-neutral-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="prices" className="bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Perkiraan Harga</h2>
              <p className="mt-2 text-neutral-300">Transparan dan ramah kantong.</p>
            </div>
            <a href={whatsappLink("Halo, saya mau tanya estimasi biaya.")} target="_blank" rel="noopener noreferrer" className="rounded-2xl px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-neutral-900 font-medium shadow">
              Tanya Estimasi
            </a>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {priceList.map((p, i) => (
              <div key={i} className="rounded-2xl border border-white/10 p-5 bg-neutral-950/60">
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-neutral-400 mt-1">{p.price}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5">
              <p className="font-semibold">Promo Bulan Ini</p>
              <p className="text-sm text-neutral-200 mt-1">Free cleaning untuk upgrade SSD/RAM • Diskon 10% untuk pelajar.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold">Kata Pelanggan</h2>
        <p className="mt-2 text-neutral-400">Testimoni singkat dari pelanggan kami.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {["Service cepat, laptop adem lagi.", "Upgrade SSD bikin ngebut, worth it!", "Jual–beli aman, cek fisik detail, mantap."]
            .map((t, i) => (
              <figure key={i} className="rounded-2xl border border-white/10 p-5 bg-white/5">
                <blockquote className="text-neutral-200">“{t}”</blockquote>
                <figcaption className="mt-3 text-sm text-neutral-400">— Pelanggan #{i + 1}</figcaption>
              </figure>
            ))}
        </div>
      </section>

      <section id="faq" className="bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-2xl md:text-3xl font-bold">Pertanyaan Umum</h2>
          <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 overflow-hidden">
            {faqs.map((f, i) => (
              <details key={i} className="group open:bg-white/5">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-left hover:bg-white/5">
                  <span className="font-medium">{f.q}</span>
                  <span className="text-neutral-400 group-open:rotate-180 transition">▼</span>
                </summary>
                <div className="px-5 pb-5 text-neutral-300">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Kontak & Booking</h2>
            <p className="mt-2 text-neutral-300">Isi form singkat ini. Pesan akan otomatis dibuka di WhatsApp.</p>
            <form onSubmit={handleSubmit} className="mt-6 grid gap-3">
              <label className="grid gap-1">
                <span className="text-sm text-neutral-300">Nama</span>
                <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Nama lengkap" className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400/30" />
              </label>
              <label className="grid gap-1">
                <span className="text-sm text-neutral-300">Nomor/WA</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="08xxxxxxxxxx" className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400/30" />
              </label>
              <label className="grid gap-1">
                <span className="text-sm text-neutral-300">Kebutuhan</span>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} required placeholder="Ceritakan keluhan/layanan yang dibutuhkan" className="bg-neutral-900 border border-white/10 rounded-xl px-4 py-3 min-h-[120px] outline-none focus:ring-2 focus:ring-cyan-400/30" />
              </label>
              <div className="flex flex-wrap gap-3 pt-1">
                <button type="submit" className="rounded-2xl px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-neutral-900 font-semibold shadow-lg">Kirim via WhatsApp</button>
                <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="rounded-2xl px-5 py-3 border border-white/20 hover:bg-white/5">Instagram</a>
                <a href={business.tiktok} target="_blank" rel="noopener noreferrer" className="rounded-2xl px-5 py-3 border border-white/20 hover:bg-white/5">TikTok</a>
              </div>
              <p className="text-xs text-neutral-400">Dengan mengirim, Anda setuju kebijakan privasi sederhana kami: data hanya dipakai untuk komunikasi layanan.</p>
            </form>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-neutral-900">
            <iframe
              title="Lokasi Toko"
              src={business.mapsEmbed}
              className="w-full h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-5 text-sm text-neutral-300">
              <p><span className="text-neutral-200 font-medium">Alamat:</span> {business.address}</p>
              <p><span className="text-neutral-200 font-medium">Jam:</span> {business.hours}</p>
              <p><span className="text-neutral-200 font-medium">Telp/WA:</span> {business.phone}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} {business.brand}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#services" className="hover:text-neutral-200">Layanan</a>
            <a href="#prices" className="hover:text-neutral-200">Harga</a>
            <a href="#contact" className="hover:text-neutral-200">Kontak</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
