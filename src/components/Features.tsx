import FunIcon from "./FunIcon";
import { buyer } from "@/lib/content";
import { CheckoutMock, MicrositeMock, ReferralMock, TicketsMock } from "./Mocks";

const mocks = { microsite: MicrositeMock, checkout: CheckoutMock, tickets: TicketsMock, referral: ReferralMock };

export default function Features() {
  return (
    <section id="fitur" className="block wrap">
      <header className="block-head rv">
        <h2>Kenapa beli di Nexuratix</h2>
        <p className="mono-sub">Dari halaman event sampai gate, semua ada di satu akun.</p>
      </header>
      <div className="bento two">
        {buyer.features.map((f, i) => {
          const Mock = mocks[f.mock];
          return (
            <a key={f.no} href={f.href} className="bcard bcard-link rv rv-box">
              <div className="bcard-head">
                <FunIcon id={(["pin", "wallet", "qr", "gift", "confetti", "star"] as const)[i % 6]} i={i} />
                <h3><small>{f.no}</small> {f.title}</h3>
                <p>{f.text}</p>
              </div>
              <div className="plate mock-plate"><Mock /></div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
