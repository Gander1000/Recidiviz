import scss from "./Heder.module.scss";
import wumen from "../../assets/Wumen.svg";
import frame from "../../assets/Frame.svg";

const Heder = () => {

  const cart = [
    {
      p: "Trusted in:",
      span: "Idaho",
    },
    {
      p: "\u200B",
      span: "Idaho",
    },
    {
      p: "\u200B",
      span: "Idaho",
    },
    {
      p: "\u200B",
      span: "Idaho",
    },
    {
      p: "\u200B",
      span: "Idaho",
    },
    {
      p: "\u200B",
      span: "Idaho",
    },
  ];

  return (
    <section className={scss.Heder}>
      <img className={scss.img_wumen} src={wumen} alt="" />
      <div className={scss.top}>
        <div className={scss.logo}>
          <img src={frame} alt="" />
        </div>
        <div className={scss.contai_a}>
          <a href="">States</a>
          <a href="">Tools</a>
          <a href="">People</a>
          <a href="">Learn More</a>
          <a href="">Donate</a>
          <a href="">Log in</a>
        </div>
      </div>
      <div className={scss.contai_title}>
        <h1>
          Every person who safely <br /> transitions back to the <br />{" "}
          community is a step <br /> toward a better society.
        </h1>
        <span>
          Criminal justice leaders use Recidiviz to get a real-time picture of{" "}
          <br /> their system, diagnose issues, and drive meaningful changes.
        </span>
        <button>See our work in action</button>
      </div>
      <div className={scss.Foter}>
        {cart.map((item, index) => (
          <div className={scss.contai_fot} key={index}>
            <div className={scss.fot}>
                <p>{item.p}</p>
                <hr />
                <span>{item.span}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Heder;
