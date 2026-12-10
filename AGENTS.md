# CWP Football Ledger App

ဤညွှန်ကြားချက်များသည် `C:\Projects\cwp-ledger` project အတွက် အကျုံးဝင်သည်။

## အမြဲလိုက်နာရမည့် စည်းမျဉ်းများ

- အသုံးပြုသူနှင့် မြန်မာဘာသာဖြင့် ဆက်သွယ်ပါ။
- လက်ရှိ software features များကို ထိန်းသိမ်းပါ။ Code မပြင်မီ လက်ရှိ logic နှင့် သက်ဆိုင်ရာ အသုံးပြုပုံကို စစ်ဆေးပါ။
- ပြင်ဆင်မှုမစမီ လုပ်မည့်အစီအစဉ်နှင့် ယခင်အခြေအနေသို့ ပြန်သွားမည့် Rollback Plan ကို တင်ပြပါ။
- ငွေစာရင်းတွက်ချက်မှု formula များကို အသုံးပြုသူ၏ အတည်ပြုချက်မရှိဘဲ မပြောင်းပါနှင့်။
- Project folder ပြင်ပရှိ private data ကို မဖတ်ပါနှင့်။ `1.Private Data Folder` ကို အသုံးမပြုပါနှင့်။ Database backup ဖိုင်များကို မဖတ်ပါနှင့်။
- Firebase Production Database ကို အသုံးပြုသူ၏ အတည်ပြုချက်မရှိဘဲ မဖတ်၊ မပြင်၊ မဖျက်ပါနှင့်။ Development နှင့် Production ကို သီးခြားထားပါ။ Development စမ်းသပ်မှုအတွက် synthetic data နှင့် Firebase Emulator သို့မဟုတ် သီးခြား test project ကို သုံးပါ။
- GitHub commit၊ push၊ merge နှင့် deploy လုပ်ဆောင်ချက်တစ်ခုစီ မလုပ်မီ အသုံးပြုသူ၏ အတည်ပြုချက် တောင်းပါ။
- Password၊ token၊ API key နှင့် secret key တန်ဖိုးများကို chat၊ report၊ logs သို့မဟုတ် ထုတ်ပေးသည့်ဖိုင်များတွင် မဖော်ပြပါနှင့်။
- Code ပြင်ဆင်ပြီးတိုင်း သက်ဆိုင်ရာ tests ကို run ပါ။ ပြင်ဆင်ချက်များ၊ test ရလဒ်များ၊ မစစ်ဆေးနိုင်ခဲ့သည့်အချက်များနှင့် risks များကို မြန်မာဘာသာဖြင့် report တင်ပါ။

## Audit တွေ့ရှိချက်များအတွက် ဖြေရှင်းရေးအစီအစဉ်

ဤအစီအစဉ်ကို နောက်တစ်ဆင့် လုပ်ငန်းများအတွက် သုံးပါ။ လုပ်ငန်းတစ်ခုစီမစမီ scope၊ လက်ရှိ behavior၊ စမ်းသပ်မည့်အချက်နှင့် rollback ကို တင်ပြပါ။

