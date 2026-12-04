/* ===== EDIT HERE =====
 Images live in assets/images, assets/images/gallery, assets/poetry.
 Video: assets/video. Voice notes: assets/audio. Chats: assets/chats.
 Everything below is already wired to the real files in this project — just edit the words. */
const CONFIG={her:'Nimra',nick:'Nimo',him:'Subhan',

 /* ---- login : accepts the day you first met, typed either way ---- */
 user:'nimo',
 passwords:['10112021','11102021','1011','1110','10-11-2021','11-10-2021'],
 hint:'Hint: the day we first met — 10 November 2021 (numbers only, any order works)',

 /* ---- media ---- */
 music:'assets/audio/music.mp3',
 videos:[
   {src:'assets/video/video01.mp4',title:'Our first little film',cap:'The moments we never wanted to put down the camera for.'},
   {src:'assets/video/video02.mp4',title:'A memory in motion',cap:'Watch this one with your volume up, and your heart softer.'}
 ],
 voices:[
   {src:'assets/audio/voice01.mp3',label:'Voice note one — from Subhan, for you',cap:'The first thing I wanted to say out loud, not just type.'},
   {src:'assets/audio/voice02.mp3',label:'Voice note two — from Subhan, for you',cap:'The last thing I want you to hear before you close your eyes tonight.'}
 ],

 met:'2021-11-10T00:00:00',loveDay:'2021-12-31T00:00:00',lastMeet:'2026-09-17T00:00:00',
 birthday:'12-05', /* her birthday 'MM-DD'; set so the countdown + "today is your birthday" banner work */
 birthYear:2004, /* used only to say "Happy Nth Birthday"; leave as 0 to hide the number */
 birthdayMsg:'It is finally here, Nimo. Happy Birthday — today the whole world should be celebrating you the way I do every single day.',
 requireLogin:true,lockSurprise:true,

 pages:[['home','Home','♡'],['story','Story','✎'],['memories','Memories','❀'],['gallery','Gallery','📷'],['poetry','Poetry','✿'],['distance','Distance','✈'],['time','Time','◷'],['love','Love','♥'],['surprise','Surprise','★']],

 hero:'Today the whole world should know what I already know every single day — that you are the softest, warmest, most beautiful thing that has ever happened to me. Happy Birthday, my Nimo.',
 heroSub:'Four years, two cities, one country of distance, and still — my favourite person in the entire world.',
 wish:'May every wish of yours come true, my love. And on the ones you forgot to make, may I be the answer anyway.',

 quotes:['Your smile is my favourite place to rest.','Your eyes make every plan I had feel small.','Your laugh fixes my worst days.','Nobody makes the world softer the way you do.','Four years later and you still make my heart skip like it is the first day.'],

 timeline:[
 ['9th grade','I saw you for the first time at the academy. I did not know it yet, but my whole story had just begun. I remember exactly where you were sitting.'],
 ['10 Nov 2021','The day we first met properly. My heart still counts every second since — this is day one of us.',1],
 ['31 Dec 2021','I told you "I love you", and the year ended with my whole heart sitting quietly in your hands. Best way any year has ever ended.'],
 ['10th grade','We stepped into our relationship. At the academy I gave you a birthday gift and my first ring — my hands were shaking more than yours.'],
 ['10th farewell','We saw each other again at the farewell party, two hearts in one room pretending to be calm about it.'],
 ['College','You said the word and I followed. I left my studies and came to PGC for the ADP, only for you — best decision I never had to think twice about.'],
 ['Outside your street','Before you left home I would stand by the ground near your lane, just to see you for a moment. Five minutes felt like enough reason for the whole day.'],
 ['Gourmet, PGC','Again and again we met at Gourmet while parting from college in second year — our little in-between place.'],
 ['Your first gift','You gave me my very first gift on my birthday. I still smile at it, every single time I see it.'],
 ['Two years together','We laughed, we bunked classes, we drove to far places in the car and made the whole city feel like ours and ours alone.'],
 ['Haveli Restaurant','Dinners that felt like the whole world had paused just for us, candle light and all.'],
 ['Qawali night','We met twice on one magical night — once was never going to be enough.'],
 ['Every single day','For two years I carried something for you, even something small, just to see you happy for a second longer.'],
 ['Graduation farewell','Our second-last meet-up, with so much unsaid and so much felt in one evening.'],
 ['Mall One & Hunza Dining','Our last happy days before Turkey took me away. We enjoyed every single moment like we somehow knew.'],
 ['17 Sep 2026','The last time we met in person. Long distance began that day, but my heart stayed exactly where you are.']],

 places:[
   ['Northern Areas','Mountains, cold air, and you laughing at how slow I drive on curves. My favourite trip, no competition.'],
   ['Haveli Restaurant','Our go-to for dinners that turned into hours — we never actually finished a conversation there, just paused it.'],
   ['Gourmet, PGC','The little canteen table that saw more of our love story than it ever signed up for.'],
   ['Mall One','Window shopping that always ended with us buying snacks instead, every single time.'],
   ['Hunza Dining','That photo under the "Hunza Den" sign is one of my favourites of us — you were laughing at something I said.'],
   ['Qawali Night','Music, crowd, and somehow I only remember looking at you.']],

 poems:[['تم ہنس دو تو میری دنیا سنور جاتی ہے<br>تمہارے نام سے ہر شام نکھر جاتی ہے','When you smile, my whole world is set right. Every evening glows with your name.'],
 ['فاصلے ہیں مگر دل کا رشتہ وہی ہے<br>تم جہاں بھی ہو، میری دعا وہیں ہے','Distance exists, but the bond of hearts is the same. Wherever you are, my prayer is there.'],
 ['تیرے بنا ہر خوشی ادھوری لگتی ہے<br>تو ساتھ ہو تو زندگی پوری لگتی ہے','Every joy feels half without you. With you beside me, life feels whole.'],
 ['میلوں کا فاصلہ ہے مگر دل قریب ہے<br>تیری یاد میرے ہر سانس میں شامل ہے','Miles lie between us but our hearts stay close. Your memory lives inside every breath I take.'],
 ['پاکستان سے ترکی تک راستہ لمبا سہی<br>محبت میں مگر یہ فاصلہ کچھ بھی نہیں','The road from Pakistan to Turkey may be long, but in love, this distance is nothing at all.']],

 letter:'My dearest Nimo,\n\nFrom the day we first met on 10 November 2021, you became my favourite story. You are not only my love, you are my peace, my habit, my prayer.\n\nThank you for every gift, every smile, every walk, every dinner and every long drive. Thank you for the two beautiful years that taught me what it means to be happy. Distance sits between us today — a whole country, a few thousand kilometres, a few hours of time difference — but not a single day passes without you in my heart.\n\nHappy Birthday, my love. I choose you today, tomorrow, and in every year that comes, from wherever I am standing.',

 reasons:['You make ordinary days feel like magic.','You are my peace when everything is loud.','You are my first thought and my last.','You are not just my love, you are my home.','You make distance feel smaller than it has any right to feel.','You remember the little things I forget about myself.','Your voice is the best part of my whole day.','You make me want to be a better man, quietly, without ever asking.','Even on your worst days you still check if I have eaten.','Four years in, and I still fall for you a little more each birthday.'],

 wishes:['May you always smile this wide.','May every dream of yours come true.','May we meet again very soon.','May your year be softer than silk.','May I always be the reason you smile.','May every candle you blow bring you one step closer to me.'],

 /* ---- gift boxes : tap to open, Love page ---- */
 gifts:['A year ahead with less distance and more of us.','Every playlist I make is really just a letter to you.','You are the first person I want to tell good news to, always.','I kept every photo, every chat, every little memory — all for this.','Home is not a place for me anymore, it is a person.','One day there will be no countries between us, only us.'],

 /* ---- someday together : Distance page ---- */
 someday:['Walking somewhere ordinary together, not as a treat, just as a Tuesday.','Me finally handing you a gift in person instead of through a screen.','Falling asleep on a call and waking up for real, in the same city.','No countdowns left — just us, and all the time we were owed.'],

 favs:[['Chocolate','Snickers & KitKat'],['Food','Rice & Biryani'],['Place','Northern Areas'],['Style','Western dresses in pink']],

 promises:['I will always be honest with you.','I will wait for you, however long it takes.','I will make you smile on your hardest days.','I will love you more tomorrow than today.','No distance, no time difference, no ocean will change how I feel.'],

 /* ---- long distance page ---- */
 distance:{from:'Lahore, Pakistan',to:'Istanbul, Türkiye',km:'≈ 4,200',
  text:'There is almost an entire continent sitting between your city and mine right now. A few thousand kilometres, a few hours of time difference, two different calls to prayer, two different skies. And yet, somehow, none of it has ever felt as big as people warned us it would.',
  text2:'I look at the same moon you do, just a little earlier. I count the hours until I sleep, knowing you are just waking up. Distance did not break what we built — it only proved how well we built it.'},

 hug:'Sending a hug across the miles. I feel you too.',
 final:'You opened every surprise. This whole world was made for one person, and it is you.'};
