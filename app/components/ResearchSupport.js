"use client";

import Image from "next/image";
import { useState } from "react";

export default function ResearchSupport() {
  const [copied, setCopied] = useState(false);

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText("JUNTENDO");

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <section className="research-support">

      {/* =================================================
          DISCOUNT CARD
      ================================================= */}

      <div className="discount-card">

        {/* Yellow title */}

        <div className="discount-title">
          早稲田大学様専用
          <strong>10%</strong>
          割引コード
        </div>


        <div className="discount-content">

          {/* =================================================
              COUPON
          ================================================= */}

          <div className="coupon-wrapper">

            <div className="coupon-box">

              <span className="coupon-code">
                JUNTENDO
              </span>

              <button
                type="button"
                className="copy-button"
                onClick={copyCoupon}
                aria-label="Copy coupon code"
              >
                <Image
                  src="/images/copy-icon.png"
                  alt="Copy"
                  width={22}
                  height={22}
                />
              </button>

            </div>


            {/* Copy message */}

            <div className="coupon-note">
              {copied
                ? "コピーしました！"
                : "クーポンコードがコピーされました！"}
            </div>

          </div>


          {/* =================================================
              INFORMATION
          ================================================= */}

          <div className="discount-info">

            <p>
              <span>■</span>
              割引コードWASEDAをご見積り・ご注文フォームの
              右手にあるスペシャルコード入力欄にご入力ください。
            </p>

            <p>
              <span>■</span>
              コードをクリックすると、
              コードがクリップボードにコピーされます。
            </p>

          </div>

        </div>

      </div>


      {/* =================================================
          RESEARCH SUPPORT HEADING
      ================================================= */}

      <div className="research-heading">

        <h2>
          研究そのものに注力いただくための
          <br />
          研究支援があります
        </h2>

      </div>

    </section>
  );
}