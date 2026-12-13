interface IVideoSection {
  height: string;
  width: string;
  source: string;
  poster: string;
  track?: string;
}

const VideoSection: React.FC<IVideoSection> = ({
  height,
  width,
  poster,
  source,
}) => {
  return (
    <div
      className="relative z-10 overflow-hidden border border-stone-900 bg-stone-950"
      style={{
        width: "100%",
        maxWidth: `${width}px`,
        aspectRatio: `${width} / ${height}`,
      }}
    >
      <video
        controls
        playsInline
        muted
        preload="metadata"
        poster={poster}
        className="w-full h-full object-cover transform-gpu"
        style={{
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <source src={source} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoSection;