# Store Listing Translations

Both store listings in every locale the packages ship besides English, for stores that ask for a listing per language. Opera, for one, takes its language list from the package's `_locales` and wants a Summary and a Description in each. The English text is in [store-listing-copy.md](store-listing-copy.md).

- Name and Summary: the locale's `appName` and `appDescription` from the package; stores that read the manifest fill them in on their own.
- Description: a shorter version of the English listing.
- Changelog: the notes of the first version in the stores.

## Chinese (Simplified) (zh_CN)

### Kanbonk (zh_CN)

Summary:

```text
浏览器中的本地看板：数据保存在扩展中，无需云端即可与电脑和手机同步。
```

Description:

```text
Kanbonk 是一款把数据保存在浏览器中的看板工具。无需账号，没有云端，也没有服务器。

列表、卡片和分区，清单、日期、标签、评论和附件。可以用日历、表格或关系图查看看板，并搜索所有看板。回收站保留 30 天，另有修改历史和自动备份。

设备之间直接同步：通过 Wi-Fi、互联网或加密文件。可以从 Trello 导入看板。

AI 助手是可选功能，使用你自己的密钥。没有广告，没有跟踪器，没有统计分析。

隐私政策：https://kanbonk.com/privacy
源代码：https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (zh_CN)

Name:

```text
Kanbonk Trello 导入
```

Summary:

```text
将 Trello 看板连同所有文件导出供 Kanbonk 使用，并允许 localhost 上的 Kanbonk 获取 Trello 附件。
```

Description:

```text
把 Trello 看板及其所有文件保存为一个 ZIP 压缩包，可导入 Kanbonk。

在 trello.com 打开看板，点击右下角面板中的“导出看板”，然后在 Kanbonk 中选择该压缩包。其中包含卡片、全部评论历史和附件。

仅在 trello.com 上使用你已登录的账号工作，不会向开发者发送任何内容。独立项目，与 Atlassian 无关。

隐私政策：https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
源代码：https://github.com/khasky/kanbonk
```

### Changelog (zh_CN)

```text
首次发布。
```

## Chinese (Traditional) (zh_TW)

### Kanbonk (zh_TW)

Summary:

```text
瀏覽器中的本機看板：資料保存在擴充功能中，無須雲端即可與電腦和手機同步。
```

Description:

```text
Kanbonk 是一款把資料保存在瀏覽器中的看板工具。不需要帳號，沒有雲端，也沒有伺服器。

清單、卡片和分區，待辦清單、日期、標籤、留言和附件。可以用行事曆、表格或關係圖檢視看板，並搜尋所有看板。垃圾桶保留 30 天，另有修改記錄和自動備份。

裝置之間直接同步：透過 Wi-Fi、網際網路或加密檔案。可以從 Trello 匯入看板。

AI 助理是選用功能，使用你自己的金鑰。沒有廣告，沒有追蹤器，沒有統計分析。

隱私權政策：https://kanbonk.com/privacy
原始碼：https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (zh_TW)

Name:

```text
Kanbonk Trello 匯入
```

Summary:

```text
將 Trello 看板連同所有檔案匯出供 Kanbonk 使用，並讓 localhost 上的 Kanbonk 取得 Trello 附件。
```

Description:

```text
把 Trello 看板及其所有檔案儲存為一個 ZIP 壓縮檔，可匯入 Kanbonk。

在 trello.com 開啟看板，按下右下角面板中的「匯出看板」，然後在 Kanbonk 中選擇該壓縮檔。其中包含卡片、完整的留言記錄和附件。

僅在 trello.com 上使用你已登入的帳號運作，不會向開發者傳送任何內容。獨立專案，與 Atlassian 無關。

隱私權政策：https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
原始碼：https://github.com/khasky/kanbonk
```

### Changelog (zh_TW)

```text
首次發布。
```

## Czech (cs)

### Kanbonk (cs)

Summary:

```text
Lokální kanbanové tabule v prohlížeči: data zůstávají v rozšíření a synchronizují se s počítačem a telefonem bez cloudu.
```

Description:

```text
Kanbonk je kanbanová nástěnka, která uchovává vaše data v prohlížeči. Bez účtu, bez cloudu, bez serveru.

Seznamy, karty a zóny, kontrolní seznamy, termíny, štítky, komentáře a přílohy. Zobrazení jako kalendář, tabulka nebo graf a hledání ve všech nástěnkách. Koš na 30 dní, historie změn a automatické zálohy.

Zařízení se synchronizují přímo mezi sebou: přes Wi-Fi, přes internet nebo šifrovaným souborem. Nástěnky lze importovat z Trella.

Asistent AI je volitelný a používá váš vlastní klíč. Žádné reklamy, žádné sledování, žádná analytika.

Zásady ochrany soukromí: https://kanbonk.com/privacy
Zdrojový kód: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (cs)

Name:

```text
Kanbonk: import z Trella
```

Summary:

```text
Exportuje nástěnku Trello se všemi soubory pro Kanbonk a umožňuje Kanbonku na localhostu stahovat přílohy z Trella.
```

Description:

```text
Uloží nástěnku Trello se všemi soubory do jednoho archivu ZIP, který lze importovat do Kanbonku.

