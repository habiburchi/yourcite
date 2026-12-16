import { ASSETS } from "../config";
import { orderSteps, sizingSteps } from "../data/content";

function OrderPanel() {
  const tickerItems = Array.from({ length: 8 }, (_, i) => (
    <span className="ticker-item" key={i}>
      <b>
        2026
        <br />
        HOT
      </b>
      <i>★</i>
      <b>
        GOT PRETTY
        <br />
        NAILS
      </b>
    </span>
  ));

  return (
    <div className="order-panel">
      <div className="ticker" aria-hidden="true">
        <div>{tickerItems}</div>
      </div>
      <div className="order-content">
        <div className="order-title">
          <span>
            How to{" "}
            <img
              className="nail-img"
              src={`${ASSETS}/57625682620b7570.svg`}
              alt=""
            />
          </span>
          <strong>
            <i>★</i> Order
          </strong>
        </div>
        <ol>
          {orderSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <img className="girl girl-top" src={`${ASSETS}/girl-bust.png`} alt="" />
    </div>
  );
}

function SizingPanel() {
  return (
    <div className="sizing-panel">
      <div className="girl-clip">
        <img src={`${ASSETS}/girl-bust.png`} alt="" />
      </div>
      <div className="sizing-title">
        <h2>
          Sizing <i>★</i>
        </h2>
        <strong>guide</strong>
        <img
          className="sizing-nail"
          src={`${ASSETS}/65bfbe64df4e55dd.svg`}
          alt=""
        />
      </div>
      <div className="sizing-info">
        <div className="sizing-photos">
          <img
            src={`${ASSETS}/sizing-1.png`}
            alt="Nail sizing with coin, thumb"
          />
          <img
            src={`${ASSETS}/sizing-2.png`}
            alt="Nail sizing with coin, hand"
          />
        </div>
        <ol>
          {sizingSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function HowTo() {
  return (
    <section id="how-to" className="how-to">
      <OrderPanel />
      <SizingPanel />
    </section>
  );
}
