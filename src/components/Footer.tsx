import { ASSETS } from "../config";

export function Footer() {
  return (
    <footer id="contact">
      <div className="footer-brand">
        <img src={`${ASSETS}/e76fb565c93b0ece.svg`} alt="" />
        <span>YourCite</span>
      </div>
      <div className="contact">
        <h2>CONTACT</h2>
        <a href="https://instagram.com/yourcitestudio">
          <img src={`${ASSETS}/28b08d7564d5c4fd.svg`} alt="" /> @yourcitestudio
        </a>
        <a href="mailto:yourcitestudio@gmail.com">
          <img src={`${ASSETS}/74e4bc8abc614f84.svg`} alt="" />{" "}
          yourcitestudio@gmail.com
        </a>
        <a href="tel:+6289531832796">
          <img src={`${ASSETS}/417bb95d099421f9.svg`} alt="" /> +62
          895-3183-2796
        </a>
        <a href="https://tiktok.com/@yourcitestudio">
          <img src={`${ASSETS}/f66a27bc19a2a1a6.svg`} alt="" /> @yourcitestudio
        </a>
      </div>
      <img
        className="qr"
        src={`${ASSETS}/d92f574b1e366093.png`}
        alt="QR code YourCite Studio"
      />
    </footer>
  );
}
