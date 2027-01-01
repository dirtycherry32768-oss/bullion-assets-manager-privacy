"""
紹介ページを、日本語と英語の別々のページに書き出す。
元は _build/template.html（両方の言葉が data-l で入っている）。
  英語 → app/index.html、日本語 → app/ja/index.html
"""
import json, re, pathlib
from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://dirtycherry32768-oss.github.io/bullion-assets-manager-privacy/app/"
SRC = (ROOT / "_build/template.html").read_text(encoding="utf-8")

META = {
    "en": dict(
        url=BASE,
        title="Bullion Assets Manager — gold & silver stack tracker, coin collection, 3D coin cards and PDF catalog search",
        desc="Track gold and silver coins and bullion with photos, live melt values and price alerts. Spin your coins in 3D and share cards or videos without showing their value. Search your own PDF coin catalogs by KM number. No account; data stays on your device. iPhone, iPad and Windows.",
        og_title="Bullion Assets Manager",
        og_desc="Know what your stack is worth, and show it off in 3D. Gold & silver tracker, coin collection and PDF catalog search — data stays on your device.",
        og_img=BASE + "media/og-en.jpg", locale="en_US",
        app_desc="Track gold and silver coins and bullion with photos, live melt values and price alerts, turn your coins into 3D cards and videos, and search your own PDF coin catalogs by KM number. Data stays on your device.",
        features=["Melt value from weight, fineness and live spot price", "Gold, silver, platinum and palladium", "3D coin viewer for round, oval and square pieces", "Showcase cards, GIFs and videos without prices", "Search your own PDF coin catalogs by KM number, country, date and denomination", "Price alerts", "Storage folders and QR labels", "Face ID and YubiKey lock, encrypted backups", "Inventory PDF for your family", "Optional AI identification with your own Gemini or OpenAI key"],
        video_name="Bullion Assets Manager: 3D coin cards", video_desc="Three showcase cards with spinning 3D coins, made in the app from the owner's coin photos.",
    ),
    "ja": dict(
        url=BASE + "ja/",
        title="コイン地金管理 Bullion Assets Manager｜金貨・銀貨の地金価値、3Dカード、PDFカタログ検索",
        desc="金貨・銀貨・地金を写真で記録し、金・銀・プラチナの相場から地金価値を自動計算。コインを3Dで回し、金額を出さずにカードや動画で共有。お持ちのPDFカタログをKM番号で検索。アカウント不要、記録は端末の中だけ。iPhone・iPad・Windows対応。",
        og_title="コイン地金管理 Bullion Assets Manager",
        og_desc="手元の金貨・銀貨、いまいくら？ 地金価値の計算、3Dのコインカード、PDFカタログ検索。記録は端末の中だけ。",
        og_img=BASE + "media/og-ja.jpg", locale="ja_JP",
        app_desc="金貨・銀貨・地金を写真で記録し、相場から地金価値を自動計算。コインを3Dのカードや動画にして共有でき、お持ちのPDFカタログをKM番号で検索できます。記録は端末の中だけに保存されます。",
        features=["重さ・品位・相場から地金価値を計算", "金・銀・プラチナ・パラジウム", "丸・楕円・角形のコインの3D表示", "金額の入らない見せる用のカード・GIF・動画", "お持ちのPDFカタログをKM番号・国・年号・額面で検索", "相場の通知", "保管場所のフォルダとQRラベル", "Face ID・YubiKeyでのロック、暗号化バックアップ", "家族への引き継ぎ用の財産目録PDF", "ご自身のGemini・OpenAIのキーによるAIでの推定（任意）"],
        video_name="Bullion Assets Manager：3Dのコインカード", video_desc="アプリで、持ち主が撮ったコインの写真から作った、3Dのコインが回る3枚のカード。",
    ),
}

