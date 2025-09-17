import "./Valueproposition.css";

function Valueproposition({ title, subtitle, content, image,direction }) {
  return (
    <div>
      <div
        className="propotioncard"
        style={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: direction,
          justifyContent: "space-around",
          height: "40vh",
          border: "1px solid black"
         // this allows you to pass extra styles via props
        }}
      >
        <div className="text">
          <h1>{title}</h1>
          <h3>{subtitle}</h3>
          <h4>{content}</h4>
        </div>
        <div className="image">
          <img src={image} alt="illustration" />
        </div>
      </div>
    </div>
  );
}

export default Valueproposition;
