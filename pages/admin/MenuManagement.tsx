import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "https://menuo.zayamrock.com/api";

export default function MenuManagement() {
  /* ================= States ================= */

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [editCatId, setEditCatId] = useState(null);

  const [catForm, setCatForm] = useState({
    name: "", // عربي
    name_en: "", // English
  });

  const [form, setForm] = useState({
    id: null,
    name: "", // عربي
    name_en: "", // English
    price: "",
    calories: "",
    description: "", // عربي
    description_en: "", // English
    image: null,
  });

  /* ================= Init ================= */

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ================= Categories ================= */

  const fetchCategories = async () => {
    const res = await axios.get(`${API}/categories`);
    setCategories(res.data);

    if (res.data.length) {
      setSelectedCat(res.data[0].id);
      fetchProducts(res.data[0].id);
    }
  };

  const addCategory = async () => {
    if (!catForm.name || !catForm.name_en) return;
    await axios.post(`${API}/categories`, catForm);
    resetCategoryForm();
    fetchCategories();
  };

  const updateCategory = async (id) => {
    await axios.put(`${API}/categories/${id}`, catForm);
    resetCategoryForm();
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    if (!confirm("حذف القسم؟")) return;
    await axios.delete(`${API}/categories/${id}`);
    fetchCategories();
  };

  const resetCategoryForm = () => {
    setEditCatId(null);
    setCatForm({ name: "", name_en: "" });
  };

  /* ================= Products ================= */

  const fetchProducts = async (id) => {
    setSelectedCat(id);
    const res = await axios.get(`${API}/categories/${id}/products`);
    setProducts(res.data);
  };

  const submitProduct = async () => {
    const fd = new FormData();

    fd.append("name", form.name);
    fd.append("name_en", form.name_en);
    fd.append("description", form.description);
    fd.append("description_en", form.description_en);
    fd.append("price", form.price);
    fd.append("calories", form.calories);
    fd.append("category_id", selectedCat);

    if (form.image) fd.append("image", form.image);

    if (form.id) {
      await axios.post(`${API}/products/${form.id}?_method=PUT`, fd);
    } else {
      await axios.post(`${API}/products`, fd);
    }

    resetProductForm();
    fetchProducts(selectedCat);
  };

  const editProduct = (p) => {
    setForm({
      id: p.id,
      name: p.name,
      name_en: p.name_en,
      price: p.price,
      calories: p.calories,
      description: p.description,
      description_en: p.description_en,
      image: null,
    });
  };

  const deleteProduct = async (id) => {
    if (!confirm("حذف المنتج؟")) return;
    await axios.delete(`${API}/products/${id}`);
    fetchProducts(selectedCat);
  };

  const resetProductForm = () => {
    setForm({
      id: null,
      name: "",
      name_en: "",
      price: "",
      calories: "",
      description: "",
      description_en: "",
      image: null,
    });
  };

  /* ================= UI ================= */

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">إدارة القائمة (AR / EN)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ================= Categories ================= */}
        <div className="bg-white p-6 rounded-2xl border">
          <h2 className="font-bold mb-4">📁 الأقسام</h2>

          <input
            className="w-full h-10 px-4 rounded-xl mb-2"
            placeholder="اسم القسم (عربي)"
            value={catForm.name}
            onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
          />

          <input
            className="w-full h-10 px-4 rounded-xl mb-2"
            placeholder="Category Name (English)"
            value={catForm.name_en}
            onChange={(e) =>
              setCatForm({ ...catForm, name_en: e.target.value })
            }
          />

          {editCatId ? (
            <button
              onClick={() => updateCategory(editCatId)}
              className="w-full h-10 rounded-xl bg-green-500 text-white"
            >
              حفظ التعديل
            </button>
          ) : (
            <button
              onClick={addCategory}
              className="w-full h-10 rounded-xl bg-primary text-white"
            >
              إضافة قسم
            </button>
          )}

          <div className="mt-4 space-y-2">
            {categories.map((c) => (
              <div
                key={c.id}
                onClick={() => fetchProducts(c.id)}
                className={`flex justify-between items-center px-4 py-2 rounded-xl cursor-pointer ${
                  selectedCat === c.id ? "bg-primary/10" : "hover:bg-gray-100"
                }`}
              >
                <span>
                  {c.name} / {c.name_en}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditCatId(c.id);
                      setCatForm({
                        name: c.name,
                        name_en: c.name_en,
                      });
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteCategory(c.id);
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= Products ================= */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border">
          <h2 className="font-bold mb-4">🍹 المنتجات</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
            <input
              placeholder="اسم المنتج (عربي)"
              className="h-10 px-4 rounded-xl"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              placeholder="Product Name (English)"
              className="h-10 px-4 rounded-xl"
              value={form.name_en}
              onChange={(e) => setForm({ ...form, name_en: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <input
              type="number"
              placeholder="السعر"
              className="h-10 px-4 rounded-xl"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />

            <input
              type="number"
              placeholder="السعرات الحرارية"
              className="h-10 px-4 rounded-xl"
              value={form.calories}
              onChange={(e) => setForm({ ...form, calories: e.target.value })}
            />
          </div>

          <textarea
            placeholder="الوصف (عربي)"
            className="w-full p-3 rounded-xl mb-3"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <textarea
            placeholder="Description (English)"
            className="w-full p-3 rounded-xl mb-3"
            value={form.description_en}
            onChange={(e) =>
              setForm({ ...form, description_en: e.target.value })
            }
          />

          <input
            type="file"
            className="mb-3"
            onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
          />

          <button
            onClick={submitProduct}
            className="w-full h-11 rounded-xl bg-primary text-white font-bold"
          >
            {form.id ? "تعديل المنتج" : "إضافة المنتج"}
          </button>

          <div className="mt-6 space-y-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-100"
              >
                <img
                  src={p.image}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <div className="font-bold text-sm">
                    {p.name} / {p.name_en}
                  </div>
                  <div className="text-xs text-gray-500">
                    {p.price} جنيه • {p.calories} كالوري
                  </div>
                </div>
                <button onClick={() => editProduct(p)}>✏️</button>
                <button onClick={() => deleteProduct(p.id)}>🗑️</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
