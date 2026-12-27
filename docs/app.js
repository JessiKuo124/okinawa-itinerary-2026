const hotels = {
  nest: {
    name: 'THE NEST NAHA',
    area: '那霸市西町',
    nights: '2/8–2/10（2 晚）',
    map: 'https://www.google.com/maps/search/?api=1&query=THE%20NEST%20NAHA',
  },
  senaga: {
    name: 'THE SENAGAJIMA STORYLINE',
    area: '豐見城市瀨長島',
    nights: '2/10–2/11（1 晚）',
    map: 'https://www.google.com/maps/search/?api=1&query=THE%20SENAGAJIMA%20STORYLINE%20%E7%80%AC%E9%95%B7%E5%B3%B6',
  },
  resol: {
    name: 'Hotel Resol Trinity Naha',
    area: '那霸市旭橋／泉崎，2 間客房',
    nights: '2/11–2/12（1 晚）',
    map: 'https://www.google.com/maps/search/?api=1&query=Hotel%20Resol%20Trinity%20Naha',
  },
};

const airportMap = 'https://www.google.com/maps/search/?api=1&query=%E9%82%A3%E8%A6%87%E7%A9%BA%E6%B8%AF';
const klookUrl = 'https://www.klook.com/zh-TW/activity/175908-okinawa-car-rental-with-driver-customized/';
const kkdayUrl = 'https://www.kkday.com/zh-tw/product/284661';

