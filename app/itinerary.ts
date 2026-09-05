export type Stop = { time: string; title: string; detail: string; map?: string; booking?: string; bookingLabel?: string; tag?: string };
export type Day = { id: string; date: string; weekday: string; title: string; summary: string; accommodation: string; accommodationMap: string; accent: string; stops: Stop[]; note?: string; alternatives?: { name: string; description: string; stops: Stop[] }[] };
const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const days: Day[] = [
  { id:'1', date:'10/1', weekday:'四', title:'抵達那霸・國際通', summary:'抵達、逛國際通、阿古豬晚餐', accommodation:'Hotel Living Inn Asahibashi Station East', accommodationMap:maps('Hotel Living Inn Asahibashi Station East, Naha'), accent:'coral', stops:[
    {time:'12:20',title:'抵達那霸機場',detail:'抵達 OKA，入境與領取行李。',map:maps('Naha Airport')},
    {time:'13:40',title:'單軌前往旭橋站',detail:'搭單軌至旭橋站，步行至飯店寄放行李／入住。',map:maps('Asahibashi Station, Naha'),tag:'交通'},
    {time:'15:20',title:'國際通',detail:'從飯店出發，逛街與採買伴手禮。',map:maps('Kokusai-dori, Naha')},
    {time:'16:00',title:'第一牧志公設市場',detail:'市場周邊散步，感受那霸市中心。',map:maps('Makishi Public Market, Naha')},
    {time:'18:00',title:'阿古豬爺爺之店',detail:'第一晚正式晚餐，建議預訂 18:00。',map:maps('Agu Oji no Mise, Naha'),booking:'https://booking.ebica.jp/webrsv/search/e014197001/34238',bookingLabel:'前往訂位'},
    {time:'20:00',title:'回飯店休息',detail:'回 Hotel Living Inn Asahibashi Station East。',map:maps('Hotel Living Inn Asahibashi Station East, Naha')},
  ]},
  { id:'2', date:'10/2', weekday:'五', title:'瀨長島自由慢遊', summary:'波上宮、幸福鬆餅、POSILLIPO', accommodation:'Nest Hotel Naha Nishi', accommodationMap:maps('Nest Hotel Naha Nishi'), accent:'sun', stops:[
    {time:'08:00',title:'從第一間飯店出發',detail:'前往早餐。',map:maps('Hotel Living Inn Asahibashi Station East, Naha'),tag:'出發'},
    {time:'08:05',title:'甘味處萬丸早餐',detail:'那霸泉崎店的悠閒早點。',map:maps('甘味処 万丸 那覇泉崎店')},
    {time:'08:50',title:'退房、寄放行李',detail:'前往 Nest Hotel Naha Nishi 寄放行李。',map:maps('Nest Hotel Naha Nishi'),tag:'住宿'},
    {time:'09:25',title:'波上宮與波之上海灘',detail:'短暫參拜、看海。',map:maps('Naminoue Shrine, Naha')},
    {time:'10:00',title:'計程車前往瀨長島',detail:'從波上宮搭車到 Umikaji Terrace。',map:maps('Umikaji Terrace, Senaga, Okinawa'),tag:'計程車'},
    {time:'10:20',title:'幸福鬆餅排隊',detail:'11:00 開店，提早抵達降低候位時間。',map:maps('幸せのパンケーキ ウミカジテラス沖縄店')},
    {time:'11:00',title:'幸福鬆餅沖繩店',detail:'現場候位；吃完在瀨長島散步。',map:maps('幸せのパンケーキ ウミカジテラス沖縄店')},
    {time:'12:00–17:30',title:'瀨長島 Umikaji Terrace',detail:'逛店、看飛機起降、海景咖啡或輕食。',map:maps('Umikaji Terrace, Senaga, Okinawa')},
    {time:'18:00',title:'POSILLIPO 晚餐',detail:'海景義式晚餐。',map:maps('POSILLIPO cucina meridionale, Senaga, Okinawa'),booking:'https://thehugeclub.com/restaurant/posillipo-okinawa/reserve',bookingLabel:'前往訂位'},
    {time:'19:30',title:'計程車回 Nest',detail:'回飯店辦入住、休息。',map:maps('Nest Hotel Naha Nishi'),tag:'計程車'},
  ]},
  { id:'3', date:'10/3', weekday:'六', title:'北部一日遊・美國村', summary:'KKday A 優先，B 作備案', accommodation:'Nest Hotel Naha Nishi', accommodationMap:maps('Nest Hotel Naha Nishi'), accent:'sea', note:'先訂方案 A。若最低 10 人未成團，再改訂一人成團的方案 B。兩個方案都保留美國村、Blue Seal 與 Kijimuna 晚餐。', stops:[
    {time:'07:25',title:'Nest 飯店早餐',detail:'本趟唯一飯店早餐；請確認訂房方案包含早餐。',map:maps('Nest Hotel Naha Nishi')},
    {time:'08:10',title:'搭計程車出發',detail:'前往 Palette 久茂地集合。',map:maps('Nippon Rent-A-Car Palette Kumoji, Naha'),tag:'計程車'},
    {time:'08:35',title:'方案 A 集合',detail:'Nippon Rent-A-Car Palette 久茂地前集合，08:45 發車；選美麗海水族館方案。',map:maps('Nippon Rent-A-Car Palette Kumoji, Naha'),booking:'https://www.kkday.com/zh-tw/product/18776-okinawa-kouri-island-american-village-day-tour-churaumi-aquarium-or-tropical-dream-center',bookingLabel:'查看 KKday 方案 A',tag:'KKday A'},
    {time:'11:30–14:00',title:'美麗海水族館',detail:'館內自理午餐、海豚表演與黑潮之海。',map:maps('Okinawa Churaumi Aquarium')},
    {time:'14:30',title:'古宇利島／古宇利海灘',detail:'海景、古宇利大橋拍照。',map:maps('Kouri Island, Okinawa')},
    {time:'15:45',title:'御菓子御殿',detail:'紅芋塔與伴手禮。',map:maps('Okashigoten Onna Store, Okinawa')},
    {time:'16:25',title:'萬座毛',detail:'象鼻岩海岸景觀。',map:maps('Manzamo, Okinawa')},
    {time:'17:35',title:'美國村提前解散',detail:'上車時先告知隨車人員。',map:maps('American Village, Chatan, Okinawa'),tag:'下車點'},
    {time:'17:40–18:20',title:'Blue Seal',detail:'美國村限定的冰淇淋休息時間。',map:maps('Blue Seal American Village, Chatan')},
    {time:'18:20–19:30',title:'Taco Rice Cafe Kijimuna',detail:'招牌蛋包塔可飯，適合美國村的輕鬆晚餐。',map:maps('Taco Rice Cafe Kijimuna American Village, Okinawa')},
    {time:'19:30–20:00',title:'計程車回 Nest',detail:'從美國村回 Nest Hotel Naha Nishi。',map:maps('Nest Hotel Naha Nishi'),tag:'計程車'},
  ], alternatives:[{name:'方案 B｜若方案 A 未成團',description:'一人成團、中文導遊、美麗海水族館停留 4 小時；集合較早。',stops:[
    {time:'06:35–07:05',title:'Nest 飯店早餐',detail:'提前用餐後出發。',map:maps('Nest Hotel Naha Nishi')},
    {time:'07:15',title:'搭計程車出發',detail:'前往縣廳前集合。',map:maps('Blue Seal Palette Kumoji, Naha'),tag:'計程車'},
    {time:'07:50',title:'方案 B 集合',detail:'縣廳前 Blue Seal Palette 久茂地集合。',map:maps('Blue Seal Palette Kumoji, Naha'),booking:'https://www.kkday.com/zh-tw/product/35809-okinawa-tour-churaumi-aquarium-kouri-island-manzamo-american-village',bookingLabel:'查看 KKday 方案 B',tag:'KKday B'},
    {time:'白天',title:'萬座毛 → 古宇利島 → 美麗海水族館',detail:'水族館停留 4 小時。',map:maps('Okinawa Churaumi Aquarium')},
    {time:'傍晚',title:'美國村下車解散',detail:'後續 Blue Seal、Kijimuna 與計程車回 Nest，沿用方案 A。',map:maps('American Village, Chatan, Okinawa')},
  ]}]},
  { id:'4',date:'10/4',weekday:'日',title:'沖繩早餐・返台',summary:'在地早餐、單軌往機場、13:15 起飛',accommodation:'Nest Hotel Naha Nishi',accommodationMap:maps('Nest Hotel Naha Nishi'),accent:'sky',stops:[
    {time:'08:00',title:'從 Nest 出發',detail:'步行前往早餐。',map:maps('Nest Hotel Naha Nishi'),tag:'出發'},
    {time:'08:05–08:40',title:'いつでも朝ごはん',detail:'湯豆腐、沖繩麵、沖繩雜炊或塔可飯擇一。',map:maps('いつでも朝ごはん 那覇ウエストイン店')},
    {time:'08:45',title:'回飯店取行李、退房',detail:'出發前最後整理。',map:maps('Nest Hotel Naha Nishi')},
    {time:'09:45',title:'前往那霸機場',detail:'步行至旭橋站，搭單軌至那霸機場。',map:maps('Asahibashi Station, Naha'),tag:'交通'},
    {time:'10:20 前',title:'抵達機場',detail:'辦理報到、安檢與最後採買。',map:maps('Naha Airport')},
    {time:'13:15',title:'OKA → TPE 起飛',detail:'返台航班。',map:maps('Naha Airport'),tag:'航班'},
  ]},
];
export function findDay(id: string) { return days.find((day) => day.id === id); }
