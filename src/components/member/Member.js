import "./Member.css";

export function Member(props) {
  // console.log(values.city);
  // const memberName = props.name;
  // const memberCity = props.city;
  // return(
  // <div>
  //   <h2>{memberName}</h2>
  //   <p>{memberCity}</p>
  // </div>
  // );

  //Destructuring
  const { name, city } = props;
  return (
    <div className="memberCard">
      <h2>{name}</h2>
      <p className="member-sub-heading">{city}</p>
    </div>
  );
}
