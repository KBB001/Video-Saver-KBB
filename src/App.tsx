import { useState, useCallback } from 'react';
import { ClipboardPaste, Download, Video, Info } from 'lucide-react';

function App() {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        setFeedback({ message: 'URL pasted from clipboard', type: 'info' });
        setTimeout(() => setFeedback(null), 3000);
      }
    } catch (err) {
      console.error('Failed to read clipboard:', err);
      setFeedback({ message: 'Unable to access clipboard. Please paste manually.', type: 'error' });
    }
  };

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setFeedback({ message: 'Video added to queue successfully!', type: 'success' });
      setUrl('');
      setTimeout(() => setFeedback(null), 5000);
    }, 1500);
  }, [url]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-8">
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg">
              <Video className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Video Saver</h1>
          </div>
          <p className="text-indigo-100 text-sm">Save your favorite videos for offline viewing.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-2">
            <label htmlFor="video-url" className="text-sm font-semibold text-slate-700 block">
              Video URL <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <div className="relative group">
              <input
                id="video-url"
                type="url"
                required
                placeholder="https://example.com/video"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400"
                aria-describedby="url-hint"
              />
              <button
                type="button"
                onClick={handlePaste}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors focus:ring-2 focus:ring-indigo-500 outline-none"
                aria-label="Paste URL from clipboard"
                title="Paste from clipboard"
              >
                <ClipboardPaste className="w-5 h-5" />
              </button>
            </div>
            <p id="url-hint" className="text-xs text-slate-500 flex items-center gap-1">
              <Info className="w-3 h-3" />
              Supports YouTube, Vimeo, and TikTok links.
            </p>
          </div>

          <button
            type="submit"
            disabled={!url || isProcessing}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg active:transform active:scale-[0.98] focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 outline-none"
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin h-5 w-5 text-current" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Save Video
              </>
            )}
          </button>
        </form>

        {feedback && (
          <div
            role="alert"
            className={`mx-6 mb-6 p-3 rounded-lg text-sm flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 ${
              feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
              feedback.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' :
              'bg-indigo-50 text-indigo-700 border border-indigo-100'
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${
              feedback.type === 'success' ? 'bg-emerald-500' :
              feedback.type === 'error' ? 'bg-red-500' :
              'bg-indigo-500'
            }`} />
            {feedback.message}
          </div>
        )}
      </main>

      <footer className="mt-8 text-slate-400 text-xs text-center max-w-xs leading-relaxed">
        By using Video Saver, you agree to our terms. Please respect copyright laws and the privacy of others.
      </footer>
    </div>
  );
}

export default App;
