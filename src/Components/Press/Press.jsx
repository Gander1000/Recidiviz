import scss from "./Press.module.scss";
import mas from "../../assets/masg.svg";

function Press() {
  const pr = [
    {
      img: mas,
      h6: "TED Talks",
      h6_a: "2.22.22",
      span: "Meet the 2022 class of TED Fellows",
    },
    {
      img: mas,
      h6: "TED Talks",
      h6_a: "2.22.22",
      span: "Meet the 2022 class of TED Fellows",
    },
    {
      img: mas,
      h6: "TED Talks",
      h6_a: "2.22.22",
      span: "Meet the 2022 class of TED Fellows",
    },
    {
      img: mas,
      h6: "TED Talks",
      h6_a: "2.22.22",
      span: "Meet the 2022 class of TED Fellows",
    },
    {
      img: mas,
      h6: "TED Talks",
      h6_a: "2.22.22",
      span: "Meet the 2022 class of TED Fellows",
    },
    {
      img: mas,
      h6: "TED Talks",
      h6_a: "2.22.22",
      span: "Meet the 2022 class of TED Fellows",
    },
  ];

  return (
    <section className={scss.Press}>
      <div className={scss.top_title}> 
        <h1>Recidiviz in the Press</h1>
        <button>See All</button>
      </div>
      <div className={scss.contai_pre}>
        {pr.map((item, index) => (
            <div key={index}>
                <div className={scss.pres}>
                    <hr />
                    <div className={scss.logo}>
                        <img src={item.img} alt="" />
                        <h6>{item.h6}</h6>
                        <h6>{item.h6_a}</h6>
                    </div>
                    <span>{item.span}</span>
                </div>
            </div>
        ))}
      </div>
    </section>
  );
}

export default Press;
