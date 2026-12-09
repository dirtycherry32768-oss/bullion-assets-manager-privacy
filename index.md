Bullion Assets Manager プライバシーポリシー / Privacy Policy

最終更新日 / Last updated: 2026-12-10

対象 / Applies to: Android 版・Windows 版・iOS 版（iPhone・iPad） / Android, Windows and iOS (iPhone and iPad) versions

日本語

Bullion Assets Manager（以下「本アプリ」）は、金貨・銀貨・地金などのコレクションを記録・評価し、利用者が自分で用意したコインカタログの PDF を検索するためのアプリです。本アプリの開発者（以下「開発者」）は、利用者の情報を集めたり保存したりするサーバーを持っておらず、利用者の情報を受け取ることはありません。

1. 端末の中だけで扱う情報

次の情報は、利用者の端末（スマートフォン・パソコン）の中にだけ保存されます。

コレクションの記録：コインの名前・購入価格・購入日・状態・保管場所・メモ・写真など
取り込んだ PDF と検索用のデータ：PDF のコピー、ページごとの文字、解析の結果
API キーと設定：利用者が入力した各サービスのキー、選んだ AI のモデル、表示言語など
写真：Android 版では端末のカメラアプリで撮った写真、Windows 版では利用者が選んだ画像ファイル、iOS 版ではアプリの中のカメラで撮った写真か、写真ライブラリから利用者が選んだ写真
異常終了の記録：アプリが落ちたときの原因の記録。端末の中にだけ残り、利用者がコピーして送らない限り、開発者には届きません

保存場所と暗号化：

Android 版：アプリ専用の領域に保存します。API キーは端末の鍵で暗号化します。
Windows 版：パソコンの利用者ごとのアプリ用フォルダー（%LOCALAPPDATA%）に保存します。API キーは Windows の機能（DPAPI）で、そのパソコンのその利用者だけが読めるように暗号化します。
iOS 版：アプリ専用の領域に保存し、iOS のデータ保護（端末の暗号化）で守られます。API キーなどの秘密の設定は、iCloud やパソコンへの端末のバックアップに含めません。
設定でコレクションの鍵（パスワード）をかけた場合は、記録と写真を暗号化して保存します。

文字の読み取りと本人確認：

Windows 版の写真やラベルの文字の読み取り（Windows に入っている文字認識）と、Windows Hello による本人確認は、パソコンの中だけで行います。外部には送りません。
iOS 版の文字の読み取り（iOS に入っている文字認識）、Face ID・Touch ID による本人確認、物理キー（YubiKey）の読み取り（NFC・USB）は、端末の中だけで行います。外部には送りません。顔や指紋の情報を本アプリが受け取ることはありません。
2. 外部のサービスに送る情報
AI サービス（利用者が自分の API キーを入れた場合だけ）

利用者が次の機能を使ったときだけ、利用者自身の API キーを使い、設定で選んだ AI サービス（Google の Gemini API または OpenAI の API）に必要な画像と文字を直接送ります。開発者のサーバーは経由しません。

写真からコインを推定する：コインの写真
カタログのページを AI で解析する：ページの画像と、そのページの文字
候補と照合する：コインの写真と、候補のコインの画像
鑑定ケースのラベルを読み取る：ラベルの写真（端末内の文字認識で読めなかったとき）
トレイの写真からまとめて登録する：複数のコインを写した写真
PDF から読み込む（請求書や目録など、本アプリ以外で作られた PDF）：PDF から読み取った文字
コレクションに質問する：質問の文と、答えるために必要なコレクションの情報（件数・合計額、国別・保管場所別の件数、関係するコインの名前・状態・購入価格・購入日・保管場所など）
モデルを確認する：動作確認用の小さな画像と短い文

Android 版で端末内蔵の Gemini（Gemini Nano）を使う設定にした場合、「コレクションに質問する」は端末の中だけで処理します。

送った情報の扱いは、各サービスのプライバシーポリシーと利用規約に従います。

Google: https://policies.google.com/privacy
OpenAI: https://openai.com/policies/privacy-policy
相場と為替
金・銀・プラチナ・パラジウム・銅の相場を、公開 API（gold-api.com）から取得します。送るのは金属の種類と通貨だけです。
通貨の換算のため、為替の値を公開 API（open.er-api.com）から1日1回取得します。利用者の情報は送りません。
設定で Metals.Dev（metals.dev）または Metals-API（metals-api.com）のキーを入れた場合は、過去の相場をそこから取得します。送るのは、キー・期間・金属の種類・通貨だけです。
利用者がキーやトークンを入れた場合だけ使うサービス
PCGS：PCGS の公開 API のトークンを入れた場合、PCGS のケースのコインについて、認証番号を PCGS に送り、そのコインの登録情報を取得します。送るのは認証番号とトークンだけです。
eBay：eBay の API のキーを入れた場合、出品中の値段を調べるために、コインの国名・額面・年号・カタログ番号と、利用者のキーを eBay に送ります。
Numista

