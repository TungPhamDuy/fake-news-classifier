console.log("🧩 Fake News Detector: content script loaded!");

// Danh sách từ khóa nghi ngờ là tin giả
const FAKE_KEYWORDS = [
  "sốc", "giật mình", "bạn sẽ không tin", "tin giả", "fake news", "gây tranh cãi", "Nghe nói trò này đang nổi lắm hả các bác"
];

// Hàm kiểm tra xem bài viết có chứa từ khóa không
function isFakePost(text) {
  return FAKE_KEYWORDS.some(keyword =>
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}

// Hàm hiển thị cảnh báo trên bài viết
function showWarningBox(post) {
  const warning = document.createElement("div");
  warning.innerText = "⚠️ Bài viết có dấu hiệu là tin giả!";
  warning.style.position = "absolute";
  warning.style.top = "0";
  warning.style.right = "0";
  warning.style.backgroundColor = "rgba(255,0,0,0.8)";
  warning.style.color = "white";
  warning.style.padding = "6px 10px";
  warning.style.borderRadius = "8px";
  warning.style.fontSize = "13px";
  warning.style.zIndex = "9999";
  warning.style.fontWeight = "bold";
  post.style.position = "relative";
  post.appendChild(warning);
  setTimeout(() => warning.remove(), 5000);
}

// Quét bài đăng
function scanPosts() {
  console.log("🔎 Scanning Facebook posts...");
  const posts = document.querySelectorAll("div[role='article']");
  posts.forEach(post => {
    const text = post.innerText || "";
    if (isFakePost(text) && !post.classList.contains("fake-checked")) {
      console.log("🚨 Found suspicious post:", text.slice(0, 50));
      post.classList.add("fake-checked");
      showWarningBox(post);
    }
  });
}

// Theo dõi khi Facebook load thêm nội dung
const observer = new MutationObserver(() => scanPosts());
observer.observe(document.body, { childList: true, subtree: true });

// Quét lần đầu khi load xong
window.addEventListener("load", () => {
  console.log("✅ Page loaded, start scanning...");
  scanPosts();
});