Otevřete nástěnku na trello.com, v panelu vpravo dole stiskněte „Exportovat nástěnku“ a archiv pak vyberte v Kanbonku. Obsahuje karty, celou historii komentářů a přílohy.

Funguje jen na trello.com s účtem, ke kterému jste přihlášeni, a vývojáři nic neodesílá. Nezávislý projekt, který není spojen se společností Atlassian.

Zásady ochrany soukromí: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Zdrojový kód: https://github.com/khasky/kanbonk
```

### Changelog (cs)

```text
První vydání.
```

## Dutch (nl)

### Kanbonk (nl)

Summary:

```text
Lokale Kanban-borden in je browser: gegevens blijven in de extensie en synchroniseren zonder cloud met je computer en telefoon.
```

Description:

```text
Kanbonk is een kanbanbord dat je gegevens in de browser bewaart. Geen account, geen cloud, geen server.

Lijsten, kaarten en zones, checklists, datums, labels, reacties en bijlagen. Weergave als kalender, tabel of graaf en zoeken in alle borden. Een prullenbak van 30 dagen, wijzigingsgeschiedenis en automatische back-ups.

Apparaten synchroniseren rechtstreeks met elkaar: via wifi, via internet of met een versleuteld bestand. Borden kun je uit Trello importeren.

De AI-assistent is optioneel en gebruikt je eigen sleutel. Geen advertenties, geen trackers, geen analyse.

Privacybeleid: https://kanbonk.com/privacy
Broncode: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (nl)

Name:

```text
Kanbonk Trello-import
```

Summary:

```text
Exporteert een Trello-bord met alle bestanden voor Kanbonk en laat Kanbonk op localhost Trello-bijlagen ophalen.
```

Description:

```text
Slaat een Trello-bord met alle bestanden op in één ZIP-archief dat Kanbonk kan importeren.

Open een bord op trello.com, klik op ‘Bord exporteren’ in het paneel rechtsonder en kies het archief daarna in Kanbonk. Het bevat de kaarten, alle reacties en de bijlagen.

Werkt alleen op trello.com, met het account waarmee je bent ingelogd, en stuurt niets naar de ontwikkelaar. Een onafhankelijk project, niet verbonden aan Atlassian.

Privacybeleid: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Broncode: https://github.com/khasky/kanbonk
```

### Changelog (nl)

```text
Eerste release.
```

## Finnish (fi)

### Kanbonk (fi)

Summary:

```text
Paikalliset Kanban-taulut selaimessa: tiedot pysyvät laajennuksessa ja synkronoituvat tietokoneen ja puhelimen kanssa ilman pilveä.
```

Description:

```text
Kanbonk on kanban-taulu, joka säilyttää tietosi selaimessa. Ei tiliä, ei pilveä, ei palvelinta.

Listat, kortit ja vyöhykkeet, tarkistuslistat, päivämäärät, tunnisteet, kommentit ja liitteet. Kalenteri-, taulukko- ja verkkonäkymä sekä haku kaikista tauluista. Roskakori 30 päivää, muutoshistoria ja automaattiset varmuuskopiot.

Laitteet synkronoituvat suoraan keskenään: Wi-Fi-verkossa, internetin kautta tai salatulla tiedostolla. Taulut voi tuoda Trellosta.

Tekoälyavustaja on valinnainen ja käyttää omaa avaintasi. Ei mainoksia, ei seurantaa, ei analytiikkaa.

Tietosuojakäytäntö: https://kanbonk.com/privacy
Lähdekoodi: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (fi)

Name:

```text
Kanbonk Trello -tuonti
```

Summary:

```text
Vie Trello-taulun kaikkine tiedostoineen Kanbonkiin ja antaa localhostissa toimivan Kanbonkin hakea Trellon liitteitä.
```

Description:

```text
Tallentaa Trello-taulun kaikkine tiedostoineen yhdeksi ZIP-arkistoksi, jonka voi tuoda Kanbonkiin.

Avaa taulu osoitteessa trello.com, paina oikean alakulman paneelissa ”Vie taulu” ja valitse arkisto sitten Kanbonkissa. Se sisältää kortit, koko kommenttihistorian ja liitteet.

Toimii vain trello.comissa sillä tilillä, jolla olet kirjautunut, eikä lähetä mitään kehittäjälle. Itsenäinen projekti, joka ei liity Atlassianiin.

Tietosuojakäytäntö: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Lähdekoodi: https://github.com/khasky/kanbonk
```

### Changelog (fi)

```text
Ensimmäinen julkaisu.
```

## French (fr)

### Kanbonk (fr)

Summary:

```text
Tableaux Kanban locaux dans le navigateur : les données restent dans l’extension et se synchronisent sans cloud avec PC et mobile.
```

Description:

```text
Kanbonk est un tableau Kanban qui garde vos données dans le navigateur. Sans compte, sans cloud, sans serveur.

