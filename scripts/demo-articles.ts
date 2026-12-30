import type { PostBlock, PostInput } from "../types";

const text = (...paragraphs: string[]): PostBlock => ({ type: "text", text: paragraphs.join("\n\n") });
const heading = (value: string): PostBlock => ({ type: "heading", text: value });
const image = (src: string, alt: string, width: number, height: number): PostBlock => ({
  type: "image",
  src: `/images/${src}`,
  alt,
  width,
  height,
});

/** Placeholder articles in all three languages, until the real ones are written in the admin. */
export const demoArticles: Array<PostInput & { slug: string }> = [
  {
    slug: "three-motion-details-premium-tech-brand",
    coverImage: "/images/services/cases/brand-strategy-1.jpg",
    status: "published",
    publishedAt: "2026-12-29T00:00:00.000Z",
    versions: {
      en: {
        title: "Why some tech companies look premium: 3 motion details",
        excerpt: "It is rarely the big effects. It is how things start, how they stop and what stays still.",
        blocks: [
          text(
            "Two product films can show the same interface, in the same colours, with the same music. One feels expensive and the other feels like a template.",
            "The difference is usually in details that viewers never name but always notice.",
          ),
          heading("1. Things slow down before they stop"),
          text(
            "Real objects have weight. A panel that brakes gently into place feels solid, while one that stops dead feels cheap. We spend more time on the last few frames of a movement than on the rest of it.",
          ),
          heading("2. One thing moves at a time"),
          text(
            "When everything moves, nothing is important. We choose the one element the viewer has to follow and keep the rest calm. The message gets clearer, and the picture gets quieter.",
          ),
          image("services/cases/visual-motion-2.png", "Interface screens floating around a hand holding a phone", 2550, 910),
          heading("3. Light follows the story"),
          text(
            "A soft highlight that moves across a card tells people where to look without an arrow. Used once, it guides. Used everywhere, it is only decoration.",
            "None of these details needs a bigger budget. They need a decision about what matters in every shot.",
          ),
        ],
      },
      "zh-hant": {
        title: "科技公司的高級感，藏在這3個動效細節裡",
        excerpt: "高級感很少來自大特效，而在於畫面如何開始、如何停下，以及甚麼保持不動。",
        blocks: [
          text(
            "兩支產品影片，介面一樣，配色一樣，連音樂也一樣。一支看起來很有質感，另一支卻像套了範本。",
            "差別往往藏在細節裡。觀眾說不出來，卻一定感覺得到。",
          ),
          heading("一、停下之前，先慢下來"),
          text(
            "真實的物件有重量。介面緩緩減速、穩穩落位，看起來才紮實；突然煞停，就顯得廉價。一個動作的最後幾格，往往比前面整段更花時間。",
          ),
          heading("二、一次只動一件事"),
          text(
            "全部都在動，就沒有重點。先選定觀眾必須跟著看的那一個元素，其餘保持安靜。畫面越靜，訊息越清楚。",
          ),
          image("services/cases/visual-motion-2.png", "手持手機，四周浮現多個介面畫面", 2550, 910),
          heading("三、讓光跟著故事走"),
          text(
            "一道柔和的光掠過卡片，不用箭頭，觀眾也知道該看哪裡。用一次，是引導；到處都用，就只剩裝飾。",
            "這些細節都不需要更高的預算，只需要在每個鏡頭想清楚：甚麼最重要。",
          ),
        ],
      },
      "zh-hans": {
        title: "科技公司的高级感，藏在这3个动效细节里",
        excerpt: "高级感很少来自大特效，而在于画面如何开始、如何停下，以及什么保持不动。",
        blocks: [
          text(
            "两支产品视频，界面一样，配色一样，连音乐也一样。一支看起来很有质感，另一支却像套了模板。",
            "差别往往藏在细节里。观众说不出来，却一定感觉得到。",
          ),
          heading("一、停下之前，先慢下来"),
          text(
            "真实的物体有重量。界面缓缓减速、稳稳落位，看起来才扎实；突然刹停，就显得廉价。一个动作的最后几帧，往往比前面整段更花时间。",
          ),
          heading("二、一次只动一件事"),
          text(
            "全部都在动，就没有重点。先选定观众必须跟着看的那一个元素，其余保持安静。画面越静，信息越清楚。",
          ),
          image("services/cases/visual-motion-2.png", "手持手机，四周浮现多个界面画面", 2550, 910),
          heading("三、让光跟着故事走"),
          text(
            "一道柔和的光掠过卡片，不用箭头，观众也知道该看哪里。用一次，是引导；到处都用，就只剩装饰。",
            "这些细节都不需要更高的预算，只需要在每个镜头想清楚：什么最重要。",
          ),
        ],
      },
    },
  },
  {
    slug: "explain-ai-development-in-one-animation",
    coverImage: "/images/services/cases/brand-strategy-2.png",
    status: "published",
    publishedAt: "2026-12-22T00:00:00.000Z",
    versions: {
      en: {
        title: "How one animation explains everything an AI developer tool can do",
        excerpt: "A long feature list loses people. One task, followed from start to finish, keeps them watching.",
        blocks: [
          text(
            "An AI development platform can write code, test it, connect data and ship the result. Put all of that in one film and most viewers remember nothing.",
            "So we start with a question: what is the one task its users do every day?",
          ),
          heading("Follow one task"),
          text(
            "Take a single request and let the viewer watch it travel through the product. Each ability appears at the moment it is needed, so it explains itself.",
          ),
          image("projects/product-demo.png", "Visitors watching an AI product demo on a screen", 1672, 941),
          heading("Show the result before the method"),
          text(
            "Viewers decide quickly whether a film is for them. Show the finished result first, then go back and explain how the product got there.",
          ),
          heading("Simplify the interface"),
          text(
            "A real screen holds dozens of buttons. In the animation we keep the two or three that carry the story and let the rest fade. It is still the real product, only easier to read.",
          ),
        ],
      },
      "zh-hant": {
        title: "AI開發的多重能力，如何被一支動畫講清",
        excerpt: "功能清單越長，觀眾走得越快。跟著一個任務從頭看到尾，反而看得下去。",
        blocks: [
          text(
            "一個 AI 開發平台，可以寫程式、做測試、接數據，再把成果上線。全部塞進一支影片，觀眾多半甚麼都記不住。",
            "所以我們先問一個問題：用戶每天都要做的，是哪一件事？",
          ),
          heading("跟著一個任務走"),
          text(
            "從一個需求開始，讓觀眾看著它在產品裡一步步完成。每項能力都在需要的時候出現，不用多作解釋。",
          ),
          image("projects/product-demo.png", "參觀者正在螢幕前觀看 AI 產品演示", 1672, 941),
          heading("先看結果，再講方法"),
          text("觀眾很快就會決定要不要看下去。先讓他們看到成果，再回頭說明產品如何做到。"),
          heading("把介面化繁為簡"),
          text(
            "真實的介面有幾十個按鈕。動畫裡只留下推動故事的兩三個，其餘淡出。產品仍然是真實的產品，只是更容易看懂。",
          ),
        ],
      },
      "zh-hans": {
        title: "AI开发的多重能力，如何被一支动画讲清",
        excerpt: "功能清单越长，观众走得越快。跟着一个任务从头看到尾，反而看得下去。",
        blocks: [
          text(
            "一个 AI 开发平台，可以写代码、做测试、接数据，再把成果上线。全部塞进一支视频，观众多半什么都记不住。",
            "所以我们先问一个问题：用户每天都要做的，是哪一件事？",
          ),
          heading("跟着一个任务走"),
          text(
            "从一个需求开始，让观众看着它在产品里一步步完成。每项能力都在需要的时候出现，不用多作解释。",
          ),
          image("projects/product-demo.png", "参观者正在屏幕前观看 AI 产品演示", 1672, 941),
          heading("先看结果，再讲方法"),
          text("观众很快就会决定要不要看下去。先让他们看到成果，再回头说明产品如何做到。"),
          heading("把界面化繁为简"),
          text(
            "真实的界面有几十个按钮。动画里只留下推动故事的两三个，其余淡出。产品仍然是真实的产品，只是更容易看懂。",
          ),
        ],
      },
    },
  },
  {
    slug: "concert-animation-vcr",
    coverImage: "/images/services/event-marketing/type-industry-summits.jpg",
    status: "published",
    publishedAt: "2026-12-15T00:00:00.000Z",
    versions: {
      en: {
        title: "You came alone and sang to countless echoes: animation for a Fish Leong concert",
        excerpt: "A concert film plays between two songs. It has to hold the feeling, not fill the gap.",
        blocks: [
          text(
            "While the singer changes, the stage goes dark and the big screen takes over. For a few minutes, the animation has the whole arena to itself.",
          ),
          heading("Start from the song before"),
          text(
            "The audience is still inside the last song. The first shot should continue its mood, in its colour and at its speed, before the story moves anywhere new.",
          ),
          image("services/pr-reputation/channel-media-press.jpg", "A camera operator filming in a dark hall", 1232, 821),
          heading("Draw for the last row"),
          text(
            "A screen that size is seen from very close and from very far away. Large shapes, few words and one clear figure can be read from every seat.",
          ),
          heading("Hand the stage back"),
          text(
            "The last frame belongs to the singer. When the picture fades exactly as the first note begins, nobody notices where the film ended. That is the point.",
          ),
        ],
      },
      "zh-hant": {
        title: "你來時一人，卻唱響回聲無數丨梁靜茹演唱會動畫VCR",
        excerpt: "演唱會的 VCR 在兩首歌之間播放。它要接住情緒，而不是填補空檔。",
        blocks: [
          text("歌手換裝時，舞台暗下來，大螢幕亮起。接下來的幾分鐘，全場只看著這段動畫。"),
          heading("從上一首歌開始"),
          text("觀眾的心還留在上一首歌裡。第一個鏡頭要先延續它的情緒、色調和節奏，再把故事帶往別處。"),
          image("services/pr-reputation/channel-media-press.jpg", "攝影師在昏暗的場館中拍攝", 1232, 821),
          heading("畫給最後一排看"),
          text("同一塊螢幕，有人在台前看，也有人在山頂看。大的形狀、少的文字、一個清楚的主角，坐在哪裡都看得懂。"),
          heading("把舞台交還給歌手"),
          text("最後一格畫面屬於歌手。畫面淡出，第一個音符剛好響起，沒有人察覺影片在哪裡結束。這正是我們想要的。"),
        ],
      },
      "zh-hans": {
        title: "你来时一人，却唱响回声无数丨梁静茹演唱会动画VCR",
        excerpt: "演唱会的 VCR 在两首歌之间播放。它要接住情绪，而不是填补空档。",
        blocks: [
          text("歌手换装时，舞台暗下来，大屏幕亮起。接下来的几分钟，全场只看着这段动画。"),
          heading("从上一首歌开始"),
          text("观众的心还留在上一首歌里。第一个镜头要先延续它的情绪、色调和节奏，再把故事带往别处。"),
          image("services/pr-reputation/channel-media-press.jpg", "摄影师在昏暗的场馆中拍摄", 1232, 821),
          heading("画给最后一排看"),
          text("同一块屏幕，有人在台前看，也有人在看台最高处看。大的形状、少的文字、一个清楚的主角，坐在哪里都看得懂。"),
          heading("把舞台交还给歌手"),
          text("最后一帧画面属于歌手。画面淡出，第一个音符刚好响起，没有人察觉视频在哪里结束。这正是我们想要的。"),
        ],
      },
    },
  },
];
