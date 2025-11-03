// Simple mock feed generator
const feed = document.getElementById("feed");
const loader = document.getElementById("loader");

const samplePosts = [
  { author: "Người A", time: "1 giờ", text: "Hôm nay trời nắng quá, đi dạo thôi mọi người." },
  { author: "Tin Hot", time: "2 giờ", text: "Giật mình với kết quả này!!! Ai ngờ đúng vậy." }, // should trigger
  { author: "Bạn B", time: "3 giờ", text: "Ngày đẹp trời, chúc cả nhà buổi sáng tốt lành." },
  { author: "Trang T", time: "4 giờ", text: "Tin tức: chiến lược mới gây tranh cãi trong cộng đồng." }, // maybe trigger
  { author: "Kênh Giải Trí", time: "5 giờ", text: "Bạn sẽ không tin những gì xảy ra tiếp theo..." }, // should trigger
  { author: "Người C", time: "6 giờ", text: "Công thức làm bánh đơn giản, ai cũng làm được." },
  { author: "Group XYZ", time: "7 giờ", text: "Tin giả bị bóc trần: đừng chia sẻ khi chưa kiểm chứng." } // contains 'Tin giả'
];

let page = 0;
function makePost(id, post) {
  const art = document.createElement("div");
  art.setAttribute("role", "article"); // important: matches content script
  art.className = "post";
  art.dataset.postId = `${page}-${id}`;

  art.innerHTML = `
    <div class="meta">
      <div class="avatar"></div>
      <div>
        <div class="author">${post.author}</div>
        <div class="time">${post.time}</div>
      </div>
    </div>
    <div class="content">${post.text}</div>
  `;
  return art;
}

function appendBatch() {
  // append random order of samplePosts to simulate new feed
  for (let i = 0; i < 5; i++) {
    const idx = Math.floor(Math.random() * samplePosts.length);
    const post = samplePosts[idx];
    const art = makePost(i, post);
    feed.appendChild(art);
  }
  page++;
}

function checkScroll() {
  const bottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
  if (bottom < 200) {
    // near bottom -> load more
    loader.style.display = "block";
    setTimeout(() => {
      appendBatch();
      loader.style.display = "none";
    }, 700);
  }
}

// initial render
appendBatch();
appendBatch();

// infinite-scroll listener
window.addEventListener("scroll", checkScroll, { passive: true });

// optional demo badge
const badge = document.createElement("div");
badge.className = "badge-demo";
badge.innerText = "Mock Feed (offline)";
document.body.appendChild(badge);
