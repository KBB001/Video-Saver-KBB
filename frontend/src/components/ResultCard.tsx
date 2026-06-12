import React from 'react';

interface Format {
  format_id: string;
  ext: string;
  resolution: string;
  filesize: number | null;
  url: string;
}

interface ResultCardProps {
  info: {
    title: string;
    thumbnail: string;
    duration: number;
    uploader: string;
    platform: string;
    formats: Format[];
  };
  onDownload: (url: string, filename: string) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ info, onDownload }) => {
  const formatSize = (bytes: number | null) => {
    if (!bytes) return 'Unknown size';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/10 w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4">
      <div className="md:flex">
        <div className="md:w-1/3">
          <img
            src={info.thumbnail}
            alt={info.title}
            className="w-full h-full object-cover aspect-video md:aspect-square"
          />
        </div>
        <div className="p-6 md:w-2/3 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-white mb-2 line-clamp-2">{info.title}</h2>
            <div className="flex gap-4 text-sm text-gray-400 mb-4">
              <span>{info.uploader}</span>
              <span>•</span>
              <span>{formatDuration(info.duration)}</span>
              <span>•</span>
              <span className="text-blue-400 font-medium">{info.platform}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-300">Available Formats</h3>
            <div className="max-h-48 overflow-y-auto space-y-2 pr-2 scrollbar-thin scrollbar-thumb-white/10">
              {info.formats.slice(0, 10).map((format, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/20 transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="text-white text-sm font-medium">{format.resolution} ({format.ext})</span>
                    <span className="text-gray-500 text-xs">{formatSize(format.filesize)}</span>
                  </div>
                  <button
                    onClick={() => onDownload(format.url, `${info.title}.${format.ext}`)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-all active:scale-95"
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
