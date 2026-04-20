# 高雄市停車資料視覺化 DEMO

這是一個基於純前端技術（HTML / CSS / JavaScript）與現代化 UI 設計所建置的「高雄市公有停車場資料的互動式資料展示網站」。旨在提供一個頂級、具有設計感（玻璃擬物化 Glassmorphism、暗色質感模式）的數據展示介面。

## 專案特色

- 📊 **動態直方圖展示**：選用業界標準的 Chart.js 渲染圖表，清晰呈現各「行政區」之停車場數量及總車位數。
- ✨ **現代化設計介面**：使用 CSS 實作深色主題、玻璃質感漸層卡片，以及背景動態飄移光斑。
- 🔄 **維度切換功能**：支援一鍵切換「依數量 (Count)」與「依車位總數 (Spots)」來重新渲染直方圖。
- 🎲 **擬真資料產生器**：內建 Python 腳本，可自動隨機產生符合高雄市各行政區的虛擬停車場資料供 DEMO 使用，無需繁瑣的 API 申請認證流程即可隨插即用。
- 🚀 **無需打包工具**：原生 Vanilla JS 撰寫，無須安裝 Node.js 或打包套件，開啟本機伺服器即可瀏覽。

## 檔案結構說明

- `parking_demo.html`：網站主視覺結構、統計卡片與圖表容器。
- `parking_style.css`：網站的樣式表，包含動畫、RWD 響應式設計與所有的外觀美化。
- `parking_app.js`：核心邏輯，負責用 `fetch` 讀取資料、統計按行政區分類的數據，並負責操作 Chart.js。
- `generate_parking_data.py`：資料產生器腳本，用於生成具有擬真數據的 `.json` 檔案。
- `parking_data.json`：展示用的資料庫（由上述 Python 腳本產生）。

## 如何執行此專案

由於網站有使用到 `fetch()` 取用本機的 JSON 檔案，建議使用微型伺服器來避免瀏覽器（如 Chrome/Edge）的安全性 CORS 阻擋。

### 第一步：準備 / 產生數據 (選用)
本專案預設已帶有產好的 `parking_data.json` 檔案。如果您希望產生一份全新的測試數據，請在終端機內輸入以下指令：
```powershell
python generate_parking_data.py
```

### 第二步：啟動本機微型伺服器
請在終端機確保路徑位於本專案的資料夾底下，並輸入指令啟動 Python 內建的簡單網頁伺服器：
```powershell
python -m http.server 8000
```

### 第三步：開啟網頁
開啟您慣用的瀏覽器，並在網址列輸入以下網址即可檢視成果：
👉 **http://localhost:8000/parking_demo.html** 

---
*Developed with Modern Web Design & Chart.js*