Listes, cartes et zones, checklists, dates, étiquettes, commentaires et pièces jointes. Vues calendrier, tableau et graphe, et recherche dans tous les tableaux. Corbeille de 30 jours, historique des modifications et sauvegardes automatiques.

Les appareils se synchronisent directement entre eux : par Wi-Fi, par Internet ou avec un fichier chiffré. Les tableaux Trello peuvent être importés.

L’assistant IA est facultatif et utilise votre propre clé. Pas de publicité, pas de traceurs, pas de statistiques.

Politique de confidentialité : https://kanbonk.com/privacy
Code source : https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (fr)

Name:

```text
Kanbonk – Import Trello
```

Summary:

```text
Exporte un tableau Trello et ses fichiers pour Kanbonk et permet à Kanbonk sur localhost de récupérer les pièces jointes Trello.
```

Description:

```text
Enregistre un tableau Trello avec tous ses fichiers dans une seule archive ZIP que Kanbonk peut importer.

Ouvrez un tableau sur trello.com, cliquez sur « Exporter le tableau » dans le panneau en bas à droite, puis choisissez l’archive dans Kanbonk. Elle contient les cartes, tout l’historique des commentaires et les pièces jointes.

Fonctionne uniquement sur trello.com, avec le compte auquel vous êtes connecté, et n’envoie rien au développeur. Projet indépendant, sans lien avec Atlassian.

Politique de confidentialité : https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Code source : https://github.com/khasky/kanbonk
```

### Changelog (fr)

```text
Première version.
```

## German (de)

### Kanbonk (de)

Summary:

```text
Lokale Kanban-Boards im Browser: Die Daten bleiben in der Erweiterung und synchronisieren sich ohne Cloud mit Computer und Handy.
```

Description:

```text
Kanbonk ist ein Kanban-Board, das deine Daten im Browser behält. Kein Konto, keine Cloud, kein Server.

Listen, Karten und Zonen, Checklisten, Termine, Labels, Kommentare und Anhänge. Ansichten als Kalender, Tabelle oder Graph und eine Suche über alle Boards. Dazu ein Papierkorb für 30 Tage, ein Änderungsverlauf und automatische Backups.

Geräte synchronisieren sich direkt miteinander: über WLAN, über das Internet oder mit einer verschlüsselten Datei. Boards lassen sich aus Trello importieren.

Der KI-Assistent ist optional und nutzt deinen eigenen Schlüssel. Keine Werbung, keine Tracker, keine Analyse.

Datenschutzerklärung: https://kanbonk.com/privacy
Quellcode: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (de)

Name:

```text
Kanbonk Trello-Import
```

Summary:

```text
Exportiert ein Trello-Board mit allen Dateien für Kanbonk und lässt Kanbonk auf localhost Trello-Anhänge abrufen.
```

Description:

```text
Speichert ein Trello-Board mit allen Dateien in einem ZIP-Archiv, das Kanbonk importieren kann.

Öffne ein Board auf trello.com, klicke im Panel unten rechts auf „Board exportieren“ und wähle das Archiv danach in Kanbonk aus. Es enthält die Karten, alle Kommentare und die Anhänge.

Funktioniert nur auf trello.com mit dem Konto, bei dem du angemeldet bist, und sendet nichts an den Entwickler. Ein unabhängiges Projekt ohne Verbindung zu Atlassian.

Datenschutzerklärung: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Quellcode: https://github.com/khasky/kanbonk
```

### Changelog (de)

```text
Erste Veröffentlichung.
```

## Hungarian (hu)

### Kanbonk (hu)

Summary:

```text
Helyi Kanban-táblák a böngészőben: az adatok a bővítményben maradnak, és felhő nélkül szinkronizálódnak gépével és telefonjával.
```

Description:

```text
A Kanbonk egy kanbantábla, amely a böngészőben tartja az adataidat. Nincs fiók, nincs felhő, nincs szerver.

Listák, kártyák és zónák, ellenőrzőlisták, határidők, címkék, hozzászólások és mellékletek. Naptár-, táblázat- és gráfnézet, keresés az összes táblában. 30 napos kuka, változási előzmények és automatikus biztonsági mentések.

Az eszközök közvetlenül egymással szinkronizálnak: Wi-Fin, interneten vagy titkosított fájllal. A táblák a Trellóból is importálhatók.

Az AI-asszisztens nem kötelező, és a saját kulcsodat használja. Nincs reklám, nincs nyomkövetés, nincs analitika.

Adatvédelmi irányelvek: https://kanbonk.com/privacy
Forráskód: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (hu)

Name:

```text
Kanbonk – Trello-importálás
```

Summary:

