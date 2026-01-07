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
  const [siteName, setSiteName] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#4f46e5");
  const [accentColor, setAccentColor] = useState("#22c55e");
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);

  const [heroTitle, setHeroTitle] = useState("");
  const [heroDescription, setHeroDescription] = useState("");
  const [heroImage, setHeroImage] = useState(null);
  const [heroPreview, setHeroPreview] = useState(null);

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

        setSiteName(latest?.site_name || "");
        setPrimaryColor(latest?.primary_color || "#4f46e5");
        setAccentColor(latest?.accent_color || "#22c55e");
        setLogoPreview(latest?.logo || null);

        setHeroTitle(latest?.hero_title || "");
        setHeroDescription(latest?.hero_description || "");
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
      formData.append("site_name", siteName || "");
      formData.append("primary_color", primaryColor || "#4f46e5");
      formData.append("accent_color", accentColor || "#22c55e");

      // حل مشكلة الصور: إذا لم يتم تغييرها نرسل الصورة القديمة
      if (logo) {
        formData.append("logo", logo);
      } else if (logoPreview) {
        formData.append("logo_url", logoPreview); // لو السيرفر يقبل URL
      }

      if (heroImage) {
        formData.append("hero_image", heroImage);
      } else if (heroPreview) {
        formData.append("hero_image_url", heroPreview); // لو السيرفر يقبل URL
      }

      formData.append("hero_title", heroTitle || "");
      formData.append("hero_description", heroDescription || "");
      formData.append("social_links", JSON.stringify(socialLinks));

      const res = await axios.post(`${API}/settings`, formData);

      // تحديث الفورم بالبيانات الجديدة
      setSiteName(res.data.site_name || "");
      setPrimaryColor(res.data.primary_color || "#4f46e5");
      setAccentColor(res.data.accent_color || "#22c55e");
      setLogoPreview(res.data.logo || logoPreview);
      setHeroTitle(res.data.hero_title || "");
      setHeroDescription(res.data.hero_description || "");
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

  // الأيقونات بعد التعديل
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

      {/* General */}
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border">
        <h2 className="font-bold mb-4">الإعدادات العامة</h2>
        <input
          value={siteName || ""}
          onChange={(e) => setSiteName(e.target.value)}
          className="w-full h-11 rounded-xl border px-4"
          placeholder="اسم الموقع"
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
      <div className="bg-white dark:bg-dark-card p-6 rounded-2xl border">
        <h2 className="font-bold mb-4">Hero Section</h2>
        <input
          value={heroTitle || ""}
          onChange={(e) => setHeroTitle(e.target.value)}
          className="w-full h-11 rounded-xl border px-4 mb-3"
          placeholder="عنوان الـ Hero"
        />
        <textarea
          value={heroDescription || ""}
          onChange={(e) => setHeroDescription(e.target.value)}
          className="w-full p-3 rounded-xl mb-3"
          placeholder="وصف الـ Hero"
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
