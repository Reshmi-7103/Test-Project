import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">

      {/* People Background */}
      <Image
        src="/images/hero-people.png"
        alt=""
        fill
        priority
        className="hero-people"
      />

      {/* Globe */}
      <Image
        src="/images/hero-globe.png"
        alt=""
        width={380}
        height={380}
        priority
        className="hero-globe"
      />

      {/* Main Content */}
      <div className="hero-content">

        <h1>
          早稲田大学関係者の皆さま
        </h1>

        <h2>
          エナゴ（Enago）が
          <br />
          研究成果の国際発信をお手伝いいたします
        </h2>

        {/* A-PRAS Section */}
        <div className="apras-content">

          <Image
            src="/images/apras-logo.png"
            alt="A-PRAS"
            width={150}
            height={150}
            className="apras-logo"
          />

          <div className="apras-description">
            エナゴのサービスは文部科学省の研究支援サービス・
            <br />
            パートナーシップ（A-PRAS）に認定されています
          </div>

        </div>

      </div>

    </section>
  );
}