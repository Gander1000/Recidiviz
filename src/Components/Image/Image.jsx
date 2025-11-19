import scss from "./Image.module.scss";
import imag from "../../assets/imag.svg";

function Image () {
    return(
        <section className={scss.Image}>
        <div className={scss.img}>
            <img src={imag} alt="" />
        </div>
        </section>
    );
}

export default Image;
