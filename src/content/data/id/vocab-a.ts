// Format: wort | deutsch | wortart | beispiel | beispiel_de | wurzel
// Wortarten: n, v, adj, adv, pron, num, prep, konj, part, q (Fragewort), kl (Klassifikator), phr (Chunk/Wendung), interj

export const A1 = `
saya|ich (neutral-höflich)|pron|Saya orang Jerman.|Ich bin Deutscher/Deutsche.
aku|ich (vertraut)|pron|Aku lapar.|Ich habe Hunger.
kamu|du|pron|Kamu dari mana?|Woher kommst du?
Anda|Sie (höflich)|pron|Apakah Anda sudah makan?|Haben Sie schon gegessen?
dia|er, sie (3. Pers. Sg.)|pron|Dia guru saya.|Er/Sie ist mein(e) Lehrer(in).
kami|wir (ohne Angesprochenen)|pron|Kami tinggal di Berlin.|Wir wohnen in Berlin.
kita|wir (inkl. Angesprochenen)|pron|Ayo kita makan!|Lass uns essen!
mereka|sie (Plural)|pron|Mereka teman saya.|Sie sind meine Freunde.
ini|dies, diese(r)|pron|Ini rumah saya.|Das ist mein Haus.
itu|das, jene(r)|pron|Buku itu mahal.|Das Buch ist teuer.
apa|was|q|Apa ini?|Was ist das?
siapa|wer|q|Siapa nama Anda?|Wie heißen Sie?
di mana|wo|q|Di mana toilet?|Wo ist die Toilette?
ke mana|wohin|q|Kamu mau ke mana?|Wohin willst du?
dari mana|woher|q|Anda dari mana?|Woher kommen Sie?
kapan|wann|q|Kapan kamu datang?|Wann kommst du?
berapa|wie viel, wie viele|q|Berapa harganya?|Wie viel kostet es?
bagaimana|wie|q|Bagaimana kabarmu?|Wie geht es dir?
mengapa|warum (formell)|q|Mengapa kamu sedih?|Warum bist du traurig?
kenapa|warum (umgangssprachlich)|q|Kenapa tidak datang?|Warum bist du nicht gekommen?
ya|ja|part|Ya, saya mau.|Ja, ich will.
tidak|nicht, nein (Verben/Adj.)|part|Saya tidak tahu.|Ich weiß es nicht.
bukan|nicht, kein (Nomen)|part|Itu bukan buku saya.|Das ist nicht mein Buch.
belum|noch nicht|part|Saya belum makan.|Ich habe noch nicht gegessen.
sudah|schon, bereits|part|Dia sudah pulang.|Er/Sie ist schon nach Hause gegangen.
sedang|gerade (Verlaufsform)|part|Saya sedang belajar.|Ich lerne gerade.
akan|werden (Zukunft)|part|Kami akan pergi besok.|Wir werden morgen fahren.
mau|wollen, möchten|v|Saya mau kopi.|Ich möchte Kaffee.
bisa|können|v|Saya bisa berbahasa Indonesia sedikit.|Ich kann ein bisschen Indonesisch.
ada|es gibt, vorhanden sein|v|Ada kamar kosong?|Gibt es ein freies Zimmer?
punya|haben, besitzen|v|Saya punya dua kakak.|Ich habe zwei ältere Geschwister.
makan|essen|v|Saya sudah makan.|Ich habe schon gegessen.
minum|trinken|v|Dia minum teh.|Er/Sie trinkt Tee.
pergi|gehen, fahren (weg)|v|Saya pergi ke pasar.|Ich gehe zum Markt.
datang|kommen|v|Teman saya datang hari ini.|Mein Freund kommt heute.
pulang|nach Hause gehen|v|Jam berapa kamu pulang?|Wann gehst du nach Hause?
tinggal|wohnen; bleiben|v|Saya tinggal di Hamburg.|Ich wohne in Hamburg.
tidur|schlafen|v|Anak itu sedang tidur.|Das Kind schläft gerade.
bangun|aufstehen, aufwachen|v|Saya bangun jam enam.|Ich stehe um sechs auf.
mandi|baden, duschen|v|Saya mandi dua kali sehari.|Ich dusche zweimal am Tag.
lihat|sehen|v|Lihat itu!|Sieh dir das an!
tahu|wissen, kennen|v|Saya tidak tahu.|Ich weiß es nicht.
suka|mögen|v|Saya suka nasi goreng.|Ich mag Nasi Goreng.
beli|kaufen (Wurzel)|v|Saya mau beli air.|Ich will Wasser kaufen.
bayar|bezahlen|v|Saya bayar pakai kartu.|Ich zahle mit Karte.
tanya|fragen|v|Boleh saya tanya?|Darf ich fragen?
jawab|antworten|v|Tolong jawab pertanyaan ini.|Bitte beantworte diese Frage.
baca|lesen|v|Saya suka baca buku.|Ich lese gern Bücher.
tulis|schreiben|v|Tolong tulis nama Anda.|Bitte schreiben Sie Ihren Namen.
dengar|hören|v|Saya tidak dengar.|Ich habe es nicht gehört.
bicara|sprechen|v|Bisa bicara lebih pelan?|Können Sie langsamer sprechen?
kerja|arbeiten|v|Dia kerja di bank.|Er/Sie arbeitet bei einer Bank.
belajar|lernen|v|Saya belajar bahasa Indonesia.|Ich lerne Indonesisch.|ajar
duduk|sitzen|v|Silakan duduk.|Bitte setzen Sie sich.
jalan|Straße; gehen|n|Jalan ini ramai.|Diese Straße ist belebt.
buka|öffnen|v|Toko itu buka jam sembilan.|Der Laden öffnet um neun.
tutup|schließen; geschlossen|v|Tolong tutup pintu.|Bitte schließ die Tür.
masuk|hineingehen, eintreten|v|Silakan masuk.|Bitte kommen Sie herein.
keluar|hinausgehen|v|Dia keluar dari kamar.|Er/Sie geht aus dem Zimmer.|luar
cari|suchen|v|Saya cari hotel.|Ich suche ein Hotel.
coba|versuchen, probieren|v|Coba ini!|Probier das!
orang|Mensch, Person|n|Ada tiga orang di sana.|Dort sind drei Personen.
nama|Name|n|Nama saya Lukas.|Mein Name ist Lukas.
rumah|Haus, Zuhause|n|Rumah saya kecil.|Mein Haus ist klein.
air|Wasser|n|Saya mau air putih.|Ich möchte stilles Wasser.
nasi|gekochter Reis|n|Nasi ini enak.|Dieser Reis ist lecker.
makanan|Essen, Speise|n|Makanan Indonesia pedas.|Indonesisches Essen ist scharf.|makan
minuman|Getränk|n|Minuman apa yang Anda mau?|Welches Getränk möchten Sie?|minum
kopi|Kaffee|n|Kopi Indonesia terkenal.|Indonesischer Kaffee ist berühmt.
teh|Tee|n|Saya minum teh manis.|Ich trinke süßen Tee.
roti|Brot|n|Saya makan roti untuk sarapan.|Ich esse Brot zum Frühstück.
buah|Frucht; (Klassifikator für Dinge)|n|Saya suka buah mangga.|Ich mag Mangos.
ayam|Huhn|n|Sate ayam enak sekali.|Hühnchensate ist sehr lecker.
ikan|Fisch|n|Ikan ini segar.|Dieser Fisch ist frisch.
teman|Freund(in)|n|Dia teman baik saya.|Er/Sie ist ein guter Freund von mir.
keluarga|Familie|n|Keluarga saya besar.|Meine Familie ist groß.
ayah|Vater|n|Ayah saya dokter.|Mein Vater ist Arzt.
ibu|Mutter; Frau (Anrede)|n|Ibu saya guru.|Meine Mutter ist Lehrerin.
bapak|Vater; Herr (Anrede)|n|Selamat pagi, Bapak.|Guten Morgen, mein Herr.
anak|Kind|n|Mereka punya dua anak.|Sie haben zwei Kinder.
kakak|ältere(r) Bruder/Schwester|n|Kakak saya tinggal di Bali.|Mein älteres Geschwister wohnt auf Bali.
adik|jüngere(r) Bruder/Schwester|n|Adik saya masih sekolah.|Mein jüngeres Geschwister geht noch zur Schule.
suami|Ehemann|n|Suami saya orang Indonesia.|Mein Mann ist Indonesier.
istri|Ehefrau|n|Istri saya bekerja di rumah sakit.|Meine Frau arbeitet im Krankenhaus.
laki-laki|Mann, männlich|n|Anak laki-laki itu tinggi.|Der Junge ist groß.
perempuan|Frau, weiblich|n|Ada dua perempuan di kantor.|Im Büro sind zwei Frauen.
guru|Lehrer(in)|n|Guru kami sabar.|Unser Lehrer ist geduldig.
dokter|Arzt, Ärztin|n|Saya harus ke dokter.|Ich muss zum Arzt.
mahasiswa|Student(in)|n|Saya mahasiswa di Jakarta.|Ich bin Student in Jakarta.
sekolah|Schule|n|Anak-anak pergi ke sekolah.|Die Kinder gehen zur Schule.
kantor|Büro|n|Kantor saya dekat.|Mein Büro ist nah.
pasar|Markt|n|Ibu pergi ke pasar.|Mutter geht zum Markt.
toko|Laden, Geschäft|n|Toko itu murah.|Der Laden ist günstig.
kamar|Zimmer|n|Kamar ini bersih.|Dieses Zimmer ist sauber.
kamar mandi|Badezimmer|n|Kamar mandi di mana?|Wo ist das Badezimmer?
mobil|Auto|n|Mobil saya merah.|Mein Auto ist rot.
motor|Motorrad, Roller|n|Dia naik motor ke kantor.|Er/Sie fährt mit dem Roller ins Büro.
bus|Bus|n|Bus ke Bandung jam berapa?|Wann fährt der Bus nach Bandung?
uang|Geld|n|Saya tidak punya uang.|Ich habe kein Geld.
harga|Preis|n|Harganya berapa?|Wie viel kostet es?
buku|Buch|n|Buku ini menarik.|Dieses Buch ist interessant.
bahasa|Sprache|n|Bahasa Indonesia tidak sulit.|Indonesisch ist nicht schwer.
negara|Land, Staat|n|Indonesia negara besar.|Indonesien ist ein großes Land.
kota|Stadt|n|Jakarta kota besar.|Jakarta ist eine große Stadt.
hari|Tag|n|Hari ini panas.|Heute ist es heiß.
minggu|Woche; Sonntag (Minggu)|n|Minggu depan saya libur.|Nächste Woche habe ich frei.
bulan|Monat; Mond|n|Bulan ini saya sibuk.|Diesen Monat bin ich beschäftigt.
tahun|Jahr|n|Umur saya tiga puluh tahun.|Ich bin dreißig Jahre alt.
jam|Uhr; Stunde|n|Jam berapa sekarang?|Wie spät ist es jetzt?
pagi|Morgen|n|Saya minum kopi setiap pagi.|Ich trinke jeden Morgen Kaffee.
siang|Mittag, Tag (11–15 Uhr)|n|Kami makan siang bersama.|Wir essen zusammen zu Mittag.
sore|Nachmittag, später Nachmittag|n|Sore ini hujan.|Heute Nachmittag regnet es.
malam|Abend, Nacht|n|Selamat malam!|Guten Abend!
sekarang|jetzt|adv|Saya sibuk sekarang.|Ich bin jetzt beschäftigt.
hari ini|heute|adv|Hari ini hari Senin.|Heute ist Montag.
besok|morgen|adv|Sampai besok!|Bis morgen!
kemarin|gestern|adv|Kemarin saya sakit.|Gestern war ich krank.
nanti|später|adv|Nanti saya telepon.|Ich rufe später an.
lagi|wieder; noch (mehr)|adv|Coba lagi!|Versuch es nochmal!
juga|auch|adv|Saya juga suka kopi.|Ich mag auch Kaffee.
sangat|sehr (vor Adj.)|adv|Dia sangat baik.|Er/Sie ist sehr nett.
sekali|sehr (nach Adj.); einmal|adv|Enak sekali!|Sehr lecker!
sedikit|ein bisschen, wenig|adv|Saya bisa sedikit.|Ich kann ein bisschen.
banyak|viel, viele|adj|Banyak orang di pantai.|Viele Leute sind am Strand.
besar|groß|adj|Rumahnya besar.|Sein/Ihr Haus ist groß.
kecil|klein|adj|Kamar ini terlalu kecil.|Dieses Zimmer ist zu klein.
baik|gut; nett|adj|Kabar saya baik.|Mir geht es gut.
bagus|schön, gut (Qualität)|adj|Bajunya bagus.|Das Hemd ist schön.
baru|neu; gerade erst|adj|Ini mobil baru.|Das ist ein neues Auto.
lama|alt (Dinge); lange|adj|Saya sudah lama di sini.|Ich bin schon lange hier.
tua|alt (Lebewesen)|adj|Kakek saya sudah tua.|Mein Großvater ist schon alt.
muda|jung|adj|Dia masih muda.|Er/Sie ist noch jung.
mahal|teuer|adj|Terlalu mahal!|Zu teuer!
murah|billig, günstig|adj|Makanan di sini murah.|Das Essen hier ist günstig.
enak|lecker; angenehm|adj|Masakan ibu enak.|Mutters Essen ist lecker.
panas|heiß|adj|Hari ini panas sekali.|Heute ist es sehr heiß.
dingin|kalt|adj|Airnya dingin.|Das Wasser ist kalt.
senang|froh, glücklich|adj|Saya senang bertemu Anda.|Ich freue mich, Sie zu treffen.
sedih|traurig|adj|Kenapa kamu sedih?|Warum bist du traurig?
capek|müde, erschöpft|adj|Saya capek sekali.|Ich bin sehr müde.
lapar|hungrig|adj|Saya lapar.|Ich habe Hunger.
haus|durstig|adj|Saya haus.|Ich habe Durst.
sakit|krank; Schmerz|adj|Kepala saya sakit.|Mein Kopf tut weh.
dekat|nah|adj|Hotelnya dekat pantai.|Das Hotel ist nahe am Strand.
jauh|weit|adj|Rumahnya jauh dari sini.|Sein/Ihr Haus ist weit von hier.
mudah|leicht, einfach|adj|Bahasa Indonesia mudah.|Indonesisch ist einfach.
sulit|schwierig|adj|Ujiannya sulit.|Die Prüfung ist schwierig.
cantik|hübsch (Frauen, Dinge)|adj|Pantai ini cantik.|Dieser Strand ist hübsch.
tinggi|hoch, groß (Körper)|adj|Gunung itu tinggi.|Der Berg ist hoch.
di|in, an, bei (Ort)|prep|Saya di rumah.|Ich bin zu Hause.
ke|nach, zu (Richtung)|prep|Saya pergi ke Bali.|Ich fahre nach Bali.
dari|von, aus|prep|Saya dari Jerman.|Ich komme aus Deutschland.
dengan|mit|prep|Saya datang dengan teman.|Ich komme mit einem Freund.
untuk|für|prep|Ini untuk kamu.|Das ist für dich.
dan|und|konj|Saya dan dia.|Ich und er/sie.
atau|oder|konj|Kopi atau teh?|Kaffee oder Tee?
tetapi|aber|konj|Saya mau, tetapi tidak bisa.|Ich will, aber ich kann nicht.
karena|weil|konj|Saya tidak datang karena sakit.|Ich bin nicht gekommen, weil ich krank war.
satu|eins|num|Satu kopi, ya.|Einen Kaffee, bitte.
dua|zwei|num|Dua orang.|Zwei Personen.
tiga|drei|num|Tiga hari.|Drei Tage.
empat|vier|num|Empat jam.|Vier Stunden.
lima|fünf|num|Lima ribu rupiah.|Fünftausend Rupiah.
enam|sechs|num|Jam enam pagi.|Sechs Uhr morgens.
tujuh|sieben|num|Tujuh hari seminggu.|Sieben Tage pro Woche.
delapan|acht|num|Delapan orang.|Acht Personen.
sembilan|neun|num|Jam sembilan.|Neun Uhr.
sepuluh|zehn|num|Sepuluh ribu.|Zehntausend.
belas|-zehn (11–19)|num|Sebelas, dua belas, tiga belas.|Elf, zwölf, dreizehn.
puluh|-zig (Zehner)|num|Dua puluh lima.|Fünfundzwanzig.
ratus|hundert|num|Seratus, dua ratus.|Hundert, zweihundert.
ribu|tausend|num|Lima puluh ribu rupiah.|Fünfzigtausend Rupiah.
juta|Million|num|Satu juta rupiah.|Eine Million Rupiah.
terima kasih|danke|phr|Terima kasih banyak!|Vielen Dank!
sama-sama|gern geschehen|phr|Sama-sama.|Gern geschehen.
selamat pagi|guten Morgen|phr|Selamat pagi, Bu!|Guten Morgen (an eine Frau)!
selamat siang|guten Tag (mittags)|phr|Selamat siang, Pak.|Guten Tag, mein Herr.
selamat malam|guten Abend|phr|Selamat malam, semua.|Guten Abend allerseits.
selamat datang|willkommen|phr|Selamat datang di Indonesia!|Willkommen in Indonesien!
apa kabar?|wie geht's?|phr|Apa kabar? – Baik.|Wie geht's? – Gut.
permisi|Entschuldigung (Aufmerksamkeit, Durchgehen)|phr|Permisi, di mana stasiun?|Entschuldigung, wo ist der Bahnhof?
maaf|Entschuldigung, Verzeihung|phr|Maaf, saya terlambat.|Entschuldigung, ich bin zu spät.
tidak apa-apa|macht nichts, kein Problem|phr|Tidak apa-apa.|Macht nichts.
sampai jumpa|auf Wiedersehen|phr|Sampai jumpa lagi!|Bis bald!
tolong|bitte (Bitte um Hilfe); Hilfe!|phr|Tolong bantu saya.|Bitte helfen Sie mir.
silakan|bitte (Angebot, Erlaubnis)|phr|Silakan makan.|Bitte, greifen Sie zu.
boleh|dürfen|v|Boleh saya duduk di sini?|Darf ich hier sitzen?
berapa harganya?|was kostet das?|phr|Berapa harganya? – Sepuluh ribu.|Was kostet das? – Zehntausend.
saya tidak mengerti|ich verstehe nicht|phr|Maaf, saya tidak mengerti.|Entschuldigung, ich verstehe nicht.|erti
`;

