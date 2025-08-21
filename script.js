// ==================================================
// 027 Theme Toggle / script.js  （ヒント版）
// 命名ルール: 〜Core / 〜El / 〜Value / 〜Func
// ==================================================


/* ---- 核となる状態（Core） ------------------------ */
// ユーザーが選択したテーマモードを保持する変数
// 値は "auto" | "light" | "dark" のいずれか
let themeCore = "auto";


/* ---- DOM 参照（El） ----------------------------- */
// 画面にあるボタンや表示エリアを取得して変数に格納する
const DarkEl = document.getElementById('Dark'); // タイトル
const statusTextEl = document.getElementById('statusText'); // 現在のテーマ
const btnAutoEl = document.getElementById('autoBtn'); // ボタン：auto
const btnLightEl = document.getElementById('lightBtn'); // ボタン：light
const btnDarkEl = document.getElementById('darkBtn'); // ボタン：dark


/* ---- 一時値・判定（Value） ---------------------- */
// OS が「ダークテーマを好むかどうか」を判定できる MediaQueryList オブジェクト
// window.matchMedia はブラウザ組み込みの関数
const prefersQueryValue = window.matchMedia("(prefers-color-scheme: dark)");

// ボタンをまとめて扱うための配列
const btnArrayValue = [btnAutoEl, btnLightEl, btnDarkEl];


/* ---- 関数（Func） ------------------------------- */
// テーマを適用する処理
const applyThemeFunc = () => {
  let resolvedThemeValue;

  //  → themeCore が "auto" なら OS 判定を使う
  if (themeCore === "auto") {
    // OSの設定を見て決める
    resolvedThemeValue = prefersQueryValue.matches ? "dark" : "light";
      /*    if (prefersDarkQueryValue.matches) {
              resolvedThemeValue = "dark";   // OS がダークなら dark
            } else {
              resolvedThemeValue = "light";  // OS がライトなら light
            }             */
  } else {
    // auto以外はユーザーが選んだまま
    resolvedThemeValue = themeCore;
  }

  // ① <html data-theme="..."> に反映（CSSのテーマ変数が切り替わる）
  document.documentElement.setAttribute("data-theme", resolvedThemeValue);

  // ステータス文言を更新（学習用に日本語でOK）
  if (themeCore === "auto") {
    statusTextEl.textContent = "現在のテーマ: 自動（OSに追従）";
  } else if (themeCore === "dark") {
    statusTextEl.textContent = "現在のテーマ: Dark";
  } else if (themeCore === "light") {
    statusTextEl.textContent = "現在のテーマ: Light";
  }

  // ボタン装飾と a11y（アクセシビリティ）を更新
  // まず全ボタンをリセット
  btnArrayValue.forEach((btnDecoEl) => {
    // ここで全ボタンに対して「リセット」を実行
    // 見た目の強調を外す
    btnDecoEl.classList.remove('is-active');

    // アクセシビリティ的に「押されていない」
    btnDecoEl.setAttribute('aria-pressed', 'false');
  });

  // リセット後の「1個だけ付与」
  if (themeCore === "auto") {
    btnAutoEl.classList.add('is-active');
    btnAutoEl.setAttribute('aria-pressed', 'true');
  } else if (themeCore === "dark") {
    btnDarkEl.classList.add('is-active');
    btnDarkEl.setAttribute('aria-pressed', 'true');
  } else if (themeCore === "light") {
    btnLightEl.classList.add('is-active');
    btnLightEl.setAttribute('aria-pressed', 'true');
  }


};

// クリック時の処理
btnAutoEl.addEventListener('click', () => {
  themeCore = 'auto';
  saveThemeFunc();
  applyThemeFunc();
});

btnDarkEl.addEventListener('click', () => {
  themeCore = 'dark';
  saveThemeFunc();
  applyThemeFunc();
});

btnLightEl.addEventListener('click', () => {
  themeCore = 'light';
  saveThemeFunc();
  applyThemeFunc();
});

// OSのテーマが変わったときに呼ばれるイベント
prefersQueryValue.addEventListener?.('change', () => {
  if (themeCore === 'auto') {
    applyThemeFunc();
  }
});

// 保存キー(Core)
const storageKeyCore = "app027-theme";

// 保存(Func)
const saveThemeFunc = () => {
  try {
    localStorage.setItem(storageKeyCore, themeCore);
  } catch (_) {}
};

// 復元
const restoreThemeFunc = () => {
  try {
    const v = localStorage.getItem(storageKeyCore);
    if (v === 'auto' || v === 'light' || v === 'dark') {
      themeCore = v;
    }
  } catch (_) {}
};

restoreThemeFunc();
applyThemeFunc();



/*
【核となる定数】…大事な初期設定
themeCore => テーマの初期状態
storageKeyCore => 保存キー

[DOM要素]HTML要素そのもの（document.getElementById で取得）
DarkEl       => タイトル
statusTextEl => 現在のテーマ
btnAutoEl    => ボタン：auto
btnLightEl   => ボタン：light
btnDarkEl    => ボタン：dark
btnDecoEl => ボタンの状況

[処理の途中でだけ使う定数]
prefersQueryValue  => OS が「ダークテーマを好むかどうか」を判定
btnArrayValue      => ボタン配列
resolvedThemeValue => 「最終的に決まったテーマ」を入れておく一時変数

[自分で定義した関数]
applyThemeFunc => テーマを適用・実行
saveThemeFunc => 保存
*/