```text
Trello-táblát exportál minden fájljával a Kanbonkhoz, és engedi, hogy a localhoston futó Kanbonk letöltse a Trello-mellékleteket.
```

Description:

```text
Egy Trello-táblát az összes fájljával egyetlen ZIP-archívumba ment, amelyet a Kanbonk importálni tud.

Nyiss meg egy táblát a trello.com oldalon, kattints a jobb alsó panelen a „Tábla exportálása” gombra, majd válaszd ki az archívumot a Kanbonkban. Benne vannak a kártyák, a hozzászólások teljes előzménye és a mellékletek.

Csak a trello.com oldalon működik azzal a fiókkal, amelybe be vagy jelentkezve, és semmit nem küld a fejlesztőnek. Független projekt, nem áll kapcsolatban az Atlassiannel.

Adatvédelmi irányelvek: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Forráskód: https://github.com/khasky/kanbonk
```

### Changelog (hu)

```text
Első kiadás.
```

## Italian (it)

### Kanbonk (it)

Summary:

```text
Bacheche Kanban locali nel browser: i dati restano nell'estensione e si sincronizzano con computer e telefono senza cloud.
```

Description:

```text
Kanbonk è una bacheca Kanban che conserva i tuoi dati nel browser. Nessun account, nessun cloud, nessun server.

Liste, schede e zone, checklist, date, etichette, commenti e allegati. Viste calendario, tabella e grafo e ricerca in tutte le bacheche. Cestino di 30 giorni, cronologia delle modifiche e backup automatici.

I dispositivi si sincronizzano direttamente tra loro: via Wi-Fi, via internet o con un file cifrato. Le bacheche si possono importare da Trello.

L’assistente IA è facoltativo e usa la tua chiave. Niente pubblicità, niente tracker, niente statistiche.

Informativa sulla privacy: https://kanbonk.com/privacy
Codice sorgente: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (it)

Name:

```text
Kanbonk – Importazione da Trello
```

Summary:

```text
Esporta una bacheca Trello con tutti i file per Kanbonk e consente a Kanbonk su localhost di scaricare gli allegati di Trello.
```

Description:

```text
Salva una bacheca Trello con tutti i suoi file in un unico archivio ZIP che Kanbonk può importare.

Apri una bacheca su trello.com, premi «Esporta bacheca» nel pannello in basso a destra e poi scegli l’archivio in Kanbonk. Contiene le schede, l’intera cronologia dei commenti e gli allegati.

Funziona solo su trello.com, con l’account a cui hai effettuato l’accesso, e non invia nulla allo sviluppatore. Progetto indipendente, non affiliato ad Atlassian.

Informativa sulla privacy: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Codice sorgente: https://github.com/khasky/kanbonk
```

### Changelog (it)

```text
Prima versione.
```

## Japanese (ja)

### Kanbonk (ja)

Summary:

```text
ブラウザで使えるローカルのカンバンボード。データは拡張機能内に保存され、クラウドを使わずにパソコンやスマートフォンと同期します。
```

Description:

```text
Kanbonk は、データをブラウザ内に保存するカンバンボードです。アカウントもクラウドもサーバーも要りません。

リスト、カード、ゾーン、チェックリスト、日付、ラベル、コメント、添付ファイル。カレンダー、表、グラフで表示でき、すべてのボードを横断して検索できます。30 日間のゴミ箱、変更履歴、自動バックアップも備えています。

デバイス同士が Wi-Fi、インターネット、または暗号化ファイルで直接同期します。Trello のボードもインポートできます。

AI アシスタントは任意で、ご自身のキーを使います。広告、トラッカー、アクセス解析はありません。

プライバシーポリシー：https://kanbonk.com/privacy
ソースコード：https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (ja)

Name:

```text
Kanbonk Trello インポート
```

Summary:

```text
Trello ボードをすべてのファイルとともに Kanbonk 用にエクスポートし、localhost の Kanbonk が Trello の添付ファイルを取得できるようにします。
```

Description:

```text
Trello のボードをすべてのファイルとともに 1 つの ZIP アーカイブに保存し、Kanbonk にインポートできるようにします。

trello.com でボードを開き、右下のパネルで「ボードをエクスポート」を押してから、Kanbonk でアーカイブを選びます。カード、コメントの全履歴、添付ファイルが含まれます。

trello.com でのみ、ログイン中のアカウントを使って動作し、開発者には何も送信しません。Atlassian とは関係のない独立したプロジェクトです。

プライバシーポリシー：https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
ソースコード：https://github.com/khasky/kanbonk
```

### Changelog (ja)

```text
最初のリリース。
```

## Norwegian (no)

### Kanbonk (no)

Summary:

```text
Lokale Kanban-tavler i nettleseren: dataene blir i utvidelsen og synkroniseres med datamaskinen og telefonen uten sky.
```

Description:

