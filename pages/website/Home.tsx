import React, { useState, useEffect } from "react";
import { websiteApi } from "../../services/website.api";
import { Product, CategoryType } from "../../types";
import { CATEGORIES } from "../../constants";

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>(
    CategoryType.ALL
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const data = await websiteApi.getProducts(activeCategory);
      setProducts(data);
      setLoading(false);
    };
    fetch();
  }, [activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] sm:h-[75vh] min-h-[500px] w-full overflow-hidden isolate">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&q=80&w=1600"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/60 z-10" />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
          <div className="mb-4 sm:mb-6 bg-primary/20 backdrop-blur-xl border border-primary/30 rounded-3xl flex items-center justify-center shadow-xl">
            <span className="material-symbols-outlined text-primary text-[42px] sm:text-[52px]">
              local_bar
            </span>
          </div>

          <span className="bg-primary/20 backdrop-blur-md text-primary-light border border-primary/40 px-4 py-1.5 sm:px-6 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-4 sm:mb-6 tracking-widest">
            طازج ومنعش 100%
          </span>

          <h1 className="text-white text-2xl sm:text-4xl md:text-6xl font-black mb-4 sm:mb-6 drop-shadow-2xl leading-tight sm:leading-tight">
            قائمة العصائر والمشروبات
          </h1>

          <p className="text-white/85 text-sm sm:text-lg md:text-xl max-w-xl sm:max-w-2xl mb-6 sm:mb-10">
            استمتع بأفضل المشروبات الطازجة، الكوكتيلات المميزة، والأراجيل
            الفاخرة
          </p>

          <button className="h-12 sm:h-14 px-6 sm:px-10 bg-primary text-white font-bold rounded-2xl shadow-xl hover:bg-primary-dark transition text-sm sm:text-base">
            تصفح القائمة
          </button>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-[72px] z-30 mt-6 py-4 bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-md -mx-4 sm:-mx-6 px-4 sm:px-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-3 flex-nowrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`
                h-10 sm:h-12 px-4 sm:px-6 rounded-2xl flex items-center gap-2 sm:gap-3 whitespace-nowrap transition-all font-bold text-sm sm:text-base border
                ${
                  activeCategory === cat.id
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/25 scale-105"
                    : "bg-white dark:bg-white/5 text-accent border-border-color dark:border-white/10 hover:border-primary/50"
                }
              `}
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
                {cat.icon}
              </span>
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-8 sm:mt-12 mb-6 sm:mb-8 gap-4 sm:gap-0">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-1.5 h-8 sm:h-10 bg-primary rounded-full shadow-lg shadow-primary/40" />
          <h2 className="text-2xl sm:text-3xl font-black">
            العصيرات الأكثر طلباً
          </h2>
        </div>
        <button className="text-primary font-bold flex items-center gap-1 group text-sm sm:text-base">
          عرض الكل
          <span className="material-symbols-outlined rotate-180 group-hover:-translate-x-1 transition-transform text-sm sm:text-base">
            arrow_right_alt
          </span>
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {loading
          ? [...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 sm:h-96 bg-gray-200 dark:bg-white/5 animate-pulse rounded-[2rem]"
              />
            ))
          : products.map((product) => (
              <div
                key={product.id}
                className="group bg-white dark:bg-dark-card rounded-[2rem] border border-border-color dark:border-white/10 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Rating */}
                  <div className="absolute top-3 left-3 bg-white/95 dark:bg-dark-bg/80 backdrop-blur-md px-2 py-1 rounded-xl text-xs font-bold shadow-md flex items-center gap-1">
                    <span className="material-symbols-outlined text-yellow-500 text-[14px] fill-current">
                      star
                    </span>
                    {product.rating || "4.5"}
                  </div>

                  {/* New / Best Seller */}
                  {product.isNew && (
                    <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded-xl text-xs font-bold shadow-lg">
                      جديد
                    </div>
                  )}
                  {product.isBestSeller && (
                    <div className="absolute top-3 right-3 bg-black/80 text-white border border-primary/50 px-2 py-1 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1">
                      <span className="material-symbols-outlined text-primary text-[14px]">
                        local_fire_department
                      </span>
                      الأكثر مبيعاً
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3 sm:mb-4">
                    <h3 className="text-lg sm:text-xl font-bold group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex flex-col items-end">
                      <span className="text-primary font-black text-lg sm:text-xl">
                        {product.price.toFixed(2)}
                      </span>
                      <span className="text-[10px] text-accent font-bold">
                        SAR
                      </span>
                    </div>
                  </div>
                  <p className="text-accent dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-8 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-4 sm:pt-6 border-t border-border-color/50 dark:border-white/5 flex items-center justify-between text-xs sm:text-sm text-accent dark:text-gray-400">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className="material-symbols-outlined text-[14px] sm:text-[18px]">
                        schedule
                      </span>
                      {product.metadata?.prepTime ||
                        product.metadata?.calories + " سعرة" ||
                        "15 دقيقة"}
                    </div>
                  </div>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default Home;
