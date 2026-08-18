"use client";

import Image from "next/image";
import "./ServiceSection.css";

export default function ServiceSection() {
  return (
    <section className="service-section">

      <div className="service-container">

        {/* ==================================================
            TOP TABS
        ================================================== */}

        <div className="service-tabs">

          <button className="service-tab active">
            英文校正サービス
          </button>

          <button className="service-tab">
            研究プロモーションサービス
          </button>

        </div>


        {/* ==================================================
            FEATURED SERVICE
        ================================================== */}

        <div className="featured-service">

          <div className="featured-image">
            <Image
              src="/images/people1.png"
              alt="English proofreading service"
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
          </div>


          <div className="featured-content">

            <h2>
              論文アクセプトを支援
              <br />
              分野の専門家による
              <br />
              英文校正
            </h2>

            <p>
              最大3名の専門校正者が言語、論旨、内容を精査し
            </p>

            <p>
              論文の質を向上させます。
            </p>

            <p>
              AI使用論文にも対応。研究の背景や意図を汲み取り、
            </p>

            <p>
              丁寧な校正を行います。
            </p>

          </div>

        </div>


        {/* ==================================================
            THREE SERVICE CARDS
        ================================================== */}

        <div className="service-cards">


          {/* ==================================================
              NORMAL
          ================================================== */}

          <article className="service-card">

            <div className="card-top">

              <Image
                src="/images/silver-icon.png"
                alt=""
                width={44}
                height={44}
                className="level-icon"
              />

              <span className="editor-badge">
                <Image
                  src="/images/2Editor-icon.png"
                  alt=""
                  width={16}
                  height={16}
                />
                2名体制
              </span>

            </div>


            <h3>
              ノーマル英文校正
            </h3>


            <h4>
              校正内容
            </h4>


            <p className="card-description">
              原稿の文章が「英語として正しいか」を重点的に
              チェックし添削する英文校正サービスです。
              徹底的な文法チェックに加え、専門用語や
              スペルも精査し、正確で読みやすい論文英語に
              仕上げます。
            </p>


            <div className="editor-box">

              <Image
                src="/images/VIP-Editor.svg"
                alt=""
                width={55}
                height={40}
              />

              <span>
                最高評価の校正者による
                <br />
                VIP校正者パックも
              </span>

            </div>


            <div className="price-box">
              <span>1単語</span>
              <strong>5.5</strong>
              <span>円〜</span>
            </div>


            <h4>
              英語校正につく無料特典
            </h4>


            <ul className="benefits">

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                10%単語割減
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                原稿評価カルテ（詳細版1ページ）
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                投稿規程チェック
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                英文校正証明書
              </li>

            </ul>


            {/* AFTER SERVICE */}

            <h4 className="aftercare-title">
              ご修正後のアフターサービス
            </h4>


            <div className="aftercare">

              <div className="aftercare-header">
                <span>サービス</span>
                <b>有効期間</b>
              </div>

              <div>
                <span>
                  ライティングアドバイス
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  査読対応オプション
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  あんしん保証（無制限再校正）
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  担当校正者Q&A
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

            </div>


            <a href="#" className="details-link">
              ノーマル英文校正の詳細へ →
            </a>

          </article>



          {/* ==================================================
              ADVANCED
          ================================================== */}

          <article className="service-card">

            <div className="card-top">

              <Image
                src="/images/gold-icon.png"
                alt=""
                width={44}
                height={44}
                className="level-icon"
              />

              <span className="recommend-badge">
                おすすめ
              </span>

              <span className="editor-badge">
                <Image
                  src="/images/2Editor-icon.png"
                  alt=""
                  width={16}
                  height={16}
                />
                2名体制
              </span>

            </div>


            <h3>
              アドバンス英文校正
            </h3>


            <h4>
              校正内容
            </h4>


            <p className="card-description">
              英語の文法チェックに加え、論旨の展開や内容の
              妥当性にまで踏み込んで文章を分析し、より
              説得力のある英文を提案する校正サービスです。
              <strong>論文としての構成もチェックして、
              英語原稿全体の質を高めます。</strong>
            </p>


            <div className="editor-box">

              <Image
                src="/images/VIP-Editor.svg"
                alt=""
                width={55}
                height={40}
              />

              <span>
                最高評価の校正者による
                <br />
                VIP校正者パックも
              </span>

            </div>


            <div className="price-box">
              <span>1単語</span>
              <strong>10</strong>
              <span>円〜</span>
            </div>


            <h4>
              英語校正につく無料特典
            </h4>


            <ul className="benefits">

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                20%単語割減
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                原稿評価カルテ（詳細版4ページ）
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                投稿規程チェック
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                英文校正証明書
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                英文カバーレター
              </li>

            </ul>


            {/* AFTER SERVICE */}

            <h4 className="aftercare-title">
              ご修正後のアフターサービス
            </h4>


            <div className="aftercare">

              <div className="aftercare-header">
                <span>サービス</span>
                <b>有効期間</b>
              </div>

              <div>
                <span>
                  <span className="yellow-badge">
                    再校正対象のご修正量に上限なし！
                  </span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  査読対応オプション
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  あんしん保証（無制限再校正）
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  担当校正者Q&A
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

            </div>


            <a href="#" className="details-link">
              アドバンス英文校正の詳細へ →
            </a>

          </article>



          {/* ==================================================
              TOP IMPACT
          ================================================== */}

          <article className="service-card">

            <div className="card-top">

              <Image
                src="/images/diamond-icon.png"
                alt=""
                width={44}
                height={44}
                className="level-icon"
              />

              <span className="special-badge">
                投稿誌選付け
              </span>

              <span className="editor-badge">
                <Image
                  src="/images/3Editor-icon.png"
                  alt=""
                  width={16}
                  height={16}
                />
                3名体制
              </span>

            </div>


            <h3>
              トップインパクト英文校正
            </h3>


            <h4>
              校正内容
            </h4>


            <p className="card-description">
              英語論文の言語や構造のチェックに加え、
              学術的な内容も精査し、インパクトファクター
              の高いトップジャーナルへの研究論文掲載を
              サポート。ジャーナル投稿前の論文改善に
              つながる事前査読が無料で含まれます。
            </p>


            <div className="special-editor-box">

              <span>
                トップジャーナルの編集・
                <br />
                査読経験者による科学論文
                <br />
                校正サービス
              </span>

              <Image
                src="/images/VVIP-icon.png"
                alt=""
                width={34}
                height={34}
              />

            </div>


            <div className="price-box">
              <span>1単語</span>
              <strong>27</strong>
              <span>円〜</span>
            </div>


            <h4>
              英語校正につく無料特典
            </h4>


            <ul className="benefits">

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                20%単語割減
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                トップインパクトレポート
                （事前査読レポート）
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                原稿評価カルテ
                （論文診断レポートで評価）
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                投稿規程チェック
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                英文校正証明書
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                英文カバーレター
              </li>

              <li>
                <Image
                  src="/images/check.png"
                  alt=""
                  width={14}
                  height={14}
                />
                盗用・剽窃チェック
              </li>

            </ul>


            {/* AFTER SERVICE */}

            <h4 className="aftercare-title">
              ご修正後のアフターサービス
            </h4>


            <div className="aftercare">

              <div className="aftercare-header">
                <span>サービス</span>
                <b>有効期間</b>
              </div>

              <div>
                <span>
                  ライティングアドバイス
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  <span className="yellow-badge">
                    再校正対象のご修正量に上限なし！
                  </span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  査読対応オプション
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  あんしん保証（無制限再校正）
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

              <div>
                <span>
                  担当校正者Q&A
                  <span className="free-badge">無料</span>
                </span>
                <b>1年間</b>
              </div>

            </div>


            <a href="#" className="details-link">
              トップインパクト英文校正の詳細へ →
            </a>

          </article>

        </div>

      </div>

    </section>
  );
}