// IBVU v6.19 — what changed in this file: the new, slimmer dots banner (dots-banner.jpg, with the IBVU
// wordmark centred) replaces the old tall one. It is about half the height (see index.css).
//
// IBVU v5.5 — new file.
// The IBVU tree banner shown across the top of the Shop and Regulate pages.
// (It was previously written directly inside Shop.jsx.)
import bannerImg from '../assets/dots-banner.jpg';

export default function Banner() {
  return (
    <div className="shop-banner">
      <img src={bannerImg} alt="IBVU. Regulate, Educate, Innovate." width="2048" height="679" />
    </div>
  );
}
