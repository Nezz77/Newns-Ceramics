export default function WheelFilm() {
  return (
    <video className="wheel-film" controls playsInline preload="none"
      width="720" height="1280" poster="/studio/wheel.webp"
      aria-label="Silent timelapse of Chris shaping clay on the pottery wheel">
      <source src="/studio/wheel.mp4" type="video/mp4" />
      <a href="/studio/wheel.mp4">Watch the pottery timelapse</a>
    </video>
  );
}
