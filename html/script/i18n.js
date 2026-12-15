/* cast.architectural-n.net 多言語対応 (辞書式 i18n)
   - 文言はこのファイルの辞書に集約。静的HTMLは data-i18n 属性、
     JS生成文は castTr("key", {var: 値}) で引く。
   - 訳が無いキーは日本語にフォールバックするので、段階的に増やせる。
   - 言語の初期値: localStorage "cast-lang" > ブラウザ言語
     (ja 以外は en)。切替ボタンは #lang-toggle。
   - links.json / artists.json の title_en / description_en のような
     "_en" フィールドは locField() が言語に応じて拾う。
   - 言語を切り替えると document に "cast-langchange" イベントが飛ぶ。
     動的リスト (番組表・リクエスト等) は script.js 側で再描画する。 */
(function () {
  var DICT = {
    ja: {
      "doc.title": "ねるるの日常(健全版) — cast.architectural-n.net",
      "common.loading": "読み込み中…",
      "common.volume": "音量",
      "header.fxTitle": "演出エフェクト ON/OFF",
      "header.cmd": "⌘ コマンド",
      "header.cmdTitle": "コマンドを開く (Ctrl+K)",
      "share.label": "共有",
      "share.aria": "このページを共有する",
      "share.copied": "コピーしました",
      "share.failed": "コピーできませんでした",
      "hero.title": "ねるるの日常",
      "hero.sub": "AI がつくる、どこでも聴けるラジオ。長編番組とニュース、交通・天気スポットが24時間流れ続けます。",
      "hero.playAria": "再生 / 停止",
      "hero.checking": "現在の時間帯の番組を確認中…",
      "hero.now": "この時間は <b>{h}時〜「{title}」</b> の枠です",
      "hero.next": "次の長編は <b>{h}時〜「{title}」</b> です",
      "np.heading": "いま流れているもの",
      "np.modeBadge": "ALL DAY モード — 日中の「健全なものリスト」を終日放送中",
      "np.artAlt": "アートワーク",
      "np.lyrics": "歌詞",
      "np.next": "次: {song}",
      "np.listeners": "リスナー: {n}人",
      "np.error": "Now Playing を取得できませんでした",
      "pb.brand": "ねるるラジオ",
      "pb.expandAria": "全画面プレイヤーを開く",
      "pb.expandTitle": "全画面プレイヤー",
      "fs.aria": "全画面プレイヤー",
      "fs.closeAria": "閉じる",
      "cd.heading": "次の番組まで",
      "cd.note": "長編は毎日 12 / 15 / 18 / 21時。合間にネルラジニュース (10・11・13・14・16・17・19・20・22時)、毎時15分に交通情報、毎時45分に天気情報が入ります。",
      "cd.next": "次は {h}時〜「{title}」",
      "cd.nextSpot": "次のスポットは {time} の{label}（あと約{min}分）",
      "spot.traffic": "交通情報",
      "spot.weather": "天気情報",
      "content.headingNow": "いまの番組の内容",
      "content.headingNext": "次の番組の内容",
      "content.topics": "お題",
      "content.slotOpen": "（{h}時枠",
      "content.slotClose": "）",
      "content.akiba": "AKIBAピックアップ: ",
      "content.blogPickup": "ブログピックアップ: ",
      "content.friendPickup": "友人のブログ「{name}」: ",
      "content.dateParen": "（{date}）",
      "content.generated": "この内容は {time} に生成されました",
      "sched.heading": "週間編成 — 長編 12 / 15 / 18 / 21時",
      "sched.note": "実際に放送中の編成です。「将来」とある枠はテーマ番組を制作中で、いまはガジェットマニアを放送しています。",
      "sched.hour": "{h}時",
      "sched.planned": "将来: {name}（制作中）",
      "day.monThu": "月〜木",
      "day.fri": "金",
      "day.sat": "土",
      "day.sun": "日",
      "prog.blog": "ブログトーク",
      "prog.gadget": "ガジェットマニア",
      "prog.gadgetWeekend": "ガジェットマニア（週末版）",
      "prog.homeserver": "自鯖のある生活",
      "prog.homeserverHoliday": "自鯖のある生活（休日メンテ編）",
      "prog.neruru": "ねるるの日常",
      "prog.kantoWeekend": "土曜日、日曜日に行きたい！関東の魅力再発見！",
      "prog.reading": "朗読",
      "prog.kantoGuide": "関東お出かけガイド",
      "prog.lunch": "お昼、何食べる？",
      "prog.indie": "いま、このインディーズバンドが熱い！！！",
      "prog.sleepless": "ねるるの眠れない話",
      "req.heading": "曲のリクエスト",
      "req.note": "聴きたい曲を選んでリクエストできます。リクエストした曲は AutoDJ の順番に入り、しばらくすると流れます。同じ曲の再リクエストや連続リクエストには AzuraCast 側の制限があります。「試聴」ボタンで、その曲の頭30秒だけその場で聴けます。",
      "req.searchPh": "曲名・アーティストで検索",
      "req.searchAria": "リクエスト曲を検索",
      "req.chipsAria": "アーティストで絞り込み",
      "req.preview": "試聴",
      "req.stop": "停止",
      "req.done": "受付済み",
      "req.request": "リクエスト",
      "req.sending": "送信中…",
      "req.previewError": "この曲は試聴できませんでした",
      "req.previewLimit": "試聴は頭30秒までです。続きはリクエストでどうぞ。",
      "req.none": "条件に一致する曲がありません",
      "req.countAll": "リクエストできる曲は {n} 曲です",
      "req.countShown": "{n} 曲を表示しています",
      "req.all": "すべて",
      "req.noArtist": "アーティストなし",
      "req.accepted": "「{title}」のリクエストを受け付けました。順番が来たら流れます。",
      "req.rejected": "リクエストできませんでした (制限中の可能性があります)",
      "req.sendError": "送信に失敗しました。通信環境を確認してもう一度お試しください",
      "req.loadError": "曲リストを取得できませんでした",
      "links.heading": "リンク",
      "links.fallbackBlog": "ブログ「ねるると鍵鷺優の徒然日記」",
      "links.fallbackMain": "本家サイト",
      "links.fallbackPublic": "公開プレイヤー（リクエストはこちら）",
      "footer.credits": "番組の音声には VOICEVOX を使用しています: VOICEVOX:四国めたん / VOICEVOX:春日部つむぎ / VOICEVOX:ずんだもん / VOICEVOX:冥鳴ひまり / VOICEVOX:雨晴はう / VOICEVOX:夜語トバリ / VOICEVOX:九州そら / VOICEVOX:もち子さん / VOICEVOX:青山龍星",
      "footer.creditsPrefix": "番組の音声には VOICEVOX を使用しています: ",
      "artist.official": "公式サイト",
      "artist.link": "リンク",
      "cmd.aria": "コマンド",
      "cmd.title": "> コマンド",
      "cmd.placeholder": "コマンドを入力 (例: all-day)",
      "cmd.hint": "対応コマンド: <b>all-day</b> = 深夜の健全なものリストを終日流す / <b>normal</b> = 通常モードに戻す",
      "cmd.alreadyAllday": "すでに ALL DAY モードです",
      "cmd.alreadyNormal": "すでに通常モードです",
      "cmd.empty": "コマンドを入力してください (all-day / normal)",
      "cmd.unknown": "そのコマンドはありません。対応コマンド: all-day / normal",
      "warn.aria": "注意事項",
      "warn.title": "⚠ 注意事項！！！",
      "warn.li1": "日中に流れている「健全なものリスト」が、深夜も流れ続けます",
      "warn.li2": "All-Dayモード中は通常モードへのリクエストはできません",
      "warn.li3": "戻すときは、コマンドで <b>normal</b> と入力してください",
      "warn.cancel": "やめる",
      "warn.ok": "このまま切り替える"
    },
    en: {
      "doc.title": "Neruru's Daily Life (Wholesome Edition) — cast.architectural-n.net",
      "common.loading": "Loading…",
      "common.volume": "Volume",
      "header.fxTitle": "Toggle visual effects",
      "header.cmd": "⌘ Command",
      "header.cmdTitle": "Open command palette (Ctrl+K)",
      "share.label": "Share",
      "share.aria": "Share this page",
      "share.copied": "Link copied",
      "share.failed": "Couldn't copy the link",
      "hero.title": "Neruru's Daily Life",
      "hero.sub": "An AI-made radio you can listen to anywhere. Long-form programs, news, traffic and weather spots run around the clock.",
      "hero.playAria": "Play / Stop",
      "hero.checking": "Checking the current program…",
      "hero.now": "Now airing: <b>{title}</b> (from {h}:00 JST)",
      "hero.next": "Next long-form program: <b>{title}</b> at {h}:00 JST",
      "np.heading": "Now Playing",
      "np.modeBadge": "ALL DAY mode — the daytime \"wholesome playlist\" is on all day",
      "np.artAlt": "Artwork",
      "np.lyrics": "Lyrics",
      "np.next": "Next: {song}",
      "np.listeners": "Listeners: {n}",
      "np.error": "Couldn't load Now Playing",
      "pb.brand": "Neruru Radio",
      "pb.expandAria": "Open fullscreen player",
      "pb.expandTitle": "Fullscreen player",
      "fs.aria": "Fullscreen player",
      "fs.closeAria": "Close",
      "cd.heading": "Until the next program",
      "cd.note": "Long-form programs air daily at 12:00 / 15:00 / 18:00 / 21:00 JST. In between: Neru-Radio News (10, 11, 13, 14, 16, 17, 19, 20, 22:00), traffic at :15 and weather at :45 every hour.",
      "cd.next": "Next: {title} at {h}:00 JST",
      "cd.nextSpot": "Next spot: {label} at {time} (in about {min} min)",
      "spot.traffic": "Traffic Report",
      "spot.weather": "Weather Report",
      "content.headingNow": "About the current program",
      "content.headingNext": "About the next program",
      "content.topics": "Topics",
      "content.slotOpen": "({h}:00 slot",
      "content.slotClose": ")",
      "content.akiba": "AKIBA Pickup: ",
      "content.blogPickup": "Blog Pickup: ",
      "content.friendPickup": "Friend's blog \"{name}\": ",
      "content.dateParen": "({date})",
      "content.generated": "Generated at {time} JST",
      "sched.heading": "Weekly Schedule — Long-form at 12 / 15 / 18 / 21 JST",
      "sched.note": "This is the actual on-air schedule. Slots marked \"Coming soon\" are themed programs in production; Gadget Mania airs in their place for now.",
      "sched.hour": "{h}:00",
      "sched.planned": "Coming soon: {name} (in production)",
      "day.monThu": "Mon–Thu",
      "day.fri": "Fri",
      "day.sat": "Sat",
      "day.sun": "Sun",
      "prog.blog": "Blog Talk",
      "prog.gadget": "Gadget Mania",
      "prog.gadgetWeekend": "Gadget Mania (Weekend Edition)",
      "prog.homeserver": "Life with a Home Server",
      "prog.homeserverHoliday": "Life with a Home Server (Holiday Maintenance)",
      "prog.neruru": "Neruru's Daily Life",
      "prog.kantoWeekend": "Rediscovering Kanto: Weekend Getaways!",
      "prog.reading": "Reading Aloud",
      "prog.kantoGuide": "Kanto Day-Trip Guide",
      "prog.lunch": "What's for Lunch?",
      "prog.indie": "This Indie Band Is Hot Right Now!!!",
      "prog.sleepless": "Neruru's Sleepless Stories",
      "req.heading": "Song Requests",
      "req.note": "Pick a song to request it. Requested songs join the AutoDJ queue and play after a while. AzuraCast limits repeat and consecutive requests. Use the Preview button to hear the first 30 seconds of a song right here.",
      "req.searchPh": "Search by title or artist",
      "req.searchAria": "Search requestable songs",
      "req.chipsAria": "Filter by artist",
      "req.preview": "Preview",
      "req.stop": "Stop",
      "req.done": "Requested",
      "req.request": "Request",
      "req.sending": "Sending…",
      "req.previewError": "Couldn't preview this song",
      "req.previewLimit": "Preview is limited to the first 30 seconds. Request the song to hear the rest.",
      "req.none": "No songs match your filter",
      "req.countAll": "{n} songs available to request",
      "req.countShown": "Showing {n} songs",
      "req.all": "All",
      "req.noArtist": "Unknown artist",
      "req.accepted": "Requested \"{title}\". It will play when its turn comes.",
      "req.rejected": "Request failed (you may be rate-limited)",
      "req.sendError": "Failed to send. Please check your connection and try again.",
      "req.loadError": "Couldn't load the song list",
      "links.heading": "Links",
      "links.fallbackBlog": "Blog (Japanese)",
      "links.fallbackMain": "Main site",
      "links.fallbackPublic": "Public player (requests here)",
      "footer.credits": "Program voices are generated with VOICEVOX: Shikoku Metan / Kasukabe Tsumugi / Zundamon / Meimei Himari / Amehare Hau / Yogataru Tobari / Kyushu Sora / Mochiko-san / Aoyama Ryusei",
      "footer.creditsPrefix": "Program voices are generated with ",
      "artist.official": "Official site",
      "artist.link": "Link",
      "cmd.aria": "Command",
      "cmd.title": "> Command",
      "cmd.placeholder": "Type a command (e.g. all-day)",
      "cmd.hint": "Commands: <b>all-day</b> = play the late-night wholesome playlist all day / <b>normal</b> = back to normal mode",
      "cmd.alreadyAllday": "Already in ALL DAY mode",
      "cmd.alreadyNormal": "Already in normal mode",
      "cmd.empty": "Please enter a command (all-day / normal)",
      "cmd.unknown": "Unknown command. Available: all-day / normal",
      "warn.aria": "Please note",
      "warn.title": "⚠ Please note!!!",
      "warn.li1": "The daytime \"wholesome playlist\" will keep playing through the night",
      "warn.li2": "While in All-Day mode, you can't request songs for normal mode",
      "warn.li3": "To switch back, enter the <b>normal</b> command",
      "warn.cancel": "Cancel",
      "warn.ok": "Switch anyway"
    }
  };

  var lang = "ja";
  try {
    var saved = localStorage.getItem("cast-lang");
    if (saved === "ja" || saved === "en") lang = saved;
    else if (!/^ja/i.test(navigator.language || "ja")) lang = "en";
  } catch (e) {}

  function tr(key, vars) {
    var s = (DICT[lang] && DICT[lang][key]) || DICT.ja[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(String(vars[k]));
      });
    }
    return s;
  }

  // links.json / artists.json の "_en" フィールドを言語に応じて拾う
  function locField(obj, field) {
    if (!obj) return "";
    var en = obj[field + "_en"];
    return (lang === "en" && en) ? en : (obj[field] || "");
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.title = tr("doc.title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = tr(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = tr(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = tr(el.getAttribute("data-i18n-placeholder"));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.title = tr(el.getAttribute("data-i18n-title"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", tr(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.alt = tr(el.getAttribute("data-i18n-alt"));
    });
    var btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "ja" ? "EN" : "日本語";
  }

  function setCastLang(next) {
    if (next !== "ja" && next !== "en") return;
    lang = next;
    window.castLang = lang;
    try { localStorage.setItem("cast-lang", lang); } catch (e) {}
    applyI18n();
    document.dispatchEvent(new CustomEvent("cast-langchange", { detail: { lang: lang } }));
  }

  window.castTr = tr;
  window.locField = locField;
  window.setCastLang = setCastLang;
  window.castLang = lang;

  var btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      setCastLang(lang === "ja" ? "en" : "ja");
    });
  }
  applyI18n();
})();
