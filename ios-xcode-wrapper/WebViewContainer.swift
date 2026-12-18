import SwiftUI
import WebKit

struct WebViewContainer: UIViewRepresentable {
    var onExportFile: (URL) -> Void
    var onLoadError: (String) -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(onExportFile: onExportFile, onLoadError: onLoadError)
    }

    func makeUIView(context: Context) -> WKWebView {
        let contentController = WKUserContentController()
        contentController.add(context.coordinator, name: "nativeExport")

        let config = WKWebViewConfiguration()
        config.userContentController = contentController
        // Use persistent default data store so localStorage survives app restarts
        config.websiteDataStore = .default()
        config.allowsInlineMediaPlayback = true
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.isOpaque = false
        webView.backgroundColor = UIColor.systemGroupedBackground
        webView.scrollView.backgroundColor = UIColor.systemGroupedBackground
        webView.scrollView.bounces = true
        webView.scrollView.contentInsetAdjustmentBehavior = .never

        // Load bundled web/index.html (Folder Reference named "web" in Xcode Bundle)
        if let indexURL = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") {
            let webDir = indexURL.deletingLastPathComponent()
            webView.loadFileURL(indexURL, allowingReadAccessTo: webDir)
        } else if let rootIndexURL = Bundle.main.url(forResource: "index", withExtension: "html") {
            let rootDir = rootIndexURL.deletingLastPathComponent()
            webView.loadFileURL(rootIndexURL, allowingReadAccessTo: rootDir)
        } else {
            DispatchQueue.main.async {
                onLoadError("找不到 index.html，請確認已將前端資料夾以 Folder Reference (藍色資料夾) 加入 Xcode Copy Bundle Resources。")
            }
        }

        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        let onExportFile: (URL) -> Void
        let onLoadError: (String) -> Void

        init(onExportFile: @escaping (URL) -> Void, onLoadError: @escaping (String) -> Void) {
            self.onExportFile = onExportFile
            self.onLoadError = onLoadError
        }

        // Handle CSV / JSON export requests from app.js via window.webkit.messageHandlers.nativeExport
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "nativeExport",
                  let body = message.body as? [String: Any],
                  let filename = body["filename"] as? String,
                  let content = body["content"] as? String else {
                return
            }

            let tempURL = FileManager.default.temporaryDirectory.appendingPathComponent(filename)
            do {
                try content.write(to: tempURL, atomically: true, encoding: .utf8)
                DispatchQueue.main.async {
                    self.onExportFile(tempURL)
                }
            } catch {
                DispatchQueue.main.async {
                    self.onLoadError("匯出檔案失敗：\(error.localizedDescription)")
                }
            }
        }

        // Support JavaScript window.confirm() dialogs (e.g., delete transaction / reset data)
        func webView(
            _ webView: WKWebView,
            runJavaScriptConfirmPanelWithMessage message: String,
            initiatedByFrame frame: WKFrameInfo,
            completionHandler: @escaping (Bool) -> Void
        ) {
            presentAlert(title: "確認操作", message: message, showCancel: true, completion: completionHandler)
        }

        // Support JavaScript window.alert() dialogs
        func webView(
            _ webView: WKWebView,
            runJavaScriptAlertPanelWithMessage message: String,
            initiatedByFrame frame: WKFrameInfo,
            completionHandler: @escaping () -> Void
        ) {
            presentAlert(title: "提示", message: message, showCancel: false) { _ in
                completionHandler()
            }
        }

        private func presentAlert(title: String, message: String, showCancel: Bool, completion: @escaping (Bool) -> Void) {
            guard let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene,
                  let rootVC = scene.windows.first(where: { $0.isKeyWindow })?.rootViewController else {
                completion(false)
                return
            }

            let alert = UIAlertController(title: title, message: message, preferredStyle: .alert)
            if showCancel {
                alert.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in completion(false) })
            }
            alert.addAction(UIAlertAction(title: "確定", style: .default) { _ in completion(true) })
            rootVC.present(alert, animated: true)
        }
    }
}
