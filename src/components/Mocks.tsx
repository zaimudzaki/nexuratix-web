// Mockup UI kecil yang bergerak (CSS) untuk kartu fitur buyer.

export function MicrositeMock() {
  return (
    <div className="mock m-site">
      <div className="ms-poster"><span>SOUNDWAVE FEST</span><small>14–15 Mar 2027 · Ancol</small></div>
      <div className="ms-tabs"><i className="on">Tiket</i><i>Line-up</i><i>Venue</i></div>
      <div className="ms-row"><span>Presale 2</span><b>Rp 450.000</b></div>
      <div className="ms-row"><span>VIP</span><b>Rp 950.000</b></div>
      <div className="ms-cta">Beli tiket</div>
    </div>
  );
}

export function CheckoutMock() {
  return (
    <div className="mock m-pay">
      <p className="mp-label">Total bayar</p>
      <p className="mp-amt"><small>Rp</small><span className="count">900.000</span></p>
      <div className="mp-opts"><i className="on">QRIS</i><i>VA BCA</i><i>E-wallet</i></div>
      <div className="mp-btn">Bayar sekarang</div>
    </div>
  );
}

export function TicketsMock() {
  return (
    <div className="mock m-tix">
      <div className="mt-card">
        <div><small>E-ticket · VIP</small><b>Soundwave Fest</b><small>Gate B · 14 Mar 2027</small></div>
        <div className="mt-qr">{Array.from({ length: 64 }, (_, i) => <i key={i} style={{ opacity: (i * 37) % 7 < 4 || [0, 7, 56].includes(i) ? 1 : 0 }} />)}<em /></div>
      </div>
      <div className="mt-ok">✓ Bisa di-scan tanpa sinyal</div>
    </div>
  );
}

export function ReferralMock() {
  return (
    <div className="mock m-ref">
      <div className="mr-card">
        <small>Link referral kamu</small>
        <b>nexuratix.com/r/dita-sw</b>
        <div className="mr-bar"><i /></div>
        <small>3 dari 5 teman sudah beli</small>
      </div>
      <span className="mr-chip c1">+ Rp 25.000 reward</span>
      <span className="mr-chip c2">Raka baru saja beli</span>
    </div>
  );
}