```text
Kanbonk er en kanbantavle som beholder dataene dine i nettleseren. Ingen konto, ingen sky, ingen server.

Lister, kort og soner, sjekklister, datoer, etiketter, kommentarer og vedlegg. Visning som kalender, tabell eller graf og søk i alle tavler. Papirkurv i 30 dager, endringshistorikk og automatiske sikkerhetskopier.

Enhetene synkroniserer direkte med hverandre: over Wi-Fi, over internett eller med en kryptert fil. Tavler kan importeres fra Trello.

KI-assistenten er valgfri og bruker din egen nøkkel. Ingen annonser, ingen sporing, ingen analyse.

Personvernerklæring: https://kanbonk.com/privacy
Kildekode: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (no)

Name:

```text
Kanbonk Trello-import
```

Summary:

```text
Eksporterer en Trello-tavle med alle filer til Kanbonk og lar Kanbonk på localhost hente Trello-vedlegg.
```

Description:

```text
Lagrer en Trello-tavle med alle filene i ett ZIP-arkiv som Kanbonk kan importere.

Åpne en tavle på trello.com, trykk på «Eksporter tavle» i panelet nederst til høyre, og velg deretter arkivet i Kanbonk. Det inneholder kortene, hele kommentarhistorikken og vedleggene.

Fungerer bare på trello.com, med kontoen du er logget inn på, og sender ingenting til utvikleren. Et uavhengig prosjekt uten tilknytning til Atlassian.

Personvernerklæring: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Kildekode: https://github.com/khasky/kanbonk
```

### Changelog (no)

```text
Første utgivelse.
```

## Polish (pl)

### Kanbonk (pl)

Summary:

```text
Lokalne tablice Kanban w przeglądarce: dane zostają w rozszerzeniu i synchronizują się z komputerem i telefonem bez chmury.
```

Description:

```text
Kanbonk to tablica kanban, która przechowuje dane w przeglądarce. Bez konta, bez chmury, bez serwera.

Listy, karty i strefy, listy zadań, terminy, etykiety, komentarze i załączniki. Widok kalendarza, tabeli i grafu oraz wyszukiwanie we wszystkich tablicach. Kosz na 30 dni, historia zmian i automatyczne kopie zapasowe.

Urządzenia synchronizują się bezpośrednio ze sobą: przez Wi-Fi, przez internet lub zaszyfrowanym plikiem. Tablice można zaimportować z Trello.

Asystent AI jest opcjonalny i korzysta z Twojego własnego klucza. Bez reklam, bez śledzenia, bez analityki.

Polityka prywatności: https://kanbonk.com/privacy
Kod źródłowy: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (pl)

Name:

```text
Kanbonk – import z Trello
```

Summary:

```text
Eksportuje tablicę Trello ze wszystkimi plikami do Kanbonk i pozwala Kanbonk na localhost pobierać załączniki z Trello.
```

Description:

```text
Zapisuje tablicę Trello ze wszystkimi plikami w jednym archiwum ZIP, które można zaimportować do Kanbonka.

Otwórz tablicę na trello.com, kliknij „Eksportuj tablicę” w panelu w prawym dolnym rogu, a potem wybierz archiwum w Kanbonku. Zawiera karty, całą historię komentarzy i załączniki.

Działa tylko na trello.com, na koncie, na którym jesteś zalogowany, i niczego nie wysyła do twórcy. Niezależny projekt, niezwiązany z firmą Atlassian.

Polityka prywatności: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Kod źródłowy: https://github.com/khasky/kanbonk
```

### Changelog (pl)

```text
Pierwsze wydanie.
```

## Portuguese (Brazil) (pt_BR)

### Kanbonk (pt_BR)

Summary:

```text
Quadros Kanban locais no navegador: os dados ficam na extensão e sincronizam com seu computador e celular sem nuvem.
```

Description:

```text
O Kanbonk é um quadro Kanban que guarda seus dados no navegador. Sem conta, sem nuvem, sem servidor.

Listas, cartões e zonas, checklists, datas, etiquetas, comentários e anexos. Visualização em calendário, tabela ou grafo e busca em todos os quadros. Lixeira de 30 dias, histórico de alterações e backups automáticos.

Os dispositivos sincronizam diretamente entre si: por Wi-Fi, pela internet ou com um arquivo criptografado. Você pode importar quadros do Trello.

O assistente de IA é opcional e usa sua própria chave. Sem anúncios, sem rastreadores, sem análise de uso.

Política de privacidade: https://kanbonk.com/privacy
Código-fonte: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (pt_BR)

Name:

```text
Kanbonk – Importação do Trello
```

Summary:

```text
Exporta um quadro do Trello com todos os arquivos para o Kanbonk e permite que o Kanbonk no localhost baixe anexos do Trello.
```

Description:

```text
Salva um quadro do Trello com todos os arquivos em um único ZIP que o Kanbonk pode importar.

Abra um quadro em trello.com, clique em “Exportar quadro” no painel do canto inferior direito e depois escolha o arquivo no Kanbonk. Ele contém os cartões, todo o histórico de comentários e os anexos.

