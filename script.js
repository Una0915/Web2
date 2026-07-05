let currentPage = "home";
let isLogin = false;

/* ===== ページ切り替え ===== */
function go(page) {
  document.getElementById(currentPage).classList.remove("active");
  document.getElementById(page).classList.add("active");

  currentPage = page;

  history.pushState({ page }, "", "#" + page);
}

/* ===== 戻る対応 ===== */
window.addEventListener("popstate", (e) => {
  if (e.state?.page) {
    document.getElementById(currentPage).classList.remove("active");
    document.getElementById(e.state.page).classList.add("active");
    currentPage = e.state.page;
  }
});

/* ===== ログイン ===== */
function login() {
  const id = document.getElementById("id").value;
  const pass = document.getElementById("pass").value;

  if (id === "unagi" && pass === "0915") {

    go("loading");

    setTimeout(() => {
      isLogin = true;
      go("dashboard");
    }, 1200);

  } else {
    document.getElementById("error").textContent = "IDが違います";
  }
}

/* ===== ログアウト ===== */
function logout() {
  isLogin = false;
  go("home");
}