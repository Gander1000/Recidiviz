import scss from "./Foter.module.scss";
import Carta from "../../assets/Carta.svg";


function Foter() {
  return (
    <section className={scss.Foter}>
      <div className={scss.contai_title}>
        <h1>Where we work</h1>
        <span>
          We're expanding. Get in touch and <br /> start turning your data into action.
        </span>
        <button>Get in touch</button>
      </div>
      <div>
        <img src={Carta} alt="" />
      </div>
    </section>
  );
}

export default Foter;
