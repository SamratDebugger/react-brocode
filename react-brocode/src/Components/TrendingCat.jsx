import Round from "./Round";

export default function TrendingCat() {
  const category = [
    {
      id: 0,
      img: "/assets/iphone_16_pro_Desert_Titanium.webp",
      title: "Iphone",
    },
    {
      id: 1,
      img: "/assets/Tablets.webp",
      title: "Tablet",
    },
    {
      id: 2,
      img: "/assets/Post_Template_68.webp",
      title: "Mac",
    },
    {
      id: 3,
      img: "/assets/Post_Template_3_1.webp",
      title: "Laptop",
    },
    {
      id: 4,
      img: "/assets/Smart_Watch.webp",
      title: "Smart watch",
    },
    {
      id: 5,
      img: "/assets/iPad_10th_gen_Wifi_blue_1.webp",
      title: "Apple",
    },
  ];
  return (
    <>
      <h1>Trending Categories</h1>
      <div className="deals">
        {category.map((cat) => (
          <Round img={cat.img} title={cat.title} key={cat.id} />
        ))}
        {/* <Round
          img="/assets/iphone_16_pro_Desert_Titanium.webp"
          title="Iphone"
        />
        <Round img="/assets/Tablets.webp" title="Tablet" />
        <Round img="/assets/Post_Template_68.webp" title="mac" />
        <Round img="/assets/Post_Template_3_1.webp" title="Laptop" />
        <Round img="/assets/Smart_Watch.webp" title="Smart Watch" />
        <Round img="/assets/iPad_10th_gen_Wifi_blue_1.webp" title="Apple" /> */}
      </div>
    </>
  );
}
