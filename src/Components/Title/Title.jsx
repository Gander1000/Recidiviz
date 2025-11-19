import scss from "./Title.module.scss";
import image from "../../assets/IMAGE.svg";
import image_a from "../../assets/IMAGE_2.svg";

function Title() {
  return (
    <section className={scss.Title}>
      <div className={scss.contai_title}>
        <h1>A human–centered definition of success.</h1>
        <span>
          Our approach is shaped by the perspective and experience of <br />{" "}
          people impacted by the justice system. Together, we are focused <br />{" "}
          on restoring equity and supporting success in the community.
        </span>
        <button>Our approach</button>
      </div>
      <div className={scss.contai_image}>
        <img src={image} alt="" />
        <img src={image_a} alt="" />
      </div>
    </section>
  );
}

export default Title;
