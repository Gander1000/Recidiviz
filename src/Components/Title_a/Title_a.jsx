import scss from "./Title_a.module.scss";

const tit = [
  {
    p: "For Leaders",
    span: "Set goals, forecast the impact of policy or practice changes, and track their outcomes across your agency.",
  },
  {
    p: "For Leaders",
    span: "Set goals, forecast the impact of policy or practice changes, and track their outcomes across your agency.",
  },
  {
    p: "For Leaders",
    span: "Set goals, forecast the impact of policy or practice changes, and track their outcomes across your agency.",
  },
  {
    p: "For Leaders",
    span: "Set goals, forecast the impact of policy or practice changes, and track their outcomes across your agency.",
  },
];

function Title_a() {
  return (
    <section className={scss.Title_a}>
      <div className={scss.contai_h1}>
        <h1>
          Get the right <br /> information to the right <br /> person at the right time.
        </h1>
      </div>
      <div className={scss.contai_title}>
        {tit.map((item, index) => (
          <div key={index}>
            <div className={scss.title}>
              <p>{item.p}</p>
              <span>{item.span}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Title_a;
