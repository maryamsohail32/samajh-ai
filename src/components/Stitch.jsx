export default function Stitch({ color = "#F2A93B", animated = true }) {
  return (
    <div
      className={`stitch w-full ${animated ? "animate-stitch" : ""}`}
      style={{ "--stitch-color": color }}
    />
  );
}
