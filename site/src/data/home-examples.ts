import type { Lang } from "../i18n";
import type { Step } from "../terminal";

export interface Example {
  /** The skill's ID. */
  skill: string;
  request: string;
  without: Step[];
  with: Step[];
}

const checkWireframe =
  "node interface-design/scripts/check-wireframe.mjs /tmp/order-history.html";

/** The home page's example conversations, in the order of their buttons. */
export const homeExamples: Record<Lang, Example[]> = {
  en: [
    {
      skill: "technical-grilling",
      request:
        "Some customers are charged twice. Let the button be pressed only once.",
      without: [
        { read: "src/checkout/PayButton.tsx" },
        { write: "src/checkout/PayButton.tsx" },
        { run: "npm test" },
        { answer: "Done.", text: "The button can now be pressed only once." },
      ],
      with: [
        { skill: "technical-grilling" },
        { run: "grep charge logs/payments.log" },
        { read: "src/api/charge.ts" },
        { read: "src/checkout/PayButton.tsx" },
        {
          agent: "Reviewer",
          task: "Request: let the button be pressed only once. Finding: of 3 double charges, 1 was a second press and 2 were resent by the app. What is wrong or missing?",
          steps: [{ run: "grep charge logs/payments.log" }],
          result: "Nothing. The log shows the same.",
        },
        {
          question:
            "Only one of the three double charges was a second press. The app sent the other two again on its own. What should I fix?",
          choices: [
            "The server and the button: stops all three (recommended)",
            "Only the button: stops one of the three",
          ],
          chosen: "The server and the button: stops all three (recommended)",
        },
        {
          question: "I'll make the server ignore a repeat, then change the button. Start?",
          choices: ["Start (recommended)", "Change something"],
          chosen: "Start (recommended)",
        },
        { write: "src/api/charge.ts" },
        { write: "src/checkout/PayButton.tsx" },
        { write: "tests/charge.test.ts" },
        { run: "npm test" },
        {
          answer: "Done.",
          text: "Pressing twice or resending now charges only once. New tests cover both.",
        },
      ],
    },
    {
      skill: "goal-driven-development",
      request: "Large exports stop halfway. Fix it.",
      without: [
        { read: "src/api/export.ts" },
        { write: "src/api/export.ts" },
        { run: "npm test" },
        {
          answer: "Done.",
          text: "I raised the time limit for exports, and all tests pass.",
        },
      ],
      with: [
        { skill: "goal-driven-development" },
        { read: "src/api/export.ts" },
        {
          question: "My plan, checked by a separate reviewer: write the file piece by piece. It counts as fixed when an export of 100,000 orders finishes. Go ahead, and open a pull request?",
          choices: ["Go ahead (recommended)", "Change the plan"],
          chosen: "Go ahead (recommended)",
        },
        { write: "src/api/export.ts" },
        { write: "tests/export.test.ts" },
        { run: "npm test" },
        { run: "git commit" },
        {
          agent: "Reviewer",
          task: "Request: fix large exports that stop halfway. Fixed when 100,000 orders finish. Look for problems.",
          steps: [{ run: "git diff main" }],
          result: "No problems found.",
        },
        { run: "git push" },
        { run: "gh pr create --draft" },
        { run: 'gh pr comment --body "@claude review"' },
        { say: "I've asked for a review of the pull request. I'll wait for it." },
        { run: "gh pr checks" },
        { run: "gh pr view --comments" },
        { run: "gh pr ready" },
        {
          answer: "The pull request is ready.",
          text: "A new test exports 100,000 orders to the end. The checks and the review passed too. Merging is up to you.",
        },
      ],
    },
    {
      skill: "interface-design",
      request: "Can you design the order history screen?",
      without: [
        { read: "src/api/orders.ts" },
        { write: "src/orders/History.tsx" },
        { write: "src/orders/history.css" },
        {
          answer: "Here it is.",
          text: "A blue header, and the orders as cards with shadows, newest first.",
        },
      ],
      with: [
        { skill: "interface-design" },
        { read: "src/api/orders.ts" },
        {
          question: "What do people open this screen for most?",
          choices: ["Check a delivery", "Buy something again", "Find a receipt"],
          chosen: "Check a delivery",
        },
        { read: "interface-design/assets/wireframe-kit.html" },
        { write: "/tmp/order-history.html" },
        { run: checkWireframe },
        {
          question:
            "Layout first, colors later. The page I made shows three grayscale sketches, plus the loading, error and no-orders screens. Please ask about five customers to find a delivery date in each. Which sketch was easiest?",
          choices: [
            "The list, with the delivery date first",
            "The cards, with large product photos",
            "The table, showing more orders at once",
          ],
          chosen: "The list, with the delivery date first",
        },
        { read: "src/theme/tokens.css" },
        { write: "src/orders/History.tsx" },
        { write: "src/orders/history.css" },
        {
          answer: "Done.",
          text: "I built the list and added the product photos from the cards. The colors are your app's own, in light and dark. The loading, error and no-orders screens are built too.",
        },
      ],
    },
  ],
  ja: [
    {
      skill: "technical-grilling",
      request:
        "一部のお客さまに二重請求が起きているので、ボタンを1回しか押せないようにして",
      without: [
        { read: "src/checkout/PayButton.tsx" },
        { write: "src/checkout/PayButton.tsx" },
        { run: "npm test" },
        {
          answer: "できました。",
          text: "ボタンは1回しか押せないようになりました。",
        },
      ],
      with: [
        { skill: "technical-grilling" },
        { run: "grep charge logs/payments.log" },
        { read: "src/api/charge.ts" },
        { read: "src/checkout/PayButton.tsx" },
        {
          agent: "レビュー担当",
          task: "依頼は、ボタンを1回しか押せないようにすること。調べると、二重請求3件のうち、1件は2度押し、2件はアプリの送り直しでした。誤りや抜けを探して。",
          steps: [{ run: "grep charge logs/payments.log" }],
          result: "誤りや抜けはありません。ログの内容と合っています。",
        },
        {
          question:
            "二重請求3件のうち、2度押しが原因なのは1件だけです。残りの2件は、アプリが自動で送り直したものでした。どこまで直しますか？",
          choices: [
            "サーバーとボタン：3件とも防げる（おすすめ）",
            "ボタンだけ：防げるのは1件",
          ],
          chosen: "サーバーとボタン：3件とも防げる（おすすめ）",
        },
        {
          question: "サーバーが同じ支払いを二重に受け付けないようにしてから、ボタンを直します。始めますか？",
          choices: ["始める（おすすめ）", "内容を変える"],
          chosen: "始める（おすすめ）",
        },
        { write: "src/api/charge.ts" },
        { write: "src/checkout/PayButton.tsx" },
        { write: "tests/charge.test.ts" },
        { run: "npm test" },
        {
          answer: "できました。",
          text: "2度押しでも送り直しでも、請求は1回だけになります。どちらもテストを加えて確かめました。",
        },
      ],
    },
    {
      skill: "goal-driven-development",
      request: "件数が多いと書き出しが途中で止まるので、直して",
      without: [
        { read: "src/api/export.ts" },
        { write: "src/api/export.ts" },
        { run: "npm test" },
        {
          answer: "できました。",
          text: "書き出しの制限時間を延ばしました。テストはすべて通っています。",
        },
      ],
      with: [
        { skill: "goal-driven-development" },
        { read: "src/api/export.ts" },
        {
          question: "計画です（レビュー担当も確認済み）。少しずつ書き出す形に直し、10万件の注文を最後まで書き出せたら完了とします。これで直して、プルリクエストを作ってよいですか？",
          choices: ["それで進める（おすすめ）", "計画を変える"],
          chosen: "それで進める（おすすめ）",
        },
        { write: "src/api/export.ts" },
        { write: "tests/export.test.ts" },
        { run: "npm test" },
        { run: "git commit" },
        {
          agent: "レビュー担当",
          task: "依頼は、途中で止まる書き出しを直すこと。10万件を最後まで書き出せたら完了。問題を探して。",
          steps: [{ run: "git diff main" }],
          result: "問題は見つかりませんでした。",
        },
        { run: "git push" },
        { run: "gh pr create --draft" },
        { run: 'gh pr comment --body "@claude review"' },
        { say: "プルリクエストのレビューを依頼しました。結果を待ちます。" },
        { run: "gh pr checks" },
        { run: "gh pr view --comments" },
        { run: "gh pr ready" },
        {
          answer: "プルリクエストの準備ができました。",
          text: "10万件の注文を最後まで書き出せることを、新しいテストで確かめました。自動チェックとレビューも通っています。マージするかどうかは、お任せします。",
        },
      ],
    },
    {
      skill: "interface-design",
      request: "注文履歴の画面をデザインしてくれる？",
      without: [
        { read: "src/api/orders.ts" },
        { write: "src/orders/History.tsx" },
        { write: "src/orders/history.css" },
        {
          answer: "できました。",
          text: "青い見出しと、影の付いたカードで、注文を新しい順に並べました。",
        },
      ],
      with: [
        { skill: "interface-design" },
        { read: "src/api/orders.ts" },
        {
          question: "お客さまがこの画面を開く目的で、いちばん多いのは何ですか？",
          choices: ["配達の状況を見る", "同じ物をまた買う", "領収書を探す"],
          chosen: "配達の状況を見る",
        },
        { read: "interface-design/assets/wireframe-kit.html" },
        { write: "/tmp/order-history.html" },
        { run: checkWireframe },
        {
          question:
            "色より先に、配置を決めましょう。白黒の下書き3案と、読み込み中、エラー、注文がないときの画面を、1つのページに並べました。お客さま5人ほどに、届く日を探してもらってください。いちばん迷わなかったのはどれですか？",
          choices: [
            "一覧：届く日がいちばん上に出る",
            "カード：商品の写真が大きい",
            "表：一度にたくさんの注文が見える",
          ],
          chosen: "一覧：届く日がいちばん上に出る",
        },
        { read: "src/theme/tokens.css" },
        { write: "src/orders/History.tsx" },
        { write: "src/orders/history.css" },
        {
          answer: "できました。",
          text: "一覧の案で作り、カードの案から商品の写真も取り入れました。色はアプリで決めてあるものを使い、ライトモードとダークモードの両方に対応しました。読み込み中、エラー、注文がないときの画面も実装しました。",
        },
      ],
    },
  ],
};
