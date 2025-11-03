document.getElementById("scan").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: () => alert("Đang quét lại bài viết trên trang...")
  });
});
