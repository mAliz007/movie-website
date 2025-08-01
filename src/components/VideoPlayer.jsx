
function VideoPlayer({ videoKey }) {
  if (!videoKey) return null;

  return (
    <div className="w-full mt-6 aspect-video rounded-lg overflow-hidden shadow-lg">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoKey}`}
        title="YouTube Trailer"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default VideoPlayer;