def build(lang):
    m = META[lang]
    other = "ja" if lang == "en" else "en"
    soup = BeautifulSoup(SRC, "html.parser")
    # もう一方の言葉を取り除く（隠した文章を残さない）
    for el in soup.select(f'[data-l="{other}"]'):
        el.decompose()
    for el in soup.select(f'[data-l="{lang}"]'):
        del el["data-l"]
    soup.html["lang"] = lang
    head = soup.head
    def meta(attr, key, content):
        t = head.find("meta", attrs={attr: key})
        if t is None:
            t = soup.new_tag("meta", attrs={attr: key}); head.append(t)
        t["content"] = content
    head.title.string = m["title"]
    meta("name", "description", m["desc"])
    meta("property", "og:title", m["og_title"])
    meta("property", "og:description", m["og_desc"])
    meta("property", "og:image", m["og_img"])
    meta("property", "og:url", m["url"])
    meta("property", "og:locale", m["locale"])
    meta("property", "og:site_name", "Bullion Assets Manager")
    meta("name", "twitter:card", "summary_large_image")
    meta("name", "twitter:title", m["og_title"])
    meta("name", "twitter:description", m["og_desc"])
    meta("name", "twitter:image", m["og_img"])
    head.find("link", rel="canonical")["href"] = m["url"]
    for l, u in [("en", BASE), ("ja", BASE + "ja/"), ("x-default", BASE)]:
        head.append(soup.new_tag("link", rel="alternate", hreflang=l, href=u))
    if lang == "ja":
        # 日本語のページは app/ja/ にあるので、画像などは一つ上を見る
        head.insert(0, soup.new_tag("base", href="../"))
    # 構造化データ：アプリ・動画・よくある質問（画面に出ている質問と同じもの）
    faq = []
    for d in soup.select(".faq details"):
        q = d.summary.get_text(" ", strip=True); a = " ".join(p.get_text(" ", strip=True) for p in d.find_all("p"))
        faq.append({"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}})
    graph = [
        {"@type": "SoftwareApplication", "name": "Bullion Assets Manager", "alternateName": "コイン地金管理",
         "applicationCategory": "FinanceApplication", "operatingSystem": "iOS, iPadOS, Windows",
         "inLanguage": ["en", "ja", "de", "es"], "url": m["url"],
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
         "publisher": {"@type": "Organization", "name": "TYM software"},
         "downloadUrl": ["https://apps.apple.com/app/id6843788114", "https://apps.microsoft.com/detail/9P3BW03Z3GSB"],
         "screenshot": BASE + "media/cards-poster.webp", "featureList": m["features"], "description": m["app_desc"]},
        {"@type": "VideoObject", "name": m["video_name"], "description": m["video_desc"],
         "thumbnailUrl": BASE + "media/cards-poster.webp", "contentUrl": BASE + "media/cards.mp4",
         "uploadDate": "2027-01-01", "duration": "PT9S"},
        {"@type": "FAQPage", "mainEntity": faq},
    ]
    ld = head.find("script", type="application/ld+json")
    ld.string = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    # 言葉の切り替えは、もう一方のページへのリンクにする
    box = soup.select_one(".lang")
    box.clear()
    for l, name, href in [("en", "English", "./" if lang == "ja" else "./"), ("ja", "日本語", "ja/")]:
        a = soup.new_tag("a", href=href, hreflang=l, lang=l); a.string = name
        a["class"] = "on" if l == lang else ""
        if l == lang: a["aria-current"] = "page"
        box.append(a)
    html = str(soup)
    # 言葉はページで決まる。古いリンクの ?lang=ja は日本語のページへ送る
    html = re.sub(r"var saved = null;.*?var lang = [^\n]*\n",
                  "var lang = document.documentElement.lang;\n  "
                  + ("if (new URLSearchParams(location.search).get('lang') === 'ja') { location.replace('ja/'); return; }\n" if lang == "en" else "")
                  , html, count=1, flags=re.S)
    html = html.replace("try { localStorage.setItem('bam-lang', l); } catch (e) {}", "")
    out = ROOT / ("app/index.html" if lang == "en" else "app/ja/index.html")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print(out, len(html))

build("en"); build("ja")
