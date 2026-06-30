# Hira X V2 Clean

Bu paket karışan eski Next.js dosyalarını kullanmaz. Vercel'e kolay yüklenmesi için statik HTML + Vercel Serverless API yapısıdır.

## Sayfalar
- `/` ana sayfa
- `/live.html` veya `/live` OBS Browser Source için canlı sahne
- `/dashboard.html` veya `/dashboard` test paneli

## API
- `/api/health`
- `/api/hira-response` OpenAI cevap; key yoksa fallback
- `/api/hira-tts` OpenAI TTS; key yoksa tarayıcı TTS fallback
- `/api/tiktok-bridge` test/bridge event kuyruğu

## Vercel ayarı
Environment Variables:
```
OPENAI_API_KEY=sk-...
```
Key yoksa yine açılır; sadece fallback cevap ve browser TTS kullanır.

## GitHub'a yükleme
ZIP'i aç. İçindeki dosyaları depoya yükle. `package-lock.json` yoktur.
