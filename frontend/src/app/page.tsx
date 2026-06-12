'use client';

import { useState } from 'react';
import { ResultCard } from '@/components/ResultCard';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoInfo, setVideoInfo] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setVideoInfo(null);

    try {
      const response = await fetch('http://localhost:8000/api/video-info', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to fetch video info');
      }

      const data = await response.json();
      setVideoInfo(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (downloadUrl: string, filename: string) => {
    // We proxy the download through our backend to avoid CORS issues and force download
    const proxyUrl = `http://localhost:8000/api/download?url=${encodeURIComponent(downloadUrl)}&filename=${encodeURIComponent(filename)}`;
    window.location.href = proxyUrl;
  };

  return (
    <main className="min-h-screen bg-[#0F0F0F] text-white flex flex-col items-center px-4 py-20">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Video Downloader
        </h1>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          Download high-quality videos from YouTube, Instagram, and TikTok instantly.
        </p>
      </div>

      {/* Search Input */}
      <div className="w-full max-w-2xl mb-12">
        <form onSubmit={handleSubmit} className="relative group">
          <input
            type="text"
            placeholder="Paste video link here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-white/10 rounded-full py-5 px-8 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-600 group-hover:border-white/20"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-3 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 text-white px-8 rounded-full font-bold transition-all active:scale-95"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Analyzing...
              </div>
            ) : (
              'Analyze'
            )}
          </button>
        </form>
        {error && (
          <div className="mt-4 text-red-400 text-center bg-red-400/10 border border-red-400/20 py-2 rounded-lg">
            {error}
          </div>
        )}
      </div>

      {/* Platform Icons */}
      <div className="flex gap-8 mb-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
         <div className="flex flex-col items-center gap-2">
           <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <svg className="w-6 h-6 fill-red-600" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/></svg>
           </div>
           <span className="text-[10px] uppercase tracking-widest font-bold">YouTube</span>
         </div>
         <div className="flex flex-col items-center gap-2">
           <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <svg className="w-6 h-6 fill-purple-600" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-1.352.061-2.277.275-3.085 1.083-.808.808-1.022 1.733-1.083 3.085-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.061 1.352.275 2.277 1.083 3.085.808.808 1.733 1.022 3.085 1.083 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.352-.061 2.277-.275 3.085-1.083.808-.808 1.022-1.733 1.083-3.085.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.061-1.352-.275-2.277-1.083-3.085-.808-.808-1.733-1.022-3.085-1.083-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
           </div>
           <span className="text-[10px] uppercase tracking-widest font-bold">Instagram</span>
         </div>
         <div className="flex flex-col items-center gap-2">
           <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.31-.75.42-1.24 1.25-1.33 2.1-.1 1.1.5 2.13 1.47 2.64.93.52 2.1.47 3-.03.52-.25.94-.68 1.18-1.19.31-.59.39-1.25.39-1.91.02-4.67.01-9.33.01-14z"/></svg>
           </div>
           <span className="text-[10px] uppercase tracking-widest font-bold">TikTok</span>
         </div>
      </div>

      {/* Result Section */}
      {videoInfo && (
        <ResultCard info={videoInfo} onDownload={handleDownload} />
      )}

      {/* Footer Info */}
      <div className="mt-20 text-gray-500 text-sm flex flex-col items-center gap-2">
        <p>No account required • Fast downloads • HD quality</p>
        <div className="flex gap-4 mt-2">
           <a href="#" className="hover:text-white transition-colors">Privacy</a>
           <a href="#" className="hover:text-white transition-colors">Terms</a>
           <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </main>
  );
}
