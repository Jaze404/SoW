export default function MeowPage() {
  return (
    <div className="w-full h-screen overflow-hidden">
      <iframe
        src="/spotify-site/index.html"
        className="w-full h-full border-0"
        title="Spotify Life at Spotify"
        style={{ width: '100%', height: '100vh' }}
      />
    </div>
  )
}
