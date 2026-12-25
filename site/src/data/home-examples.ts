import type { Lang } from "../i18n";
import type { Step } from "../terminal";

export interface Example {
  /** the skill's ID. */
  skill: string;
  request: string;
  /** how each side ends, in a few words. a phone shows it in half its width. */
  outcomes: { without: string; with: string };
  without: Step[];
  with: Step[];
}

/** the home page's example conversations, in the order of their buttons. */
export const homeExamples: Record<Lang, Example[]> = {
  en: [
    {
      skill: "technical-grilling",
      request:
        "Some customers are charged twice. Let the button be pressed only once.",
      outcomes: {
        without: "Another cause came up only later",
        with: "Stops all three double charges",
      },
      without: [
        { read: "src/checkout/PayButton.tsx" },
        { write: "src/checkout/PayButton.tsx" },
        { say: "Done. The button can now be pressed only once." },
        { reply: "Some are still charged twice." },
        { run: "grep charge logs/payments.log" },
        {
          answer: "There was another cause.",
          text: "The app sends some payments again. Should I fix that?",
        },
      ],
      with: [
        { skill: "technical-grilling" },
        { run: "grep charge logs/payments.log" },
        {
          question:
            "In two of the three double charges, the app had sent the payment again by itself. What should I fix?",
          choices: [
            "Server and button: stops all three (recommended)",
            "Only the button: stops one of the three",
          ],
          chosen: "Server and button: stops all three (recommended)",
        },
        { write: "src/api/charge.ts" },
        { write: "src/checkout/PayButton.tsx" },
        {
          answer: "Done.",
          text: "A new test shows that pressing twice or sending again charges only once.",
        },
      ],
    },
    {
      skill: "goal-driven-development",
      request:
        "Large exports stop halfway. Fix it.",
      outcomes: {
        without: "More time, and it stopped again",
        with: "Exports 100,000 orders, ready to merge",
      },
      without: [
        { read: "src/api/export.ts" },
        { write: "src/api/export.ts" },
        { say: "Done. I raised the time limit for exports." },
        { reply: "It stopped again for a customer with many orders." },
        { read: "src/api/export.ts" },
        {
          answer: "More time was not enough.",
          text: "Should I write the file piece by piece?",
        },
      ],
      with: [
        { skill: "goal-driven-development" },
        { read: "src/api/export.ts" },
        {
          question:
            "I'll write the file piece by piece. It counts as fixed when an export of 100,000 orders finishes. Approve this plan?",
          choices: [
            "Approve: I start the fix (recommended)",
            "Change it: nothing is edited yet",
          ],
          chosen: "Approve: I start the fix (recommended)",
        },
        { write: "src/api/export.ts" },
        { write: "tests/export.test.ts" },
        {
          answer: "The pull request is ready.",
          text: "The test with 100,000 orders and the review passed. Merging is up to you.",
        },
      ],
    },
    {
      skill: "interface-design",
      request:
        "Design an order history screen with delivery dates.",
      outcomes: {
        without: "Fixed only after a complaint",
        with: "Customers tried the layout first",
      },
      without: [
        { read: "src/api/orders.ts" },
        { write: "src/orders/History.tsx" },
        { say: "Done. Each order is a card with its delivery date, newest first." },
        { reply: "The delivery date is hard to find. Fix it." },
        { write: "src/orders/History.tsx" },
        {
          answer: "Fixed.",
          text: "The delivery date is now near the top of each card.",
        },
      ],
      with: [
        { skill: "interface-design" },
        { write: "/tmp/order-history.html" },
        {
          question:
            "I made three grayscale sketches. Please have five customers find a delivery date in each. Which was easiest?",
          choices: [
            "The list, with the delivery date first",
            "The cards, with large product photos",
            "The table, showing more orders at once",
          ],
          chosen: "The list, with the delivery date first",
        },
        { write: "src/orders/History.tsx" },
        {
          answer: "Done.",
          text: "I built the list and added the photos from the cards.",
        },
      ],
    },
  ],
  ja: [
    {
      skill: "technical-grilling",
      request:
        "一部のお客さまに二重請求が起きているので、ボタンを1回しか押せないようにして",
      outcomes: {
        without: "指摘されて、ほかの原因に気づいた",
        with: "二重請求を3件とも防げる",
      },
      without: [
        { read: "src/checkout/PayButton.tsx" },
        { write: "src/checkout/PayButton.tsx" },
        { say: "できました。ボタンは1回しか押せないようにしました。" },
        { reply: "まだ二重請求が起きています" },
        { run: "grep charge logs/payments.log" },
        {
          answer: "原因はほかにもありました。",
          text: "アプリが一部の支払いを送り直していました。そちらも直しましょうか？",
        },
      ],
      with: [
        { skill: "technical-grilling" },
        { run: "grep charge logs/payments.log" },
        {
          question:
            "二重請求3件のうち2件は、アプリが自動で送り直していました。どこまで直しますか？",
          choices: [
            "サーバーとボタン：3件とも防げる（おすすめ）",
            "ボタンだけ：防げるのは1件",
          ],
          chosen: "サーバーとボタン：3件とも防げる（おすすめ）",
        },
        { write: "src/api/charge.ts" },
        { write: "src/checkout/PayButton.tsx" },
        {
          answer: "できました。",
          text: "2度押しでも送り直しでも、請求が1回だけになることをテストで確かめました。",
        },
      ],
    },
    {
      skill: "goal-driven-development",
      request:
        "件数が多いと書き出しが途中で止まるので、直して",
      outcomes: {
        without: "時間を延ばしただけで、また止まった",
        with: "10万件でも止まらず、あとはマージだけ",
      },
      without: [
        { read: "src/api/export.ts" },
        { write: "src/api/export.ts" },
        { say: "できました。書き出しの制限時間を延ばしました。" },
        { reply: "件数の多いお客さまで、また止まりました" },
        { read: "src/api/export.ts" },
        {
          answer: "時間を延ばすだけでは足りませんでした。",
          text: "少しずつ書き出す形に直しましょうか？",
        },
      ],
      with: [
        { skill: "goal-driven-development" },
        { read: "src/api/export.ts" },
        {
          question:
            "少しずつ書き出す形に直し、10万件を最後まで書き出せたら完了とします。この計画でよいですか？",
          choices: [
            "承認する：直し始める（おすすめ）",
            "計画を変える：まだ何も変更しない",
          ],
          chosen: "承認する：直し始める（おすすめ）",
        },
        { write: "src/api/export.ts" },
        { write: "tests/export.test.ts" },
        {
          answer: "プルリクエストの準備ができました。",
          text: "10万件の書き出しをテストで確かめ、レビューも通りました。マージはお任せします。",
        },
      ],
    },
    {
      skill: "interface-design",
      request:
        "届く日が分かる、注文履歴の画面をデザインして",
      outcomes: {
        without: "見つけにくいと言われて直した",
        with: "お客さまに試してもらって決めた",
      },
      without: [
        { read: "src/api/orders.ts" },
        { write: "src/orders/History.tsx" },
        { say: "できました。注文は新しい順のカードで、届く日も出します。" },
        { reply: "届く日が見つけにくいので、直して" },
        { write: "src/orders/History.tsx" },
        {
          answer: "直しました。",
          text: "届く日を、カードの上のほうに移しました。",
        },
      ],
      with: [
        { skill: "interface-design" },
        { write: "/tmp/order-history.html" },
        {
          question:
            "白黒の下書きを3案作りました。お客さま5人に、それぞれの案で届く日を探してもらってください。いちばん迷わなかったのはどれですか？",
          choices: [
            "一覧：届く日がいちばん上に出る",
            "カード：商品の写真が大きい",
            "表：一度にたくさんの注文が見える",
          ],
          chosen: "一覧：届く日がいちばん上に出る",
        },
        { write: "src/orders/History.tsx" },
        {
          answer: "できました。",
          text: "一覧の案に、カードの案の商品写真を足して作りました。",
        },
      ],
    },
  ],
};
