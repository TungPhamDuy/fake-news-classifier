fake-news-demo/
├─ extension/
│  ├─ manifest.json
│  ├─ content_script.js
│  ├─ background.js            # optional: dùng để message giữa popup & content
│  ├─ popup.html               # optional: config UI bật tắt, threshold
│  ├─ popup.js                 # optional
│  ├─ styles.css               # styles cho badge/popup
│  └─ icons/
│     └─ icon.png
│
├─ server/
│  ├─ app.py                   # Flask local API /predict (load model)
│  ├─ requirements.txt         # flask + joblib + sklearn...
│  └─ models/
│     ├─ fake_news_model.pkl
│     └─ tfidf_vectorizer.pkl
│
├─ mock_feed/                  # file dùng để demo offline (mô phỏng Facebook feed)
│  ├─ index.html
│  ├─ feed.css
│  └─ feed.js
│
├─ README.md
└─ start_demo.sh               # script tiện ích: chạy server + http server (optional)
