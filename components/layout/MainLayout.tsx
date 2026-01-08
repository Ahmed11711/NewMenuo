import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaTiktok,
  FaInstagram,
  FaWhatsapp,
  FaSnapchatGhost,
  FaFacebookF,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";

const API = "https://menuo.zayamrock.com/api";

interface Category {
  id: number;
  name: string;
  name_en?: string;
}

interface Product {
  id: number;
  name: string;
  name_en?: string;
  description: string;
  description_en?: string;
  price: number;
  image: string;
  calories?: number;
  category_id: number;
}

export default function MainWebsitePage() {
  const [settings, setSettings] = useState<any>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [lang, setLang] = useState<"ar" | "en">("ar"); // اللغة الحالية

  const defaultHeroImage =
    "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=1600";
  const defaultSiteName = "ركن العصائر والأراجيل";

  useEffect(() => {
    axios
      .get(`${API}/settings`)
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data[0] : res.data;
        setSettings({
          site_name: data?.site_name || defaultSiteName,
          site_name_en: data?.site_name_en || "Juices & Hookahs Corner",
          logo: data?.logo || "",
          primary_color: data?.primary_color || "#0ea5e9",
          accent_color: data?.accent_color || "#f97316",
          social_links: data?.social_links || {},
          hero_title: data?.hero_title || defaultSiteName,
          hero_title_en: data?.hero_title_en || "Juices & Hookahs Corner",
          hero_description:
            data?.hero_description ||
            "استمتع بأفضل المشروبات الطازجة، الكوكتيلات المميزة، والأراجيل الفاخرة",
          hero_description_en:
            data?.hero_description_en ||
            "Enjoy the freshest drinks, unique cocktails, and premium hookahs",
          hero_image: data?.hero_image || defaultHeroImage,
        });
      })
      .catch(() =>
        setSettings({
          site_name: defaultSiteName,
          site_name_en: "Juices & Hookahs Corner",
          logo: "",
          primary_color: "#0ea5e9",
          accent_color: "#f97316",
          social_links: {},
          hero_title: defaultSiteName,
          hero_title_en: "Juices & Hookahs Corner",
          hero_description:
            "استمتع بأفضل المشروبات الطازجة، الكوكتيلات المميزة، والأراجيل الفاخرة",
          hero_description_en:
            "Enjoy the freshest drinks, unique cocktails, and premium hookahs",
          hero_image: defaultHeroImage,
        })
      );
  }, []);

  useEffect(() => {
    axios
      .get(`${API}/categories`)
      .then((res) => {
        setCategories(res.data || []);
        if (res.data?.length) {
          setSelectedCat(res.data[0].id);
          fetchProducts(res.data[0].id);
        }
      })
      .catch(console.error);
  }, []);

  const fetchProducts = (catId: number) => {
    setSelectedCat(catId);
    axios
      .get(`${API}/categories/${catId}/products`)
      .then((res) => setProducts(res.data || []))
      .catch(console.error);
  };

  const socialIcons = {
    location: <MdLocationOn size={20} />,
    // snapchat: <FaSnapchatGhost size={20} />,
    tiktok: <FaTiktok size={20} />,
    instagram: <FaInstagram size={20} />,
    whatsapp: <FaWhatsapp size={20} />,
    // facebook: <FaFacebookF size={20} />,
  };

  const getColorClass = (key: string) => {
    switch (key) {
      case "snapchat":
        return "bg-yellow-100 text-yellow-600";
      case "tiktok":
        return "bg-black text-white";
      case "instagram":
        return "bg-pink-100 text-pink-500";
      case "whatsapp":
        return "bg-green-100 text-green-600";
      case "facebook":
        return "bg-blue-600 text-white";
      case "location":
        return "bg-blue-100 text-blue-600";
      default:
        return "bg-gray-200 text-gray-800";
    }
  };

  if (!settings) return <div>Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header
        className="sticky top-0 z-50 px-4 sm:px-6 md:px-10 py-3 shadow-sm border-b"
        style={{ backgroundColor: settings.primary_color }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {settings.logo && (
              <img
                src={settings.logo}
                alt="Logo"
                className="w-10 sm:w-12 h-10 sm:h-12 object-contain"
              />
            )}
            <span className="text-white font-bold text-lg sm:text-xl">
              {lang === "en" ? settings.site_name_en : settings.site_name}
            </span>
          </div>

          {/* Language switch */}
          <button
            className="bg-white/20 text-white px-3 py-1 rounded-md font-semibold hover:bg-white/30 transition"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          >
            {lang === "ar" ? "EN" : "ع"}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full h-[55vh] sm:h-[65vh] md:h-[75vh] lg:h-[85vh] overflow-hidden isolate">
        <img
          src={settings.hero_image || defaultHeroImage}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/60 z-10" />
        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10">
          {settings.logo ? (
            <img
              src={settings.logo}
              alt="Logo Hero"
              className="h-16 sm:h-20 md:h-24 w-16 sm:w-20 md:w-24 mb-4 rounded-full border-4 border-white shadow-lg object-contain"
            />
          ) : (
            <span className="material-symbols-outlined text-white text-4xl sm:text-5xl md:text-[52px] mb-4">
              local_bar
            </span>
          )}
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-3 sm:mb-4 md:mb-6 drop-shadow-2xl">
            {lang === "en" ? settings.hero_title_en : settings.hero_title}
          </h1>
          <p className="text-white/85 text-sm sm:text-base md:text-lg max-w-xs sm:max-w-md md:max-w-2xl mb-4 sm:mb-6 md:mb-8">
            {lang === "en"
              ? settings.hero_description_en
              : settings.hero_description}
          </p>
          <button
            className="h-10 sm:h-12 md:h-14 px-4 sm:px-6 md:px-10 font-bold rounded-2xl shadow-xl transition"
            style={{ backgroundColor: settings.accent_color, color: "#fff" }}
          >
            {lang === "en" ? "Browse Menu" : "تصفح القائمة"}
          </button>
        </div>
      </section>

      {/* Categories */}
      <main className="flex-grow max-w-7xl mx-auto p-4">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">
            {lang === "en" ? "Menu" : "قائمة الطعام"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {categories.map((c) => (
              <button
                key={c.id}
                className={`px-3 py-2 rounded-full font-medium text-center transition-colors ${
                  c.id === selectedCat
                    ? "bg-primary text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-primary/20"
                }`}
                onClick={() => fetchProducts(c.id)}
              >
                {lang === "en" ? c.name_en || c.name : c.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="group bg-white dark:bg-dark-card rounded-xl border border-border-color dark:border-white/10 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] sm:aspect-[3/2] md:aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={lang === "en" ? p.name_en || p.name : p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-3 sm:p-4 md:p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold group-hover:text-primary transition-colors">
                      {lang === "en" ? p.name_en || p.name : p.name}
                    </h3>
                    <span className="text-primary font-bold text-sm sm:text-base md:text-lg">
                      {p.price} ريال
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-accent dark:text-gray-400 line-clamp-2 mb-2">
                    {lang === "en"
                      ? p.description_en || p.description
                      : p.description}
                  </p>
                  {p.calories && (
                    <span className="text-xs sm:text-sm font-medium text-secondary">
                      {p.calories} kcal
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Social Media */}
      <section className="py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center md:justify-between gap-6">
          <h4 className="text-2xl font-extrabold text-center md:text-left mb-6 md:mb-0">
            {lang === "en"
              ? "Follow us on social media"
              : "تابعنا على وسائل التواصل الاجتماعي"}
          </h4>
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-end">
            {Object.entries(settings.social_links || {}).map(([key, link]) =>
              link && socialIcons[key] ? (
                <a
                  key={key}
                  href={String(link)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full shadow-md hover:scale-110 hover:shadow-lg transition-transform duration-300 ${getColorClass(
                    key
                  )}`}
                >
                  {socialIcons[key]}
                </a>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="bg-gray-100 dark:bg-gray-900 mt-12 py-8"
        style={{ borderTop: "1px solid rgba(0,0,0,0.1)" }}
      >
        <div className="mt-6 text-center text-gray-600 dark:text-gray-400 text-sm">
          © {new Date().getFullYear()}{" "}
          {lang === "en" ? settings.site_name_en : settings.site_name}.{" "}
          {lang === "en" ? "All rights reserved." : "جميع الحقوق محفوظة."}
        </div>
      </footer>
    </div>
  );
}
