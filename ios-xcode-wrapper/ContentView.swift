import SwiftUI

struct ContentView: View {
    @State private var shareURL: URL?
    @State private var showShareSheet = false
    @State private var loadError: String?

    var body: some View {
        ZStack {
            WebViewContainer(
                onExportFile: { fileURL in
                    self.shareURL = fileURL
                    self.showShareSheet = true
                },
                onLoadError: { message in
                    self.loadError = message
                }
            )
            .ignoresSafeArea(.container, edges: [.top, .bottom])

            if let error = loadError {
                VStack(spacing: 12) {
                    Image(systemName: "exclamationmark.triangle.fill")
                        .font(.system(size: 36))
                        .foregroundColor(.orange)
                    Text("無法載入記帳系統資源")
                        .font(.headline)
                    Text(error)
                        .font(.caption)
                        .foregroundColor(.secondary)
                        .multilineTextAlignment(.center)
                        .padding(.horizontal)
                }
                .padding()
                .background(.regularMaterial, in: RoundedRectangle(cornerRadius: 16))
            }
        }
        .sheet(isPresented: $showShareSheet) {
            if let url = shareURL {
                ActivityShareSheet(activityItems: [url])
            }
        }
    }
}

/// Wraps UIActivityViewController so exported CSV / JSON files open the native iOS Share Sheet
struct ActivityShareSheet: UIViewControllerRepresentable {
    let activityItems: [Any]

    func makeUIViewController(context: Context) -> UIActivityViewController {
        UIActivityViewController(activityItems: activityItems, applicationActivities: nil)
    }

    func updateUIViewController(_ uiViewController: UIActivityViewController, context: Context) {}
}

#Preview {
    ContentView()
}
