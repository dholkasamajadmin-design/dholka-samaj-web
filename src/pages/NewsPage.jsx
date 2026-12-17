import React, { useState } from 'react';
import { 
  Newspaper, 
  Calendar, 
  Tag, 
  ArrowRight, 
  Clock, 
  X, 
  Share2, 
  CheckCircle2, 
  Sparkles,
  Search,
  Filter
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { PageCustomSections } from '../components/CustomSectionRenderer';

export default function NewsPage() {
  const { lang, t } = useLanguage();
  const { news } = useData();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingNews, setReadingNews] = useState(null);

  // Only published news is visible to public visitors
  const publishedNews = news.filter((n) => n.isPublished !== false);

  const categories = [
    { id: 'All', label: t.newsAllCategories },
    { id: 'General', label: t.newsGeneral },
    { id: 'Achievement', label: t.newsAchievement },
    { id: 'Notice', label: t.newsNotice },
    { id: 'Obituary', label: t.newsObituary }
  ];

  const filteredNews = publishedNews.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      (item.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.titleGuj && item.titleGuj.includes(searchQuery)) ||
      (item.content || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.contentGuj && item.contentGuj.includes(searchQuery));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex-1 bg-mandala py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Banner */}
        <div className="glass-panel-dark text-amber-200 p-6 sm:p-8 rounded-3xl shadow-xl border-2 border-amber-400/50 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-red-950 via-red-900 to-amber-950">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-red-900/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-amber-400/40">
              <Newspaper className="w-4 h-4 text-amber-300" />
              <span>Samaj Samachar • સમાજ પરિપત્રો</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-cinzel">
              {t.newsTitle}
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 max-w-xl font-sans">
              {t.newsSubtitle}
            </p>
          </div>

          <div className="text-center md:text-right bg-red-900/60 p-4 rounded-2xl border border-amber-400/40">
            <span className="text-xs text-amber-300 uppercase tracking-wider block font-bold">
              Total Bulletins
            </span>
            <span className="text-2xl font-black text-white font-mono block">
              {publishedNews.length}
            </span>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-red-900 text-amber-200 shadow-sm border border-amber-400'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-red-700"
            />
          </div>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl border-2 border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-red-900 bg-red-50 px-2.5 py-0.5 rounded-md border border-red-200">
                    <Tag className="w-3 h-3 text-red-700" />
                    <span>{item.category}</span>
                  </span>
                  <span className="text-stone-400 font-mono text-[11px] flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{item.publishDate}</span>
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-stone-900 group-hover:text-red-900 transition-colors">
                  {lang === 'gu' && item.titleGuj ? item.titleGuj : item.title}
                </h3>

                <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                  {lang === 'gu' && item.contentGuj ? item.contentGuj : item.content}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[11px] text-stone-500 font-medium">
                  By {item.author || "Samaj Committee"}
                </span>

                <button
                  type="button"
                  onClick={() => setReadingNews(item)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-red-900 hover:text-amber-800 transition-colors cursor-pointer"
                >
                  <span>{t.newsReadMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-16 bg-white/80 rounded-3xl border border-stone-200 space-y-3">
            <Newspaper className="w-12 h-12 text-stone-300 mx-auto" />
            <h3 className="text-base font-bold text-stone-700">
              {t.newsNoItems}
            </h3>
          </div>
        )}
      </div>

      {/* Read News Full Modal */}
      {readingNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-amber-400">
            <div className="bg-gradient-to-r from-red-950 via-red-900 to-amber-950 text-amber-200 p-5 flex items-center justify-between border-b border-amber-500/40">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {readingNews.category} Bulletin
                </span>
              </div>
              <button
                onClick={() => setReadingNews(null)}
                className="text-stone-300 hover:text-white p-1 rounded-lg hover:bg-red-900/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <span className="text-[11px] text-stone-400 font-mono block mb-1">
                  {t.newsPublishedOn}: {readingNews.publishDate}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 font-cinzel">
                  {lang === 'gu' && readingNews.titleGuj ? readingNews.titleGuj : readingNews.title}
                </h2>
              </div>

              <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200 text-xs sm:text-sm text-stone-800 leading-relaxed whitespace-pre-line font-sans">
                {lang === 'gu' && readingNews.contentGuj ? readingNews.contentGuj : readingNews.content}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-stone-500 border-t border-stone-100">
                <span>Authorized by: <strong>{readingNews.author || "Karobari Samiti"}</strong></span>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: readingNews.title,
                        text: readingNews.content
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Link copied to clipboard!");
                    }
                  }}
                  className="inline-flex items-center gap-1 text-red-900 hover:underline cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Custom Sections for News Page */}
      <PageCustomSections page="news" />
    </div>
  );
}
