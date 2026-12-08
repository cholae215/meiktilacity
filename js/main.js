/**
 * Meiktila City Explorer — Shared UI Helpers, Navigation, SVG Icons & Fallback Media
 */
(function (global) {
  'use strict';

  const ICONS = {
    'bi-water': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
    'bi-building': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L9 7h6l-3-5z"/><path d="M7 11l5-4 5 4"/><path d="M5 21V11h14v10"/><path d="M2 21h20"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/></svg>',
    'bi-clock-history': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    'bi-stars': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6l-5 3.6 1.9-5.8L4 8.8h6.1z"/></svg>',
    'bi-geo-alt': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    'bi-compass': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    'bi-telephone': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    'bi-envelope': '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    'bi-menu': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    'bi-arrow-right': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  const LANGUAGE_KEY = 'meiktila_explorer_language';
  const MYANMAR = {
    'Home': 'ပင်မစာမျက်နှာ',
    'Attractions': 'လည်ပတ်စရာများ',
    'Nearby': 'အနီးအနား',
    'About': 'မိတ္ထီလာအကြောင်း',
    'Contact': 'ဆက်သွယ်ရန်',
    'Admin': 'စီမံခန့်ခွဲသူ',
    'Meiktila City Explorer': 'မိတ္ထီလာမြို့ လေ့လာရေး',
    'Explore Meiktila by the Lake': 'မိတ္ထီလာကန်ဘေးကို လေ့လာပါ',
    'Meiktila, Myanmar • City map reference: 20.8814° N, 95.8619° E': 'မိတ္ထီလာ၊ မြန်မာ • မြို့တည်နေရာမြေပုံညွှန်း: 20.8814° N, 95.8619° E',
    'Find Meiktila landmarks, lake scenes, local photos, and map references. Historical details and unverified pins are clearly marked.': 'မိတ္ထီလာ၏ အထင်ကရနေရာများ၊ ကန်မြင်ကွင်းများ၊ ဒေသခံဓာတ်ပုံများနှင့် မြေပုံညွှန်းများကို ကြည့်ပါ။ သမိုင်းအချက်အလက်နှင့် အတည်မပြုရသေးသော pin များကို သီးခြားဖော်ပြထားသည်။',
    'Explore Attractions': 'လည်ပတ်စရာများကို ကြည့်ရန်',
    'Welcome to Meiktila': 'မိတ္ထီလာမြို့မှ ကြိုဆိုပါသည်',
    'A Lakeside Town in Mandalay Region': 'မန္တလေးတိုင်းရှိ ကန်ဘေးမြို့တစ်မြို့',
    'Meiktila is a town in Mandalay Region, Myanmar. This guide brings together local photographs and place listings; landmark histories, event dates, and some map pins still need confirmation from reliable local sources.': 'မိတ္ထီလာသည် မြန်မာနိုင်ငံ၊ မန္တလေးတိုင်းဒေသကြီးရှိ မြို့တစ်မြို့ဖြစ်သည်။ ဤလမ်းညွှန်တွင် ဒေသခံဓာတ်ပုံများနှင့် နေရာစာရင်းများကို စုစည်းထားပြီး အထင်ကရနေရာများ၏ သမိုင်း၊ ပွဲရက်များနှင့် အချို့မြေပုံ pin များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်များဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Use Meiktila City Explorer to browse local photographs, read source notes, and open map searches. Only locations with a cited map reference receive a precise pin.': 'ဒေသခံဓာတ်ပုံများ၊ ရင်းမြစ်မှတ်စုများနှင့် မြေပုံရှာဖွေမှုများကို ကြည့်ရှုနိုင်သည်။ ကိုးကားထားသော မြေပုံရင်းမြစ်ရှိသည့်နေရာများကိုသာ တိကျသော pin အဖြစ် ဖော်ပြထားသည်။',
    'Curated Landmarks': 'အထင်ကရနေရာများ',
    'Discovery Categories': 'အမျိုးအစားများ',
    'Nearby Services': 'အနီးအနားဝန်ဆောင်မှုများ',
    'Must-Visit Highlights': 'မဖြစ်မနေ သွားရောက်လည်ပတ်ရန်',
    'Featured Attractions': 'ရွေးချယ်ထားသော လည်ပတ်စရာများ',
    'Start your journey with places selected from the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုမှ ရွေးချယ်ထားသော နေရာများကို စတင်လေ့လာပါ။',
    'View All Attractions': 'လည်ပတ်စရာအားလုံး ကြည့်ရန်',
    'Browse by Interest': 'စိတ်ဝင်စားမှုအလိုက် ရှာရန်',
    'Explore Categories': 'အမျိုးအစားအလိုက် လေ့လာရန်',
    'Jump directly to lakes, pagodas, civic landmarks, or local culture.': 'ကန်၊ ဘုရား၊ မြို့ပြအထင်ကရနေရာများ သို့မဟုတ် ဒေသခံယဉ်ကျေးမှုကို ရွေးချယ်ပါ။',
    'Lakes & Nature': 'ကန်နှင့် သဘာဝ',
    'Pagodas & Temples': 'ဘုရားနှင့် ကျောင်းများ',
    'Historical Landmarks': 'သမိုင်းဝင် အထင်ကရနေရာများ',
    'Culture & Festivals': 'ယဉ်ကျေးမှုနှင့် ပွဲတော်များ',
    'Education & Civic Places': 'ပညာရေးနှင့် မြို့ပြနေရာများ',
    'Pagoda': 'ဘုရား၊ စေတီများ',
    'Lake & Recreation': 'ကန်နှင့် အပန်းဖြေနေရာများ',
    'Heritage & University': 'အမွေအနှစ်နှင့် တက္ကသိုလ်များ',
    'Market & Landmark': 'ဈေးနှင့် အထင်ကရနေရာများ',
    'Heritage & Landmark': 'အမွေအနှစ်နှင့် အထင်ကရနေရာများ',
    'Lake & Landmark': 'ကန်နှင့် အထင်ကရနေရာများ',
    'Restaurant & Cafe': 'စားသောက်ဆိုင်နှင့် ကော်ဖီဆိုင်များ',
    'Hotel & Stay': 'ဟိုတယ်နှင့် တည်းခိုခန်းများ',
    'Scenic lakeside promenades, causeways, and tranquil water views.': 'ကန်ဘေးလမ်းလျှောက်လမ်းများ၊ တံတားလမ်းနှင့် အေးချမ်းသော ရေကန်မြင်ကွင်းများ။',
    'Sacred Buddhist shrines, ancient stupas, and tranquil courtyards.': 'ဗုဒ္ဓဘာသာ ဘုရားစေတီများနှင့် အေးချမ်းသော ရင်ပြင်များ။',
    'Heritage monuments and civic landmarks across central Meiktila.': 'မိတ္ထီလာမြို့အတွင်းရှိ အမွေအနှစ်နှင့် အထင်ကရနေရာများ။',
    'Browse local culture and event-related entries; confirm dates and details with local organizers.': 'ဒေသခံယဉ်ကျေးမှုနှင့် ပွဲဆိုင်ရာအချက်အလက်များကို ကြည့်ရှုပြီး ရက်စွဲနှင့် အသေးစိတ်ကို ဒေသခံစီစဉ်သူများထံ အတည်ပြုပါ။',
    'Education and civic listings supplied for this guide; current details and locations need confirmation.': 'ဤလမ်းညွှန်အတွက် ပေးထားသော ပညာရေးနှင့် မြို့ပြနေရာစာရင်းများဖြစ်ပြီး လက်ရှိအချက်အလက်နှင့် တည်နေရာများကို အတည်ပြုရန် လိုအပ်သည်။',
    'Discover Meiktila through local photographs and map references.': 'ဒေသခံဓာတ်ပုံများနှင့် မြေပုံညွှန်းများမှတစ်ဆင့် မိတ္ထီလာကို လေ့လာပါ။',
    'Explore': 'လေ့လာရန်',
    'Attractions Directory': 'လည်ပတ်စရာစာရင်း',
    'Nearby Hotels & Dining': 'အနီးအနား တည်းခိုခန်းနှင့် စားသောက်ဆိုင်များ',
    'History & Geography': 'သမိုင်းနှင့် ပထဝီဝင်',
    'About Meiktila': 'မိတ္ထီလာအကြောင်း',
    'Visitor Services': 'ဧည့်သည်ဝန်ဆောင်မှု',
    'Tourism Admin Dashboard': 'ခရီးသွားလုပ်ငန်း စီမံခန့်ခွဲမှု',
    'Lake Teal & Pagoda Gold Design System': 'ကန်ပြာစိမ်းနှင့် ဘုရားရွှေရောင် ဒီဇိုင်း',
    'Local photos, map references, and notes on what still needs local confirmation.': 'ဒေသခံဓာတ်ပုံများ၊ မြေပုံညွှန်းများနှင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည့်အချက်များ။',
    'Photo Listings': 'ဓာတ်ပုံပါ နေရာစာရင်း',
    'Heritage & Origins': 'အမွေအနှစ်နှင့် မူလအစ',
    'Meiktila’s History, Carefully Presented': 'အတည်ပြုချက်ကို ဂရုပြုထားသော မိတ္ထီလာသမိုင်း',
    'Geography & Crossroads': 'ပထဝီဝင်နှင့် လမ်းဆုံမြို့',
    'A Town in Mandalay Region': 'မန္တလေးတိုင်းဒေသကြီးရှိ မြို့တစ်မြို့',
    'Local Lifestyle': 'ဒေသခံတို့၏ နေထိုင်မှုပုံစံ',
    'Local Scenes and Event Notes': 'ဒေသခံမြင်ကွင်းများနှင့် ပွဲအချက်အလက်',
    'Browse All Landmarks': 'အထင်ကရနေရာအားလုံး ကြည့်ရန်',
    'Nearby Hospitality & Transit': 'အနီးအနား တည်းခိုရေးနှင့် သွားလာရေး',
    'Browse a short list of places with map references. Details and operating status should be confirmed with each place before travelling.': 'မြေပုံရင်းမြစ်ပါသော နေရာစာရင်းကို ကြည့်ပါ။ ခရီးမသွားမီ အသေးစိတ်နှင့် လက်ရှိဖွင့်လှစ်မှုကို သက်ဆိုင်ရာနေရာထံ အတည်ပြုပါ။',
    'Some business names and address hints were supplied for this guide; map matches and current operating status have not been independently confirmed.': 'ဤလမ်းညွှန်အတွက် လုပ်ငန်းအမည်များနှင့် လိပ်စာညွှန်းများကို ပေးထားခြင်းဖြစ်သည်။ မြေပုံနေရာကိုက်ညီမှုနှင့် လက်ရှိလုပ်ငန်းလည်ပတ်မှုကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'Business names and address hints were supplied for this guide. Current operation and services have not been independently confirmed.': 'ဤလမ်းညွှန်အတွက် လုပ်ငန်းအမည်များနှင့် လိပ်စာညွှန်းများကို ပေးထားခြင်းဖြစ်သည်။ လက်ရှိလုပ်ငန်းလည်ပတ်မှုနှင့် ဝန်ဆောင်မှုများကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'Wun Zin Bar & Restaurant': 'ဝန်ဇင်း စားသောက်ဆိုင်',
    'Mya Kan Thar Restaurant': 'မြကန်သာ စားသောက်ဆိုင်',
    'Taw Win Nan Hall & Restaurant': 'တော်ဝင်နန်း စားသောက်ဆိုင်',
    'Gold Garden Restaurant': 'Gold Garden စားသောက်ဆိုင်',
    'SYT 105 Restaurant': 'SYT 105 စားသောက်ဆိုင်',
    'Pan Nu Yaung Restaurant': 'ပန်းနုရောင် စားသောက်ဆိုင်',
    'Champion Restaurant': 'ချန်ပီယံ စားသောက်ဆိုင်',
    'The Floral Breeze Hotel': 'The Floral Breeze ဟိုတယ်',
    'Wunzin Hotel': 'ဝန်ဇင်းဟိုတယ်',
    'VRFX+XWF, Meiktila (user-supplied plus code)': 'VRFX+XWF၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Lake View, Meiktila (user-supplied location)': 'Lake View၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'VVP8+78C, Meiktila (user-supplied plus code)': 'VVP8+78C၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Yangon–Mandalay Road, Meiktila (user-supplied location)': 'ရန်ကုန်–မန္တလေးလမ်း၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'RQP9+F59, Meiktila (user-supplied plus code)': 'RQP9+F59၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Meiktila (exact address not confirmed)': 'မိတ္ထီလာ (လိပ်စာအတိအကျ အတည်မပြုရသေးပါ)',
    'All Places': 'အားလုံး',
    'Hotels': 'တည်းခိုခန်းများ',
    'Hotel': 'တည်းခိုခန်း',
    'Restaurants': 'စားသောက်ဆိုင်များ',
    'Restaurant': 'စားသောက်ဆိုင်',
    'Cafes': 'ကော်ဖီဆိုင်များ',
    'Cafe': 'ကော်ဖီဆိုင်',
    'Transit': 'သွားလာရေး',
    'Meiktila Lake View Hotel': 'မိတ္ထီလာကန်မြင် ဟိုတယ်',
    'Meiktila, Mandalay Region': 'မိတ္ထီလာမြို့၊ မန္တလေးတိုင်းဒေသကြီး',
    'Visitor Questions': 'ဧည့်သည်များ၏ မေးခွန်းများ',
    'Contact details for an official tourism desk have not been independently confirmed.': 'တရားဝင်ခရီးသွားသတင်းအချက်အလက်ဌာန၏ ဆက်သွယ်ရန်အချက်အလက်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila Location Reference': 'မိတ္ထီလာမြို့ တည်နေရာညွှန်း',
    'Office hours': 'ရုံးဖွင့်ချိန်',
    'Not verified': 'အတည်မပြုရသေးပါ',
    'No verified public number': 'အတည်ပြုထားသော အများပြည်သူသုံး ဖုန်းနံပါတ်မရှိပါ',
    'This demo stores messages only in this browser; it does not send them to an office. Local messages can be reviewed in the Admin Dashboard.': 'ဤစမ်းသပ်ဝဘ်ဆိုက်သည် စာများကို ဤ browser ထဲတွင်သာ သိမ်းဆည်းပြီး ရုံးသို့ မပို့ပါ။ သိမ်းထားသောစာများကို Admin Dashboard တွင် ကြည့်နိုင်သည်။',
    'Save a Local Message': 'စာတိုကို ဤစက်တွင် သိမ်းရန်',
    'Location': 'တည်နေရာ',
    'Coordinates': 'ကိုဩဒိနိတ်',
    'Desk Hours': 'ဖွင့်ချိန်',
    'Local histories associate the lake with the Bagan period. Confirm dates and details with a reliable local source before publication.': 'ဒေသခံသမိုင်းများတွင် မိတ္ထီလာကန်ကို ပုဂံခေတ်နှင့် ဆက်စပ်ဖော်ပြကြသည်။ မထုတ်ဝေမီ ရက်စွဲနှင့် အသေးစိတ်ကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုပါ။',
    'Construction history and dates for this landmark need confirmation from a reliable local source.': 'ဤနေရာ၏ ဆောက်လုပ်မှုသမိုင်းနှင့် ရက်စွဲများကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historical details for Shwe Myin Tin Pagoda need confirmation from a reliable local source.': 'ရွှေမြင်တင်ဘုရား၏ သမိုင်းအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historical details for Nagarayon Pagoda need confirmation from a reliable local source.': 'နဂါးရုံဘုရား၏ သမိုင်းအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historical details for Dhamma Thukha Pagoda need confirmation from a reliable local source.': 'ဓမ္မသုခဘုရား၏ သမိုင်းအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'The construction date and history of the clock tower need confirmation from a reliable local source.': 'နာရီစင်၏ ဆောက်လုပ်သည့်ရက်စွဲနှင့် သမိုင်းကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Festival dates and history should be confirmed with local organizers before publication.': 'မထုတ်ဝေမီ ပွဲတော်ရက်စွဲနှင့် သမိုင်းကို ဒေသခံစီစဉ်သူများထံ အတည်ပြုပါ။',
    'Map pins are preliminary sample locations. Verify each destination in Google Maps before travelling.': 'မြေပုံပေါ်ရှိ pin များသည် အကြမ်းဖျင်းနမူနာတည်နေရာများသာဖြစ်သည်။ ခရီးမသွားမီ Google Maps တွင် နေရာတစ်ခုချင်းစီကို အတည်ပြုပါ။',
    'Find lakeside hotels, local restaurants, tea & coffee houses, and intercity transport hubs across Meiktila. Verify sample listings and map pins before travelling.': 'မိတ္ထီလာမြို့ရှိ တည်းခိုခန်းများ၊ စားသောက်ဆိုင်များ၊ လက်ဖက်ရည်ဆိုင်များနှင့် ခရီးသွားဂိတ်များကို ရှာပါ။ ခရီးမသွားမီ နမူနာစာရင်းများနှင့် မြေပုံတည်နေရာများကို အတည်ပြုပါ။',
    'Restaurant shown in the owner-provided photo. Confirm its exact address and contact details before publishing.': 'ပိုင်ရှင်ပေးထားသော ဓာတ်ပုံတွင်ပါဝင်သည့် စားသောက်ဆိုင်ဖြစ်သည်။ မထုတ်ဝေမီ လိပ်စာနှင့် ဆက်သွယ်ရန်အချက်အလက်များကို အတည်ပြုပါ။',
    'Vun Zin Restaurant': 'ဝန်ဇင်းစားသောက်ဆိုင်',
    'Boat races at Meiktila Lake': 'မိတ္ထီလာကန် လှေပြိုင်ပွဲ',
    'Local historical accounts connect Meiktila with its lake and the Bagan period. Specific dates and stories should be checked against reliable local records before being presented as fact.': 'ဒေသခံသမိုင်းအဆိုများတွင် မိတ္ထီလာကို ကန်နှင့် ပုဂံခေတ်တို့နှင့် ဆက်စပ်ဖော်ပြကြသည်။ အချက်အလက်အဖြစ် မဖော်ပြမီ ရက်စွဲနှင့် ဇာတ်ကြောင်းများကို ယုံကြည်ရသော ဒေသခံမှတ်တမ်းဖြင့် စစ်ဆေးပါ။',
    'Meiktila is in Mandalay Region and serves as a junction for routes toward Mandalay, Yangon, Bagan, and Shan State. The coordinates shown elsewhere on this site are preliminary city-center references; verify each destination pin before travel.': 'မိတ္ထီလာမြို့သည် မန္တလေးတိုင်းဒေသကြီးတွင် တည်ရှိပြီး မန္တလေး၊ ရန်ကုန်၊ ပုဂံနှင့် ရှမ်းပြည်နယ်သို့ သွားရာလမ်းဆုံတစ်ခုဖြစ်သည်။ ဤဆိုက်တွင် ဖော်ပြထားသော ကိုဩဒိနိတ်များသည် မြို့လယ်အတွက် အကြမ်းဖျင်းသာဖြစ်ပြီး ခရီးမသွားမီ နေရာတစ်ခုချင်းစီ၏ pin ကို အတည်ပြုပါ။',
    'Daily, 8:30 AM – 5:30 PM': 'နေ့စဉ် နံနက် ၈:၃၀ မှ ညနေ ၅:၃၀',
    'All submitted inquiries are saved immediately and can be reviewed or managed inside the': 'ပေးပို့သော မေးမြန်းချက်များကို သိမ်းဆည်းထားပြီး',
    'Admin Dashboard': 'စီမံခန့်ခွဲမှုစာမျက်နှာ',
    'Send an Inquiry': 'မေးမြန်းချက် ရေးရန်',
    'Full Name': 'အမည်အပြည့်အစုံ',
    'Email Address': 'အီးမေးလ်လိပ်စာ',
    'Subject': 'အကြောင်းအရာ',
    'Message': 'စာတို',
    'Your name': 'သင့်အမည်',
    'e.g., Pagoda visiting hours': 'ဥပမာ - ဘုရားဖွင့်ချိန်',
    'Write your question or feedback...': 'မေးခွန်း သို့မဟုတ် အကြံပြုချက် ရေးပါ...',
    'Submit Inquiry': 'မေးမြန်းချက်ပေးပို့ရန်',
    'Search the landmark photo list, filter by category, and view map references where an external source could be matched.': 'အထင်ကရနေရာဓာတ်ပုံစာရင်းကို ရှာဖွေ၊ အမျိုးအစားစစ်ထုတ်ပြီး ပြင်ပမြေပုံရင်းမြစ်နှင့် ကိုက်ညီသည့်နေရာများကို ကြည့်ပါ။',
    'Search Landmarks': 'နေရာများ ရှာရန်',
    'Search by name, history, or address...': 'အမည်၊ သမိုင်း သို့မဟုတ် လိပ်စာဖြင့် ရှာပါ...',
    'Category': 'အမျိုးအစား',
    'All Categories': 'အမျိုးအစားအားလုံး',
    'Reset': 'ပြန်လည်သတ်မှတ်ရန်',
    'Featured': 'အထူးရွေးချယ်ထားသည်',
    'Explore & Map': 'အသေးစိတ်နှင့် မြေပုံ',
    'View Details': 'အသေးစိတ်ကြည့်ရန်',
    'Directions': 'လမ်းညွှန်',
    'Back to Directory': 'စာရင်းသို့ ပြန်ရန်',
    'Overview': 'အကျဉ်းချုပ်',
    'Historical Context': 'သမိုင်းအချက်အလက်',
    'Photo Gallery': 'ဓာတ်ပုံပြခန်း',
    'Select any photograph below to inspect it in full view.': 'ဓာတ်ပုံတစ်ပုံကို ရွေး၍ အကြီးချဲ့ကြည့်ပါ။',
    'Location & Directions': 'တည်နေရာနှင့် လမ်းညွှန်',
    'Latitude': 'လတ္တီတွဒ်',
    'Longitude': 'လောင်ဂျီတွဒ်',
    'Address': 'လိပ်စာ',
    'Use the exact pin coordinates from Google Maps. Confirm existing sample pins before publishing.': 'Google Maps မှ တည်နေရာကိုဩဒိနိတ်အတိအကျ ထည့်ပါ။ လက်ရှိနမူနာတည်နေရာများကို မထုတ်ဝေမီ ပြန်စစ်ပါ။',
    'Showing attractions...': 'လည်ပတ်စရာများကို ဖော်ပြနေသည်...',
    'The iconic freshwater heart of Meiktila with a scenic causeway linking the north and south shores.': 'မိတ္ထီလာမြို့၏ အထင်ကရရေကန်ဖြစ်ပြီး မြောက်ဘက်နှင့် တောင်ဘက်ကမ်းများကို တံတားလမ်းဖြင့် ဆက်သွယ်ထားသည်။',
    'Meiktila Lake defines the geography and rhythm of the city. Divided by a central causeway and bridge, the lake offers sweeping sunset reflections, breezy walking paths, and panoramic views of surrounding pagodas and the peninsula.': 'မိတ္ထီလာကန်သည် မြို့၏ပထဝီဝင်နှင့် နေ့စဉ်ဘဝကို ပုံဖော်ပေးသည်။ ကန်အလယ်တံတားလမ်းနှင့် တံတားကြောင့် ကန်၏နှစ်ဖက်ကို ဆက်သွယ်ထားပြီး ပတ်ဝန်းကျင်မြင်ကွင်းများကို ကြည့်ရှုနိုင်သည်။',
    'Traditionally linked to King Anawrahta of Bagan, who is credited with establishing the irrigation embankment and naming the lake ("Ma Hti La") in the 11th century.': 'ဒေသခံအစဉ်အလာအရ မိတ္ထီလာကန်နှင့် ဆည်ကို ပုဂံခေတ် အနော်ရထာမင်းနှင့် ဆက်စပ်ပြောဆိုကြသည်။ ဤသမိုင်းအချက်အလက်ကို ဒေသခံမှတ်တမ်းများဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Ornate golden royal barge pavilion moored gracefully beside the Meiktila Lake causeway.': 'မိတ္ထီလာကန်တံတားအနီးရှိ ရွှေရောင်ကရဝိတ်ဖောင်၏ မြင်ကွင်း။',
    'Inspired by the mythical Karaweik bird of Burmese tradition, this gleaming lakeside landmark sits near the causeway bridge, offering one of the most photographed waterfront vistas in Meiktila.': 'မြန်မာ့ရိုးရာ ကရဝိတ်ငှက်ပုံစံဖြင့် တည်ဆောက်ထားသော ရွှေရောင်ဖောင်ကို မိတ္ထီလာကန်ဘေးတွင် တွေ့နိုင်သည်။',
    'Constructed as a cultural centerpiece celebrating Myanmar royal rivercraft heritage along the historic reservoir.': 'ဤနေရာ၏ ဆောက်လုပ်သည့်ခုနှစ်နှင့် သမိုင်းအချက်အလက်များကို ဒေသခံမှတ်တမ်းဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Revered lakeside pagoda featuring a serene courtyard, ceremonial bronze bell, and gilded stupa.': 'ကန်ဘေးရှိ ဘုရားနှင့် ငြိမ်းချမ်းသော ရင်ပြင်မြင်ကွင်း။',
    'Perched along the lakeshore, Shwe Myin Tin Pagoda welcomes pilgrims and travelers with cool marble walkways, intricate Myanmar wood carvings, and tranquil prayer halls overlooking the water.': 'ရွှေမြင်တင်ဘုရားသည် မိတ္ထီလာကန်အနီးရှိ ဘုရားတစ်ဆူဖြစ်သည်။ လာရောက်သူများသည် ဘုရားဝင်းနှင့် အနီးပတ်ဝန်းကျင်ကို လေ့လာနိုင်သည်။',
    'An enduring spiritual anchor of Meiktila with centuries of local devotion and royal patronage associated with the Bagan-era lake legends.': 'ရွှေမြင်တင်ဘုရား၏ သမိုင်းနှင့် စတင်တည်ထောင်သည့်ကာလကို ဒေသခံသမိုင်းမှတ်တမ်းများဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Distinctive sanctuary renowned for its serene Buddha image sheltered by the Naga serpent hood.': 'နဂါးရုံအတွင်းရှိ ဗုဒ္ဓရုပ်ပွားတော်နှင့် ဘုရားဝင်းကို လေ့လာပါ။',
    'Nagarayon Pagoda stands out for its calm architectural symmetry and richly decorated interior shrine, where visitors gather for quiet meditation and evening lamp offerings.': 'နဂါးရုံဘုရား၏ အပြင်ပိုင်းနှင့် အတွင်းပိုင်းကို ဓာတ်ပုံများမှတစ်ဆင့် လေ့လာနိုင်သည်။',
    'Models classical Myanmar Nagarayon iconography symbolizing protection, harmony, and spiritual resilience.': 'ဘုရား၏ သမိုင်းနှင့် အချက်အလက်များကို ဒေသခံအရင်းအမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Welcoming temple complex notable for its ornate entrance archway and peaceful monastic grounds.': 'တန်ဆာဆင်ထားသော မုခ်ဦးနှင့် ဘုရားဝင်းကို လေ့လာပါ။',
    'Located within easy reach of central Meiktila, Shwe Su Pan Dhamma Thukha Pagoda features a striking traditional archway, shaded courtyards, and vibrant local merit-making traditions.': 'ဓမ္မသုခဘုရား၏ မုခ်ဦးနှင့် ဘုရားဝင်းမြင်ကွင်းကို ဓာတ်ပုံမှတစ်ဆင့် လေ့လာနိုင်သည်။',
    'Supported by generations of local devotees as a community center for Dhamma study and seasonal alms-giving ceremonies.': 'ဘုရား၏ သမိုင်းအချက်အလက်များကို ဒေသခံအရင်းအမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Historic town-center clock tower serving as Meiktila’s recognizable civic crossroads.': 'မိတ္ထီလာမြို့လယ်ရှိ နာရီစင်၏ မြင်ကွင်း။',
    'Standing proudly at the heart of the city’s commercial avenues, the Meiktila Clock Tower is a beloved orientation point surrounded by traditional teahouses, markets, and everyday street life.': 'မိတ္ထီလာနာရီစင်သည် မြို့၏ အထင်ကရနေရာတစ်ခုဖြစ်သည်။',
    'Erected in the mid-20th century as a civic monument, the tower has marked daily life and town gatherings for generations.': 'နာရီစင် စတင်တည်ဆောက်သည့်နှစ်ကို ဒေသခံမှတ်တမ်းဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Vibrant seasonal lakeside carnival illuminated with ferris wheels, street snacks, and local crafts.': 'မိတ္ထီလာကန်တံတားလမ်း ညအချိန်နှင့် ပွဲတော်အလင်းရောင်များ။',
    'During pagoda festival seasons, the Meiktila Lake causeway transforms into a lively evening promenade filled with colorful lights, traditional stage performances, local delicacies, and family rides.': 'ညအချိန် ကန်တံတားလမ်းနှင့် ပွဲတော်မြင်ကွင်းများကို ဓာတ်ပုံမှတစ်ဆင့် လေ့လာနိုင်သည်။',
    'A cherished annual civic tradition uniting nearby villages and townspeople around the lakeside.': 'ပွဲတော်ကျင်းပသည့်ကာလနှင့် သမိုင်းကို ဒေသခံအရင်းအမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Meiktila’s identity has been shaped for nearly a millennium by its great reservoir. According to regional chronicles, King Anawrahta of the Bagan Dynasty ordered the restoration of the lake’s embankment in the 11th century to sustain agriculture across the dry central plains.': 'မိတ္ထီလာ၏ သမိုင်းနှင့် ကန်ဆည်တည်ဆောက်မှုဆိုင်ရာ မှတ်တမ်းများကို ဒေသခံမှတ်တမ်းများနှင့် နှိုင်းယှဉ်အတည်ပြုရန် လိုအပ်သည်။',
    'Over the centuries, sacred pagodas such as Shwe Myin Tin and Nagarayon grew along the shoreline and nearby quarters, anchoring community life around seasonal merit-making and lakeside gatherings.': 'မိတ္ထီလာကန်နှင့် ပတ်ဝန်းကျင်ရပ်ကွက်များတွင် ဘုရားများနှင့် ဒေသခံလူမှုဘဝတို့ ဆက်နွယ်နေသည်။ ဘုရားတစ်ဆူချင်းစီ၏ သမိုင်းကို သီးခြားအတည်ပြုရန် လိုအပ်သည်။',
    'Positioned at 20.8768° N, 95.8585° E in Mandalay Region, Meiktila serves as a major junction connecting routes toward Mandalay, Yangon, Bagan, and Shan State.': 'မိတ္ထီလာမြို့သည် မန္တလေးတိုင်းဒေသကြီးတွင် တည်ရှိပြီး မြို့တည်နေရာကိုဩဒိနိတ်ကို မြေပုံမှ အတည်ပြုနိုင်ပါသည်။',
    'The city wraps around the north and south basins of Meiktila Lake, joined by the central causeway and bridge. Downtown avenues converge near the Meiktila Clock Tower, where bustling markets meet quiet neighborhood streets.': 'မိတ္ထီလာမြို့၏ အဓိကနေရာများသည် မိတ္ထီလာကန်နှင့် မြို့လယ်တစ်ဝိုက်တွင် တည်ရှိသည်။',
    'Mornings in Meiktila begin early with traditional teahouses, market stalls, and serene pagoda visits before midday warmth settles in. By late afternoon, cool breezes sweep across the lake causeway as residents gather to walk, share street snacks, and watch sunset reflections over the water.': 'မိတ္ထီလာမြို့၏ နေ့စဉ်ဘဝတွင် ဈေးများ၊ လက်ဖက်ရည်ဆိုင်များနှင့် ကန်ဘေးလမ်းလျှောက်ခြင်းတို့ ပါဝင်သည်။',
    'During festival seasons, the causeway comes alive with illuminated ferris wheels, music, and regional crafts—capturing the welcoming spirit of Upper Myanmar.': 'ပွဲတော်ကာလတွင် ကန်တံတားလမ်း၌ အလင်းရောင်များနှင့် ဒေသခံလှုပ်ရှားမှုများကို တွေ့မြင်နိုင်သည်။',
    'Get Google Maps Directions': 'Google Maps လမ်းညွှန်ဖွင့်ရန်',
    'Gallery Preview': 'ဓာတ်ပုံကြည့်ရန်',
    'Administrator Sign In': 'စီမံခန့်ခွဲသူ ဝင်ရောက်ရန်',
    'Username': 'အသုံးပြုသူအမည်',
    'Password': 'စကားဝှက်',
    'Enter password': 'စကားဝှက်ထည့်ပါ',
    'Sign In to Dashboard': 'စီမံခန့်ခွဲမှုသို့ ဝင်ရန်',
    'Invalid credentials. Please check your username and password.': 'ဝင်ရောက်မှု မအောင်မြင်ပါ။ အသုံးပြုသူအမည်နှင့် စကားဝှက်ကို စစ်ဆေးပါ။',
    'Create your private admin password on this device.': 'ဤစက်တွင် အသုံးပြုမည့် စီမံခန့်ခွဲသူ စကားဝှက်ကို သတ်မှတ်ပါ။',
    'Create Admin Account': 'စီမံခန့်ခွဲသူအကောင့် ဖန်တီးရန်',
    'Confirm Password': 'စကားဝှက် အတည်ပြုပါ',
    'Passwords do not match.': 'စကားဝှက်များ မတူညီပါ။',
    'Password must be at least 10 characters.': 'စကားဝှက်သည် အနည်းဆုံး စာလုံး ၁၀ လုံး ရှိရပါမည်။',
    'An admin account is already set up in this browser.': 'ဤ browser တွင် စီမံခန့်ခွဲသူအကောင့် သတ်မှတ်ပြီးဖြစ်သည်။',
    'Admin account created on this device.': 'ဤစက်တွင် စီမံခန့်ခွဲသူအကောင့် ဖန်တီးပြီးပါပြီ။',
    'Interactive Map Unavailable Offline': 'အင်တာနက်မရှိသဖြင့် အပြန်အလှန်မြေပုံ မရနိုင်ပါ',
    'Use Google Maps search below to find this place.': 'အောက်ပါ Google Maps ရှာဖွေမှုမှတစ်ဆင့် နေရာကို ရှာဖွေပါ။',
    'Attraction Not Found': 'လည်ပတ်စရာ မတွေ့ရှိပါ',
    'The requested landmark could not be located in the directory.': 'တောင်းဆိုထားသောနေရာကို စာရင်းတွင် မတွေ့ပါ။',
    'No attractions matched your filter': 'ရွေးချယ်မှုနှင့် ကိုက်ညီသောနေရာ မရှိပါ',
    'Try clearing your search keyword or switching back to all categories.': 'ရှာဖွေမှုစာသားကိုဖျက်ပါ သို့မဟုတ် အမျိုးအစားအားလုံးကို ရွေးပါ။',
    'Show All Attractions': 'လည်ပတ်စရာအားလုံး ပြရန်',
    'No attractions found': 'လည်ပတ်စရာစာရင်း မရှိပါ',
    'No places found': 'နေရာ မတွေ့ပါ',
    'Search for a destination and open its details to see the map pin.': 'သွားလိုသောနေရာကို ရှာပြီး အသေးစိတ်ဖွင့်ပါက မြေပုံတည်နေရာကို ကြည့်နိုင်ပါသည်။',
    'Showing all': 'အားလုံးကို ပြနေသည်',
    'attractions': 'နေရာများ',
    'Meiktila Lake & Causeway': 'မိတ္ထီလာကန်နှင့် တံတားလမ်း',
    'Golden Karaweik Barge Landmark': 'ရွှေကရဝိတ်ဖောင် အထင်ကရနေရာ',
    'Shwe Myin Tin Pagoda': 'မဟာဓမ္မရာဇိက ရွှေမြင်တင်စေတီတော်',
    'Nagarayon Pagoda': 'နဂါးရုံဘုရား',
    'Shwe Su Pan Dhamma Thukha Pagoda': 'ရွှေစုပန် ဓမ္မသုခဘုရား',
    'Meiktila Clock Tower': 'မိတ္ထီလာနာရီစင်',
    'Meiktila Lake Night-time Scene': 'မိတ္ထီလာကန် ညမြင်ကွင်း',
    'Phaung Taw Oo Pagoda (Karaweik)': 'ဖောင်တော်ဦးစေတီတော် (ကရဝိတ်ဖောင်တော်)',
    'Dhamma Thukha Shwezigon Pagoda': 'ဓမ္မသုခရွှေစည်းခုံစေတီတော်',
    'Antaku Yay Lal Pagoda': 'အန္တကူရေလယ်ဘုရား',
    'Mondaing Brick Monastery': 'မုန်တိုင်ရှေးဟောင်းအုတ်ကျောင်း',
    'Shwe Saw Lu Pagoda': 'ရွှေစောလူးဘုရား',
    'General Aung San Park': 'ဗိုလ်ချုပ်အောင်ဆန်းပန်းခြံ',
    'Meiktila Lake Causeway Bridge': 'မိတ္ထီလာကန်ပေါင်တံတား',
    'Mondaing Dam': 'မုန်တိုင်ဆည်',
    'Meiktila University': 'မိတ္ထီလာတက္ကသိုလ်',
    'Meiktila University of Economics': 'မိတ္ထီလာစီးပွားရေးတက္ကသိုလ်',
    'Myanmar Aerospace Engineering University (MAEU)': 'မြန်မာနိုင်ငံလေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ် (MAEU)',
    'A lake-side place name and festival details supplied for this guide; verify the site and current schedule locally.': 'ဤလမ်းညွှန်အတွက် ပေးထားသော ကန်ဘေးနေရာအမည်နှင့် ပွဲအချက်အလက်များဖြစ်သည်။ နေရာနှင့် လက်ရှိအစီအစဉ်ကို ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'A pagoda name supplied for this guide; the official name and photo match need local confirmation.': 'ဤလမ်းညွှန်အတွက် ပေးထားသော ဘုရားအမည်ဖြစ်ပြီး တရားဝင်အမည်နှင့် ဓာတ်ပုံကိုက်ညီမှုကို ဒေသတွင်းတွင် အတည်ပြုရန် လိုအပ်သည်။',
    'Listed from supplied information; exact location and visitor access need confirmation.': 'ပေးထားသော အချက်အလက်အရ ထည့်သွင်းထားပြီး တည်နေရာအတိအကျနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို အတည်ပြုရန် လိုအပ်သည်။',
    'Listed from supplied information; campus location and visitor access need confirmation.': 'ပေးထားသော အချက်အလက်အရ ထည့်သွင်းထားပြီး ကျောင်းဝင်းတည်နေရာနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို အတည်ပြုရန် လိုအပ်သည်။',
    'Historical claims and current location details have not been independently confirmed.': 'သမိုင်းဆိုင်ရာအဆိုများနှင့် လက်ရှိတည်နေရာအသေးစိတ်များကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'The supplied list and the Burmese Wikipedia article give differing accounts of the lake’s age. Its chronology has not been independently confirmed.': 'ပေးထားသောစာရင်းနှင့် မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ကန်၏သက်တမ်းနှင့်ပတ်သက်၍ မတူညီသောအဆိုများရှိသည်။ ကန်သမိုင်းကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'The historical claims and tank display mentioned in the supplied list need local confirmation.': 'ပေးထားသောစာရင်းတွင် ပါရှိသော သမိုင်းအဆိုများနှင့် တင့်ကားပြသထားမှုကို ဒေသတွင်းတွင် အတည်ပြုရန် လိုအပ်သည်။',
    'The supplied list identifies this place as Phaung Taw Oo (Karaweik) and reports a Tawthalin festival and boat races. The photo-to-site match, event dates, and visitor access are not independently confirmed.': 'ပေးထားသောစာရင်းတွင် ဤနေရာကို ဖောင်တော်ဦး (ကရဝိတ်) ဟု ဖော်ပြပြီး တော်သလင်းပွဲနှင့် လှေပြိုင်ပွဲရှိကြောင်း ဆိုထားသည်။ ဓာတ်ပုံနှင့်နေရာ ကိုက်ညီမှု၊ ပွဲရက်စွဲနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list gives the plus code VVH2+7W8 and mentions an old World War II tank in the temple grounds. Neither the location match nor the tank’s presence and visitor access has been independently confirmed.': 'ပေးထားသောစာရင်းတွင် VVH2+7W8 Plus Code နှင့် ဘုရားဝင်းအတွင်း ဒုတိယကမ္ဘာစစ်လက်ကျန် တင့်ကားဟောင်းရှိကြောင်း ဖော်ပြထားသည်။ တည်နေရာကိုက်ညီမှု၊ တင့်ကားရှိမှုနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list calls this Dhamma Thukha Shwezigon Pagoda, while the provided photo was previously labelled Shwe Su Pan Dhamma Thukha. The identity and exact location have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ဤနေရာကို ဓမ္မသုခရွှေစည်းခုံဟု ခေါ်ထားသော်လည်း ဓာတ်ပုံကို ယခင်က ရွှေစုပန်ဓမ္မသုခဟု အမည်တပ်ထားသည်။ နေရာ၏ အမည်နှင့် တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list identifies Antaku Yay Lal Pagoda as being on an island in Meiktila Lake. Its precise location and public access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် အန္တကူရေလယ်ဘုရားသည် မိတ္ထီလာကန်ရှိ ကျွန်းပေါ်တွင် တည်ရှိသည်ဟု ဖော်ပြထားသည်။ တည်နေရာအတိအကျနှင့် အများပြည်သူဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list describes a historic brick monastery in Mondaing Village. Its age, architectural details, exact location, and visitor access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် မုန်တိုင်ကျေးရွာရှိ ရှေးဟောင်းအုတ်ကျောင်းဟု ဖော်ပြထားသည်။ သက်တမ်း၊ ဗိသုကာအသေးစိတ်၊ တည်နေရာအတိအကျနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list identifies Shwe Saw Lu as a historic pagoda in the Meiktila area. Its official name, history, exact location, and visitor access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ရွှေစောလူးကို မိတ္ထီလာဒေသရှိ ရှေးဟောင်းဘုရားဟု ဖော်ပြထားသည်။ တရားဝင်အမည်၊ သမိုင်း၊ တည်နေရာအတိအကျနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list names General Aung San Park as a place for recreation. Its exact entrance, facilities, and current public access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ဗိုလ်ချုပ်အောင်ဆန်းပန်းခြံကို အပန်းဖြေနေရာအဖြစ် ဖော်ပြထားသည်။ ဝင်ပေါက်အတိအကျ၊ အဆောက်အအုံများနှင့် လက်ရှိအများပြည်သူဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list describes a causeway between lake areas and mentions sunset views. The bridge alignment, public access, and visitor viewpoint have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် ကန်အပိုင်းများကြားရှိ တံတားလမ်းနှင့် နေဝင်ချိန်မြင်ကွင်းကို ဖော်ပြထားသည်။ တံတားလမ်းကြောင်း၊ အများပြည်သူဝင်ရောက်နိုင်မှုနှင့် ကြည့်ရှုရာနေရာတို့ကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied list names Mondaing Dam as a nearby recreation area. Its exact map location, facilities, and visitor access have not been independently confirmed.': 'ပေးထားသောစာရင်းတွင် မုန်တိုင်ဆည်ကို အနီးအနားအပန်းဖြေနေရာအဖြစ် ဖော်ပြထားသည်။ မြေပုံတည်နေရာအတိအကျ၊ အဆောက်အအုံများနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila University is named in the supplied list and the Burmese Wikipedia article. Its current campus location, status, and visitor access have not been independently confirmed for this guide.': 'မိတ္ထီလာတက္ကသိုလ်ကို ပေးထားသောစာရင်းနှင့် မြန်မာဝီကიპီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသည်။ လက်ရှိကျောင်းဝင်းတည်နေရာ၊ အခြေအနေနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို ဤလမ်းညွှန်အတွက် သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila University of Economics is named in the supplied list and the Burmese Wikipedia article. Its current campus location, status, and visitor access have not been independently confirmed for this guide.': 'မိတ္ထီလာစီးပွားရေးတက္ကသိုလ်ကို ပေးထားသောစာရင်းနှင့် မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသည်။ လက်ရှိကျောင်းဝင်းတည်နေရာ၊ အခြေအနေနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို ဤလမ်းညွှန်အတွက် သီးခြားအတည်မပြုရသေးပါ။',
    'Myanmar Aerospace Engineering University is named in the supplied list and the Burmese Wikipedia article. Its current campus location, status, and visitor access have not been independently confirmed for this guide.': 'မြန်မာနိုင်ငံလေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ်ကို ပေးထားသောစာရင်းနှင့် မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသည်။ လက်ရှိကျောင်းဝင်းတည်နေရာ၊ အခြေအနေနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို ဤလမ်းညွှန်အတွက် သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila Lake island (user-supplied location)': 'မိတ္ထီလာကန်ကျွန်း (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'Meiktila Lake area, Meiktila, Mandalay Region': 'မိတ္ထီလာကန်ဧရိယာ၊ မိတ္ထီလာ၊ မန္တလေးတိုင်းဒေသကြီး',
    'Meiktila Lake (location hint supplied; exact pin unverified)': 'မိတ္ထီလာကန် (တည်နေရာညွှန်း ပေးထားသော်လည်း pin အတိအကျ အတည်မပြုရသေးပါ)',
    'VVH2+7W8, Meiktila (user-supplied plus code)': 'VVH2+7W8၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော Plus Code)',
    'Meiktila Lake area (event location unverified)': 'မိတ္ထီလာကန်ဧရိယာ (ပွဲတည်နေရာ အတည်မပြုရသေးပါ)',
    'Mondaing Village, Meiktila (user-supplied location)': 'မုန်တိုင်ကျေးရွာ၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'Meiktila (exact location not confirmed)': 'မိတ္ထီလာ (တည်နေရာအတိအကျ အတည်မပြုရသေးပါ)',
    'Meiktila Lake (exact visitor point not confirmed)': 'မိတ္ထီလာကန် (ဧည့်သည်သွားရောက်မည့်နေရာအတိအကျ အတည်မပြုရသေးပါ)',
    'Mondaing, Meiktila (user-supplied location)': 'မုန်တိုင်၊ မိတ္ထီလာ (အသုံးပြုသူပေးထားသော တည်နေရာ)',
    'Meiktila (campus pin not confirmed)': 'မိတ္ထီလာ (ကျောင်းဝင်း pin အတည်မပြုရသေးပါ)',
    'No independently verified visitor pin is available for this site.': 'ဤနေရာအတွက် သီးခြားအတည်ပြုထားသော ဧည့်သည်သွားရောက်ရန် pin မရှိပါ။',
    'No independently verified campus pin is available.': 'သီးခြားအတည်ပြုထားသော ကျောင်းဝင်း pin မရှိပါ။',
    'The pin follows an OpenStreetMap pagoda feature; the supplied plus code VVC9+R7F has not been independently matched to it.': 'pin သည် OpenStreetMap ရှိ ဘုရားတည်နေရာကို ညွှန်းထားပြီး ပေးထားသော VVC9+R7F Plus Code နှင့် ကိုက်ညီမှုကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'The lake is mapped as an area; an exact visitor entrance or causeway pin has not been verified.': 'ကန်ကို ဧရိယာအဖြစ် မြေပုံတွင် ဖော်ပြထားသော်လည်း ဧည့်သည်ဝင်ပေါက် သို့မဟုတ် တံတားလမ်း pin အတိအကျကို အတည်မပြုရသေးပါ။',
    'The lake is mapped as an area; no verified causeway or visitor-entrance pin is available.': 'ကန်ကို ဧရိယာအဖြစ် မြေပုံတွင် ဖော်ပြထားပြီး အတည်ပြုထားသော တံတားလမ်း သို့မဟုတ် ဧည့်သည်ဝင်ပေါက် pin မရှိပါ။',
    'Barge-shaped structure shown in supplied photographs; site name unverified': 'ပေးထားသောဓာတ်ပုံများတွင် ဖော်ပြထားသော ဖောင်ပုံစံအဆောက်အအုံ၊ နေရာအမည် အတည်မပြုရသေးပါ',
    'Lake causeway and barge-shaped structure; exact site unverified': 'ကန်တံတားလမ်းနှင့် ဖောင်ပုံစံအဆောက်အအုံ၊ နေရာအတိအကျ အတည်မပြုရသေးပါ',
    'Pagoda gateway shown in supplied photograph; official name unverified': 'ပေးထားသောဓာတ်ပုံတွင် ဖော်ပြထားသော ဘုရားမုခ်ဦး၊ တရားဝင်အမည် အတည်မပြုရသေးပါ',
    'Boat-race scene from supplied photographs; date unverified': 'ပေးထားသောဓာတ်ပုံများမှ လှေပြိုင်ပွဲမြင်ကွင်း၊ ရက်စွဲ အတည်မပြုရသေးပါ',
    'Morning light across Meiktila Lake Causeway': 'မိတ္ထီလာကန်တံတားလမ်းပေါ်ရှိ နံနက်ခင်းအလင်းရောင်',
    'Aerial view of Meiktila Lake and central peninsula': 'မိတ္ထီလာကန်နှင့် အလယ်ကျွန်းဆွယ်၏ အပေါ်စီးမြင်ကွင်း',
    'Pagoda and causeway over Meiktila Lake': 'မိတ္ထီလာကန်ပေါ်ရှိ ဘုရားနှင့် တံတားလမ်း',
    'Shwe Myin Tin Pagoda courtyard and ceremonial bell': 'ရွှေမြင်တင်ဘုရားဝင်းနှင့် အခမ်းအနားသုံးခေါင်းလောင်း',
    'Nagarayon Pagoda exterior façade': 'နဂါးရုံဘုရား၏ အပြင်ဘက်မျက်နှာစာ',
    'Serene interior shrine of Nagarayon Pagoda': 'နဂါးရုံဘုရားအတွင်းရှိ ငြိမ်းချမ်းသော နတ်ကွန်း',
    'Meiktila Clock Tower at downtown crossroads': 'မြို့လယ်လမ်းဆုံရှိ မိတ္ထီလာနာရီစင်',
    'Night-time lake scene; event and date unverified': 'ကန်ဘေးညမြင်ကွင်း၊ ပွဲနှင့်ရက်စွဲ အတည်မပြုရသေးပါ',
    'Historical notes are currently being curated for this site.': 'ဤနေရာ၏ သမိုင်းအချက်အလက်များကို စိစစ်စုဆောင်းနေဆဲဖြစ်သည်။',
    'Coordinates:': 'တည်နေရာကိုဩဒိနိတ်:',
    'Home Highlights': 'မိတ္ထီလာမှ ဓာတ်ပုံများ',
    'Explore Meiktila through photographs from this collection.': 'ဤစုစည်းမှုမှ ဓာတ်ပုံများဖြင့် မိတ္ထီလာကို လေ့လာပါ။',
    'Meiktila Lake Causeway': 'မိတ္ထီလာကန်တံတားလမ်း',
    'Karaweik Barge': 'ကရဝိတ်ဖောင်',
    'Pagoda and causeway over the lake': 'ကန်လယ်ဘုရားနှင့် တံတားလမ်း',
    'Shwe Myin Tin lakeside pagoda': 'ကန်လယ် ရွှေမြင်တင်စေတီ',
    'Night festival at the causeway': 'တံတားလမ်းပေါ် ညပွဲတော်',
    'Please enter a valid email address.': 'မှန်ကန်သော အီးမေးလ်လိပ်စာ ထည့်ပါ။',
    'Please complete all required fields.': 'လိုအပ်သောအချက်အလက်များ ဖြည့်ပါ။',
    'Thank you! Your inquiry has been received.': 'ကျေးဇူးတင်ပါသည်။ သင့်မေးမြန်းချက်ကို လက်ခံရရှိပါပြီ။',
    'The lake area is mapped; an exact visitor entrance or causeway pin has not been verified.': 'ကန်ဧရိယာကို မြေပုံတွင် ဖော်ပြထားသော်လည်း ဧည့်သည်ဝင်ပေါက် သို့မဟုတ် တံတားလမ်း pin အတိအကျကို အတည်မပြုရသေးပါ။',
    'Exact location and official landmark name have not been independently confirmed.': 'တည်နေရာအတိအကျနှင့် တရားဝင်နေရာအမည်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Exact location and official name have not been independently confirmed.': 'တည်နေရာအတိအကျနှင့် တရားဝင်အမည်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Exact location and event details have not been independently confirmed.': 'တည်နေရာအတိအကျနှင့် ပွဲအချက်အလက်ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Event dates and exact location have not been independently confirmed.': 'ပွဲရက်စွဲနှင့် တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'No independently verified historical source has been added for the lake. Local stories and dates should be confirmed with reliable local records.': 'ကန်အကြောင်း သီးခြားအတည်ပြုထားသော သမိုင်းရင်းမြစ် မထည့်ရသေးပါ။ ဒေသခံဇာတ်ကြောင်းနှင့် ရက်စွဲများကို ယုံကြည်ရသော ဒေသခံမှတ်တမ်းဖြင့် အတည်ပြုပါ။',
    'A golden barge-shaped structure shown in the supplied Meiktila photo collection.': 'ပေးထားသော မိတ္ထီလာဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသော ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံ။',
    'The submitted photographs show a golden barge-shaped structure by the lake. Its official name, exact location, and history have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံများတွင် ကန်ဘေးရှိ ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံကို ပြထားသည်။ တရားဝင်အမည်၊ တည်နေရာအတိအကျနှင့် သမိုင်းကို သီးခြားအတည်မပြုရသေးပါ။',
    'A pagoda identified as Shwe Myin Tin in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေမြင်တင်ဟု ဖော်ပြထားသော ဘုရား။',
    'OpenStreetMap records a pagoda named ရွှေမြင်တင်စေတီ in Meiktila. The map pin below follows that mapped feature; confirm locally that it is the same site shown in the supplied photographs.': 'OpenStreetMap တွင် မိတ္ထီလာရှိ ရွှေမြင်တင်စေတီအမည်ရှိ ဘုရားကို မှတ်တမ်းတင်ထားသည်။ အောက်ပါ pin သည် ထိုမြေပုံနေရာကို ညွှန်းထားပြီး ဓာတ်ပုံထဲရှိနေရာနှင့် တူညီကြောင်း ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'NH12, Meiktila, Mandalay Region': 'NH12 လမ်း၊ မိတ္ထီလာ၊ မန္တလေးတိုင်းဒေသကြီး',
    'Coordinate is from the OpenStreetMap feature named ရွှေမြင်တင်စေတီ; verify the photo-to-place match locally.': 'ကိုဩဒိနိတ်သည် OpenStreetMap ရှိ ရွှေမြင်တင်စေတီနေရာမှ ရယူထားခြင်းဖြစ်ပြီး ဓာတ်ပုံနှင့် တူညီကြောင်း ဒေသတွင်းတွင် စစ်ဆေးပါ။',
    'A pagoda identified as Nagarayon in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် နဂါးရုံဟု ဖော်ပြထားသော ဘုရား။',
    'The supplied photographs are labelled Nagarayon Pagoda. Its official name and exact map location have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံများကို နဂါးရုံဘုရားဟု အမည်တပ်ထားသည်။ တရားဝင်အမည်နှင့် မြေပုံတည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'A temple identified as Shwe Su Pan Dhamma Thukha in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေစုပန် ဓမ္မသုခဟု ဖော်ပြထားသော ဘုရား။',
    'The supplied photograph is labelled Shwe Su Pan Dhamma Thukha Pagoda. Its official name and exact map location have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံကို ရွှေစုပန် ဓမ္မသုခဘုရားဟု အမည်တပ်ထားသည်။ တရားဝင်အမည်နှင့် မြေပုံတည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'The supplied photograph shows a night-time scene by the lake. The event name, schedule, and exact location have not been independently confirmed.': 'ပေးထားသောဓာတ်ပုံတွင် ကန်ဘေး ညအချိန်မြင်ကွင်းကို ပြထားသည်။ ပွဲအမည်၊ အချိန်ဇယားနှင့် တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'Meiktila Lake area (exact address unverified)': 'မိတ္ထီလာကန်ဧရိယာ (လိပ်စာအတိအကျ အတည်မပြုရသေးပါ)',
    'Meiktila (exact address unverified)': 'မိတ္ထီလာ (လိပ်စာအတိအကျ အတည်မပြုရသေးပါ)',
    'The construction date and history of the clock tower need confirmation from a reliable local source.': 'နာရီစင်၏ ဆောက်လုပ်သည့်ရက်စွဲနှင့် သမိုင်းကို ယုံကြည်ရသော ဒေသခံရင်းမြစ်ဖြင့် အတည်ပြုရန် လိုအပ်သည်။',
    'Clock tower mapped on NH12 in Meiktila.': 'မိတ္ထီလာ NH12 လမ်းပေါ်ရှိ မြေပုံတွင် မှတ်သားထားသော နာရီစင်။',
    'OpenStreetMap identifies a clock tower on NH12 in Meiktila. The coordinates below point to that mapped tower.': 'OpenStreetMap တွင် မိတ္ထီလာ NH12 လမ်းပေါ်ရှိ နာရီစင်ကို မှတ်သားထားသည်။ အောက်ပါကိုဩဒိနိတ်သည် ထိုနာရီစင်ကို ညွှန်းသည်။',
    'Coordinate is from the clock tower feature mapped on OpenStreetMap.': 'ကိုဩဒိနိတ်သည် OpenStreetMap တွင် မှတ်သားထားသော နာရီစင်နေရာမှ ရယူထားသည်။',
    'Shown in the supplied photo collection. Business address and map pin have not been independently confirmed.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသည်။ လုပ်ငန်းလိပ်စာနှင့် မြေပုံ pin ကို သီးခြားအတည်မပြုရသေးပါ။',
    'Listed as a hotel in OpenStreetMap. Confirm that it is open and verify services before booking.': 'OpenStreetMap တွင် ဟိုတယ်အဖြစ် ဖော်ပြထားသည်။ ကြိုတင်မှာယူခြင်းမပြုမီ လက်ရှိဖွင့်လှစ်မှုနှင့် ဝန်ဆောင်မှုများကို အတည်ပြုပါ။',
    'NH26, Pauk Chaung Quarter, Meiktila': 'NH26 လမ်း၊ ပေါက်ချောင်းရပ်ကွက်၊ မိတ္ထီလာ',
    'OpenStreetMap lists a bus terminal on NH12. Confirm current routes and schedules locally.': 'OpenStreetMap တွင် NH12 လမ်းရှိ ကားဂိတ်ကို ဖော်ပြထားသည်။ လက်ရှိခရီးစဉ်နှင့် အချိန်ဇယားကို ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'Kyi Taw Kone Quarter, Meiktila': 'ကြီးတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာ',
    'Search this name in Google Maps': 'ဤအမည်ကို Google Maps တွင် ရှာရန်',
    'Search Google Maps': 'Google Maps တွင် ရှာရန်',
    'Directions': 'လမ်းညွှန်',
    'Location source: OpenStreetMap': 'တည်နေရာရင်းမြစ်: OpenStreetMap',
    'Exact location not independently confirmed.': 'တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'No verified GPS pin is available for this place.': 'ဤနေရာအတွက် အတည်ပြုထားသော GPS pin မရှိပါ။',
    'Coordinates are from the supplied place list; the map source is not verified.': 'ကိုဩဒိနိတ်များကို ပေးထားသော နေရာစာရင်းမှ ယူထားပြီး မြေပုံရင်းမြစ်ကို အတည်မပြုရသေးပါ။',
    'Map area shown; exact visitor coordinates are not available.': 'မြေပုံဧရိယာကိုသာ ဖော်ပြထားပြီး ဧည့်သည်ဝင်ရောက်ရာ ကိုဩဒိနိတ်အတိအကျ မရရှိသေးပါ။',
    'Location reference is from the supplied map screenshot; numeric GPS coordinates are not stored.': 'ပေးထားသောမြေပုံ screenshot မှ တည်နေရာကို ကိုးကားထားပြီး GPS ကိုဩဒိနိတ်ကို ဂဏန်းဖြင့် မသိမ်းဆည်းထားပါ။',
    'The supplied plus code and map screenshot identify the location; numeric GPS coordinates are not stored.': 'ပေးထားသော Plus Code နှင့် မြေပုံ screenshot တို့က တည်နေရာကို ဖော်ပြထားပြီး GPS ကိုဩဒိနိတ်ကို ဂဏန်းဖြင့် မသိမ်းဆည်းထားပါ။',
    'The lake area is mapped, but the causeway visitor point is not verified.': 'ကန်ဧရိယာကို မြေပုံတွင် ဖော်ပြထားသော်လည်း တံတားလမ်း၏ ဧည့်သည်ဝင်ရာနေရာကို အတည်မပြုရသေးပါ။',
    'Office hours': 'ရုံးဖွင့်ချိန်',
    'City map reference': 'မြို့တည်နေရာမြေပုံညွှန်း',
    'OpenStreetMap source': 'OpenStreetMap ရင်းမြစ်',
    'Messages saved in this browser only; not sent to an office.': 'စာများကို ဤ browser ထဲတွင်သာ သိမ်းထားပြီး ရုံးသို့ မပို့ပါ။',
    'A City Beside Meiktila Lake': 'မိတ္ထီလာကန်ဘေးရှိ မြို့တစ်မြို့',
    'View of Meiktila Lake': 'မိတ္ထီလာကန်မြင်ကွင်း',
    'Meiktila is in central Myanmar, in Mandalay Region, beside Meiktila Lake. The Burmese Wikipedia article describes it as the administrative seat of Meiktila District and Township and as a junction for routes toward Yangon–Mandalay, Bagan–Taunggyi, and Myingyan. Current routes and travel conditions have not been verified for this guide.': 'မိတ္ထီလာသည် မြန်မာနိုင်ငံအလယ်ပိုင်း၊ မန္တလေးတိုင်းဒေသကြီးရှိ မိတ္ထီလာကန်ဘေးတွင် တည်ရှိသည်။ မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် မိတ္ထီလာခရိုင်နှင့် မိတ္ထီလာမြို့နယ်၏ ရုံးစိုက်ရာဖြစ်ပြီး ရန်ကုန်–မန္တလေး၊ ပုဂံ–တောင်ကြီးနှင့် မြင်းခြံဘက်သို့ ဆက်သွယ်သော လမ်းဆုံတစ်ခုဟု ဖော်ပြထားသည်။ လက်ရှိလမ်းကြောင်းနှင့် ခရီးသွားအခြေအနေများကို ဤလမ်းညွှန်အတွက် အတည်မပြုရသေးပါ။',
    'The same article reports local historical traditions about earlier town names and the lake, connecting them with King Anawrahta and King Alaung Sithu. These accounts are attributed to the article and have not been independently confirmed here.': 'ထိုဆောင်းပါးတွင် မြို့၏ ရှေးအမည်များနှင့် ကန်သမိုင်းဆိုင်ရာ ဒေသခံအစဉ်အလာများကို အနော်ရထာမင်းနှင့် အလောင်းစည်သူမင်းတို့နှင့် ဆက်စပ်ဖော်ပြထားသည်။ ဤအချက်များကို ဆောင်းပါးတွင် ဖော်ပြထားသည့်အဖြစ်သာ ရေးထားပြီး ဤနေရာတွင် သီးခြားအတည်မပြုရသေးပါ။',
    'Location & Reference Figures': 'တည်နေရာနှင့် ကိုးကားကိန်းဂဏန်းများ',
    'Coordinates and Population, with Dates': 'ရက်စွဲနှင့်အတူ တည်နေရာကိုဩဒိနိတ်နှင့် လူဦးရေ',
    'The article gives Meiktila’s approximate coordinates as 20.883° N, 95.883° E. The OpenStreetMap city-label reference used on this site is 20.8814° N, 95.8619° E. These are source-specific city references; neither is a surveyed boundary or an exact landmark entrance.': 'မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် မိတ္ထီလာ၏ ခန့်မှန်းကိုဩဒိနိတ်ကို 20.883° N, 95.883° E ဟု ဖော်ပြထားသည်။ ဤဆိုက်တွင် အသုံးပြုသည့် OpenStreetMap မြို့ညွှန်းကိုဩဒိနိတ်မှာ 20.8814° N, 95.8619° E ဖြစ်သည်။ ၎င်းတို့သည် ရင်းမြစ်တစ်ခုချင်းစီ၏ မြို့တည်နေရာညွှန်းများသာဖြစ်ပြီး မြို့နယ်နယ်နိမိတ်စစ်တမ်း သို့မဟုတ် အထင်ကရနေရာ၏ ဝင်ပေါက်အတိအကျ မဟုတ်ပါ။',
    'The article reports 25,891 residents and 3,730 households across 14 wards in 1963. This is a historical figure, not a current population estimate. Individual map pins on this site are shown only when a named map feature could be matched.': 'ဆောင်းပါးတွင် ၁၉၆၃ ခုနှစ်က ရပ်ကွက် ၁၄ ခုတွင် လူဦးရေ ၂၅,၈၉၁ ဦးနှင့် အိမ်ထောင်စု ၃,၇၃၀ ရှိကြောင်း ဖော်ပြထားသည်။ ၎င်းသည် အတိတ်ကာလကိန်းဂဏန်းဖြစ်ပြီး လက်ရှိလူဦးရေ ခန့်မှန်းချက်မဟုတ်ပါ။ ဤဆိုက်တွင် သီးခြားမြေပုံနေရာနှင့် ကိုက်ညီကြောင်း ရှာဖွေတွေ့ရှိသည့်အခါမှသာ အထင်ကရနေရာများ၏ pin များကို ပြထားသည်။',
    'Culture & Landmark Names': 'ယဉ်ကျေးမှုနှင့် အထင်ကရနေရာအမည်များ',
    'Places Listed in the Burmese Article': 'မြန်မာဝီကီပီးဒီးယားဆောင်းပါးတွင် ဖော်ပြထားသော နေရာများ',
    'The article names pagodas including Nagayon (နဂါးရုံဘုရား), Antaku Lake Pagoda (အန္တကူရေလည်ဘုရား), Shwe Myin Tin (ရွှေမြင်တင်ဘုရား), Sikkhon Gyi (စည်းခုံကြီးဘုရား), Htee Thone Sein (ထီးသုံးဆင့်ဘုရား), and Phaung Taw Oo (ဖောင်တော်ဦးဘုရား).': 'ဆောင်းပါးတွင် နဂါးရုံဘုရား၊ အန္တကူရေလည်ဘုရား၊ ရွှေမြင်တင်ဘုရား၊ စည်းခုံကြီးဘုရား၊ ထီးသုံးဆင့်ဘုရားနှင့် ဖောင်တော်ဦးဘုရားတို့အပါအဝင် ဘုရားစေတီများကို ဖော်ပြထားသည်။',
    'It also mentions the Phaung Taw Oo festival and boat races. These names are reference leads only: photo matches, precise pins, current schedules, and visitor access have not all been independently confirmed.': 'ဖောင်တော်ဦးဘုရားပွဲနှင့် လှေပြိုင်ပွဲများကိုလည်း ဖော်ပြထားသည်။ ဤအမည်များသည် ကိုးကားရန်အချက်များသာဖြစ်ပြီး ဓာတ်ပုံနှင့် တစ်နေရာတည်းဖြစ်မှု၊ pin အတိအကျ၊ လက်ရှိအချိန်ဇယားနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုတို့ကို သီးခြားအတည်ပြုထားခြင်း မရှိသေးပါ။',
    'Source note:': 'ရင်းမြစ်မှတ်ချက်:',
    'These summaries are paraphrased from the': 'ဤအနှစ်ချုပ်များသည် အောက်ပါဆောင်းပါးကို ပြန်လည်ရေးသားထားခြင်းဖြစ်သည်။',
    'Burmese Wikipedia article: Meiktila': 'မြန်မာဝီကီပီးဒီးယား ဆောင်းပါး: မိတ္ထီလာမြို့',
    'Accessed December 3, 2026. Wikipedia is community-edited; historical accounts, old statistics, and current event details still need confirmation from reliable local or official sources.': '၂၀၂၆ ခုနှစ် ဒီဇင်ဘာ ၃ ရက်တွင် ကြည့်ရှုခဲ့သည်။ ဝီကီပီးဒီးယားကို လူထုက တည်းဖြတ်နိုင်သဖြင့် သမိုင်းမှတ်တမ်းများ၊ ကိန်းဂဏန်းဟောင်းများနှင့် လက်ရှိပွဲအချက်အလက်များကို ယုံကြည်ရသော ဒေသခံ သို့မဟုတ် တရားဝင်ရင်းမြစ်များဖြင့် ထပ်မံအတည်ပြုရန် လိုအပ်သည်။',
    'Meiktila, Myanmar': 'မိတ္ထီလာ၊ မြန်မာ',
    'City map reference: 20.8814° N, 95.8619° E': 'မြို့တည်နေရာမြေပုံညွှန်း: 20.8814° N, 95.8619° E',
    'Explore local photographs and map references for Meiktila, Mandalay Region, Myanmar.': 'မြန်မာနိုင်ငံ၊ မန္တလေးတိုင်း မိတ္ထီလာမြို့၏ ဒေသခံဓာတ်ပုံများနှင့် မြေပုံညွှန်းများကို လေ့လာပါ။',
    'Golden barge-shaped structure': 'ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံ',
    'Night-time lake scene': 'ကန်ဘေး ညအချိန်မြင်ကွင်း',
    'Night-time scene beside Meiktila Lake': 'မိတ္ထီလာကန်ဘေး ညအချိန်မြင်ကွင်း',
    'Map data & location references:': 'မြေပုံဒေတာနှင့် တည်နေရာရင်းမြစ်:',
    'OpenStreetMap contributors': 'OpenStreetMap ပံ့ပိုးသူများ',
    'The coordinates below identify the city label in OpenStreetMap, not a visitor office or a particular landmark.': 'အောက်ပါကိုဩဒိနိတ်သည် OpenStreetMap ပေါ်ရှိ မြို့ညွှန်းဖြစ်ပြီး ဧည့်သည်ရုံး သို့မဟုတ် အထင်ကရနေရာတစ်ခု၏ တည်နေရာမဟုတ်ပါ။',
    'City map reference': 'မြို့တည်နေရာမြေပုံညွှန်း',
    'No verified public number': 'အတည်ပြုထားသော အများပြည်သူသုံး ဖုန်းနံပါတ်မရှိပါ',
    'This demo stores messages only in this browser; it does not send them to an office. Local messages can be reviewed in the Admin Dashboard.': 'ဤစမ်းသပ်ဝဘ်ဆိုက်သည် စာများကို ဤ browser ထဲတွင်သာ သိမ်းဆည်းပြီး ရုံးသို့ မပို့ပါ။ သိမ်းထားသောစာများကို Admin Dashboard တွင် ကြည့်နိုင်သည်။',
    'Save a Local Message': 'စာတိုကို ဤစက်တွင် သိမ်းရန်',
    'Messages saved in this browser only; not sent to an office.': 'စာများကို ဤ browser ထဲတွင်သာ သိမ်းထားပြီး ရုံးသို့ မပို့ပါ။',
    'Start with places selected from the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုမှ ရွေးချယ်ထားသော နေရာများကို စတင်လေ့လာပါ။',
    'Meiktila’s named lake and the causeway area shown in the local photo collection.': 'ဒေသခံဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသော မိတ္ထီလာကန်နှင့် တံတားလမ်းဧရိယာ။',
    'Meiktila Lake is mapped as a named water feature in OpenStreetMap. The exact visitor entrance and causeway pin have not been independently confirmed, so use the map search and verify locally before travelling.': 'OpenStreetMap တွင် မိတ္ထီလာကန်ကို အမည်ပါရေကန်အဖြစ် ဖော်ပြထားသည်။ ဧည့်သည်ဝင်ပေါက်နှင့် တံတားလမ်း pin အတိအကျကို သီးခြားအတည်မပြုရသေးသဖြင့် မြေပုံရှာဖွေပြီး ခရီးမသွားမီ ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'A golden barge-shaped structure shown in the supplied Meiktila photo collection.': 'ပေးထားသော မိတ္ထီလာဓာတ်ပုံစုစည်းမှုတွင် ဖော်ပြထားသော ရွှေရောင်ဖောင်ပုံစံ အဆောက်အအုံ။',
    'A pagoda identified as Shwe Myin Tin in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေမြင်တင်ဟု ဖော်ပြထားသော ဘုရား။',
    'A pagoda identified as Nagarayon in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် နဂါးရုံဟု ဖော်ပြထားသော ဘုရား။',
    'A temple identified as Shwe Su Pan Dhamma Thukha in the supplied photo collection.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုတွင် ရွှေစုပန် ဓမ္မသုခဟု ဖော်ပြထားသော ဘုရား။',
    'A night-time lake scene from the supplied photo collection; event details are unconfirmed.': 'ပေးထားသော ဓာတ်ပုံစုစည်းမှုမှ ကန်ဘေးညမြင်ကွင်းဖြစ်ပြီး ပွဲအချက်အလက်ကို အတည်မပြုရသေးပါ။',
    'Meiktila Bus Terminal': 'မိတ္ထီလာ ကားဂိတ်',
    'OpenStreetMap lists a bus terminal on NH12. Confirm current routes and schedules locally.': 'OpenStreetMap တွင် NH12 လမ်းရှိ ကားဂိတ်ကို ဖော်ပြထားသည်။ လက်ရှိခရီးစဉ်နှင့် အချိန်ဇယားကို ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'NH12, Kyi Taw Kone Quarter, Meiktila': 'NH12 လမ်း၊ ကျီတော်ကုန်းရပ်ကွက်၊ မိတ္ထီလာ',
    'Listed as a hotel in OpenStreetMap. Confirm that it is open and verify services before booking.': 'OpenStreetMap တွင် ဟိုတယ်အဖြစ် ဖော်ပြထားသည်။ ကြိုတင်မှာယူခြင်းမပြုမီ လက်ရှိဖွင့်လှစ်မှုနှင့် ဝန်ဆောင်မှုများကို အတည်ပြုပါ။',
    'NH26, Pauk Chaung Quarter, Meiktila': 'NH26 လမ်း၊ ပေါက်ချောင်းရပ်ကွက်၊ မိတ္ထီလာ',
    'Search this name in Google Maps': 'ဤအမည်ကို Google Maps တွင် ရှာရန်',
    'Search Google Maps': 'Google Maps တွင် ရှာရန်',
    'Location source: OpenStreetMap': 'တည်နေရာရင်းမြစ်: OpenStreetMap',
    'Exact location not independently confirmed.': 'တည်နေရာအတိအကျကို သီးခြားအတည်မပြုရသေးပါ။',
    'Coordinate source URL': 'ကိုဩဒိနိတ်ရင်းမြစ် URL',
    'Leave both coordinates blank if the exact pin is unknown. If you enter coordinates, add the map source URL.': 'pin အတိအကျမသိပါက ကိုဩဒိနိတ်နှစ်ခုစလုံးကို ဗလာထားပါ။ ကိုဩဒိနိတ်ဖြည့်ပါက မြေပုံရင်းမြစ် URL ကို ထည့်ပါ။',
    'Enter both coordinates, or leave both blank until the location is verified.': 'တည်နေရာအတည်ပြုမရသေးပါက ကိုဩဒိနိတ်နှစ်ခုစလုံးကို ဗလာထားပါ၊ သို့မဟုတ် နှစ်ခုစလုံးကို ဖြည့်ပါ။',
    'Add a source URL for the coordinates, or leave both coordinates blank.': 'ကိုဩဒိနိတ်ရင်းမြစ် URL ကို ထည့်ပါ၊ သို့မဟုတ် ကိုဩဒိနိတ်နှစ်ခုစလုံးကို ဗလာထားပါ။',
    'Browse the descriptions from the supplied list. Historical claims and unverified map locations are marked; confirm details locally before travelling.': 'ပေးထားသောစာရင်းမှ ဖော်ပြချက်များကို ကြည့်ရှုပါ။ သမိုင်းဆိုင်ရာအဆိုများနှင့် အတည်မပြုရသေးသော မြေပုံတည်နေရာများကို မှတ်သားထားပြီး ခရီးမသွားမီ ဒေသတွင်းတွင် အတည်ပြုပါ။',
    'Description reproduced from supplied information; independently confirm historical claims, location, and visitor access.': 'ပေးထားသောအချက်အလက်ကို မူရင်းအတိုင်း ဖော်ပြထားသည်။ သမိုင်းဆိုင်ရာအဆိုများ၊ တည်နေရာနှင့် ဧည့်သည်ဝင်ရောက်နိုင်မှုကို သီးခြားအတည်ပြုပါ။',
    'Historic lake and a main recreation landmark in Meiktila.': 'မြို့၏ အဓိက အထင်ကရ အပန်းဖြေနေရာဖြစ်သော သမိုင်းဝင်ကန်ကြီး။',
    'Meiktila Lake is a historic lake said to have existed before King Anawrahta’s reign, and it is a principal landmark and recreation area in the city.': 'အနော်ရထာမင်းလက်ထက် မတိုင်မီကတည်းက တည်ရှိခဲ့သော သမိုင်းဝင်ကန်ကြီးဖြစ်ပြီး မြို့၏ အဓိက အထင်ကရ အပန်းဖြေနေရာဖြစ်သည်။',
    'Historic pagoda on Meiktila Lake with an annual Tawthalin festival and boat races.': 'မိတ္ထီလာကန်အတွင်းရှိ သမိုင်းဝင်ဘုရားဖြစ်ပြီး နှစ်စဉ် တော်သလင်းလတွင် လှေပြိုင်ပွဲနှင့် ဘုရားပွဲ ကျင်းပသည်။',
    'A historic pagoda located within Meiktila Lake. A traditional boat race and pagoda festival are held annually in Tawthalin.': 'မိတ္ထီလာကန်အတွင်း တည်ရှိသော သမိုင်းဝင်စေတီတော်ဖြစ်ပြီး နှစ်စဉ် တော်သလင်းလတွင် ရိုးရာလောင်းလှေပြိုင်ပွဲနှင့် ဘုရားပွဲတော် စည်ကားစွာ ကျင်းပလေ့ရှိသည်။',
    'A revered historic pagoda and ornament of Meiktila.': 'မိတ္ထီလာမြို့၏ ကျက်သရေဆောင် ရှေးဟောင်းစေတီတော်တစ်ဆူ။',
    'Shwe Myin Tin is a revered historic pagoda and one of the ornaments of Meiktila.': 'မိတ္ထီလာမြို့၏ ကျက်သရေဆောင် ရှေးဟောင်းသမိုင်းဝင် တန်ခိုးကြီးစေတီတော်တစ်ဆူ ဖြစ်သည်။',
    'Historic pagoda with an old World War II tank in its grounds.': 'ဘုရားဝင်းအတွင်း ဒုတိယကမ္ဘာစစ်လက်ကျန် တင့်ကားဟောင်းရှိသော သမိုင်းဝင်ဘုရား။',
    'Nagarayon is a historic pagoda, and an old World War II tank can also be viewed within the temple grounds.': 'ရှေးဟောင်းသမိုင်းဝင် ဘုရားတစ်ဆူဖြစ်ပြီး ဘုရားဝင်းအတွင်း၌ ဒုတိယကမ္ဘာစစ်လက်ကျန် တင့်ကားဟောင်းကိုပါ လေ့လာကြည့်ရှုနိုင်သည်။',
    'A prominent pagoda in Meiktila, regularly visited by pilgrims.': 'မြို့တွင်းရှိ ထင်ရှားသော စေတီတော်တစ်ဆူဖြစ်ပြီး ဘုရားဖူးများ အစဉ်အမြဲ လာရောက်ဖူးမြော်ကြသည်။',
    'Dhamma Thukha Shwezigon is a prominent pagoda in town that pilgrims regularly visit and pay homage to.': 'မြို့တွင်းရှိ ထင်ရှားသော စေတီတော်တစ်ဆူဖြစ်ပြီး ဘုရားဖူးများ အစဉ်အမြဲ လာရောက်ဖူးမြော်ကြသည်။',
    'A notable landmark at a town-centre intersection.': 'မြို့လယ်လမ်းဆုံရှိ အထင်ကရအမှတ်အသားတစ်ခု။',
    'Meiktila Clock Tower is one of the town centre’s landmarks and is located at a town intersection.': 'မိတ္ထီလာမြို့လယ်၏ အထင်ကရ အမှတ်အသားတစ်ခုဖြစ်ပြီး မြို့တွင်းလမ်းဆုံတွင် တည်ရှိသည်။',
    'A peaceful pagoda on an island in Meiktila Lake.': 'မိတ္ထီလာကန် ရေလယ်ကျွန်းပေါ်ရှိ အေးချမ်းသောဘုရား။',
    'Antaku Yay Lal Pagoda stands on an island in Meiktila Lake, offering a quiet atmosphere and beautiful views across the water.': 'မိတ္ထီလာကန် ရေလယ်ကျွန်းပေါ်တွင် တည်ရှိသောကြောင့် အေးချမ်းတိတ်ဆိတ်ပြီး ကန်ရေပြင်ရှုခင်းကို လှပစွာ မြင်တွေ့နိုင်သည်။',
    'Historic brick monastery with surviving traditional architecture.': 'ရှေးဟောင်းဗိသုကာလက်ရာများ ကျန်ရှိနေသည့် သမိုင်းဝင်အုတ်ကျောင်း။',
    'Mondaing Brick Monastery is a historic monastery in Mondaing Village, with ancient brick architecture still remaining.': 'ရှေးဟောင်းဗိသုကာလက်ရာများ ကျန်ရှိနေသေးသည့် သမိုင်းဝင် အုတ်ကျောင်းတော်ကြီး ဖြစ်သည်။',
    'A historic pagoda associated with the Meiktila region.': 'မိတ္ထီလာဒေသနှင့် သမိုင်းကြောင်းဆက်နွယ်သော ရှေးဟောင်းဘုရား။',
    'Shwe Saw Lu is an ancient pagoda with historical connections to the Meiktila region.': 'မိတ္ထီလာဒေသရှိ သမိုင်းကြောင်းဆက်နွယ်မှုရှိသော ရှေးဟောင်းဘုရားတစ်ဆူ ဖြစ်သည်။',
    'A park suited to evening walks with family and friends.': 'မိသားစုနှင့် လူငယ်များ ညနေပိုင်း အပန်းဖြေလမ်းလျှောက်ရန် သင့်တော်သော ပန်းခြံ။',
    'General Aung San Park is a suitable place for families and young people to relax and take an evening walk.': 'မိသားစုနှင့် လူငယ်များ ညနေပိုင်း အပန်းဖြေလမ်းလျှောက်ရန် သင့်တော်သော ပန်းခြံဖြစ်သည်။',
    'Causeway bridge separating Meiktila Lake’s north and south basins.': 'မိတ္ထီလာကန်၏ တောင်ကန်နှင့် မြောက်ကန်ကို ပိုင်းခြားထားသော တံတားလမ်းမကြီး။',
    'Meiktila Lake Causeway Bridge is a road bridge separating the south and north parts of the lake, and it is a scenic place to watch the sunset.': 'တောင်ကန်နှင့် မြောက်ကန်ကို ပိုင်းခြားထားသော တံတားလမ်းမကြီးဖြစ်ပြီး နေဝင်ချိန်ရှုခင်း ကြည့်ရှုရန် အကောင်းဆုံးနေရာဖြစ်သည်။',
    'A dam where visitors can enjoy nature and water scenery.': 'သဘာဝရှုခင်းနှင့် ရေပြင်အလှကို ခံစားရင်း အပန်းဖြေနိုင်သော ဆည်။',
    'Mondaing Dam is a place to relax while enjoying the natural surroundings and the beauty of the water.': 'သဘာဝရှုခင်းများနှင့် ရေပြင်အလှကို ခံစားရင်း အပန်းဖြေနိုင်သော ဆည်တစ်ခု ဖြစ်သည်။',
    'The principal arts and science university in Meiktila District.': 'မိတ္ထီလာခရိုင်အတွင်းရှိ အဓိက ဝိဇ္ဇာ/သိပ္ပံ တက္ကသိုလ်ကြီး။',
    'Meiktila University is the main arts and science university in Meiktila District.': 'မိတ္ထီလာခရိုင်အတွင်းရှိ အဓိက ဝိဇ္ဇာ/သိပ္ပံ တက္ကသိုလ်ကြီး ဖြစ်သည်။',
    'One of Myanmar’s three well-known universities of economics.': 'မြန်မာနိုင်ငံ၏ ထင်ရှားသော စီးပွားရေးတက္ကသိုလ်ကြီး ၃ ခုအနက် တစ်ခု။',
    'Meiktila University of Economics is one of the three well-known economics universities in Myanmar.': 'မြန်မာနိုင်ငံ၏ ထင်ရှားသော စီးပွားရေးတက္ကသိုလ်ကြီး ၃ ခုအနက် တစ်ခုအပါအဝင် ဖြစ်သည်။',
    'Myanmar’s only aerospace university and a point of pride for Meiktila.': 'မြန်မာနိုင်ငံ၏ တစ်ခုတည်းသော လေကြောင်းနှင့် အာကာသပညာတက္ကသိုလ်ဖြစ်ပြီး မိတ္ထီလာမြို့၏ ဂုဏ်ယူဖွယ်ရာနေရာ။',
    'Myanmar Aerospace Engineering University is the country’s only aerospace university and a source of pride for Meiktila.': 'မြန်မာနိုင်ငံ၏ တစ်ခုတည်းသော လေကြောင်းနှင့် အာကာသပညာ တက္ကသိုလ်ကြီးဖြစ်ပြီး မိတ္ထီလာမြို့၏ ဂုဏ်ယူဖွယ်ရာ နေရာတစ်ခုဖြစ်သည်။',
    'Located by Meiktila Lake, this restaurant offers a garden-style setting for dining with lake views.': 'မိတ္ထီလာကန်ဘေးတွင် တည်ရှိပြီး ကန်ရေပြင်ရှုခင်း (Lake View) နှင့်အတူ ဥယျာဉ်ပုံစံ အပြင်အဆင်ဖြင့် အပန်းဖြေစားသောက်နိုင်သော ဆိုင်ဖြစ်သည်။',
    'A popular place to relax and dine with family or friends while enjoying the lake view and sunset.': 'ကန်ဘေးရှုခင်းနှင့် နေဝင်ချိန်အလှကို ခံစားရင်း မိသားစု၊ သူငယ်ချင်းများနှင့် အနားယူစားသောက်ရန် လူကြိုက်များသော ဆိုင်ဖြစ်သည်။',
    'Offers Chinese food and a variety of dishes in a spacious, clean interior.': 'တရုတ်အစားအစာနှင့် ဟင်းလျာမျိုးစုံ ရရှိနိုင်ပြီး ဆိုင်အတွင်းပိုင်း ကျယ်ဝန်းသန့်ရှင်းသဖြင့် လူသိများသည်။',
    'A popular stop for Shan breakfast and other foods among travelers and local residents.': 'မနက်စာ ရှမ်းအစားအစာနှင့် အခြားစားဖွယ်ရာများအတွက် ခရီးသွားများနှင့် ဒေသခံများ အလာများသော ဆိုင်ဖြစ်သည်။',
    'Popular for Myanmar rice meals and fried chicken.': 'မြန်မာထမင်းဟင်းနှင့် ကြက်ကြော်များ လူကြိုက်များသော စားသောက်ဆိုင် ဖြစ်သည်။',
    'A local favorite for Myanmar food and a variety of fried snacks.': 'မြန်မာအစားအစာနှင့် အကြော်အလှော်မျိုးစုံ ရရှိနိုင်သော ဒေသခံများ အကြိုက်တွေ့သည့် ဆိုင်ဖြစ်သည်။',
    'A restaurant with good-tasting food that is convenient for family dining.': 'အစားအသောက် အရသာကောင်းမွန်ပြီး မိသားစုလိုက် စားသောက်ရန် အဆင်ပြေသော ဆိုင်တစ်ဆိုင် ဖြစ်သည်။',
    'Located near Meiktila Lake, this hotel is popular with travelers for its neat, attractive decor.': 'မိတ္ထီလာကန်အနီးတွင် တည်ရှိပြီး သပ်ရပ်လှပသော အပြင်အဆင်များဖြင့် ခရီးသွားများ တည်းခိုရန် လူကြိုက်များသော ဟိုတယ်ဖြစ်သည်။',
    'A long-established hotel in Meiktila where many travelers stay.': 'မိတ္ထီလာမြို့ရှိ သက်တမ်းရင့် ဟိုတယ်ကြီးတစ်ခုဖြစ်ပြီး ခရီးသွားဧည့်သည်များ အများဆုံးတည်းခိုလေ့ရှိသည်။'
  };
  const ENGLISH = Object.keys(MYANMAR).reduce((result, english) => {
    result[MYANMAR[english]] = english;
    return result;
  }, {});
  let currentLanguage = 'en';
  let languageObserver = null;

  function preferredLanguage() {
    const urlLanguage = new URLSearchParams(window.location.search).get('lang');
    if (urlLanguage === 'en' || urlLanguage === 'my') return urlLanguage;
    try {
      return localStorage.getItem(LANGUAGE_KEY) === 'my' ? 'my' : 'en';
    } catch (err) {
      return 'en';
    }
  }

  function translatedText(text, language) {
    const trimmed = text.trim();
    if (language === 'my') {
      const count = trimmed.match(/^Showing (\d+) of (\d+) attractions$/);
      if (count) return text.replace(trimmed, `နေရာ ${count[1]} ခုအနက် ${count[2]} ခုကို ပြနေသည်`);
      const coordinates = trimmed.match(/^Coordinates: (.+)$/);
      if (coordinates) return text.replace(trimmed, `တည်နေရာကိုဩဒိနိတ်: ${coordinates[1]}`);
      const greeting = trimmed.match(/^Welcome back, (.+)$/);
      if (greeting) return text.replace(trimmed, `ပြန်လည်ကြိုဆိုပါသည်၊ ${greeting[1]}`);
    }
    const translation = language === 'my' ? MYANMAR[trimmed] : ENGLISH[trimmed];
    if (!translation) return text;
    const start = text.match(/^\s*/)[0];
    const end = text.match(/\s*$/)[0];
    return start + translation + end;
  }

  function translateElement(element, language) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const next = translatedText(node.nodeValue, language);
      if (next !== node.nodeValue) node.nodeValue = next;
    }

    element.querySelectorAll('[placeholder], [title], [aria-label], img[alt]').forEach((item) => {
      ['placeholder', 'title', 'aria-label', 'alt'].forEach((attribute) => {
        if (item.hasAttribute(attribute)) {
          item.setAttribute(attribute, translatedText(item.getAttribute(attribute), language));
        }
      });
    });
  }

  function setLanguage(language) {
    if (languageObserver) languageObserver.disconnect();
    currentLanguage = language === 'my' ? 'my' : 'en';
    document.documentElement.lang = currentLanguage === 'my' ? 'my' : 'en';
    document.body.classList.toggle('language-myanmar', currentLanguage === 'my');
    translateElement(document.body, currentLanguage);
    const toggle = document.getElementById('language-toggle');
    if (toggle) {
      toggle.textContent = currentLanguage === 'en' ? 'ENG / မြန်မာ' : 'မြန်မာ / ENG';
      toggle.setAttribute('aria-label', currentLanguage === 'en' ? 'မြန်မာဘာသာသို့ ပြောင်းရန်' : 'Switch to English');
      toggle.setAttribute('aria-pressed', String(currentLanguage === 'my'));
    }
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch (err) {
      // The lang query parameter still carries the selection between pages.
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', currentLanguage);
    window.history.replaceState(null, '', url.href);
    if (languageObserver) {
      window.requestAnimationFrame(() => {
        if (languageObserver) {
          languageObserver.observe(document.body, { childList: true, subtree: true });
        }
      });
    }
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLanguage() {
    return currentLanguage;
  }

  function localizedPlaceText(item, field) {
    if (currentLanguage !== 'my') return item[field] || '';
    if (field === 'short_description') {
      return item.burmese_description || item[field] || '';
    }
    const myanmarField = `burmese_${field}`;
    return item[myanmarField] || item[field] || '';
  }

  function localizedPlaceName(item) {
    return localizedPlaceText(item, 'name');
  }

  function icon(name) {
    return ICONS[name] || ICONS['bi-compass'];
  }

  function createFallbackSvg(label) {
    const safeLabel = escapeHtml(label || 'Meiktila City Explorer').slice(0, 42);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#09333e"/>
            <stop offset="58%" stop-color="#0f4c5c"/>
            <stop offset="100%" stop-color="#196b80"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#sky)"/>
        <circle cx="640" cy="125" r="52" fill="#d99b26" opacity="0.88"/>
        <path d="M0 340 Q200 300 400 335 T800 325 L800 500 L0 500 Z" fill="#072831" opacity="0.85"/>
        <path d="M0 375 Q220 355 420 380 T800 370" fill="none" stroke="#d99b26" stroke-width="3" opacity="0.5"/>
        <path d="M350 325 L400 175 L450 325 Z" fill="#d99b26" opacity="0.92"/>
        <rect x="394" y="145" width="12" height="35" fill="#d99b26"/>
        <text x="400" y="438" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600">${safeLabel}</text>
      </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function applyImageFallback(imgElement, label) {
    if (!imgElement || imgElement.dataset.fallbackApplied === '1') return;
    imgElement.dataset.fallbackApplied = '1';
    imgElement.src = createFallbackSvg(label || imgElement.alt || 'Meiktila Landmark');
  }

  function bindAllImageFallbacks(root) {
    const scope = root || document;
    scope.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound === '1') return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', () => applyImageFallback(img, img.alt));
      if (img.complete && img.naturalWidth === 0) {
        applyImageFallback(img, img.alt);
      }
    });
  }

  function showDataError(error) {
    const main = document.querySelector('main');
    if (!main) return;
    let banner = main.querySelector('.data-load-error');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'alert alert-danger data-load-error';
      banner.setAttribute('role', 'alert');
      main.prepend(banner);
    }
    banner.textContent = `Could not load the site data. ${error && error.message ? error.message : 'Please try again later.'}`;
  }

  function showLocalDataNotice() {
    const main = document.querySelector('main');
    if (!main || main.querySelector('.local-data-notice')) return;
    const banner = document.createElement('div');
    banner.className = 'alert alert-info local-data-notice';
    banner.setAttribute('role', 'status');
    banner.textContent = 'Demo mode: changes are stored in this browser only. Configure Supabase to share data across visitors and devices.';
    main.prepend(banner);
  }

  function showToast(message, type) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast' + (type ? ' toast-' + type : '');
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <button type="button" class="modal-close" aria-label="Dismiss">&times;</button>
    `;

    const dismiss = () => toast.remove();
    toast.querySelector('button').addEventListener('click', dismiss);
    container.appendChild(toast);
    setTimeout(dismiss, 4200);
  }

  function getActivePage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  function renderLayoutShell() {
    const active = getActivePage();
    const headerHost = document.getElementById('site-header');
    const footerHost = document.getElementById('site-footer');

    if (headerHost) {
      const navItems = [
        { href: 'index.html', label: 'Home' },
        { href: 'attractions.html', label: 'Attractions' },
        { href: 'nearby.html', label: 'Nearby' },
        { href: 'about.html', label: 'About' },
        { href: 'contact.html', label: 'Contact' },
        { href: 'admin.html', label: 'Admin', isAdmin: true }
      ];

      headerHost.className = 'site-header';
      headerHost.innerHTML = `
        <div class="container">
          <nav class="navbar" aria-label="Primary Navigation">
            <a class="brand" href="index.html">
              <span class="brand-mark">${icon('bi-compass')}</span>
              <span>Meiktila City Explorer</span>
            </a>
            <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Toggle navigation">
              ${icon('bi-menu')}
            </button>
            <ul class="nav-links" id="nav-links">
              ${navItems
                .map((item) => {
                  const isCurrent =
                    active === item.href ||
                    (item.href === 'attractions.html' && active === 'attraction-details.html');
                  const classes = [isCurrent ? 'active' : '', item.isAdmin ? 'nav-admin' : '']
                    .filter(Boolean)
                    .join(' ');
                  return `<li><a href="${item.href}" class="${classes}">${escapeHtml(item.label)}</a></li>`;
                })
                .join('')}
            </ul>
            <button type="button" class="language-toggle" id="language-toggle" aria-label="Switch language">ENG / မြန်မာ</button>
          </nav>
        </div>
      `;

      const toggleBtn = document.getElementById('nav-toggle');
      const navLinks = document.getElementById('nav-links');
      if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', () => {
          const isOpen = navLinks.classList.toggle('open');
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
        });
      }
      document.getElementById('language-toggle').addEventListener('click', () => {
        setLanguage(currentLanguage === 'en' ? 'my' : 'en');
      });
    }

    if (footerHost) {
      footerHost.className = 'site-footer';
      footerHost.innerHTML = `
        <div class="container footer-photo-strip">
          <div class="footer-photo-heading">
            <h3>Home Highlights</h3>
            <p>Explore Meiktila through photographs from this collection.</p>
          </div>
          <div class="footer-photo-grid">
            <a href="attraction-details.html?id=1"><img src="images/sn.jpg" alt="Meiktila Lake Causeway"><span>Meiktila Lake Causeway</span></a>
            <a href="attraction-details.html?id=2"><img src="images/karaweik-view.jpg" alt="Golden barge-shaped structure (name unverified)"><span>Golden barge-shaped structure</span></a>
            <a href="attraction-details.html?id=1"><img src="images/lake-pagoda-causeway.jpg" alt="Pagoda and causeway over the lake"><span>Pagoda and causeway over the lake</span></a>
            <a href="attraction-details.html?id=1"><img src="images/night-festival.jpg" alt="Night-time view of Meiktila Lake"><span>Night-time view of Meiktila Lake</span></a>
          </div>
        </div>
        <div class="container">
          <div class="footer-grid">
            <div>
              <h4>Meiktila City Explorer</h4>
              <p>Explore local photographs and map references for Meiktila, Mandalay Region, Myanmar.</p>
              <span class="badge badge-gold">City map reference: 20.8814° N, 95.8619° E</span>
            </div>
            <div>
              <h4>Explore</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="attractions.html">Attractions Directory</a></li>
                <li><a href="nearby.html">Nearby Hotels &amp; Dining</a></li>
                <li><a href="about.html">History &amp; Geography</a></li>
              </ul>
            </div>
            <div>
              <h4>Visitor Services</h4>
              <ul class="footer-links">
                <li><a href="contact.html">Visitor Questions</a></li>
                <li><a href="admin.html">Tourism Admin Dashboard</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} Meiktila City Explorer &mdash; Author: Cho Lae Lae Yin</span>
            <span>Map data &amp; location references: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></span>
          </div>
        </div>
      `;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderLayoutShell();
    bindAllImageFallbacks(document);
    currentLanguage = preferredLanguage();
    setLanguage(currentLanguage);

    languageObserver = new MutationObserver((changes) => {
      languageObserver.disconnect();
      changes.forEach((change) => {
        change.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) translateElement(node, currentLanguage);
          else if (node.nodeType === Node.TEXT_NODE) {
            node.nodeValue = translatedText(node.nodeValue, currentLanguage);
          }
        });
      });
      window.requestAnimationFrame(() => {
        if (languageObserver) {
          languageObserver.observe(document.body, { childList: true, subtree: true });
        }
      });
    });
    languageObserver.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('click', (event) => {
      const anchor = event.target.closest && event.target.closest('a[href]');
      if (!anchor || anchor.target === '_blank') return;
      const href = anchor.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
      const destination = new URL(href, window.location.href);
      if (destination.protocol === 'file:' || destination.origin === window.location.origin) {
        destination.searchParams.set('lang', currentLanguage);
        anchor.href = destination.href;
      }
    }, true);
  });

  global.MeiktilaUI = {
    escapeHtml,
    icon,
    getLanguage,
    localizedPlaceName,
    localizedPlaceText,
    createFallbackSvg,
    applyImageFallback,
    bindAllImageFallbacks,
    showToast,
    showDataError,
    showLocalDataNotice
  };
})(window);