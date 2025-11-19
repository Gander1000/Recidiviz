import scss from "./Foter_a.module.scss";
import Logo from '../../assets/Logo.svg';

function Foter_a () {
    return (
      <section className={scss.Foter_a}>
        <div className={scss.image_logo}>
          <img src={Logo} alt="" />
        </div>
        <div className={scss.contai_p}>
          <p>
            Terms of Service <span>Privacy</span> Responsible Disclosure
          </p>
          <p>Copyright © 2017 -2022, Recidiviz. All Rights Reserved.</p>
        </div>
      </section>
    );
}

export default Foter_a;