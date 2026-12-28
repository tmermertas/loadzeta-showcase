// The settlement page as the app prints it (loadzeta_backend/pdfGenerator.js),
// with the same demo week as public/load-zeta-sample-settlement.pdf. Real text
// instead of a picture, so it stays readable at phone width. English, like the
// document itself.
export default function Statement() {
  return (
    <div className="sheet" lang="en">
      <div className="stm">
        <div className="hd">
          <div><div className="t">Weekly settlement</div><div className="q">Dec 20 to Dec 26, 2026</div></div>
          <div className="lm">Load<span>ZETA</span></div>
        </div>
        <div className="hd">
          <div><span className="q">Driver</span><br /><b>Sample Driver</b></div>
          <div><span className="q">Pay</span><br /><b>88% of gross</b></div>
          <div><span className="q">Payday</span><br /><b>Fri, Jan 8, 2027</b></div>
        </div>
        <table>
          <thead><tr><th scope="col" style={{ width: "16%" }}>Pickup</th><th scope="col" style={{ width: "23%" }}>Broker</th><th scope="col" style={{ width: "19%" }}>Route</th><th scope="col" className="n" style={{ width: "21%" }}>Gross</th><th scope="col" style={{ width: "21%" }}>Your pay</th></tr></thead>
          <tbody>
            <tr><td>Dec 20</td><td>Fernwick Logistics</td><td>TN to GA</td><td className="n">$1,050.00</td><td>$924.00</td></tr>
            <tr><td>Dec 23</td><td>Bluehollow Freight</td><td>GA to TX</td><td className="n">$2,850.00</td><td>$2,508.00</td></tr>
          </tbody>
        </table>
        <table>
          <thead><tr><th scope="col" style={{ width: "17%" }}>Date</th><th scope="col" style={{ width: "33%" }}>Business expense</th><th scope="col" style={{ width: "26%" }}>Note</th><th scope="col" style={{ width: "24%" }}>Amount</th></tr></thead>
          <tbody>
            <tr><td>Dec 23</td><td>Fuel</td><td>Diesel</td><td>-$341.15</td></tr>
            <tr><td>Dec 23</td><td>Parking</td><td>Overnight</td><td>-$22.00</td></tr>
          </tbody>
        </table>
        <div className="sum">
          {[["Gross", "$3,900.00"], ["Your pay before deductions", "$3,432.00"], ["Deductions", "$0.00"], ["Business expenses", "-$363.15"]].map(([k, v]) => <div className="hd" key={k}><span>{k}</span><span>{v}</span></div>)}
        </div>
        <div className="net"><span>Net payout</span><b className="num">$3,068.85</b></div>
      </div>
    </div>
  );
}
