import { useEffect, useState } from "react";
import "./App.css";

const images = {
  hero: "/images/hero.jpeg",
  header: "/images/hero.jpeg",
  maps: "/images/maps.jpeg",
  smoke: "/images/smoke.jpeg",
  gameplay: "/images/gameplay.jpeg",
  inventory: "/images/inventory.jpeg",
  esports: "/images/esports.jpeg",
};

const features = [
  {
    number: "01",
    title: "SMOKE GRENADES",
    subtitle: "LỰU ĐẠN KHÓI THẾ HỆ MỚI",
    description:
      "Lựu đạn khói giờ đây là những vật thể động, tương tác với môi trường và phản ứng với ánh sáng, tiếng súng cũng như các vụ nổ.",
    image: images.smoke,
  },
  {
    number: "02",
    title: "SUB-TICK UPDATES",
    subtitle: "ĐỘ CHÍNH XÁC VƯỢT TRỘI",
    description:
      "Hệ thống kiến trúc sub-tick giúp hành động của bạn được ghi nhận chính xác hơn. Di chuyển, bắn súng và ném lựu đạn đều trở nên chân thực.",
    image: images.gameplay,
  },
  {
    number: "03",
    title: "MAPS",
    subtitle: "NHỮNG CHIẾN TRƯỜNG HUYỀN THOẠI",
    description:
      "Những bản đồ kinh điển được nâng cấp với công nghệ Source 2, ánh sáng chân thực và môi trường chi tiết hơn.",
    image: images.maps,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Trạng thái tải xuống
  const [showDownload, setShowDownload] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [downloadComplete, setDownloadComplete] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      document.body.classList.toggle("scrolled", window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Chạy tiến trình mô phỏng trong 60 giây
  useEffect(() => {
    if (!isDownloading) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        const next = prev + 1;
        setProgress(Math.min((next / 60) * 100, 100));
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isDownloading]);

  // Khi đủ 60 giây, tải file demo nhỏ
  useEffect(() => {
    if (seconds < 60 || !isDownloading) return;

    setIsDownloading(false);
    setProgress(100);
    setDownloadComplete(true);

    const content = `
COUNTER-STRIKE 2
================

Tải xuống mô phỏng đã hoàn tất!

Dung lượng hiển thị: 28 GB
Thời gian mô phỏng: 60 giây

Đây chỉ là file minh họa của trang web.
Đây không phải bộ cài game Counter-Strike 2.

Để tải game chính thức, truy cập:
https://store.steampowered.com/app/730/CounterStrike_2/
`;

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Counter-Strike-2-Download-Info.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }, [seconds, isDownloading]);

  const closeMenu = () => setMenuOpen(false);

  const startDownload = () => {
    setProgress(0);
    setSeconds(0);
    setDownloadComplete(false);
    setIsDownloading(true);
    setShowDownload(true);
    closeMenu();
  };

  const closeDownload = () => {
    if (isDownloading) return;
    setShowDownload(false);
  };

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img src={images.header} alt="Counter-Strike 2" />
          <span>COUNTER-STRIKE 2</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Mở menu"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>
            TRANG CHỦ
          </a>
          <a href="#features" onClick={closeMenu}>
            TÍNH NĂNG
          </a>
          <a href="#maps" onClick={closeMenu}>
            BẢN ĐỒ
          </a>
          <a href="#gameplay" onClick={closeMenu}>
            GAMEPLAY
          </a>

          <button className="nav-button" onClick={startDownload}>
            <span>↓</span> TẢI XUỐNG
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-background" />
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">THE NEXT ERA OF COUNTER-STRIKE</p>

          <h1>
            COUNTER
            <br />
            <span>STRIKE 2</span>
          </h1>

          <p className="hero-description">
            Counter-Strike 2 là bước tiến lớn nhất trong lịch sử Counter-Strike,
            mang đến trải nghiệm chiến đấu đỉnh cao với công nghệ Source 2.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={startDownload}>
              <span>↓</span> TẢI XUỐNG
            </button>

            <a href="#features" className="secondary-button">
              KHÁM PHÁ GAME
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>VALVE</span>
          <span>SOURCE 2 ENGINE</span>
          <span>2026</span>
        </div>

        <a href="#intro" className="scroll-indicator">
          SCROLL DOWN <span>↓</span>
        </a>
      </section>

      {/* INTRO */}
      <section className="intro section-padding" id="intro">
        <div className="section-label">
          <span>01</span> THE NEW STANDARD
        </div>

        <div className="intro-content">
          <h2>
            MỘT KỶ NGUYÊN
            <br />
            <span>MỚI BẮT ĐẦU</span>
          </h2>

          <p>
            Counter-Strike 2 không chỉ là một bản nâng cấp. Đây là sự thay đổi
            toàn diện về công nghệ, hình ảnh và trải nghiệm chiến đấu. Mọi
            khoảnh khắc trong trận đấu đều được tái hiện chân thực hơn.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features section-padding" id="features">
        <div className="section-heading">
          <div className="section-label">
            <span>02</span> WHAT'S NEW
          </div>

          <h2>
            FEATURES <span>REDEFINED</span>
          </h2>

          <p>
            Những cải tiến tạo nên trải nghiệm Counter-Strike hoàn toàn mới.
          </p>
        </div>

        <div className="feature-list">
          {features.map((feature) => (
            <article
              className={`feature-card feature-card-${feature.number}`}
              key={feature.number}
            >
              <div className="feature-image">
                <img src={feature.image} alt={feature.title} />
                <span className="feature-number">{feature.number}</span>
              </div>

              <div className="feature-content">
                <span className="feature-subtitle">{feature.subtitle}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#gameplay">KHÁM PHÁ THÊM ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MAPS */}
      <section className="maps-section" id="maps">
        <div className="maps-background" />
        <div className="maps-overlay" />

        <div className="maps-content">
          <div className="section-label">
            <span>03</span> BATTLEFIELD
          </div>

          <h2>
            ICONIC MAPS.
            <br />
            <span>REIMAGINED.</span>
          </h2>

          <p>
            Những bản đồ huyền thoại trở lại với diện mạo hoàn toàn mới. Ánh
            sáng, môi trường và từng chi tiết đều được nâng cấp.
          </p>

          <a
            href="https://www.counter-strike.net/cs2"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            TÌM HIỂU THÊM
          </a>
        </div>
      </section>

      {/* GAMEPLAY */}
      <section className="gameplay section-padding" id="gameplay">
        <div className="section-label">
          <span>04</span> EXPERIENCE
        </div>

        <div className="gameplay-heading">
          <h2>
            EVERY ROUND.
            <br />
            <span>COUNTS.</span>
          </h2>

          <p>
            Mỗi viên đạn, mỗi bước chân và mỗi quyết định đều có thể thay đổi
            kết quả của trận đấu.
          </p>
        </div>

        <div className="gameplay-image">
          <img src={images.gameplay} alt="Counter-Strike 2 gameplay" />
          <div className="gameplay-caption">
            <span>COUNTER-STRIKE 2</span>
            <span>TACTICAL FPS EXPERIENCE</span>
          </div>
        </div>
      </section>

      {/* INVENTORY */}
      <section className="inventory-section section-padding">
        <div className="inventory-image">
          <img src={images.inventory} alt="Counter-Strike 2 inventory" />
        </div>

        <div className="inventory-content">
          <div className="section-label">
            <span>05</span> YOUR COLLECTION
          </div>

          <h2>
            YOUR SKINS.
            <br />
            <span>YOUR STYLE.</span>
          </h2>

          <p>
            Khám phá kho vũ khí, những skin độc đáo và tạo nên phong cách riêng
            của bạn trên chiến trường.
          </p>

          <a
            href="https://steamcommunity.com/market/"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            STEAM MARKET
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="final-cta-content">
          <p className="eyebrow">YOUR NEXT MATCH STARTS HERE</p>

          <h2>
            READY
            <br />
            <span>TO STRIKE?</span>
          </h2>

          <p>
            Tham gia hàng triệu người chơi và bước vào chiến trường
            Counter-Strike 2.
          </p>

          <button className="primary-button" onClick={startDownload}>
            <span>↓</span> DOWNLOAD NOW
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <span>COUNTER-STRIKE 2</span>
          <p>THE NEXT ERA OF COMPETITIVE FPS</p>
        </div>

        <div className="footer-links">
          <a href="https://www.counter-strike.net/cs2">OFFICIAL WEBSITE</a>
          <a href="https://store.steampowered.com/app/730/CounterStrike_2/">
            STEAM
          </a>
          <a href="https://www.valvesoftware.com/">VALVE</a>
        </div>

        <p className="copyright">
          Counter-Strike 2 is a game developed by Valve.
        </p>
      </footer>

      {/* DOWNLOAD MODAL */}
      {showDownload && (
        <div className="download-modal-overlay">
          <div className="download-modal">
            <button
              className="download-close"
              onClick={closeDownload}
              disabled={isDownloading}
              aria-label="Đóng"
            >
              ×
            </button>

            <div className="download-logo">
              <img src={images.header} alt="Counter-Strike 2" />
            </div>

            <p className="download-eyebrow">COUNTER-STRIKE 2</p>

            <h2>
              {downloadComplete ? "DOWNLOAD COMPLETE" : "PREPARING DOWNLOAD"}
            </h2>

            <p className="download-description">
              {downloadComplete
                ? "Quá trình mô phỏng đã hoàn tất. File minh họa đã được tải xuống."
                : "Đang mô phỏng quá trình tải xuống Counter-Strike 2..."}
            </p>

            <div className="download-size">
              <span>DUNG LƯỢNG</span>
              <strong>28 GB</strong>
            </div>

            <div className="download-progress-track">
              <div
                className="download-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="download-progress-info">
              <strong>{Math.floor(progress)}%</strong>
              <span>
                {downloadComplete
                  ? "Hoàn tất"
                  : `${Math.floor(seconds / 60)
                      .toString()
                      .padStart(2, "0")}:${(seconds % 60)
                      .toString()
                      .padStart(2, "0")} / 01:00`}
              </span>
            </div>

            <div className="download-status">
              <span
                className={isDownloading ? "status-dot active" : "status-dot"}
              />
              {downloadComplete
                ? "TẢI FILE MINH HỌA THÀNH CÔNG"
                : isDownloading
                ? "ĐANG TẢI XUỐNG..."
                : "SẴN SÀNG"}
            </div>

            {downloadComplete && (
              <button
                className="primary-button download-done-button"
                onClick={() => setShowDownload(false)}
              >
                HOÀN TẤT
              </button>
            )}

            <p className="download-notice">
              Đây là tiến trình mô phỏng 28 GB trong 60 giây. File tải về chỉ là
              file TXT minh họa, không phải bộ cài game.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
