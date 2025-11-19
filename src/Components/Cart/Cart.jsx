import scss from "./Cart.module.scss";

function Cart() {
  return (
    <section className={scss.Cart}>
      <div className={scss.logo}>
        <h1>
          We are a non-profit that partners with state <br /> criminal justice
          agencies to advance their <br /> use of data and reduce incarceration.
        </h1>
      </div>
      <div className={scss.contai_cart}>
        <div className={scss.car}>
          <h1>1</h1>
          <span>
            intake an <br /> agency’s <br /> disjointed data
          </span>
        </div>
        <hr />
        <div className={scss.car}>
          <h1>2</h1>
          <span>
            intake an <br /> agency’s <br /> disjointed data
          </span>
        </div>
        <hr />
        <div className={scss.car}>
          <h1>3</h1>
          <span>
            intake an <br /> agency’s <br /> disjointed data
          </span>
        </div>
      </div>
    </section>
  );
}

export default Cart;
