export default function Round({ img, title }) {
  return (
    <div className="box">
      <div className="iphone">
        <img src={img} alt={title} />
      </div>
      <p>{title}</p>
    </div>
  );
}