Funciona apenas em trello.com, com a conta em que você está conectado, e não envia nada ao desenvolvedor. Projeto independente, sem vínculo com a Atlassian.

Política de privacidade: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Código-fonte: https://github.com/khasky/kanbonk
```

### Changelog (pt_BR)

```text
Primeira versão.
```

## Russian (ru)

### Kanbonk (ru)

Summary:

```text
Локальные канбан-доски в браузере: данные остаются в расширении и синхронизируются с компьютером и телефоном без облака.
```

Description:

```text
Kanbonk — канбан-доска, которая хранит данные в браузере. Без аккаунта, без облака, без сервера.

Списки, карточки и зоны, чек-листы, сроки, метки, комментарии и вложения. Просмотр в виде календаря, таблицы или графа и поиск по всем доскам. Корзина на 30 дней, история изменений и автоматические резервные копии.

Устройства синхронизируются напрямую: по Wi-Fi, через интернет или зашифрованным файлом. Доски можно импортировать из Trello.

ИИ-ассистент подключается по желанию и работает с вашим ключом. Без рекламы, трекеров и аналитики.

Политика конфиденциальности: https://kanbonk.com/privacy
Исходный код: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (ru)

Name:

```text
Kanbonk: импорт из Trello
```

Summary:

```text
Экспортирует доску Trello со всеми файлами для Kanbonk и позволяет Kanbonk на localhost скачивать вложения Trello.
```

Description:

```text
Сохраняет доску Trello со всеми файлами в один ZIP-архив, который можно импортировать в Kanbonk.

Откройте доску на trello.com, нажмите «Экспортировать доску» на панели справа внизу, а затем выберите архив в Kanbonk. В нём карточки, вся история комментариев и вложения.

Работает только на trello.com, с аккаунтом, в который вы вошли, и ничего не отправляет разработчику. Независимый проект, не связанный с Atlassian.

Политика конфиденциальности: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Исходный код: https://github.com/khasky/kanbonk
```

### Changelog (ru)

```text
Первый выпуск.
```

## Spanish (es)

### Kanbonk (es)

Summary:

```text
Tableros Kanban locales en tu navegador: los datos se quedan en la extensión y se sincronizan con tu ordenador y móvil sin nube.
```

Description:

```text
Kanbonk es un tablero Kanban que guarda tus datos en el navegador. Sin cuenta, sin nube, sin servidor.

Listas, tarjetas y zonas, checklists, fechas, etiquetas, comentarios y adjuntos. Vistas de calendario, tabla y grafo, y búsqueda en todos los tableros. Papelera de 30 días, historial de cambios y copias de seguridad automáticas.

Los dispositivos se sincronizan directamente entre sí: por Wi-Fi, por internet o con un archivo cifrado. Puedes importar tableros de Trello.

El asistente de IA es opcional y usa tu propia clave. Sin anuncios, sin rastreadores, sin analíticas.

Política de privacidad: https://kanbonk.com/privacy
Código fuente: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (es)

Name:

```text
Kanbonk: importación de Trello
```

Summary:

```text
Exporta un tablero de Trello con todos sus archivos para Kanbonk y permite que Kanbonk en localhost descargue adjuntos de Trello.
```

Description:

```text
Guarda un tablero de Trello con todos sus archivos en un único ZIP que Kanbonk puede importar.

Abre un tablero en trello.com, pulsa «Exportar tablero» en el panel de la esquina inferior derecha y elige después el archivo en Kanbonk. Contiene las tarjetas, todo el historial de comentarios y los adjuntos.

Solo funciona en trello.com, con la cuenta en la que has iniciado sesión, y no envía nada al desarrollador. Proyecto independiente, sin relación con Atlassian.

Política de privacidad: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Código fuente: https://github.com/khasky/kanbonk
```

### Changelog (es)

```text
Primera versión.
```

## Swedish (sv)

### Kanbonk (sv)

Summary:

```text
Lokala Kanban-tavlor i webbläsaren: data stannar i tillägget och synkas med datorn och telefonen utan moln.
```

Description:

```text
Kanbonk är en kanbantavla som behåller dina data i webbläsaren. Inget konto, inget moln, ingen server.

Listor, kort och zoner, checklistor, datum, etiketter, kommentarer och bilagor. Visa tavlan som kalender, tabell eller graf och sök i alla tavlor. Papperskorg i 30 dagar, ändringshistorik och automatiska säkerhetskopior.

Enheterna synkroniserar direkt med varandra: över wifi, över internet eller med en krypterad fil. Tavlor kan importeras från Trello.

AI-assistenten är valfri och använder din egen nyckel. Inga annonser, ingen spårning, ingen analys.

Integritetspolicy: https://kanbonk.com/privacy
Källkod: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (sv)

Name:

```text
Kanbonk Trello-import
```

Summary:

