# Xcode SwiftUI `WKWebView` 原生殼專案打包指南

本資料夾提供完整的 iOS SwiftUI 原生殼程式碼，可將 `family-budget-ios` 前端系統直接封裝為原生 iOS App，於 iPhone 實機測試或透過 TestFlight / App Store 發布。

## 內建原生功能橋接
- **資料持久化**：使用 `WKWebsiteDataStore.default()`，確保 `localStorage` 記帳資料在關閉 App 或重新開機後完整保留。
- **CSV / JSON 原生分享匯出**：`app.js` 已整合 `window.webkit.messageHandlers.nativeExport`，點選「匯出 CSV」或「JSON 備份」時，會直接呼叫 iOS 原生 **Share Sheet（`UIActivityViewController`）**，可一鍵「儲存到檔案（iCloud Drive）」或透過 AirDrop / LINE 傳送。
- **JSON 還原**：`WKWebView` 原生支援 `<input type="file">`，可直接從 iPhone「檔案」App 選取 `.json` 備份檔還原。
- **原生確認視窗**：攔截 `window.confirm()` 並以 iOS 原生 `UIAlertController` 呈現。

---

## 5 分鐘在 Xcode 打包至 iPhone 實機

### 步驟 1：建立 Xcode 專案
1. 開啟 Mac 上的 **Xcode**（建議 Xcode 15+，Deployment Target 設為 **iOS 16.0+**）。
2. 選擇 **File → New → Project → iOS → App**。
3. Product Name 輸入 `HomeLedger`，Interface 選 **SwiftUI**，Language 選 **Swift**。

### 步驟 2：加入 Swift 原始碼
將本資料夾中的 3 個檔案覆蓋／加入專案：
- `HomeLedgerApp.swift`（取代預設 App 進入點）
- `ContentView.swift`
- `WebViewContainer.swift`

### 步驟 3：加入前端靜態檔案（重要！）
1. 在專案資料夾中建立一個名為 `web` 的資料夾，將上層的 `index.html`、`styles.css`、`app.js`、`manifest.webmanifest`、`sw.js` 複製進去。
2. 將 `web` 資料夾拖曳進 Xcode 左側 Project Navigator。
3. 在彈出視窗中務必選擇：
   - 勾選 **Copy items if needed**
   - 選擇 **Create folder references**（加入後資料夾圖示應為**藍色**，確保 `Bundle.main.url(..., subdirectory: "web")` 可正確讀取）
   - 勾選你的 App Target

> **完全離線運作建議**：若希望在完全無網路環境下也能顯示 Chart.js，可下載 `chart.umd.min.js` 放入 `web/` 資料夾，並將 `index.html` 中的 `<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js" defer></script>` 改為 `<script src="./chart.umd.min.js" defer></script>`。

### 步驟 4：設定簽章並安裝到 iPhone
1. 點選 Xcode 左側專案根節點 → **Signing & Capabilities** → 勾選 **Automatically manage signing** 並選擇你的 Apple ID Team。
2. 以 USB 線連接 iPhone（或使用 Xcode 模擬器），在上方裝置選單選取你的 iPhone。
3. 按下 **⌘R (Run)** 即可編譯並安裝至 iPhone 實機測試！
   - 首次以免費 Apple ID 安裝時，請至 iPhone 的 **設定 → 一般 → VPN 與裝置管理** 信任開發者憑證。
