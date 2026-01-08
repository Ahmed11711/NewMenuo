import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaTiktok,
  FaInstagram,
  FaWhatsapp,
  FaSnapchatGhost,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";

const API = "https://menuo.zayamrock.com/api";

export default function Settings() {
  // نصوص بالعربي والانجليزي
  const [siteNameAr, setSiteNameAr] = useState("");
  const [siteNameEn, setSiteNameEn] = useState("");

  const [heroTitleAr, setHeroTitleAr] = useState("");
  const [heroTitleEn, setHeroTitleEn] = useState("");

  const [heroDescriptionAr, setHeroDescriptionAr] = useState("");
  const [heroDescriptionEn, setHeroDescriptionEn] = useState("");

  // الألوان واللوجو
  const [primaryColor, setPrimaryColor] = useState("#4f46e5");
  const [accentColor, setAccentColor] = useState("#22c55e");
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);

  // Hero Image
  const [heroImage, setHeroImage] = useState(null);
  const [heroPreview, setHeroPreview] = useState(null);

  // روابط السوشيال
  const [socialLinks, setSocialLinks] = useState({
    location: "",
    snapchat: "",
    tiktok: "",
    instagram: "",
    whatsapp: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // جلب آخر إعداد عند فتح الصفحة
  useEffect(() => {
    axios
      .get(`${API}/settings`)
      .then((res) => {
        const latest = res.data;

        setSiteNameAr(latest?.site_name || "");
        setSiteNameEn(latest?.site_name_en || "");

        setHeroTitleAr(latest?.hero_title || "");
        setHeroTitleEn(latest?.hero_title_en || "");

        setHeroDescriptionAr(latest?.hero_description || "");
        setHeroDescriptionEn(latest?.hero_description_en || "");

        setPrimaryColor(latest?.primary_color || "#4f46e5");
        setAccentColor(latest?.accent_color || "#22c55e");
        setLogoPreview(latest?.logo || null);
        setHeroPreview(latest?.hero_image || null);

        setSocialLinks(
          latest?.social_links || {
            location: "",
            snapchat: "",
            tiktok: "",
            instagram: "",
            whatsapp: "",
          }
        );
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSocialChange = (key, value) => {
    setSocialLinks({ ...socialLinks, [key]: value });
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();

      // نصوص بالعربي والانجليزي
      formData.append("site_name", siteNameAr || "");
      formData.append("site_name_en", siteNameEn || "");

      formData.append("hero_title", heroTitleAr || "");
      formData.append("hero_title_en", heroTitleEn || "");

      formData.append("hero_description", heroDescriptionAr || "");
      formData.append("hero_description_en", heroDescriptionEn || "");

      // الألوان واللوجو
      formData.append("primary_color", primaryColor || "#4f46e5");
      formData.append("accent_color", accentColor || "#22c55e");

      if (logo) {
        formData.append("logo", logo);
      } else if (logoPreview) {
        formData.append("logo_url", logoPreview);
      }

      if (heroImage) {
        formData.append("hero_image", heroImage);
      } else if (heroPreview) {
        formData.append("hero_image_url", heroPreview);
      }

      formData.append("social_links", JSON.stringify(socialLinks));

      const res = await axios.post(`${API}/settings`, formData);

      // تحديث الفورم بالبيانات الجديدة
      setSiteNameAr(res.data.site_name || "");
      setSiteNameEn(res.data.site_name_en || "");

      setHeroTitleAr(res.data.hero_title || "");
      setHeroTitleEn(res.data.hero_title_en || "");

      setHeroDescriptionAr(res.data.hero_description || "");
      setHeroDescriptionEn(res.data.hero_description_en || "");

      setPrimaryColor(res.data.primary_color || "#4f46e5");
      setAccentColor(res.data.accent_color || "#22c55e");
      setLogoPreview(res.data.logo || logoPreview);
      setHeroPreview(res.data.hero_image || heroPreview);
      setSocialLinks(res.data.social_links || socialLinks);

      setMessage({ type: "success", text: "تم حفظ الإعدادات ✅" });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "حصل خطأ أثناء الحفظ ❌" });
    } finally {
      setLoading(false);
    }
  };

  const icons = {
    location: <MdLocationOn size={20} color="#FF0000" />,
    snapchat: <FaSnapchatGhost size={20} color="#FFFC00" />,
    tiktok: <FaTiktok size={20} color="#000000" />,
    instagram: <FaInstagram size={20} color="#E1306C" />,
    whatsapp: <FaWhatsapp size={20} color="#25D366" />,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-6">
      {message && (
        <div
          className={`p-3 rounded ${
            message.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Site Name */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border space-y-3">
        <h2 className="font-bold mb-2">اسم الموقع</h2>
        <input
          value={siteNameAr}
          onChange={(e) => setSiteNameAr(e.target.value)}
          className="w-full h-11 rounded-xl border px-4"
          placeholder="اسم الموقع بالعربي"
        />
        <input
          value={siteNameEn}
          onChange={(e) => setSiteNameEn(e.target.value)}
          className="w-full h-11 rounded-xl border px-4"
          placeholder="Site Name in English"
        />
      </div>

      {/* Colors */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border">
        <h2 className="font-bold mb-4">ألوان الموقع</h2>
        <div className="flex gap-6">
          <div>
            <label className="text-sm">Primary</label>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm">Accent</label>
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Logo */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border">
        <h2 className="font-bold mb-4">لوجو الموقع</h2>
        {logoPreview && <img src={logoPreview} className="h-20 mb-4 rounded" />}
        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setLogo(file);
            setLogoPreview(URL.createObjectURL(file));
          }}
        />
      </div>

      {/* Hero Section */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border space-y-3">
        <h2 className="font-bold mb-2">Hero Section</h2>
        <input
          value={heroTitleAr}
          onChange={(e) => setHeroTitleAr(e.target.value)}
          className="w-full h-11 rounded-xl border px-4"
          placeholder="عنوان الـ Hero بالعربي"
        />
        <input
          value={heroTitleEn}
          onChange={(e) => setHeroTitleEn(e.target.value)}
          className="w-full h-11 rounded-xl border px-4"
          placeholder="Hero Title in English"
        />
        <textarea
          value={heroDescriptionAr}
          onChange={(e) => setHeroDescriptionAr(e.target.value)}
          className="w-full p-3 rounded-xl"
          placeholder="وصف الـ Hero بالعربي"
        />
        <textarea
          value={heroDescriptionEn}
          onChange={(e) => setHeroDescriptionEn(e.target.value)}
          className="w-full p-3 rounded-xl"
          placeholder="Hero Description in English"
        />
        {heroPreview && <img src={heroPreview} className="h-32 mb-3 rounded" />}
        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            setHeroImage(file);
            setHeroPreview(URL.createObjectURL(file));
          }}
        />
      </div>

      {/* Social Links */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border">
        <h2 className="font-bold mb-4">روابط السوشيال ميديا</h2>
        {["location", "snapchat", "tiktok", "instagram", "whatsapp"].map(
          (key) => (
            <div
              key={key}
              className="flex items-center gap-3 mb-3 border rounded px-3 py-2"
            >
              <span>{icons[key]}</span>
              <input
                type="text"
                value={socialLinks[key] || ""}
                onChange={(e) => handleSocialChange(key, e.target.value)}
                placeholder={`رابط ${key}`}
                className="w-full outline-none"
              />
            </div>
          )
        )}
      </div>

      <button
        onClick={handleSave}
        disabled={loading}
        className={`bg-primary text-white px-6 py-3 rounded-xl font-bold ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
      </button>
    </div>
  );
}