```text
Exporterar en Trello-tavla med alla filer till Kanbonk och låter Kanbonk på localhost hämta Trello-bilagor.
```

Description:

```text
Sparar en Trello-tavla med alla filer i ett enda ZIP-arkiv som Kanbonk kan importera.

Öppna en tavla på trello.com, klicka på ”Exportera tavla” i panelen längst ned till höger och välj sedan arkivet i Kanbonk. Det innehåller korten, hela kommentarshistoriken och bilagorna.

Fungerar bara på trello.com, med kontot du är inloggad på, och skickar ingenting till utvecklaren. Ett fristående projekt utan koppling till Atlassian.

Integritetspolicy: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Källkod: https://github.com/khasky/kanbonk
```

### Changelog (sv)

```text
Första versionen.
```

## Thai (th)

### Kanbonk (th)

Summary:

```text
บอร์ด Kanban ในเครื่องบนเบราว์เซอร์ของคุณ: ข้อมูลอยู่ในส่วนขยายและซิงค์กับคอมพิวเตอร์และโทรศัพท์โดยไม่ต้องใช้คลาวด์
```

Description:

```text
Kanbonk คือบอร์ดคัมบังที่เก็บข้อมูลของคุณไว้ในเบราว์เซอร์ ไม่ต้องมีบัญชี ไม่มีคลาวด์ ไม่มีเซิร์ฟเวอร์

มีรายการ การ์ด และโซน เช็กลิสต์ วันที่ ป้ายกำกับ ความคิดเห็น และไฟล์แนบ ดูบอร์ดเป็นปฏิทิน ตาราง หรือกราฟ และค้นหาได้ทุกบอร์ด พร้อมถังขยะที่เก็บไว้ 30 วัน ประวัติการเปลี่ยนแปลง และการสำรองข้อมูลอัตโนมัติ

อุปกรณ์ซิงค์กันโดยตรงผ่าน Wi-Fi อินเทอร์เน็ต หรือไฟล์ที่เข้ารหัส และนำเข้าบอร์ดจาก Trello ได้

ผู้ช่วย AI เป็นตัวเลือกเสริมและใช้คีย์ของคุณเอง ไม่มีโฆษณา ไม่มีตัวติดตาม ไม่มีการวิเคราะห์การใช้งาน

นโยบายความเป็นส่วนตัว: https://kanbonk.com/privacy
ซอร์สโค้ด: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (th)

Name:

```text
Kanbonk – นำเข้าจาก Trello
```

Summary:

```text
ส่งออกบอร์ด Trello พร้อมไฟล์ทั้งหมดสำหรับ Kanbonk และให้ Kanbonk บน localhost ดึงไฟล์แนบจาก Trello ได้
```

Description:

```text
บันทึกบอร์ด Trello พร้อมไฟล์ทั้งหมดเป็นไฟล์ ZIP เดียวที่นำเข้า Kanbonk ได้

เปิดบอร์ดบน trello.com กด “ส่งออกบอร์ด” ในแผงที่มุมขวาล่าง แล้วเลือกไฟล์นั้นใน Kanbonk ภายในมีการ์ด ประวัติความคิดเห็นทั้งหมด และไฟล์แนบ

ทำงานเฉพาะบน trello.com ด้วยบัญชีที่คุณเข้าสู่ระบบอยู่ และไม่ส่งข้อมูลใด ๆ ให้ผู้พัฒนา เป็นโครงการอิสระ ไม่มีส่วนเกี่ยวข้องกับ Atlassian

นโยบายความเป็นส่วนตัว: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
ซอร์สโค้ด: https://github.com/khasky/kanbonk
```

### Changelog (th)

```text
เวอร์ชันแรก
```

## Turkish (tr)

### Kanbonk (tr)

Summary:

```text
Tarayıcınızda yerel Kanban panoları: veriler uzantıda kalır ve bulut olmadan bilgisayarınız ve telefonunuzla eşitlenir.
```

Description:

```text
Kanbonk, verilerinizi tarayıcıda tutan bir kanban panosudur. Hesap yok, bulut yok, sunucu yok.

Listeler, kartlar ve bölgeler, kontrol listeleri, tarihler, etiketler, yorumlar ve ekler. Takvim, tablo ve grafik görünümleri, tüm panolarda arama. 30 günlük çöp kutusu, değişiklik geçmişi ve otomatik yedekler.

Cihazlar birbirleriyle doğrudan eşitlenir: Wi-Fi, internet veya şifreli bir dosya üzerinden. Panolar Trello'dan içe aktarılabilir.

Yapay zekâ asistanı isteğe bağlıdır ve kendi anahtarınızı kullanır. Reklam yok, izleyici yok, analiz yok.

Gizlilik politikası: https://kanbonk.com/privacy
Kaynak kodu: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (tr)

Name:

```text
Kanbonk Trello İçe Aktarma
```

Summary:

