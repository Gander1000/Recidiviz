import scss from "./Meseng.module.scss";
import mas from "../../assets/masg.svg";


const mesg = [
  {
    img:mas,
    p: "TED Talks",
  },
    {
    img:mas,
    p: "TED Talks",
  },
    {
    img:mas,
    p: "TED Talks",
  },
    {
    img:mas,
    p: "TED Talks",
  },
    {
    img:mas,
    p: "TED Talks",
  },
    {
    img:mas,
    p: "TED Talks",
  },
];

function Meseng() {
  return (
    <section className={scss.Meseng}> 
      <div className={scss.container}>
        {mesg.map((item, index) => (
          <div className={scss.contai_meseng} key={index}>
            <div className={scss.cart}>
                <hr />
                <div className={scss.mes}>
                    <img src={item.img} alt="" />
                    <p>{item.p}</p>
                </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Meseng;
