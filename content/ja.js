// Nội dung tiếng Nhật (nguồn: 03-website/noi-dung-ja-v2.md). Sửa chữ ở đây, giao diện không chứa chữ cứng.
const ja = {
  lang: "ja",
  meta: {
    title: "フイン・ゴック・タイン・ロン | バックエンドエンジニア（ブリッジSE志望）",
    description:
      "2年近くの開発経験があります。日本語の設計書を読み解き、日本のお客様と開発チームをつなぐエンジニアを目指しています。",
  },
  switchTo: { label: "English", href: "/en/", hreflang: "en" },
  hero: {
    role: "バックエンドエンジニア（ブリッジSE志望）",
    name: ["フイン・ゴック", "タイン・ロン"],
    lead: "2年近くの開発経験があります。日本語の設計書を読み解き、日本のお客様と開発チームをつなぐエンジニアを目指しています。",
    now: "来日に向けて準備中。生成AIと日本語会話を学習しています。",
    github: "GitHubを見る",
    photoAlt: "フイン・ゴック・タイン・ロンのプロフィール写真",
  },
  skills: {
    title: "技術・経験・語学",
    techTitle: "技術",
    tech: [
      ["プログラミング言語", "C#, Java, JavaScript, Dart, C/C++ (基礎)"],
      ["フレームワーク", "ASP.NET Web API, Intra-mart, Flutter, Next.js（学習中）"],
      ["データベース", "MS SQL Server, XML, MySQL, PostgreSQL"],
      ["開発環境・ツール", "Docker, Digital Ocean, Firebase, Git, RESTful API, JWT, Postman"],
    ],
    expTitle: "経験",
    exp: [
      "ジュニアデベロッパーとして約2年の開発経験。画面のフォーマット（フロントエンド）からバックエンドまで一連のフロー開発を担当し、バックエンドに限らない経験があります。日本の地方銀行向けシステムをオフショアで開発。",
      "日本語の設計書（API、テーブル、画面）を読み込み、曖昧な要件は確認して明確化。テストケースの作成と単体テストを詳細に実施。",
      "卒業プロジェクトでチームリーダー、BA、バックエンド、モバイルアプリ開発を担当。",
      "東京での研修を通じて、報連相（報告・連絡・相談）をはじめ日本の職場文化を理解。",
    ],
    strengthTitle: "強み",
    strengths: [
      "厳しいスケジュールやプレッシャーのなかでも、周囲と協調しながら責任を持って業務を完遂する力があります。",
      "未知の問題に直面した際にも、論理的なアプローチで原因を究明し、迅速に解決に導く分析力を備えています。",
      "ClaudeやGeminiといった最新の生成AIツールを、開発やリサーチ業務に効果的に取り入れることが可能です。",
    ],
    langTitle: "語学力",
    langs: [
      ["日本語", "JLPT N4 取得。N2 は2026年12月に受験済みで、結果待ち。"],
      ["英語", "IELTS 6.5相当（技術ドキュメント読解、ビジネスチャット対応可能）"],
    ],
  },
  edu: {
    title: "学歴",
    items: [
      { when: "2020年10月〜2024年12月", title: "FPT University", org: "ソフトウェアエンジニアリング学科" },
    ],
  },
  work: {
    title: "職歴",
    items: [
      {
        when: "2026年11月〜現在",
        title: "フリーランス",
        org: "Gia Phát 向けシステム開発",
        bullets: ["印刷会社向けの受注・債権債務管理システムを、設計から開発・デプロイまで1人で担当。"],
      },
      {
        when: "2025年4月〜2026年11月",
        title: "ISB Vietnam",
        org: "ソフトウェアエンジニア（バックエンド）",
        bullets: [
          "NTT Data のオフショア案件として、日本の地方銀行向けシステムを開発。Intra-mart、Java、PostgreSQLなどを使用。",
          "クリーンルームから日本へリモート接続して業務。",
        ],
      },
    ],
  },
  projects: {
    title: "プロジェクト",
    teamLabel: "チーム",
    roleLabel: "役割",
    techLabel: "技術",
    items: [
      {
        num: "01",
        title: "日本の地方銀行向けシステム",
        sub: "ISB Vietnam／NTT Data オフショア開発",
        meta: "2025年4月〜2026年11月",
        team: "6名",
        role: "システムエンジニア（開発メンバー）",
        bullets: [
          "Intra-mart、Java、jQueryで社内申請・承認フローを自動化するワークフロー機能を開発。",
          "PostgreSQLの設計とSQL実装、JUnitによる単体テスト自動化、結合テストでの不具合対応。",
          "本店・支店の権限に応じたデータ参照と、登録・更新・削除・承認、帳票出力（PDF、HTML、AWS S3 連携）。",
          "100万件を表示する画面を、高度なSQLでパフォーマンスを改善し、セキュリティも維持したまま1〜3分から0.3〜1秒に短縮。",
        ],
        tech: "Java, Intra-mart, jQuery, PostgreSQL, JUnit, SVN, Redmine",
      },
      {
        num: "02",
        title: "Gia Phát（印刷会社）受注・債権債務管理システム",
        sub: "フリーランス案件",
        meta: "2026年11月〜現在",
        team: "1名",
        role: "フルスタック（BA、開発、テスト）",
        bullets: [
          "デザイン部門から印刷部門への受注フローと、各部門のステータス自動更新。経理・社長向けの管理画面。",
          "会社のコストを数千万ドン削減し、手作業からデジタル化へ移行。",
          "管理システムは本番稼働中。会社紹介サイトは制作中。",
        ],
        tech: "Next.js, React（開発にClaude Codeを活用）",
      },
      {
        num: "03",
        title: "Vest Tour（オーダーメイドスーツのサービス）",
        sub: "FPT University 卒業プロジェクト",
        team: "4名（フロントエンド: 2名、バックエンド: 1名、リーダー兼務: 1名）",
        role: "チームリーダー / バックエンド＆モバイルエンジニア",
        bullets: [
          "3層アーキテクチャのRESTful API、JWT認証、ロールベース認可、PayPal決済、SMTPによるOTP/メール通知、採寸データ管理。",
          "Dockerで Digital Ocean にデプロイ。Firebaseで画像保存とプッシュ通知。",
          "審査員から「良いプロジェクト」と評価。Webとモバイルの両方を提供した点も評価された（大学課題のため実店舗での試験運用や受賞はなし）。",
        ],
        tech: "ASP.NET Web API, Flutter (Dart), MS SQL Server, Docker, Digital Ocean, Firebase",
      },
    ],
  },
  stats: {
    title: "実績",
    items: [
      {
        big: ["1〜3分", "→", "0.3〜1秒"],
        text: "100万件のデータを表示する画面の読み込み時間（高度なSQLでパフォーマンスを改善し、セキュリティも維持）。",
        bars: { before: "改善前　1〜3分", after: "改善後　0.3〜1秒", note: "※長さは時間の比率の目安" },
      },
      { big: ["数百万人"], text: "日本の地方銀行向けシステムの利用者規模。", dots: true },
      { big: ["数千万ドン"], text: "Gia Phát（印刷会社）のコストを削減し、手作業からデジタル化へ。" },
    ],
  },
  footer: { copy: "© 2026 フイン・ゴック・タイン・ロン" },
};

export default ja;
