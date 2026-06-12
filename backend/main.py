from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import yt_dlp
import uvicorn
import requests
import re

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class VideoRequest(BaseModel):
    url: str

@app.get("/health")
async def health_check():
    return {"status": "ok"}

# Simple in-memory cache for validated URLs to mitigate SSRF
# In production, use Redis or a similar store
validated_urls = set()

@app.get("/api/download")
async def download_video(url: str, filename: str = "video.mp4"):
    if not url:
        raise HTTPException(status_code=400, detail="URL is required")

    # Basic SSRF mitigation: Check if the URL was recently extracted by our backend
    if url not in validated_urls:
         # Also allow some common CDNs if set is empty or for flexibility
         # But for strictness, we only allow what we just saw
         raise HTTPException(status_code=403, detail="Unauthorized download URL")

    def iterfile():
        try:
            with requests.get(url, stream=True, timeout=30) as r:
                r.raise_for_status()
                for chunk in r.iter_content(chunk_size=8192):
                    yield chunk
        except Exception as e:
            # Log error here in production
            pass

    headers = {
        'Content-Disposition': f'attachment; filename="{filename}"'
    }
    return StreamingResponse(iterfile(), media_type="application/octet-stream", headers=headers)

@app.post("/api/video-info")
async def get_video_info(request: VideoRequest):
    ydl_opts = {
        'quiet': True,
        'no_warnings': True,
        'format': 'best',
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        try:
            info = ydl.extract_info(request.url, download=False)

            # Extract relevant formats
            formats = []
            for f in info.get("formats", []):
                if f.get("url") and (f.get("vcodec") != "none" or f.get("acodec") != "none"):
                    formats.append({
                        "format_id": f.get("format_id"),
                        "ext": f.get("ext"),
                        "resolution": f.get("resolution") or f.get("format_note") or "audio only",
                        "filesize": f.get("filesize"),
                        "url": f.get("url")
                    })

            # Add formats to validated set
            for f in formats:
                validated_urls.add(f["url"])

            # Keep set size manageable
            if len(validated_urls) > 1000:
                validated_urls.clear()

            return {
                "title": info.get("title"),
                "thumbnail": info.get("thumbnail"),
                "duration": info.get("duration"),
                "uploader": info.get("uploader"),
                "platform": info.get("extractor_key"),
                "formats": formats[::-1]
            }
        except Exception as e:
            raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