利用者が Numista のページのアドレスや番号を貼り付けたときは、そのコインの情報を取り込むために、Numista の公開ページを読み込みます。送るのはページの番号または検索語だけです。

外部のサイトを開くリンク

NGC・PCGS・Numista・Google 検索などのリンクを押すと、利用者のブラウザでそのサイトが開きます。そのとき送られる情報（検索語など）は、各サイトのプライバシーポリシーに従って扱われます。

コレクションの内容は、上の「コレクションに質問する」を利用者が使った場合を除き、外部のサービスには送りません。

3. バックアップと書き出し
書き出した CSV・PDF・バックアップのファイルは、利用者が選んだ保存先にだけ保存・共有されます。パスワードを付けた場合は暗号化します。
設定で自動バックアップの保存先を選んだ場合は、1日1回、記録と写真を ZIP にしてそのフォルダーに保存します（パスワードを設定した場合は暗号化します）。保存先に OneDrive などのクラウドのフォルダーを選んだ場合は、そのサービスの規約に従って保存されます。
Android 版：端末の設定で Android のバックアップがオンのときは、コレクションの記録と設定（写真・カタログ・API キーは除く）が、利用者の Google アカウントのバックアップ（Google ドライブ）に暗号化して保存されます。
iOS 版：iPhone・iPad の iCloud バックアップ（またはパソコンへのバックアップ）がオンのときは、コレクションの記録・写真・取り込んだ PDF が、Apple の端末のバックアップに含まれることがあります（API キーなどの秘密の設定は除きます）。自動バックアップの保存先に iCloud Drive などのフォルダーを選んだ場合は、そのサービスの規約に従って保存されます。
API キーは、どのバックアップにも含めません。
4. 購入

有料の機能の購入は、Google Play（Android 版）、Microsoft Store（Windows 版）、App Store（iOS 版）が処理します。クレジットカードなどの支払いの情報を本アプリや開発者が受け取ることはありません。本アプリは、購入済みかどうかの確認だけを各ストアに問い合わせます。

5. 広告・解析ツール

本アプリは広告を表示せず、利用状況を解析するツールも使っていません。

6. 権限
Android 版：インターネット接続と、相場のお知らせのための通知だけを使います。写真は端末のカメラアプリで撮り、PDF は利用者が選んだファイルだけを読み込みます。
Windows 版：インターネット接続を使います。PDF・画像は利用者が選んだファイルだけを読み込み、書き出しは利用者が選んだ場所にだけ保存します。
iOS 版：インターネット接続、カメラ（コインの写真を撮るとき）、写真ライブラリ（利用者が選んだ写真だけ）、Face ID（ロックを開けるとき）、NFC（物理キーを読むとき）、通知（相場のお知らせ）を使います。PDF は利用者が選んだファイルだけを読み込みます。
7. 情報の削除
Android 版・Microsoft Store から入れた Windows 版・iOS 版：アプリを削除すると、端末の中のデータも消去されます（iOS 版で、すでに作られた端末のバックアップは、Apple のバックアップの仕組みに従って残ります）。
インストーラー（MSI・EXE）で入れた Windows 版：アプリを削除してもデータのフォルダー（%LOCALAPPDATA%\BullionAssetsManager）は残ります。不要な場合はそのフォルダーを削除してください。
自動バックアップや書き出しで保存したファイルは、利用者が削除するまで残ります。
8. このポリシーの変更

内容を変えるときは、このページを更新し、最終更新日を改めます。

9. お問い合わせ

[dirtycherry32768@gmail.com]

English

Bullion Assets Manager ("the app") helps you record and value your gold coins, silver coins and bullion, and search coin catalog PDFs that you provide yourself. The developer of the app does not operate any server that collects or stores user data and does not receive any of your information.

1. Information that stays on your device

The following is stored only on your device (phone or PC):

Collection records: coin names, purchase prices, dates, grades, storage locations, notes and photos
Imported PDFs and search data: copies of your PDFs, the text of each page and analysis results
API keys and settings: keys you enter for each service, the selected AI model, display language and other settings
Photos: on Android, photos taken with your camera app; on Windows, image files you choose; on iOS, photos taken with the in-app camera or chosen by you from your photo library
Crash log: a record of what went wrong when the app crashes. It stays on your device and reaches the developer only if you copy and send it yourself.

Storage and encryption:

Android: stored in the app's private storage. API keys are encrypted with the device key.
Windows: stored in your per-user app data folder (%LOCALAPPDATA%). API keys are encrypted with Windows DPAPI so that only your user account on that PC can read them.
iOS: stored in the app's private storage, protected by iOS Data Protection (device encryption). API keys and other secret settings are excluded from iCloud and computer backups of the device.
If you lock your collection with a password, records and photos are stored encrypted.

