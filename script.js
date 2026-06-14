const header = document.querySelector("[data-header]");
const loader = document.querySelector("[data-loader]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navLinks = document.querySelectorAll(".site-nav a");
const parallax = document.querySelector("[data-parallax]");
const cursor = document.querySelector("[data-cursor]");
const productGrid = document.querySelector("[data-product-grid]");
const filterGroup = document.querySelector("[data-filter-group]");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortSelect = document.querySelector("[data-sort]");
const modal = document.querySelector("[data-modal]");
const modalCloseButtons = document.querySelectorAll("[data-modal-close]");
const modalImage = document.querySelector("[data-modal-image]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalPrice = document.querySelector("[data-modal-price]");
const modalDescription = document.querySelector("[data-modal-description]");
const modalMaterial = document.querySelector("[data-modal-material]");
const modalFit = document.querySelector("[data-modal-fit]");
const modalStyling = document.querySelector("[data-modal-styling]");
const signupForm = document.querySelector(".signup-form");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const products = [
  {
    id: "leather-jacket",
    title: "Leather Jacket",
    category: "Outerwear",
    price: 98000,
    badge: "Limited",
    availability: "Members Only",
    image: "images/generated/product-leather-jacket.jpg",
    alt: "暗い石材の背景で黒いラムスキンレザージャケットを正面から見せる商品写真",
    description: "しなやかなブラックレザーに、夜の街灯のような艶を残した一着。構築的なシルエットで、静かに存在感を放ちます。",
    short: "艶を抑えたラムスキン。都会的なクロップドシルエット。",
    material: "ラムスキンレザー / キュプラライニング / マットブラックジップ",
    fit: "やや短めの丈感。肩まわりは自然に落ちる設計。",
    styling: "Tailored Black PantsとSilver Ringを合わせ、黒の中に小さな金属の反射を残すのがおすすめです。",
  },
  {
    id: "oversized-hoodie",
    title: "Oversized Hoodie",
    category: "Tops",
    price: 34000,
    badge: "New Arrival",
    availability: "Limited Drop",
    image: "images/generated/product-oversized-hoodie.jpg",
    alt: "暗いコンクリート背景に置かれた黒いオーバーサイズフーディの商品写真",
    description: "厚みのあるコットンフリースを、余白のあるシルエットで仕立てたフーディ。ラフさではなく、静かな重さを感じる一枚です。",
    short: "重厚なコットンフリース。ホテルの静けさを思わせる質感。",
    material: "ヘビーウェイトコットン / 起毛フリース / リブカフ",
    fit: "ゆとりのあるオーバーサイズ。袖と裾はすっきり収まる設計。",
    styling: "Black CapとBlack Sneakerでまとめると、カジュアルさを抑えた夜のストリートに仕上がります。",
  },
  {
    id: "minimal-watch",
    title: "Minimal Watch",
    category: "Accessories",
    price: 58000,
    badge: "Members Only",
    availability: "Private Access",
    image: "images/generated/product-minimal-watch.jpg",
    alt: "黒い石材の上でマットな黒いミニマルウォッチを斜めに置いた商品写真",
    description: "黒の文字盤、削ぎ落とした針、マットな金属の陰影。時間を主張せず、手元に静かな緊張感を添えるウォッチです。",
    short: "黒い文字盤と金属の反射。余計な装飾を削ぎ落とした一本。",
    material: "マットステンレススチール / ブラックストラップ / ミネラルガラス",
    fit: "薄型ケース。ジャケットの袖口に自然に収まるサイズ感。",
    styling: "Leather JacketやCashmere Knitの袖口から少しだけ見せ、反射を控えめなアクセントにします。",
  },
  {
    id: "black-sneaker",
    title: "Black Sneaker",
    category: "Footwear",
    price: 46000,
    badge: "Limited Drop",
    availability: "Low Stock",
    image: "images/generated/product-black-sneaker.jpg",
    alt: "雨上がりの石床で黒いカーフレザースニーカーを斜めに見せる商品写真",
    description: "濡れた路面に映る光を受ける、なめらかなブラックレザー。日常のスニーカーを、夜の装いへ引き上げます。",
    short: "カーフレザーと低いソール。雨上がりの都市に馴染む一足。",
    material: "カーフレザー / マットラバーソール / レザーライニング",
    fit: "標準的なサイズ感。甲まわりはややすっきり。",
    styling: "Tailored Black Pantsの裾を軽く溜めると、足元だけが静かに反射します。",
  },
  {
    id: "wool-long-coat",
    title: "Black Wool Long Coat",
    category: "Outerwear",
    price: 118000,
    badge: "New Arrival",
    availability: "Limited Drop",
    image: "images/generated/product-wool-long-coat.jpg",
    alt: "雨上がりの高級ホテル前で黒いウールロングコートを着た人物の商品写真",
    description: "密度のある黒いウールを、長い直線で落としたコート。深夜のホテル前で輪郭が静かに浮かぶよう設計しています。",
    short: "密度のあるウールと長い直線。夜に映える主役のコート。",
    material: "ウールカシミアブレンド / キュプラライニング / ホーンボタン",
    fit: "膝下丈のリラックスフィット。肩は自然に落ち、身幅に余白があります。",
    styling: "Cashmere Knitを内側に重ね、Leather Tote Bagを持つと都市的なフォーマルさが出ます。",
  },
  {
    id: "tailored-pants",
    title: "Tailored Black Pants",
    category: "Bottoms",
    price: 42000,
    badge: "Core",
    availability: "Members Only",
    image: "images/generated/product-tailored-pants.jpg",
    alt: "ミニマルな暗いスタジオで黒いテーパードパンツのシルエットを見せる商品写真",
    description: "黒のテーパードパンツを、ドレスにもストリートにも寄りすぎない線で仕立てました。暗い光の中でも生地の落ち感が残ります。",
    short: "テーパードの輪郭と落ち感。黒を整えるための一本。",
    material: "ウールブレンドツイル / ビスコースライニング / 内側ドローコード",
    fit: "腰まわりに余白を残し、裾へ向けて自然に細くなる設計。",
    styling: "Oversized HoodieにもBlack Wool Long Coatにも合う、Collectionの軸になるボトムです。",
  },
  {
    id: "leather-tote",
    title: "Leather Tote Bag",
    category: "Accessories",
    price: 58000,
    badge: "Limited",
    availability: "Private Access",
    image: "images/generated/product-leather-tote.jpg",
    alt: "暗い大理石のホテルロビーで黒いレザートートバッグを立てて見せる商品写真",
    description: "ホテルのロビーに置いても沈まない、構築的な黒のレザートート。ロゴではなく、革の面と影で存在感を作ります。",
    short: "構築的な黒のレザートート。大理石に馴染む静かな存在感。",
    material: "フルグレインカーフレザー / スエード調インナー / ブラッシュドメタルパーツ",
    fit: "13インチノートPCが収まる縦長設計。肩掛けも手持ちも可能です。",
    styling: "ロングコートやテーラードパンツと合わせ、ビジネスではなく夜の移動に見せるのがSAINT AVEらしい使い方です。",
  },
  {
    id: "silver-ring",
    title: "Silver Ring",
    category: "Accessories",
    price: 24000,
    badge: "New Arrival",
    availability: "Limited Drop",
    image: "images/generated/product-silver-ring.jpg",
    alt: "濡れた黒い石材の上でシルバーリングの反射を見せる商品写真",
    description: "黒い装いの中に、小さな冷たさを差し込むシルバーリング。主張を抑え、手元の輪郭だけを整えます。",
    short: "黒い石材の上で冷たく光る、控えめなシルバーリング。",
    material: "スターリングシルバー / ハンドポリッシュ仕上げ",
    fit: "やや厚みのある設計。単体でも重ね付けでも静かに馴染みます。",
    styling: "Minimal Watchと同じ手元に置き、レザーやウールの黒に小さな反射を作ります。",
  },
  {
    id: "black-cap",
    title: "Black Cap",
    category: "Accessories",
    price: 14000,
    badge: "Core",
    availability: "Members Only",
    image: "images/generated/product-black-cap.jpg",
    alt: "暗い石の棚で黒いミニマルキャップのクラウンとブリムを見せる商品写真",
    description: "ロゴを主張せず、形と素材だけで整えるブラックキャップ。カジュアルになりすぎない深い黒に仕上げました。",
    short: "小さなトーン刺繍だけを残した、静かなブラックキャップ。",
    material: "高密度コットンツイル / トーナルステッチ / メタルアジャスター",
    fit: "浅すぎないクラウン。後ろのメタルパーツで細かく調整できます。",
    styling: "フーディと合わせても、ロングコートの緊張感を少しだけ緩める役割として使えます。",
  },
  {
    id: "cashmere-knit",
    title: "Cashmere Knit",
    category: "Tops",
    price: 38000,
    badge: "New Arrival",
    availability: "Limited Drop",
    image: "images/generated/product-cashmere-knit.jpg",
    alt: "暗い石のテーブルに畳まれたチャコールブラックのカシミアニット商品写真",
    description: "触れたときだけ贅沢さが伝わる、黒に近いチャコールのカシミアニット。柔らかさを過度に見せず、静かに残します。",
    short: "黒に近いチャコール。柔らかさを静かに見せるニット。",
    material: "カシミア / ファインメリノ / リブネック",
    fit: "標準より少しゆとりのあるフィット。インナーにも単体にも使えます。",
    styling: "Tailored Black Pantsと合わせると、素材の柔らかさとパンツの直線がきれいに対比します。",
  },
  {
    id: "rain-shell",
    title: "Rain Shell Jacket",
    category: "Outerwear",
    price: 68000,
    badge: "Limited",
    availability: "Low Stock",
    image: "images/generated/product-rain-shell.jpg",
    alt: "雨の都市の反射を背景に黒い防水シェルジャケットのフードと縫い目を見せる商品写真",
    description: "防水シェルの機能を、都市の夜に馴染む静かな黒へ。雨粒を受ける表面と、無駄のないフードラインが特徴です。",
    short: "水を弾く黒い表面。ストリート感と高級感を両立するシェル。",
    material: "3レイヤー防水シェル / シームテープ / 止水ジップ",
    fit: "アウターとして少し余白を残した設計。袖口と裾で細かく調整可能。",
    styling: "Black Sneakerと合わせ、雨上がりの路面に黒い輪郭を残すスタイリングが合います。",
  },
  {
    id: "fragrance-mist",
    title: "Fragrance / Room Mist",
    category: "Accessories",
    price: 12800,
    badge: "New Arrival",
    availability: "Members Only",
    image: "images/generated/product-fragrance-mist.jpg",
    alt: "暗い大理石の上に置かれた黒いフレグランスとルームミストのボトル商品写真",
    description: "レザー、雨、冷えた石材を思わせる香り。服を着る前と、部屋に戻ったあとに、SAINT AVEの余韻を残します。",
    short: "レザー、雨、冷えた石材。黒いボトルに閉じ込めた余韻。",
    material: "マットブラックガラス / メタルスプレー / ウッディアンバー調",
    fit: "50mlボトル。部屋と衣類まわりに軽く纏わせる設計です。",
    styling: "外出前にコートの内側へ一吹きし、帰宅後は部屋の空気に淡く残します。",
  },
];

let activeFilter = "All";
let activeSort = "featured";

const formatPrice = (value) => `¥${value.toLocaleString("ja-JP")}`;

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const setParallax = () => {
  if (!parallax || reduceMotion) return;
  const offset = Math.min(window.scrollY * 0.14, 90);
  parallax.style.transform = `translate3d(0, ${offset}px, 0) scale(1.035)`;
};

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
};

const getVisibleProducts = () => {
  const filtered = activeFilter === "All" ? [...products] : products.filter((product) => product.category === activeFilter);

  return filtered.sort((a, b) => {
    if (activeSort === "price-asc") return a.price - b.price;
    if (activeSort === "price-desc") return b.price - a.price;
    if (activeSort === "category") return a.category.localeCompare(b.category) || a.price - b.price;
    return products.findIndex((product) => product.id === a.id) - products.findIndex((product) => product.id === b.id);
  });
};

const renderProducts = () => {
  productGrid.innerHTML = getVisibleProducts()
    .map(
      (product) => `
        <article class="product-card reveal" data-product-id="${product.id}">
          <button class="product-button magnetic" type="button" aria-label="View detail for ${product.title}">
            <span class="product-image">
              <img src="${product.image}" alt="${product.alt}" width="1024" height="1280" loading="lazy" />
              <span class="product-badge">${product.badge}</span>
            </span>
            <span class="product-meta">
              <span class="product-row">
                <span class="product-category">${product.category}</span>
                <span class="product-price">${formatPrice(product.price)}</span>
              </span>
              <span class="product-title">${product.title}</span>
              <span class="product-desc">${product.short}</span>
              <span class="product-footer">
                <span>${product.availability}</span>
                <span>View Detail</span>
              </span>
            </span>
          </button>
        </article>
      `
    )
    .join("");

  if (!window.gsap || reduceMotion) {
    productGrid.querySelectorAll(".reveal").forEach((item) => {
      item.style.opacity = 1;
      item.style.transform = "none";
    });
  } else if (window.ScrollTrigger) {
    gsap.set(productGrid.querySelectorAll(".product-card"), { autoAlpha: 1, y: 0 });
  }
};

const openModal = (product) => {
  modalTitle.textContent = product.title;
  modalCategory.textContent = `SAINT AVE / ${product.category}`;
  modalPrice.textContent = formatPrice(product.price);
  modalImage.src = product.image;
  modalImage.alt = `${product.title}の詳細画像`;
  modalDescription.textContent = product.description;
  modalMaterial.textContent = product.material;
  modalFit.textContent = product.fit;
  modalStyling.textContent = product.styling;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

const closeModal = () => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

const initGsap = () => {
  if (!window.gsap || reduceMotion) {
    document.querySelectorAll(".reveal").forEach((item) => {
      item.style.opacity = 1;
      item.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.set(".reveal", { autoAlpha: 0, y: 34 });

  gsap.to(".hero-content", {
    autoAlpha: 1,
    y: 0,
    duration: 1.15,
    ease: "power3.out",
    delay: 0.55,
  });

  gsap.utils
    .toArray(
      ".section-heading, .commerce-controls, .featured-card, .product-card, .collection-invite, .material-card, .lookbook-header, .lookbook-panel, .story-image, .story-copy, .newsletter-inner, .section-cta"
    )
    .forEach((item) => {
      gsap.to(item, {
        autoAlpha: 1,
        y: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 84%",
          once: true,
        },
      });
    });
};

const initCursor = () => {
  if (!cursor || window.matchMedia("(max-width: 760px)").matches || reduceMotion) return;

  window.addEventListener("pointermove", (event) => {
    cursor.classList.add("is-visible");
    cursor.style.transform = `translate3d(${event.clientX - 17}px, ${event.clientY - 17}px, 0)`;
  });

  document.addEventListener("pointerover", (event) => {
    if (event.target.closest(".magnetic, .product-card")) {
      cursor.classList.add("is-hover");
    }
  });

  document.addEventListener("pointerout", (event) => {
    if (event.target.closest(".magnetic, .product-card")) {
      cursor.classList.remove("is-hover");
    }
  });
};

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("is-hidden");
  }, 900);
});

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

filterGroup.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
  renderProducts();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
});

sortSelect.addEventListener("change", (event) => {
  activeSort = event.target.value;
  renderProducts();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
});

productGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-product-id]");
  if (!card) return;
  const product = products.find((item) => item.id === card.dataset.productId);
  if (product) openModal(product);
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = signupForm.querySelector("button");
  button.textContent = "Access Requested";
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

window.addEventListener("scroll", () => {
  setHeaderState();
  setParallax();
});

window.addEventListener("resize", setParallax);

renderProducts();
setHeaderState();
setParallax();
initGsap();
initCursor();
