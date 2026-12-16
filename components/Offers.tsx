export default function Offers() {
  return (
    <section className="container my-5">
      <h2 className="section-title text-center mb-4">Special Offers</h2>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="offer-card offer-one">
            <h3>Fashion Collection</h3>
            <p>Discover your everyday style.</p>
            <h4>Up to 30% OFF</h4>
          </div>
        </div>

        <div className="col-md-6">
          <div className="offer-card offer-two">
            <h3>Electronics</h3>
            <p>Upgrade your everyday essentials.</p>
            <h4>Special Deals</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