const days = [
  {
    id: '1',
    tab: '2/8 一',
    date: '2/8（一）',
    title: '抵達沖繩',
    summary: '晚上抵達那霸機場，可在 1F 吃點輕食，再搭計程車回飯店休息。',
    transport: '計程車',
    stay: hotels.nest,
    stayLabel: '今晚住宿 · 住第一晚',
    items: [
      {
        type: 'stop',
        time: '19:25',
        title: '抵達那霸機場 OKA',
        tag: '航班',
        facts: [
          '台北 TPE 16:50 起飛，沖繩時間 19:25 抵達。',
          '機上已有供餐。約 20:15–20:30 出關。',
        ],
        map: airportMap,
      },
      { type: 'transfer', mode: '步行', detail: '機場 1F 抵達大廳內，步行時間未確認' },
      {
        type: 'choice',
        time: '出關後',
        title: '機場 1F 輕食二選一',
        note: '不想吃也可直接回飯店休息。',
        options: [
          {
            title: 'ポーたま 那覇空港国内線到着ロビー店',
            facts: [
              'Google Maps 4.1★（1,921 則）',
              '國內線 1F 到着口 B 旁',
              '07:00–21:00',
              '現做豬肉蛋飯糰，可外帶。現場點餐免訂位。',
              '若出關晚於 21:00，可能已經關門。',
            ],
            phone: '098-996-3588',
            map: 'https://www.google.com/maps/search/?api=1&query=%E3%83%9D%E3%83%BC%E3%81%9F%E3%81%BE%20%E9%82%A3%E8%A6%87%E7%A9%BA%E6%B8%AF%E5%9B%BD%E5%86%85%E7%B7%9A%E5%88%B0%E7%9D%80%E3%83%AD%E3%83%93%E3%83%BC%E5%BA%97',
          },
          {
            title: 'そば処 琉風',
            facts: [
              '國內線 1F 到着口 A 旁',
              '08:00–22:30（最後點餐 22:00）',
              '清淡沖繩麵。Google Maps 評分未確認。現場候位免訂位。',
            ],
            phone: '098-857-6876',
            map: 'https://www.google.com/maps/search/?api=1&query=%E3%81%9D%E3%81%B0%E5%87%A6%20%E7%90%89%E9%A2%A8%20%E9%82%A3%E8%A6%87%E7%A9%BA%E6%B8%AF',
          },
        ],
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 8 分、4.4 公里' },
      {
        type: 'stop',
        time: '抵達後',
        title: 'THE NEST NAHA 入住休息',
        tag: '住宿',
        facts: ['那霸市西町。辦理入住後休息，今晚住第一晚。'],
        map: hotels.nest.map,
      },
    ],
  },
  {
    id: '2',
    tab: '2/9 二',
    date: '2/9（二）',
    title: '北部包車一日遊',
    summary: '包車 Day 1，晚上回那霸再用計程車吃晚餐。行李留在飯店。',
    transport: '包車＋市區計程車',
    stay: hotels.nest,
    stayLabel: '今晚住宿 · 住第二晚',
    charter: true,
    note: '今天包車請備註 3–4 位大人＋2 件大行李。2027/1/6–3/31 沖繩自動車道宜野座到許田有施工，回程可能更久。',
    items: [
      {
        type: 'stop',
        time: '09:30',
        title: 'THE NEST NAHA 出發',
        tag: '出發',
        facts: ['吃完飯店早餐後出發。行李留在飯店。'],
        map: hotels.nest.map,
      },
      { type: 'transfer', mode: '包車', detail: '開車約 54 分、49 公里' },
      {
        type: 'stop',
        time: '10:30',
        title: '萬座毛',
        tag: '景點',
        facts: [
          '象鼻岩海景斷崖。',
          '11–2 月 08:00–19:00。',
          '觀覽料大人 100 日圓。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E4%B8%87%E5%BA%A7%E6%AF%9B%20%E6%81%A9%E7%B4%8D%E6%9D%91',
      },
      { type: 'transfer', mode: '包車', detail: '開車約 56 分、37 公里' },
      {
        type: 'stop',
        time: '12:00',
        title: '古宇利島＆古宇利大橋',
        tag: '景點',
        facts: ['跨海大橋與島上海景，適合慢慢拍照看海。'],
        map: 'https://www.google.com/maps/search/?api=1&query=%E5%8F%A4%E5%AE%87%E5%88%A9%E5%A4%A7%E6%A9%8B',
      },
      { type: 'transfer', mode: '包車', detail: '開車約 20 分、13 公里' },
      {
        type: 'stop',
        time: '13:15',
        title: '午餐 百年古家 大家（Ufuya）',
        tag: '需先訂位',
        facts: [
          '古厝阿古豬涮涮鍋。這餐不含生食與海葡萄前菜。',
          'Google Maps 4.1★／6,076 則，$$',
          '名護市中山 90',
          '午餐 11:00–15:30，停留至約 14:45。',
          '最多提前 1 個月，2027/1/9 開放線上預訂。',
        ],
        phone: '0980-53-0280',
        booking: 'https://www.tablecheck.com/zh-TW/shops/ufuya/reserve',
        bookingLabel: '線上訂位 百年古家 大家',
        map: 'https://www.google.com/maps/search/?api=1&query=%E7%99%BE%E5%B9%B4%E5%8F%A4%E5%AE%B6%20%E5%A4%A7%E5%AE%B6%20%E5%90%8D%E8%AD%B7',
      },
      { type: 'transfer', mode: '包車', detail: '開車約 83 分、76 公里。2027/1/6–3/31 沖繩自動車道宜野座到許田有施工，回程可能更久' },
      {
        type: 'stop',
        time: '16:30',
        title: '回 THE NEST NAHA 休息',
        tag: '住宿',
        facts: ['包車回到飯店，先休息一下再出門吃晚餐。'],
        map: hotels.nest.map,
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 3 分、1.3 公里' },
      {
        type: 'stop',
        time: '18:00',
        title: '晚餐 ゆうなんぎい（Yunangi）',
        tag: '晚餐',
        facts: [
          'Google Maps 4.5★／1,890 則，$$',
          '久茂地 3-3-3',
          '週二 17:00–22:00',
          '招牌炒山苦瓜與沖繩控肉。',
          '無線上訂位頁，是否接受電話訂位未確認。',
        ],
        phone: '098-867-3765',
        map: 'https://www.google.com/maps/search/?api=1&query=%E3%82%86%E3%81%86%E3%81%AA%E3%82%93%E3%81%8E%E3%81%84%20%E9%82%A3%E8%A6%87%20%E4%B9%85%E8%8C%82%E5%9C%B0',
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 3 分' },
      {
        type: 'stop',
        time: '晚餐後',
        title: '回 THE NEST NAHA',
        tag: '住宿',
        facts: ['回飯店休息，今晚住第二晚。'],
        map: hotels.nest.map,
      },
    ],
  },
  {
    id: '3',
    tab: '2/10 三',
    date: '2/10（三）',
    title: '南部包車＋入住瀨長島',
    summary: '包車 Day 2，退房後行李放車上。傍晚在瀨長島看飛機與日落。',
    transport: '包車＋島上步行',
    stay: hotels.senaga,
    stayLabel: '今晚住宿 · 瀨長島一晚',
    charter: true,
    note: '今天退房換飯店，2 件大行李直接放包車上。訂車時請備註 3–4 位大人＋2 件大行李；若為 2 件 28 吋，建議選 7 人座。',
    items: [
      {
        type: 'stop',
        time: '09:30',
        title: 'THE NEST NAHA 退房出發',
        tag: '出發',
        facts: ['吃完飯店早餐後退房，行李直接放包車上出發。'],
        map: hotels.nest.map,
      },
      { type: 'transfer', mode: '包車', detail: '開車約 24 分、15 公里。官方寫那霸市區出發約 30–40 分' },
      {
        type: 'stop',
        time: '10:00',
        title: '玉泉洞（沖繩世界園區內）',
        tag: '景點',
        facts: [
          '09:00–17:30，最後入園 16:00。',
          '成人門票 2,000 日圓。',
          '只逛天然鐘乳石洞約 40–60 分鐘，跳過城下町與毒蛇公園，約 11:00 離開。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E7%8E%89%E6%B3%89%E6%B4%9E%20%E6%B2%96%E7%B8%84%E4%B8%96%E7%95%8C%E6%96%87%E5%8C%96%E7%8E%8B%E5%9B%BD',
      },
      { type: 'transfer', mode: '包車', detail: '同在南城市玉城一帶，確切車程未確認' },
      {
        type: 'stop',
        time: '11:15',
        title: '午餐 Okinawa Soba Mine（沖縄そば 峰）',
        tag: '午餐',
        facts: [
          'Google Maps 4.0★／484 則，$',
          '南城市玉城中山 310-1，車用導航請輸入 130 番地。',
          '週三 11:00–15:00',
          '高台紅瓦海景沖繩麵。招牌全配「峰そば」含三枚肉與軟骨。',
          '現場候位免訂位，慢慢吃到約 12:30。',
        ],
        phone: '098-988-0875',
        map: 'https://www.google.com/maps/search/?api=1&query=%E6%B2%96%E7%B8%84%E3%81%9D%E3%81%B0%20%E5%B3%B0%20%E5%8D%97%E5%9F%8E%E5%B8%82',
      },
      { type: 'transfer', mode: '包車', detail: '同在南城市，確切車程未確認' },
      {
        type: 'stop',
        time: '12:45',
        title: '齊場御嶽（斎場御嶽）',
        tag: '景點',
        facts: [
          '世界文化遺產，琉球王國最高聖地。',
          '11–2 月 09:00–17:30，最後售票 16:45，最後入場 17:00。',
          '門票 600 日圓。2027/2/10 週三有開。',
          '含步行往返約 50–60 分鐘，約 13:45–14:00 離開。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E6%96%8E%E5%A0%B4%E5%BE%A1%E5%B6%BD%20%E5%8D%97%E5%9F%8E%E5%B8%82',
      },
      { type: 'transfer', mode: '包車', detail: '確切車程未確認' },
      {
        type: 'stop',
        time: '15:00',
        title: '抵達 THE SENAGAJIMA STORYLINE',
        tag: '住宿',
        facts: ['辦理入住、放行李，休息一下。'],
        map: hotels.senaga.map,
      },
      { type: 'transfer', mode: '步行', detail: '走路約 9 分、0.7 公里' },
      {
        type: 'stop',
        time: '15:30',
        title: '瀨長島 Umikaji Terrace',
        tag: '景點',
        facts: [
          '白色海景階梯，可看飛機起降。',
          '那霸 2/10 日落 18:18（日本時間）。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E7%80%AC%E9%95%B7%E5%B3%B6%E3%82%A6%E3%83%9F%E3%82%AB%E3%82%B8%E3%83%86%E3%83%A9%E3%82%B9',
      },
      { type: 'transfer', mode: '步行', detail: '同一座露台內，步行時間未確認' },
      {
        type: 'stop',
        time: '15:45',
        title: '下午茶 幸福鬆餅（幸せのパンケーキ #32）',
        tag: '下午茶',
        facts: [
          'Google Maps 4.2★／5,055 則，$$',
          '每日 11:00–21:00，鬆餅最後點餐 19:40。',
          '官方寫明沖繩店不接受預約，現場依序候位。',
          '吃完在露台慢慢等 18:18 日落。',
        ],
        phone: '098-851-0009',
        map: 'https://maps.app.goo.gl/ttF1Y7CYvqnrY8BR9',
      },
      { type: 'transfer', mode: '步行', detail: '同一座露台內，步行時間未確認' },
      {
        type: 'choice',
        time: '18:30',
        title: '晚餐兩選一',
        note: '吃完鬆餅後，看肚量與排隊狀況現場挑。',
        options: [
          {
            title: '選 1：海とギョウザと沖縄そば カプリシャス食堂',
            facts: [
              'Umikaji Terrace #20',
              'Google Maps 4.4★／161 則，$',
              '每日 11:00–21:00',
              '山原豬煎餃配清淡沖繩麵。電話預約或現場入座。',
            ],
            phone: '098-894-6222',
            map: 'https://www.google.com/maps/search/?api=1&query=%E3%82%AB%E3%83%97%E3%83%AA%E3%82%B7%E3%83%A3%E3%82%B9%E9%A3%9F%E5%A0%82%20%E7%80%AC%E9%95%B7%E5%B3%B6%E3%82%A6%E3%83%9F%E3%82%AB%E3%82%B8%E3%83%86%E3%83%A9%E3%82%B9',
          },
          {
            title: '選 2：SEE THE SEA select & resort',
            facts: [
              'Umikaji Terrace #41',
              'Google Maps 4.6★／233 則，$$',
              '每日 11:00–21:00',
              '塔可飯與海景露台輕食。訂位方式未確認，現場入座。',
            ],
            phone: '098-996-4640',
            map: 'https://www.google.com/maps/search/?api=1&query=See%20The%20Sea%20%E7%80%AC%E9%95%B7%E5%B3%B6%E3%82%A6%E3%83%9F%E3%82%AB%E3%82%B8%E3%83%86%E3%83%A9%E3%82%B9%2041',
          },
        ],
      },
      { type: 'transfer', mode: '步行', detail: '走路約 9 分、0.7 公里' },
      {
        type: 'stop',
        time: '晚餐後',
        title: '回 THE SENAGAJIMA STORYLINE',
        tag: '住宿',
        facts: ['走回飯店休息。'],
        map: hotels.senaga.map,
      },
    ],
  },
  {
    id: '4',
    tab: '2/11 四',
    date: '2/11（四）',
    title: 'PARCO CITY＋美國村＋燒肉',
    summary: '日本建國記念日。先把行李寄到今晚飯店，空手逛街最輕鬆。',
    transport: '全程計程車',
    stay: hotels.resol,
    stayLabel: '今晚住宿 · 最後一晚，2 間客房',
    note: '今天是日本建國記念日。2/8–2/12 沒有週六，美國村沒有週六煙火。',
    items: [
      {
        type: 'stop',
        time: '09:30',
        title: 'THE SENAGAJIMA STORYLINE 退房',
        tag: '出發',
        facts: ['吃完飯店早餐後退房。'],
        map: hotels.senaga.map,
      },
      { type: 'transfer', mode: '計程車', detail: '順路往那霸市區，確切車程未確認' },
      {
        type: 'stop',
        time: '09:50',
        title: 'Hotel Resol Trinity Naha 先寄放行李',
        tag: '住宿',
        facts: [
          '先免費寄放 2 件行李箱。',
          '可跟櫃台說晚餐後約 21:00–21:30 再回來辦入住，空手逛街最輕鬆。',
        ],
        map: hotels.resol.map,
      },
      { type: 'transfer', mode: '計程車', detail: '確切車程未確認' },
      {
        type: 'stop',
        time: '10:15',
        title: '浦添西海岸 PARCO CITY',
        tag: '購物',
        facts: [
          '全館 10:00–22:00，約逛到 14:30。',
          '午餐在館內吃熟食。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E3%82%B5%E3%83%B3%E3%82%A8%E3%83%BC%E6%B5%A6%E6%B7%BB%E8%A5%BF%E6%B5%B7%E5%B2%B8%20PARCO%20CITY',
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 15 分、11 公里' },
      {
        type: 'stop',
        time: '15:00',
        title: '美國村',
        tag: '景點',
        facts: [
          '海濱街區散步購物，看 18:19 日落。',
          '2/8–2/12 沒有週六，沒有週六煙火。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E7%BE%8E%E6%B5%9C%E3%82%A2%E3%83%A1%E3%83%AA%E3%82%AB%E3%83%B3%E3%83%93%E3%83%AC%E3%83%83%E3%82%B8',
      },
      { type: 'transfer', mode: '步行', detail: '就在美國村旁，確切步行時間未確認' },
      {
        type: 'stop',
        time: '18:45',
        title: '晚餐 焼肉 琉球の牛 北谷店',
        tag: '需先訂位',
        facts: [
          'Google Maps 4.8★／11,109 則',
          '北谷町美浜 51-1 2F–3F',
          '每日 16:30–23:00，最後點餐 22:15。菜單全店統一。',
          '建議訂 18:30–19:00。只接受 TableCheck 線上訂位，每組 2–6 人。',
          '遲到超過 15 分鐘無法入座。',
          '前一天取消每人 ¥5,000、當天或未到每人 ¥10,000。',
        ],
        booking: 'https://www.tablecheck.com/ja/shops/yakiniku-chatan/reserve',
        bookingLabel: '線上訂位 琉球の牛 北谷店',
        map: 'https://www.google.com/maps/search/?api=1&query=%E7%84%BC%E8%82%89%20%E7%90%89%E7%90%83%E3%81%AE%E7%89%9B%20%E5%8C%97%E8%B0%B7%E5%BA%97',
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 26 分、17 公里，由美國村回那霸市區估算' },
      {
        type: 'stop',
        time: '約 21:00–21:30',
        title: '辦理入住 Hotel Resol Trinity Naha',
        tag: '住宿',
        facts: ['領行李，今晚住最後一晚。'],
        map: hotels.resol.map,
      },
    ],
  },
  {
    id: '5',
    tab: '2/12 五',
    date: '2/12（五）',
    title: '那霸市區＆返程',
    summary: '白天逛波上宮、首里城與國際通，傍晚拿行李去機場回台北。',
    transport: '計程車＋步行',
    stay: hotels.resol,
    stayLabel: '出發飯店 · 行李先寄在這裡',
    items: [
      {
        type: 'stop',
        time: '09:30',
        title: 'Hotel Resol Trinity Naha 退房',
        tag: '出發',
        facts: ['吃完飯店早餐後退房，行李寄在飯店。'],
        map: hotels.resol.map,
      },
      { type: 'transfer', mode: '計程車', detail: '同在那霸西側，確切車程未確認' },
      {
        type: 'stop',
        time: '09:40',
        title: '波上宮',
        tag: '景點',
        facts: [
          '懸崖神社，境內免費。',
          '御守授與所 09:00–16:45。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E6%B3%A2%E4%B8%8A%E5%AE%AE%20%E9%82%A3%E8%A6%87',
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 14 分、6 公里' },
      {
        type: 'stop',
        time: '10:30',
        title: '首里城公園',
        tag: '景點',
        facts: [
          '正殿已於 2026/11/23 一般公開。',
          '12–3 月免費區 08:00–18:30，有料區 08:30–18:00，售票至 17:30。',
          '正殿內部參觀需事先預約。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E9%A6%96%E9%87%8C%E5%9F%8E%E5%85%AC%E5%9C%92',
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 11 分、4 公里' },
      {
        type: 'stop',
        time: '12:30',
        title: '午餐 OKINAWA SOBA EIBUN',
        tag: '午餐',
        facts: [
          'Google Maps 4.3★／1,692 則，$',
          '壺屋 1-5-14',
          '每日 11:00–20:00，現場候位免訂位。',
          '備案：楚辺そば 4.3★／2,735 則，或 タイラ製麺所 4.9★／428 則。',
        ],
        phone: '098-914-3882',
        map: 'https://www.google.com/maps/search/?api=1&query=OKINAWA%20SOBA%20EIBUN%20%E9%82%A3%E8%A6%87',
        backups: [
          {
            title: '備案 楚辺そば',
            map: 'https://www.google.com/maps/search/?api=1&query=%E6%A5%9A%E8%BE%BA%E3%81%9D%E3%81%B0%20%E9%82%A3%E8%A6%87',
          },
          {
            title: '備案 タイラ製麺所',
            map: 'https://www.google.com/maps/search/?api=1&query=%E3%82%BF%E3%82%A4%E3%83%A9%E8%A3%BD%E9%BA%BA%E6%89%80%20%E9%82%A3%E8%A6%87',
          },
        ],
      },
      { type: 'transfer', mode: '步行', detail: 'Eibun 在壺屋離市場很近，確切步行時間未確認' },
      {
        type: 'stop',
        time: '13:30',
        title: '國際通＆平和通／第一牧志公設市場',
        tag: '逛街',
        facts: [
          '伴手禮與街區。市場 08:00–22:00，2/12 週五有開。',
          '不吃生食可逛熟食與伴手禮。',
        ],
        map: 'https://www.google.com/maps/search/?api=1&query=%E7%AC%AC%E4%B8%80%E7%89%A7%E5%BF%97%E5%85%AC%E8%A8%AD%E5%B8%82%E5%A0%B4%20%E9%82%A3%E8%A6%87',
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 4 分、1.7 公里' },
      {
        type: 'stop',
        time: '17:30',
        title: '回 Hotel Resol Trinity Naha 拿行李',
        tag: '住宿',
        facts: ['回飯店領取寄放的行李。'],
        map: hotels.resol.map,
      },
      { type: 'transfer', mode: '計程車', detail: '開車約 8 分、4.4 公里，約 17:50 出發' },
      {
        type: 'stop',
        time: '約 18:15–18:30',
        title: '抵達那霸機場 OKA',
        tag: '航班',
        facts: [
          '搭 20:25 班機回台北。',
          '台北時間 21:05 抵達（GMT+8）。',
        ],
        map: airportMap,
      },
    ],
  },
];

const checklist = [
  '琉球の牛 北谷店：2/11 建議訂 18:30–19:00，TableCheck 線上訂位，不接電話。前一天取消每人 ¥5,000、當天或未到每人 ¥10,000。',
  '百年古家 大家：2/9 午餐預約 13:15 左右的阿古豬涮涮鍋。最多提前 1 個月，2027/1/9 開放線上預訂。',
  '2/10 瀨長島晚餐兩選一：カプリシャス食堂（#20，電話 098-894-6222 可預約或現場）與 SEE THE SEA（#41，電話 098-996-4640，現場看狀況挑）。',
  '幸福鬆餅瀨長島店：官方寫明不接受預約，現場依序候位。',
  '首里城正殿內部：若要進去，先看官方預約空位。',
  '包車：2/9、2/10 兩天，訂車時備註 3–4 位大人＋2 件大行李。2/10 換飯店行李放車上，若為 2 件 28 吋建議選 7 人座。',
  'ゆうなんぎい：電話 098-867-3765，是否接受訂位未確認。',
];

const app = document.querySelector('#app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function mapsButton(url, label) {
  return `<a class="link map" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label || '用 Google 地圖查看')}</a>`;
}

function bookingButton(url, label) {
  return `<a class="link book" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
}

function phoneLine(phone) {
  if (!phone) return '';
  const tel = phone.replace(/[^\d+]/g, '');
  return `<p class="phone">電話：<a class="phone" href="tel:${esc(tel)}">${esc(phone)}</a></p>`;
}

function actionLinks(item) {
  const parts = [];
  if (item.booking) parts.push(bookingButton(item.booking, item.bookingLabel || '線上訂位'));
  if (item.map) parts.push(mapsButton(item.map));
  if (item.backups) {
    item.backups.forEach((backup) => parts.push(mapsButton(backup.map, backup.title + ' · Google 地圖')));
  }
  return parts.length ? `<div class="links">${parts.join('')}</div>` : '';
}

function factsHtml(facts) {
  if (!facts || !facts.length) return '';
  return `<ul class="facts">${facts.map((fact) => `<li>${esc(fact)}</li>`).join('')}</ul>`;
}

function stopHtml(item, index) {
  return `<article class="stop"><div class="rail"><span class="dot">${index}</span></div><div class="stopbox">${item.tag ? `<span class="tag">${esc(item.tag)}</span>` : ''}<div class="time">${esc(item.time)}</div><h3>${esc(item.title)}</h3>${factsHtml(item.facts)}${phoneLine(item.phone)}${actionLinks(item)}</div></article>`;
}

function choiceHtml(item, index) {
  const options = item.options.map((option) => `<div class="option"><h4>${esc(option.title)}</h4>${factsHtml(option.facts)}${phoneLine(option.phone)}${actionLinks(option)}</div>`).join('');
  return `<article class="stop"><div class="rail"><span class="dot">${index}</span></div><div class="stopbox"><div class="time">${esc(item.time)}</div><h3>${esc(item.title)}</h3>${item.note ? `<p>${esc(item.note)}</p>` : ''}${options}</div></article>`;
}

function transferHtml(item) {
  return `<div class="transfer"><div></div><div class="transfer-body"><span class="transfer-mode">${esc(item.mode)}</span><p>${esc(item.detail)}</p></div></div>`;
}

function navHtml(current) {
  return `<nav class="nav" aria-label="行程導覽"><div class="wrap"><button class="nav-overview" data-view="overview" ${current === 'overview' ? 'aria-current="page"' : ''}>總覽</button><div class="nav-days">${days.map((day) => `<button data-view="day-${day.id}" ${current === 'day-' + day.id ? 'aria-current="page"' : ''}>${esc(day.tab)}</button>`).join('')}</div></div></nav>`;
}

function charterHtml() {
  return `<section class="block"><p class="eyebrow">CHARTER</p><h2>2/9、2/10 包車</h2><p>這兩天使用客製化包車。訂車時請備註 3–4 位大人＋2 件大行李。2/10 換飯店，行李會放在車上；若為 2 件 28 吋，建議選 7 人座。</p><div class="links"><a class="link charter" href="${klookUrl}" target="_blank" rel="noopener noreferrer">Klook 沖繩客製化包車</a><a class="link charter" href="${kkdayUrl}" target="_blank" rel="noopener noreferrer">KKday 沖繩客製化包車</a></div></section>`;
}

function hotelCard(hotel) {
  return `<article class="block"><p class="label">${esc(hotel.nights)}</p><h3>${esc(hotel.name)}</h3><p>${esc(hotel.area)}</p><div class="links">${mapsButton(hotel.map, '用 Google 地圖查看飯店')}</div></article>`;
}

function bindNav() {
  document.querySelectorAll('[data-view]').forEach((button) => {
    button.onclick = () => {
      const view = button.dataset.view;
      if (view === 'overview') overview();
      else detail(view.replace('day-', ''));
    };
  });
}

function overview() {
  app.innerHTML = `<section class="hero"><div class="wrap"><div class="date">2027 · OKINAWA　｜　2/8 – 2/12</div><p class="eyebrow" style="margin-top:42px">JESSICA'S TRAVEL NOTES</p><h1>沖繩五日<br>家庭旅行</h1><p>2027/2/8（一）– 2/12（五）· 3–4 位大人 · 2 件大行李 · 輕鬆版。不吃生食、可吃熟海鮮。每天飯店早餐後 09:30 出發。</p></div></section>${navHtml('overview')}<main class="content"><p class="eyebrow">OVERVIEW</p><h2 class="section-title">行程總覽</h2>
    <section class="block"><h2>這趟怎麼玩</h2><ul class="meta-list"><li><span class="label">日期</span>2027/2/8（一）– 2/12（五）</li><li><span class="label">人數與行李</span>3–4 位大人 · 2 件大行李</li><li><span class="label">每天節奏</span>飯店早餐後 09:30 出發 · 輕鬆版</li><li><span class="label">飲食</span>不吃生食、可吃熟海鮮</li></ul></section>
    <section class="block"><h2>航班</h2><ul class="meta-list"><li><span class="label">去程 2027/2/8（一）</span>台北 TPE 16:50 → 沖繩 OKA 19:25<br>沖繩時間 GMT+9。機上有供餐，約 20:15–20:30 出關。</li><li><span class="label">回程 2027/2/12（五）</span>沖繩 OKA 20:25 → 台北 TPE 21:05<br>台北時間 GMT+8。約 18:15–18:30 到機場。</li></ul><div class="links">${mapsButton(airportMap, '用 Google 地圖查看那霸機場')}</div></section>
    <p class="eyebrow" style="margin-top:22px">HOTELS</p><h2 class="section-title">住宿飯店</h2>
    ${hotelCard(hotels.nest)}${hotelCard(hotels.senaga)}${hotelCard(hotels.resol)}
    <section class="block"><h2>交通摘要</h2><ul class="meta-list"><li><span class="label">2/8（一）</span>計程車</li><li><span class="label">2/9（二）</span>包車 Day 1＋市區計程車</li><li><span class="label">2/10（三）</span>包車 Day 2＋島上步行</li><li><span class="label">2/11（四）</span>全程計程車</li><li><span class="label">2/12（五）</span>計程車＋步行</li></ul></section>
    ${charterHtml()}
    <p class="eyebrow" style="margin-top:22px">ITINERARY</p><h2 class="section-title">選擇旅行日</h2>
    ${days.map((day) => `<button class="card" data-view="day-${day.id}"><span class="num">${day.id}</span><span class="grow"><p>${esc(day.date)} · ${esc(day.transport)}</p><h2>${esc(day.title)}</h2><p>${esc(day.summary)}</p></span><span class="chev">›</span></button>`).join('')}
    <section class="block"><h2>出發前確認清單</h2><ul class="check-list">${checklist.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></section>
    <div class="tip"><strong>使用小提醒</strong><br>每一站都有「用 Google 地圖查看」，點下去就能看照片、評價與位置。需要先訂位的餐廳，訂位按鈕會放在地圖按鈕上面。標示「未確認」的車程或步行時間，請以當天現場為準。</div></main>`;
  bindNav();
  window.scrollTo(0, 0);
}

function detail(id) {
  const day = days.find((item) => item.id === id) || days[0];
  let stopNumber = 0;
  const timeline = day.items.map((item) => {
    if (item.type === 'transfer') return transferHtml(item);
    stopNumber += 1;
    return item.type === 'choice' ? choiceHtml(item, stopNumber) : stopHtml(item, stopNumber);
  }).join('');
  app.innerHTML = `${navHtml('day-' + day.id)}<main class="detail"><p class="eyebrow">${esc(day.date)} · ${esc(day.transport)}</p><h1>${esc(day.title)}</h1><p class="summary">${esc(day.summary)}</p><div class="stay"><small>${esc(day.stayLabel)}</small><strong>${esc(day.stay.name)}</strong><span>${esc(day.stay.area)}</span><div class="links">${mapsButton(day.stay.map, '用 Google 地圖查看飯店')}</div></div>${day.note ? `<div class="notice"><strong>今日提醒</strong><br>${esc(day.note)}</div>` : ''}${day.charter ? charterHtml() : ''}<h2 class="timeline-title">今日時間軸</h2>${timeline}</main>`;
  bindNav();
  window.scrollTo(0, 0);
}

overview();