1. **Login၊ browser cache နှင့် Firestore ခွင့်ပြုချက်။** Auth အတည်ပြုပြီးမှ ledger ကို ပြပါ။ Cache နှင့် queue ကို အကောင့်အလိုက် ခွဲပြီး logout နှင့် account ပြောင်းချိန်တွင် ယခင်အကောင့်ရဲ့ state ကို မပြနိုင်အောင် စီမံပါ။ Firestore Rules ကို repository မှာ ထိန်းသိမ်းနိုင်အောင် စီစဉ်ပါ။ Login မဝင်သူ၊ ခွင့်မရှိသူနှင့် ခွင့်ရှိသူတို့ကို Emulator မှာ စစ်ပါ။ Deployed Rules နှင့် hosting configuration စစ်ဆေးမှုကို သက်ဆိုင်ရာ ခွင့်ပြုချက်ရပြီးမှ ဆောင်ရွက်ပါ။
2. **Sync နှင့် ငွေရှင်းမှု တိကျရေး။** Queue entry တစ်ခုစီကို သီးသန့် ID နဲ့ ခြေရာခံပါ။ သိမ်းနေဆဲ entry နဲ့ နောက်ဆုံးပြင်ဆင်ချက်ကို ခွဲပြီး မသိမ်းမိတဲ့ edit ကို ပြန်ပို့နိုင်အောင် ထားပါ။ စက်နှစ်လုံးက တစ်ပြိုင်နက်ပြင်တဲ့အခါ conflict ကို ကိုင်တွယ်ပါ။ ငွေရှင်းမှု၊ ငွေရှင်းမှု ပြန်ဖျက်ခြင်းနှင့် ပွဲရလဒ် ပြင်ခြင်းတို့မှာ ဆက်စပ် records ကို atomic write သို့မဟုတ် ထပ်လုပ်လျှင် နှစ်ခါမသက်ရောက်သော နည်းဖြင့် စီမံပါ။ Offline ပြန်ချိတ်ခြင်း၊ write တစ်ဝက်ပျက်ခြင်းနှင့် retry ကို စမ်းပါ။
3. **Backup၊ restore နှင့် import/export လုံခြုံရေး။** Full restore မစမီ schema version၊ collections ခြောက်ခု၊ record counts နှင့် references ကို စစ်ပါ။ ထည့်မည့်၊ ပြောင်းမည့်နှင့် ဖယ်မည့် records ကို preview ပြပါ။ Batch တစ်ဝက်ပျက်ခြင်းအတွက် ပြန်ဆက်နိုင်မည့် သို့မဟုတ် ပြန်ထိန်းနိုင်မည့်နည်း သတ်မှတ်ပါ။ Synthetic backup ဖြင့် ပျက်ကွက်မှုနှင့် restore ရလဒ်ကို စစ်ပါ။ Import field types ကို validate လုပ်ပြီး ပြသမည့် data ကို text အဖြစ် လုံခြုံစွာ ထည့်ပါ။ CSV ထုတ်ရာမှာ spreadsheet formula အဖြစ် အလိုအလျောက် လည်ပတ်နိုင်တဲ့ text fields ကို ကာကွယ်ပါ။
4. **Settlement နှင့် history တိကျရေး။** ဘော်ဒီ၊ ဂိုးပေါင်း၊ 1X2၊ BTTS၊ live bet၊ unit conversion၊ adjustments နှင့် rounding တို့အတွက် လက်ရှိရလဒ်များကို synthetic test cases ဖြင့် မှတ်တမ်းတင်ပါ။ Commission နှင့် rebate ပေါင်း `100%` ကျော်လျှင် အရှုံးကို အပေါင်းပြနိုင်သော case အတွက် မျှော်မှန်းသည့် business rule ကို အတည်ပြုပါ။ Formula ပြင်ဆင်မှုကို သီးခြား အတည်ပြုချက်ရပြီးမှ လုပ်ပါ။ စာရင်းနေ့ cutoff နှင့် အသုံးပြုမည့် timezone ကို သတ်မှတ်ပြီး history cache ကို score၊ line သို့မဟုတ် team data ပြောင်းတိုင်း refresh လုပ်နိုင်အောင် ပြင်ပါ။
5. **Performance နှင့် release စစ်ဆေးမှု။** Synthetic dataset နဲ့ initial load၊ render time နှင့် Firestore reads ကို တိုင်းပါ။ လိုအပ်သည့် view ကိုသာ ပြန်ဆွဲခြင်း၊ history ကို ရက်အလိုက် ခွဲဖတ်ခြင်းနှင့် service worker cache သက်တမ်း စီမံခြင်းတို့ကို အဆင့်လိုက် စစ်ပါ။ Bundled Firebase SDK ၏ version၊ advisories နှင့် compatibility ကို ပြန်သုံးသပ်ပါ။ Release မတိုင်မီ login၊ ledger totals၊ statement၊ backup/export နှင့် offline sync ကို သီးခြား Development environment မှာ စမ်းပါ။

## Rollback Plan

- အဆင့်တစ်ခုစီအတွက် ပြောင်းမည့်ဖိုင်များ၊ ယခင် app version၊ သက်ဆိုင်ရာ rules version နှင့် data schema ကို ကြိုမှတ်ထားပါ။ ပြဿနာတွေ့လျှင် သက်ဆိုင်ရာ အဆင့်ကို ရပ်ပြီး Development မှာ ယခင် version ပြန်သုံးနိုင်မှုကို စစ်ပါ။
- Data format ပြောင်းမည့်အဆင့်မှာ ယခင် version က ရှိပြီးသား data ကို ဖတ်နိုင်မှုနှင့် အပြောင်းအလဲကို ပြန်လှန်နိုင်မှုကို synthetic data ဖြင့် ကြိုစမ်းပါ။ Restore သို့မဟုတ် migration တစ်ဝက်ပျက်လျှင် အခြေအနေကို စစ်ပြီးမှ ပြန်ဆက်ပါ။
- Production data၊ rules သို့မဟုတ် deployment ကို ပြန်ထားရန် လိုအပ်လျှင် ထိခိုက်မည့်အပိုင်းနှင့် ပြန်ထားမည့် version ကို တင်ပြပြီး သီးခြား အတည်ပြုချက် ရယူပါ။
