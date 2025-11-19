import scss from "./Waves.module.scss";
import wes from "../../assets/Waves_a.svg";
import wes_a from "../../assets/Waves_b.svg";

function Waves() {
  return (
    <section className={scss.Waves}>
      <div className={scss.container}>
        <img src={wes} alt="" />
        <div className={scss.title}>
          <h1>See the forest and the trees.</h1>
          <span>
            The criminal justice system can't support safe, whole communities
            without <br /> feedback on what’s working and what’s not. We stitch
            together data from <br /> fragmented systems to provide
            decision-makers with the information they <br /> need to improve
            outcomes. With this data, we surface opportunities to safely <br />{" "}
            chart a path to a smaller system, and to track the impact of policy
            and <br /> practice changes over time.
          </span>
        </div>
        <img src={wes_a} alt="" />
      </div>
    </section>
  );
}

export default Waves;