Text recognition and sign-in:

On Windows, reading text from photos and labels (the OCR built into Windows) and Windows Hello verification run only on your PC. Nothing is sent outside.
On iOS, text recognition (the OCR built into iOS), Face ID / Touch ID verification and reading a hardware key (YubiKey, over NFC or USB) run only on your device. Nothing is sent outside, and the app never receives face or fingerprint data.
2. Information sent to external services
AI services (only if you enter your own API key)

Only when you use one of the following features, the app sends the necessary images and text directly to the AI service you selected in Settings (Google's Gemini API or OpenAI's API), using your own API key. Nothing passes through the developer's servers.

Identify a coin from photos: your coin photos
Analyze a catalog page with AI: the page image and its text
Compare with candidates: your coin photos and images of candidate coins
Read a grading label: a photo of the label (when on-device OCR could not read it)
Add coins from a tray photo: a photo showing several coins
Import from PDF (invoices, inventories and other PDFs not made by this app): the text read from the PDF
Ask about your collection: your question and the collection data needed to answer it (counts and totals, counts by country and by storage location, and the names, grades, purchase prices, purchase dates and storage locations of related coins)
Check models: a tiny test image and a short text

On Android, if you choose the built-in Gemini (Gemini Nano), "Ask about your collection" runs entirely on your device.

Information you send is handled under the privacy policies and terms of those services.

Google: https://policies.google.com/privacy
OpenAI: https://openai.com/policies/privacy-policy
Market prices and exchange rates
Gold, silver, platinum, palladium and copper prices are fetched from a public API (gold-api.com). Only the metal and currency are sent.
Exchange rates for currency conversion are fetched once a day from a public API (open.er-api.com). No personal data is sent.
If you enter a Metals.Dev (metals.dev) or Metals-API (metals-api.com) key, past prices are fetched from that service. Only the key, date range, metals and currency are sent.
Services used only if you enter a key or token
PCGS: if you enter a PCGS Public API token, the app sends the certification number of PCGS-graded coins to PCGS to get that coin's records. Only the cert number and your token are sent.
eBay: if you enter eBay API keys, the app sends a coin's country, denomination, year and catalog number, together with your keys, to eBay to look up current listing prices.
Numista

When you paste a Numista page address or number, the app reads that public Numista page to import the coin's details. Only the page number or search words are sent.

Links to other websites

Links to NGC, PCGS, Numista, Google Search and other sites open in your browser. Anything sent then (such as search words) is handled under those sites' privacy policies.

Your collection is never sent to external services, except when you use "Ask about your collection" above.

3. Backups and exports
Exported CSV, PDF and backup files are saved or shared only where you choose. They are encrypted if you set a password.
If you choose an automatic backup folder, your records and photos are saved there as a ZIP once a day (encrypted if you set a password). If that folder is a cloud folder such as OneDrive, it is stored under that service's terms.
Android: if Android backup is on, collection records and settings (not photos, catalogs or API keys) are backed up, encrypted, to Google's backup (Google Drive) under your account.
iOS: if iCloud Backup (or a computer backup) of your iPhone or iPad is on, collection records, photos and imported PDFs may be included in Apple's device backup (API keys and other secret settings are excluded). If you choose a folder such as iCloud Drive for automatic backups, it is stored under that service's terms.
API keys are never included in any backup.
4. Purchases

Purchases of paid features are handled by Google Play (Android), the Microsoft Store (Windows) or the App Store (iOS). The app and the developer never receive your credit card or other payment details. The app only asks the store whether you have made the purchase.

5. Ads and analytics

The app shows no ads and uses no analytics tools.

6. Permissions
Android: only internet access and notifications (for price alerts). Photos are taken through your camera app, and only the PDF files you choose are read.
Windows: internet access. Only the PDFs and images you choose are read, and exports are saved only where you choose.
iOS: internet access, the camera (to photograph coins), the photo library (only photos you choose), Face ID (to unlock), NFC (to read a hardware key) and notifications (price alerts). Only the PDF files you choose are read.
7. Deleting your data
Android, Windows installed from the Microsoft Store and iOS: uninstalling the app deletes its data on the device (on iOS, device backups already made remain under Apple's backup system).
Windows installed with the installer (MSI/EXE): the data folder (%LOCALAPPDATA%\BullionAssetsManager) remains after uninstalling. Delete that folder if you no longer need it.
Files saved by automatic backup or export remain until you delete them.
8. Changes to this policy

If this policy changes, this page will be updated along with the "Last updated" date.

9. Contact

[dirtycherry32768@gmail.com]
