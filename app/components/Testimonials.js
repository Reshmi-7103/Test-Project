"use client";

import Image from "next/image";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">

        <h2>エナゴご利用者の声</h2>

        <p className="testimonials-description">
          「ハズレがない」「信頼できる」　エナゴをご利用いただいた研究者のご感想を約2分30秒の動画でお聞きください。
        </p>

        <div className="testimonial-video">

          <div className="testimonial-users">

            {/* User 1 */}
            <div className="user-card">
              <Image
                src="/images/user1.png"
                alt="User 1"
                fill
                className="user-image"
              />

              <div className="user-info">
                <strong>千葉大学大学院理学研究院</strong>
                <span>泉 康雄 教授</span>
              </div>
            </div>

            {/* User 2 */}
            <div className="user-card">
              <Image
                src="/images/user2.png"
                alt="User 2"
                fill
                className="user-image"
              />

              <div className="user-info">
                <strong>総合研究大学院大学</strong>
                <span>久堀 徹先生</span>
              </div>
            </div>

            {/* User 3 */}
            <div className="user-card">
              <Image
                src="/images/user3.png"
                alt="User 3"
                fill
                className="user-image"
              />

              <div className="user-info">
                <strong>日本大学文理学部社会学科</strong>
                <span>石岡 丈昇 教授</span>
              </div>
            </div>

          </div>

          <button className="play-button" type="button">
            ▶
          </button>

        </div>

      </div>
    </section>
  );
}