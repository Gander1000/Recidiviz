import scss from "./Partnos.module.scss";
import part from "../../assets/part.svg";

function Partnos() {
  const image = [
    {
      img: part,
    },
    {
      img: part,
    },
    {
      img: part,
    },
    {
      img: part,
    },
    {
      img: part,
    },
    {
      img: part,
    },
  ];

  return (
    <section className={scss.Partnos}>
      <div className={scss.container}>
        <p>PARTNERS</p>
        <div className={scss.Partnos_con}>
          {image.map((item, index) => (
            <div className={scss.contai_img} key={index}>
              <div className={scss.image}>
                <img src={item.img} alt="" />
              </div>
            </div>
          ))}
        </div>
        <p className={scss.p}>SEE ALL</p>
      </div>
    </section>
  );
}

export default Partnos;
