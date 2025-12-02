function Food() {
  const food1 = "Orange";
  const food2 = "Banana";

  return (
    <ul>
      <li>{food1.toLocaleLowerCase()}</li>
      <li>{food2.toUpperCase()}</li>
      <li>Apple</li>
    </ul>
  );
}
export default Food;
