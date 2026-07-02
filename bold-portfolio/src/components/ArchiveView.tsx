import { useState, useMemo } from "react";
import { archiveItems } from "../data";
import { Search, ExternalLink, Calendar, Layers, Tag } from "lucide-react";

export default function ArchiveView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Get unique categories for filters
  const categories = useMemo(() => {
    const list = archiveItems.map((item) => item.category);
    return ["All", ...Array.from(new Set(list))];
  }, []);

  // Filter items
  const filteredItems = useMemo(() => {
    return archiveItems.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tech.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="flex flex-col flex-grow justify-between py-4">
      {/* Page Title */}
      <div className="mb-8">
        <span className="text-xs uppercase tracking-[0.3em] text-[#888] block mb-2">Full Project Index</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase select-none">
          Project Archive
        </h2>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-[#222] pb-6">
        {/* Search Field */}
        <div className="relative w-full md:max-w-xs group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555] group-focus-within:text-[#FF4D00] transition-colors" size={16} />
          <input
            type="text"
            placeholder="SEARCH ARCHIVE..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0F0F0F] border border-[#222] focus:border-[#FF4D00] py-2 pl-10 pr-4 text-xs font-mono uppercase tracking-wider text-white outline-none transition-colors"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1.5 font-mono uppercase tracking-wider border transition-all duration-300 ${
                selectedCategory === cat
                  ? "border-[#FF4D00] text-[#FF4D00] bg-[#FF4D00]/10"
                  : "border-[#222] text-[#888] hover:text-[#F2F2F2] hover:border-[#F2F2F2] bg-[#0F0F0F]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Table Layout */}
      <div className="overflow-x-auto mb-12">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#222] text-[10px] uppercase tracking-[0.2em] text-[#555] font-mono">
              <th className="py-4 font-normal">Year</th>
              <th className="py-4 font-normal">Title</th>
              <th className="py-4 font-normal">Category</th>
              <th className="py-4 font-normal hidden md:table-cell">Role</th>
              <th className="py-4 font-normal hidden lg:table-cell">Tech Stack</th>
              <th className="py-4 font-normal text-right">Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222]/50">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, idx) => (
                <tr
                  key={idx}
                  className="group hover:bg-[#0F0F0F] transition-colors text-sm"
                >
                  <td className="py-4 font-mono text-xs text-[#FF4D00]">{item.year}</td>
                  <td className="py-4 font-medium text-[#F2F2F2] group-hover:text-white uppercase tracking-tight">
                    {item.title}
                  </td>
                  <td className="py-4 text-xs text-[#AAA]">{item.category}</td>
                  <td className="py-4 text-xs text-[#888] hidden md:table-cell">{item.role}</td>
                  <td className="py-4 text-xs font-mono text-[#555] hidden lg:table-cell">
                    {item.tech}
                  </td>
                  <td className="py-4 text-right">
                    <a
                      href={item.link || "#"}
                      className="inline-flex items-center gap-1.5 text-xs text-[#555] hover:text-[#FF4D00] group-hover:translate-x-0.5 transition-all font-mono"
                    >
                      <span className="hidden sm:inline">VIEW</span>
                      <ExternalLink size={12} />
                    </a>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-12 text-center text-xs uppercase tracking-wider text-[#555] font-mono">
                  No matching archived items found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