```text
Bir Trello panosunu tüm dosyalarıyla Kanbonk için dışa aktarır ve localhost'taki Kanbonk'un Trello eklerini indirmesini sağlar.
```

Description:

```text
Bir Trello panosunu tüm dosyalarıyla birlikte Kanbonk'un içe aktarabildiği tek bir ZIP arşivine kaydeder.

trello.com'da bir pano açın, sağ alttaki panelde “Panoyu dışa aktar” düğmesine basın, ardından arşivi Kanbonk'ta seçin. Arşivde kartlar, tüm yorum geçmişi ve ekler bulunur.

Yalnızca trello.com'da, oturum açtığınız hesapla çalışır ve geliştiriciye hiçbir şey göndermez. Atlassian ile bağlantısı olmayan bağımsız bir projedir.

Gizlilik politikası: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Kaynak kodu: https://github.com/khasky/kanbonk
```

### Changelog (tr)

```text
İlk sürüm.
```

## Ukrainian (uk)

### Kanbonk (uk)

Summary:

```text
Локальні канбан-дошки в браузері: дані залишаються в розширенні й синхронізуються з комп’ютером і телефоном без хмари.
```

Description:

```text
Kanbonk — канбан-дошка, яка зберігає дані у браузері. Без облікового запису, без хмари, без сервера.

Списки, картки та зони, чеклісти, терміни, мітки, коментарі та вкладення. Перегляд у вигляді календаря, таблиці чи графа й пошук у всіх дошках. Кошик на 30 днів, історія змін і автоматичні резервні копії.

Пристрої синхронізуються безпосередньо: через Wi-Fi, через інтернет або зашифрованим файлом. Дошки можна імпортувати з Trello.

ШІ-асистент необов’язковий і працює з вашим власним ключем. Без реклами, трекерів та аналітики.

Політика конфіденційності: https://kanbonk.com/privacy
Вихідний код: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (uk)

Name:

```text
Kanbonk: імпорт із Trello
```

Summary:

```text
Експортує дошку Trello з усіма файлами для Kanbonk і дає Kanbonk на localhost завантажувати вкладення Trello.
```

Description:

```text
Зберігає дошку Trello з усіма файлами в один ZIP-архів, який можна імпортувати в Kanbonk.

Відкрийте дошку на trello.com, натисніть «Експортувати дошку» на панелі праворуч унизу, а потім виберіть архів у Kanbonk. У ньому картки, вся історія коментарів і вкладення.

Працює лише на trello.com, з обліковим записом, у який ви ввійшли, і нічого не надсилає розробнику. Незалежний проєкт, не пов’язаний з Atlassian.

Політика конфіденційності: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Вихідний код: https://github.com/khasky/kanbonk
```

### Changelog (uk)

```text
Перший випуск.
```

## Vietnamese (vi)

### Kanbonk (vi)

Summary:

```text
Bảng Kanban cục bộ trong trình duyệt: dữ liệu nằm trong tiện ích và đồng bộ với máy tính, điện thoại mà không cần đám mây.
```

Description:

```text
Kanbonk là bảng Kanban lưu dữ liệu của bạn ngay trong trình duyệt. Không tài khoản, không đám mây, không máy chủ.

Danh sách, thẻ và vùng, danh sách kiểm tra, ngày, nhãn, bình luận và tệp đính kèm. Xem bảng dưới dạng lịch, bảng tính hoặc đồ thị và tìm kiếm trong mọi bảng. Thùng rác 30 ngày, lịch sử thay đổi và sao lưu tự động.

Các thiết bị đồng bộ trực tiếp với nhau: qua Wi-Fi, qua internet hoặc bằng tệp mã hóa. Có thể nhập bảng từ Trello.

Trợ lý AI là tùy chọn và dùng khóa của chính bạn. Không quảng cáo, không theo dõi, không phân tích.

Chính sách quyền riêng tư: https://kanbonk.com/privacy
Mã nguồn: https://github.com/khasky/kanbonk
```

### Kanbonk Trello Import (vi)

Name:

```text
Kanbonk – Nhập từ Trello
```

Summary:

```text
Xuất bảng Trello kèm mọi tệp cho Kanbonk và cho phép Kanbonk trên localhost tải tệp đính kèm Trello.
```

Description:

```text
Lưu một bảng Trello cùng mọi tệp vào một tệp ZIP duy nhất để nhập vào Kanbonk.

Mở một bảng trên trello.com, nhấn “Xuất bảng” trong khung ở góc dưới bên phải, rồi chọn tệp đó trong Kanbonk. Tệp gồm các thẻ, toàn bộ lịch sử bình luận và tệp đính kèm.

Chỉ hoạt động trên trello.com với tài khoản bạn đang đăng nhập và không gửi gì cho nhà phát triển. Dự án độc lập, không liên kết với Atlassian.

Chính sách quyền riêng tư: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Mã nguồn: https://github.com/khasky/kanbonk
```

### Changelog (vi)

```text
Bản phát hành đầu tiên.
```