export const A2 = `
mengerti|verstehen|v|Apakah kamu mengerti?|Verstehst du?|erti
bertemu|treffen, begegnen|v|Saya bertemu teman di kafe.|Ich treffe einen Freund im Café.|temu
membeli|kaufen|v|Dia membeli sayur di pasar.|Er/Sie kauft Gemüse auf dem Markt.|beli
menjual|verkaufen|v|Toko itu menjual buku bekas.|Der Laden verkauft gebrauchte Bücher.|jual
membaca|lesen|v|Saya sedang membaca novel.|Ich lese gerade einen Roman.|baca
menulis|schreiben|v|Dia menulis surat.|Er/Sie schreibt einen Brief.|tulis
mendengar|hören|v|Saya mendengar suara aneh.|Ich höre ein seltsames Geräusch.|dengar
melihat|sehen|v|Kami melihat gunung dari sini.|Wir sehen den Berg von hier.|lihat
menonton|anschauen (Film, Show)|v|Kami menonton film tadi malam.|Wir haben gestern Abend einen Film gesehen.|tonton
memasak|kochen|v|Ibu memasak rendang.|Mutter kocht Rendang.|masak
mencari|suchen|v|Saya sedang mencari kunci.|Ich suche gerade den Schlüssel.|cari
menunggu|warten|v|Saya menunggu bus.|Ich warte auf den Bus.|tunggu
membantu|helfen|v|Bisa membantu saya?|Können Sie mir helfen?|bantu
memakai|benutzen; tragen (Kleidung)|v|Dia memakai baju batik.|Er/Sie trägt ein Batikhemd.|pakai
mengirim|schicken|v|Saya mengirim pesan kepadanya.|Ich schicke ihm/ihr eine Nachricht.|kirim
menelepon|anrufen|v|Nanti saya menelepon kamu.|Ich rufe dich später an.|telepon
mengajar|unterrichten|v|Dia mengajar bahasa Inggris.|Er/Sie unterrichtet Englisch.|ajar
pelajaran|Unterrichtsstunde, Lektion|n|Pelajaran hari ini sulit.|Die heutige Lektion ist schwierig.|ajar
berbicara|sprechen|v|Dia berbicara tiga bahasa.|Er/Sie spricht drei Sprachen.|bicara
bekerja|arbeiten|v|Saya bekerja dari rumah.|Ich arbeite von zu Hause.|kerja
pekerjaan|Arbeit, Beruf|n|Apa pekerjaan Anda?|Was ist Ihr Beruf?|kerja
berjalan|gehen, laufen|v|Kami berjalan ke pantai.|Wir gehen zum Strand.|jalan
berangkat|aufbrechen, abfahren|v|Keretanya berangkat jam tujuh.|Der Zug fährt um sieben ab.|angkat
sampai|ankommen; bis (zeitl./örtl.)|v|Kami sampai di Yogya malam hari.|Wir sind abends in Yogya angekommen.
naik|einsteigen; fahren mit; steigen|v|Kami naik kereta ke Surabaya.|Wir fahren mit dem Zug nach Surabaya.
turun|aussteigen; sinken|v|Saya turun di halte berikutnya.|Ich steige an der nächsten Haltestelle aus.
berenang|schwimmen|v|Anak-anak berenang di laut.|Die Kinder schwimmen im Meer.|renang
bermain|spielen|v|Mereka bermain sepak bola.|Sie spielen Fußball.|main
bersih|sauber|adj|Kamarnya bersih.|Das Zimmer ist sauber.
membersihkan|sauber machen, putzen|v|Saya membersihkan dapur.|Ich putze die Küche.|bersih
istirahat|sich ausruhen, Pause|v|Ayo kita istirahat sebentar.|Lass uns kurz Pause machen.
lupa|vergessen|v|Saya lupa namanya.|Ich habe seinen/ihren Namen vergessen.
ingat|sich erinnern|v|Kamu ingat saya?|Erinnerst du dich an mich?
perlu|brauchen, nötig sein|v|Saya perlu bantuan.|Ich brauche Hilfe.
harus|müssen|v|Saya harus pergi sekarang.|Ich muss jetzt gehen.
ingin|wünschen, möchten (formeller als mau)|v|Saya ingin belajar di Indonesia.|Ich möchte in Indonesien studieren.
mungkin|vielleicht, möglich|adv|Mungkin besok hujan.|Vielleicht regnet es morgen.
pernah|schon einmal (Erfahrung)|adv|Saya pernah ke Lombok.|Ich war schon mal auf Lombok.
masih|noch (immer)|adv|Dia masih tidur.|Er/Sie schläft noch.
selalu|immer|adv|Dia selalu terlambat.|Er/Sie kommt immer zu spät.
sering|oft|adv|Saya sering makan di warung.|Ich esse oft im Warung.
kadang-kadang|manchmal|adv|Kadang-kadang saya masak sendiri.|Manchmal koche ich selbst.
jarang|selten|adv|Saya jarang minum alkohol.|Ich trinke selten Alkohol.
tidak pernah|nie|adv|Saya tidak pernah merokok.|Ich habe nie geraucht.
baru saja|gerade eben|adv|Dia baru saja pergi.|Er/Sie ist gerade eben gegangen.
tadi|vorhin|adv|Tadi pagi saya ke bank.|Heute Morgen war ich bei der Bank.
segera|sofort, bald|adv|Saya akan segera kembali.|Ich bin gleich zurück.
sebentar|einen Moment, kurz|adv|Tunggu sebentar.|Warte einen Moment.
cepat|schnell|adj|Dia berjalan cepat.|Er/Sie geht schnell.
lambat|langsam|adj|Internetnya lambat.|Das Internet ist langsam.
pelan-pelan|langsam, vorsichtig|adv|Tolong bicara pelan-pelan.|Bitte sprechen Sie langsam.|pelan
terlalu|zu (sehr)|adv|Ini terlalu pedas.|Das ist zu scharf.
lebih|mehr; -er (Komparativ)|adv|Jakarta lebih besar dari Bandung.|Jakarta ist größer als Bandung.
paling|am meisten; am -sten|adv|Ini yang paling murah.|Das ist das Billigste.
kurang|weniger; nicht ganz|adv|Kopinya kurang manis.|Der Kaffee ist nicht süß genug.
cukup|genug; ziemlich|adv|Uangnya cukup.|Das Geld reicht.
semua|alle, alles|pron|Semua orang datang.|Alle sind gekommen.
setiap|jede(r), jedes|pron|Setiap hari saya olahraga.|Jeden Tag mache ich Sport.
beberapa|einige|pron|Beberapa teman datang.|Einige Freunde kamen.
sendiri|selbst; allein|adv|Saya tinggal sendiri.|Ich wohne allein.
bersama|zusammen|adv|Kita makan bersama.|Wir essen zusammen.|sama
yang|der/die/das (Relativ)|part|Rumah yang besar itu milik dia.|Das große Haus gehört ihm/ihr.
kalau|wenn, falls|konj|Kalau hujan, saya di rumah.|Wenn es regnet, bleibe ich zu Hause.
jadi|also; werden|konj|Jadi, kita berangkat jam berapa?|Also, wann fahren wir los?
supaya|damit|konj|Belajar supaya pintar.|Lerne, damit du klug wirst.
waktu|Zeit; als (Konj.)|n|Saya tidak punya waktu.|Ich habe keine Zeit.
sebelum|bevor, vor|konj|Cuci tangan sebelum makan.|Wasch dir die Hände vor dem Essen.
sesudah|nachdem, nach|konj|Sesudah makan, kami jalan-jalan.|Nach dem Essen gehen wir spazieren.
lalu|dann; vergangen|konj|Lalu dia pulang.|Dann ging er/sie nach Hause.
kemudian|danach, anschließend|konj|Kemudian kami ke hotel.|Danach gingen wir ins Hotel.
tentang|über (Thema)|prep|Buku ini tentang sejarah Jawa.|Dieses Buch handelt von javanischer Geschichte.
kepada|an, zu (Personen)|prep|Berikan ini kepada dia.|Gib das ihm/ihr.
pada|an, um (Zeit); bei|prep|Pada hari Senin saya kerja.|Am Montag arbeite ich.
seperti|wie (Vergleich)|prep|Dia seperti ibunya.|Er/Sie ist wie seine/ihre Mutter.
antara|zwischen|prep|Antara Jakarta dan Bandung.|Zwischen Jakarta und Bandung.
depan|vorne; nächste(r)|n|Di depan hotel ada taman.|Vor dem Hotel ist ein Park.
belakang|hinten|n|Mobilnya di belakang rumah.|Das Auto ist hinter dem Haus.
atas|oben, auf|n|Bukunya di atas meja.|Das Buch liegt auf dem Tisch.
bawah|unten, unter|n|Kucingnya di bawah kursi.|Die Katze ist unter dem Stuhl.
dalam|in, innen; tief|n|Di dalam tas ada dompet.|In der Tasche ist ein Portemonnaie.
luar|außen, draußen|n|Anak-anak bermain di luar.|Die Kinder spielen draußen.
samping|Seite, neben|n|Bank ada di samping hotel.|Die Bank ist neben dem Hotel.
kiri|links|n|Belok kiri di lampu merah.|An der Ampel links abbiegen.
kanan|rechts|n|Tokonya di sebelah kanan.|Der Laden ist auf der rechten Seite.
lurus|geradeaus|adj|Jalan lurus saja.|Einfach geradeaus gehen.
meja|Tisch|n|Ada makanan di meja.|Auf dem Tisch ist Essen.
kursi|Stuhl|n|Kursinya tidak nyaman.|Der Stuhl ist unbequem.
pintu|Tür|n|Pintunya terbuka.|Die Tür ist offen.
jendela|Fenster|n|Buka jendelanya, ya.|Mach bitte das Fenster auf.
dapur|Küche|n|Ibu ada di dapur.|Mutter ist in der Küche.
baju|Kleidung, Hemd|n|Baju ini terlalu besar.|Dieses Hemd ist zu groß.
celana|Hose|n|Celananya pendek.|Die Hose ist kurz.
sepatu|Schuh|n|Lepaskan sepatu di sini.|Zieh die Schuhe hier aus.
tas|Tasche|n|Tas saya hilang.|Meine Tasche ist weg.
kunci|Schlüssel|n|Di mana kunci kamar?|Wo ist der Zimmerschlüssel?
telepon|Telefon|n|Nomor telepon Anda berapa?|Wie ist Ihre Telefonnummer?
pesan|Nachricht; bestellen|n|Saya mau pesan nasi goreng.|Ich möchte Nasi Goreng bestellen.
kereta|Zug|n|Keretanya terlambat.|Der Zug hat Verspätung.
pesawat|Flugzeug|n|Pesawatnya berangkat jam dua.|Das Flugzeug startet um zwei.
stasiun|Bahnhof|n|Stasiun dekat dari sini.|Der Bahnhof ist nah von hier.
bandara|Flughafen|n|Kami ke bandara naik taksi.|Wir fahren mit dem Taxi zum Flughafen.
tiket|Ticket|n|Saya sudah beli tiket.|Ich habe schon ein Ticket gekauft.
hotel|Hotel|n|Hotelnya dekat pantai.|Das Hotel ist am Strand.
pantai|Strand|n|Pantai Kuta ramai.|Der Kuta-Strand ist voll.
laut|Meer|n|Lautnya biru.|Das Meer ist blau.
gunung|Berg|n|Kami naik gunung Bromo.|Wir besteigen den Bromo.
pulau|Insel|n|Indonesia punya ribuan pulau.|Indonesien hat tausende Inseln.
desa|Dorf|n|Nenek tinggal di desa.|Oma wohnt auf dem Dorf.
cuaca|Wetter|n|Cuacanya bagus hari ini.|Das Wetter ist heute schön.
hujan|Regen; regnen|n|Di luar hujan.|Draußen regnet es.
matahari|Sonne|n|Mataharinya terik.|Die Sonne brennt.
badan|Körper|n|Badan saya pegal.|Mein Körper ist verspannt.
kepala|Kopf|n|Kepala saya pusing.|Mir ist schwindlig.
tangan|Hand, Arm|n|Cuci tangan dulu.|Erst Hände waschen.
kaki|Fuß, Bein|n|Kaki saya sakit.|Mein Fuß tut weh.
mata|Auge|n|Matanya cokelat.|Seine/Ihre Augen sind braun.
perut|Bauch|n|Perut saya sakit.|Ich habe Bauchschmerzen.
obat|Medikament|n|Minum obat ini tiga kali sehari.|Nimm diese Medizin dreimal täglich.
rumah sakit|Krankenhaus|n|Dia dibawa ke rumah sakit.|Er/Sie wurde ins Krankenhaus gebracht.
apotek|Apotheke|n|Apotek buka dua puluh empat jam.|Die Apotheke hat rund um die Uhr geöffnet.
sayur|Gemüse|n|Saya makan banyak sayur.|Ich esse viel Gemüse.
daging|Fleisch|n|Saya tidak makan daging.|Ich esse kein Fleisch.
telur|Ei|n|Saya mau telur mata sapi.|Ich möchte ein Spiegelei.
gula|Zucker|n|Tanpa gula, ya.|Ohne Zucker, bitte.
garam|Salz|n|Kurang garam.|Es fehlt Salz.
pedas|scharf|adj|Sambalnya pedas sekali.|Das Sambal ist sehr scharf.
manis|süß|adj|Tehnya terlalu manis.|Der Tee ist zu süß.
asin|salzig|adj|Ikan asin.|Gesalzener Fisch.
asam|sauer|adj|Mangganya masih asam.|Die Mango ist noch sauer.
warna|Farbe|n|Warna favorit saya biru.|Meine Lieblingsfarbe ist Blau.
merah|rot|adj|Bendera Indonesia merah putih.|Die indonesische Flagge ist rot-weiß.
putih|weiß|adj|Bajunya putih.|Das Hemd ist weiß.
hitam|schwarz|adj|Kopi hitam, tanpa gula.|Schwarzer Kaffee, ohne Zucker.
hijau|grün|adj|Sawahnya hijau.|Die Reisfelder sind grün.
biru|blau|adj|Langitnya biru.|Der Himmel ist blau.
kuning|gelb|adj|Pisangnya kuning.|Die Banane ist gelb.
ramai|belebt, voll, laut|adj|Pasarnya ramai.|Der Markt ist voll.
sepi|ruhig, einsam, leer|adj|Jalannya sepi.|Die Straße ist leer.
penuh|voll|adj|Busnya penuh.|Der Bus ist voll.
kosong|leer|adj|Gelasnya kosong.|Das Glas ist leer.
sibuk|beschäftigt|adj|Saya sibuk minggu ini.|Ich bin diese Woche beschäftigt.
libur|Ferien, frei haben|n|Besok libur.|Morgen ist frei.
pintar|klug|adj|Anaknya pintar.|Das Kind ist klug.
rajin|fleißig|adj|Dia murid yang rajin.|Er/Sie ist ein(e) fleißige(r) Schüler(in).
malas|faul|adj|Saya malas bangun pagi.|Ich habe keine Lust, früh aufzustehen.
marah|wütend|adj|Jangan marah.|Sei nicht böse.
takut|Angst haben|adj|Saya takut anjing.|Ich habe Angst vor Hunden.
khawatir|sich Sorgen machen|adj|Jangan khawatir.|Keine Sorge.
bosan|gelangweilt, überdrüssig|adj|Saya bosan di rumah.|Mir ist langweilig zu Hause.
benar|richtig, wahr|adj|Jawabannya benar.|Die Antwort ist richtig.
salah|falsch; Fehler|adj|Maaf, nomornya salah.|Entschuldigung, falsche Nummer.
penting|wichtig|adj|Ini sangat penting.|Das ist sehr wichtig.
siap|bereit|adj|Saya sudah siap.|Ich bin bereit.
selesai|fertig, beendet|adj|Kerjanya sudah selesai.|Die Arbeit ist fertig.
mulai|anfangen|v|Filmnya mulai jam delapan.|Der Film beginnt um acht.
setengah|halb|num|Jam setengah tujuh.|Halb sieben.
pukul|Uhr (formell bei Uhrzeit)|n|Rapatnya pukul sepuluh.|Die Besprechung ist um zehn Uhr.
Senin|Montag|n|Hari Senin saya kerja.|Montags arbeite ich.
Selasa|Dienstag|n|Selasa depan.|Nächsten Dienstag.
Rabu|Mittwoch|n|Rabu ini saya libur.|Diesen Mittwoch habe ich frei.
Kamis|Donnerstag|n|Hari Kamis ada rapat.|Am Donnerstag ist eine Besprechung.
Jumat|Freitag|n|Jumat sore kita bertemu.|Freitagnachmittag treffen wir uns.
Sabtu|Samstag|n|Sabtu saya ke pasar.|Samstags gehe ich zum Markt.
jangan|nicht! (Verbot)|part|Jangan lupa!|Vergiss es nicht!
ayo|los, lass uns|interj|Ayo, cepat!|Los, schnell!
mari|lasst uns (formell)|interj|Mari kita mulai.|Lassen Sie uns beginnen.
kok|wieso denn (Überraschung)|part|Kok mahal sekali?|Wieso ist das so teuer?
dong|doch (Aufforderung, umg.)|part|Bantu saya dong!|Hilf mir doch!
`;
