"use client";

import { useState } from "react";
import CoverPageForm from "./components/CoverPageForm";
import CoverPagePreview from "./components/CoverPagePreview";
import { initialFormData, type CoverPageFormData } from "./types";

export default function Home() {
  const [formData, setFormData] = useState<CoverPageFormData>(initialFormData);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row print:block print:min-h-0">
      {/* Left: Input Form */}
      <aside className="flex h-auto w-full flex-col border-r border-gray-200 bg-gray-50 lg:h-screen lg:w-1/2 lg:overflow-hidden print:hidden">
        <CoverPageForm data={formData} onChange={setFormData} />
      </aside>

      {/* Right: Live A4 Preview */}
      <main className="w-full lg:h-screen lg:w-1/2 lg:overflow-hidden print:h-auto print:w-full print:overflow-visible">
        <CoverPagePreview data={formData} />
      </main>

      {/* Sticky Download Button */}
      <button
        type="button"
        onClick={handlePrint}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 print:hidden"
      >
        Download as PDF
      </button>
    </div>
  );
}
