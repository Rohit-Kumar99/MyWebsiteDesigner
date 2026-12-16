import { useRef, useState } from "react";

const videoUrl =
  "https://videos.pexels.com/video-files/1350205/1350205-hd_1920_1080_30fps.mp4";
const posterUrl =
  "https://images.pexels.com/videos/1350205/free-video-1350205.jpg?auto=compress&cs=tinysrgb&w=1260";
const sourceUrl = "https://www.pexels.com/video/man-working-on-web-design-1350205/";

export function HeroVisual() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    video.pause();
    setIsPlaying(false);
  }

  return (
    <div className="hero-art">
      <div className="hero-video-placeholder">
        <video
          ref={videoRef}
          className="hero-video"
          src={videoUrl}
          poster={posterUrl}
          preload="none"
          muted
          loop
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label="Web designer working on a website"
        />
        <button
          className={`hero-video-play${isPlaying ? " is-playing" : ""}`}
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause web design video" : "Play web design video"}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14M16 5v14" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 11 7-11 7z" />
            </svg>
          )}
        </button>
        <div className="hero-video-caption">
          <span>Web design in motion</span>
          <a href={sourceUrl} target="_blank" rel="noreferrer">
            View clip on Pexels
          </a>
        </div>
      </div>
    </div>
  );
}
