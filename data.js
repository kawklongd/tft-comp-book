// ข้อมูล Set 19 แพตช์ 19.2b — เปลี่ยนแพตช์ให้แก้ไฟล์นี้ไฟล์เดียว
const META={set:'Set 19',patch:'19.2b',date:'1 ม.ค. 2027',next:'19.3',nextAt:[2027,0,6],nextTh:'6 ม.ค.',dd:'16.24.1',sfx:'19'};
// ชื่อ|ราคา|เทรต|บทบาท (t แทงก์ f ต่อสู้ประชิด a นักฆ่า m ยิงไกล c ใช้สกิล s เฉพาะทาง)
const CH=`Elise|1|Ionic Spark,Frontman|t
Gnar|1|Pentakill,Trickshot|s
Katarina|1|Classical,Slayer|f
Kayn|1|Heartsteel,Slayer|f
Kennen|1|True Damage,Bodyguard|t
Kobuko|1|Hyperpop,Frontman|t
Lillia|1|K/DA,Bodyguard|t
Neeko|1|K/DA,Encore,Prodigy|c
Olaf|1|Pentakill,Rock,Juggernaut|t
Sett|1|Heartsteel,Frontman|t
Taric|1|Beach Pop,Juggernaut|t
Varus|1|Rock,Encore|c
Yunara|1|Ionic Spark,Swiftstriker|m
Ziggs|1|Hyperpop,Arcanist,Swiftstriker|m
Zoe|1|Beach Pop,Arcanist|c
Annie|2|Ionic Spark,Arcanist,Juggernaut|t
Ashe|2|Beach Pop,Swiftstriker|m
Camille|2|Rock,Slayer|f
Ezreal|2|Heartsteel,Encore|c
Gragas|2|K/DA,Juggernaut|t
Illaoi|2|Illbeats,Frontman|t
Jax|2|EDM,Bodyguard,Swiftstriker|f
Karthus|2|Pentakill,Arcanist|c
Lucian|2|Jazz,Hitmaker,Encore|c
Lulu|2|Hyperpop,Choreographer|c
Lux|2|Ionic Spark,Prodigy|c
Nasus|2|Classical,Bodyguard|t
Qiyana|2|True Damage,Renegade|f
Renata Glasc|2|Classical,Choreographer|c
Renekton|2|Beach Pop,Frontman|t
Samira|2|Classical,Renegade,Trickshot|c
Seraphine|2|Indie|c
Tristana|2|Hyperpop,Hitmaker|c
Amumu|3|Emo|t
Bard|3|Jazz,Swiftstriker|m
Braum|3|Illbeats,Juggernaut|t
Briar|3|Ionic Spark,Slayer|a
Draven|3|Illbeats,Trickshot|c
Ekko|3|True Damage,Juggernaut,Prodigy|t
Evelynn|3|K/DA,Renegade|f
Galio|3|Jazz,Frontman|t
K'Sante|3|Heartsteel,Bodyguard|t
Kai'Sa|3|K/DA,Trickshot|m
Malzahar|3|Composer,Prodigy|c
Senna|3|True Damage,Hitmaker|c
Swain|3|Rock,Arcanist,Frontman|t
Syndra|3|Beach Pop,Choreographer|c
Tibbers|3|Ionic Spark,Bodyguard|t
Viego|3|Pentakill,Choreographer,Slayer|f
Ahri|4|K/DA,Choreographer|c
Alistar|4|Country|t
Alune|4|Heartsteel,Manager,Prodigy|c
Aurora|4|Ionic Spark,Renegade|c
Garen|4|Synthwave,Choreographer|t
Graves|4|Beach Pop,Renegade|f
Jhin|4|Classical,Encore|s
Jinx|4|Ionic Spark,Hitmaker|m
Kayle|4|Pentakill,Swiftstriker|m
Leona|4|K/DA,Bodyguard,Manager|t
Locke|4|Rock,Swiftstriker|a
Mel|4|R&B,Arcanist|c
Shyvana|4|Ionic Spark,Frontman|t
Thresh|4|Classical,Frontman|t
Vayne|4|Rock,Trickshot|m
Wukong|4|Gu Feng|t
Xayah|4|Gu Feng,Hitmaker|c
Yasuo|4|True Damage,Slayer|f
Yone|4|Heartsteel,Slayer|f
Yorick|4|Pentakill,Juggernaut|t
Yuumi|4|Illbeats,Encore|c
Zac|4|Beach Pop,Juggernaut|t
Akali K/DA|5|K/DA|a
Akali TD|5|True Damage,Freestyle|f
Aphelios|5|Heartsteel|m
Dr. Mundo|5|Record Mogul,Manager|t
Gwen|5|Ionic Spark,Melodic Heart|f
Janna|5|Gu Feng,Windblessed,Prodigy|c
Lee Sin|5|Gu Feng|f
Miss Fortune|5|8-Bit,Hitmaker|c
Mordekaiser|5|Pentakill|f
Nidalee|5|Mariachi,Choreographer|f
Nunu|5|Disco,Frontman|s
Pyke|5|Rock,Renegade|f
Rell|5|R&B,Beat Master|t
Taliyah|5|Beach Pop,Encore|c
Teemo|5|Hyperpop,Hype Man|c
Twisted Fate|5|Tango,Trickshot|m
Vi|5|EDM,Juggernaut|f
Vladimir|5|Classical,Arcanist|f
Zeri|5|Goth,Swiftstriker|c
Baron Nashor|7|One Monster Band|f
Rakan|7|Boy Band,Choreographer|a
Smeech|7|Jazz,Slayer|s
Sona|7|Producer|s`.split('\n').map(l=>{const[n,c,t,r]=l.split('|');return{n,c:+c,t:t.split(','),r}});
const ROLE={t:'แทงก์',f:'ต่อสู้ประชิด',a:'นักฆ่า',m:'ยิงไกล',c:'ใช้สกิล',s:'เฉพาะทาง'};
// จุดเปิดเทรต, คำอธิบาย, ไอคอน (เส้นบนตาราง 24)
const TR={
'Arcanist':['2,4,6','ทั้งทีมได้พลังเวท และตัว Arcanist ได้มากกว่า','M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z'],
'Beach Pop':['3,5,7','ได้เครื่องดนตรีวางบนกระดาน ตัวที่อยู่ติดกันได้ความเร็วโจมตีและมานา','M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2'],
'Bodyguard':['2,4,6','ทีมได้เกราะและต้านเวทตราบที่ยังมี Bodyguard รอด','M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z'],
'Choreographer':['2,3,4,5','ตัวแถวหน้าได้โล่ ตัวอื่นได้เพิ่มดาเมจ','M12 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4 6l8 4 8-4M12 10v5M7 22l5-7 5 7'],
'Classical':['2,4,6','เพิ่มดาเมจ และศัตรูที่ติด Captivated ตีเบาลง','M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'],
'EDM':['2','สกิลของตัว EDM แรงขึ้น','M4 14v5M8 8v11M12 4v15M16 9v10M20 13v6'],
'Encore':['2,4','ใช้สกิลแล้วยิงกระสุนซ้ำอีกลูกที่เบากว่า','M4 12a8 8 0 0 1 14-5l2 2M20 3v6h-6M20 12a8 8 0 0 1-14 5l-2-2M4 21v-6h6'],
'Frontman':['2,4,6','ทีมได้เลือด และตัว Frontman เลือดเพิ่มหลังใช้สกิลครั้งแรก','M12 2a3.5 3.5 0 0 0-3.5 3.5v6a3.5 3.5 0 0 0 7 0v-6A3.5 3.5 0 0 0 12 2zM5 11a7 7 0 0 0 14 0M12 18v4M8 22h8'],
'Gu Feng':['2,3,4','ค่าพลังโตตามเลเวลผู้เล่น ครบ 4 ได้เลือกคัมภีร์','M12 21L2 9a13 13 0 0 1 20 0zM12 21V5M12 21L7 6M12 21l5-15'],
'Heartsteel':['1,3,5,7','สมาชิกแต่ละคนให้โบนัสทีม ครบ 3 และ 5 ได้เลือกแนว','M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z'],
'Hitmaker':['2,4','ได้พลังโจมตี และตัวที่ถือไอเทมมากสุดได้เพิ่มอีก','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 11v2'],
'Hyperpop':['2,3,4,5','ได้เลือดกับความเร็วโจมตี และสะสม Hype หลังจบไฟต์','M13 2L4 14h7l-1 8 9-12h-7z'],
'Illbeats':['2,3,4','สะสมเดซิเบลไปผสมเป็นค่าพลัง','M5 2h14v20H5zM12 5v1M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
'Ionic Spark':['3,5,7,10','แฟนคลับส่งของขวัญให้ และสมาชิกได้เลือดเพิ่ม','M12 10v4M2 12c0-3 4.500-5 10-5s10 2 10 5-4.500 5-10 5-10-2-10-5zM7 3c3-1.500 7 2 9 7s2 10-1 11.500-7-2-9-7S4 4.500 7 3z'],
'Jazz':['2,3,4','ยิ่งเปิดเทรตหลายแบบ ยิ่งได้เลือดและดาเมจ','M2 10h10l9-6v16l-9-6H2zM6 14v4M9 14v4'],
'Juggernaut':['2,4,6','ลดดาเมจที่ได้รับ และลดมากขึ้นเมื่อเลือดน้อย','M5 3h13v8H5zM10 11v11M14 11v11M10 22h4'],
'K/DA':['3,5,7,10,13,15,21','นับดาวรวมของตัว K/DA เพื่อปลดเพลงทีละเพลง','M6 3h12l4 6-10 12L2 9zM2 9h20M9 9l3 12 3-12'],
'Manager':['2,3,4','ช่องสปอตไลต์ให้โบนัสต้นไฟต์และทุก 5 วินาที','M3 7h18v13H3zM9 7V3h6v4M3 13h18'],
'Pentakill':['3,5,7','ประหารศัตรูเลือดน้อยแล้วเรียกผีขึ้นมาแทน','M12 2a8.500 8.500 0 0 0-5 15.500V22h10v-4.500A8.500 8.500 0 0 0 12 2zM9 10v2M15 10v2M12 18v4'],
'Prodigy':['2,3,4,5','ทั้งทีมฟื้นมานา ตัว Prodigy ฟื้นมากกว่า','M1 9l11-5 11 5-11 5zM6 12v6c3 3 9 3 12 0v-6'],
'R&B':['1,2','ลดดาเมจสกิล ครบ 2 แล้ว Mel กับ Rell แบ่งดาเมจและการฮีล','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 5a7 7 0 0 1 7 7'],
'Renegade':['2,3,4,5','สกิลติดคริได้ และได้โอกาสกับความแรงคริ','M4 4l16 16M20 4L4 20M4 9V4h5M15 4h5v5'],
'Rock':['3,4,5,7','เรียก Infernal Idol ขึ้นเวที ยิ่งดาวรวมสูงยิ่งแรง','M12 22C6 17 2 11 2 6c6-4 14-4 20 0 0 5-4 11-10 16z'],
'Slayer':['2,4,6','ได้ความเร็วโจมตีและดูดเลือด เพิ่มขึ้นเมื่อเลือดน้อย','M21 3l-11 11M21 3h-5L8 11M21 3v5l-8 8M6 11l7 7M9 15l-6 6'],
'Swiftstriker':['2,3,4,5','ทีมได้ความเร็วโจมตี ตัว Swiftstriker ซ้อนได้ 5 ชั้น','M3 4l8 8-8 8M12 4l8 8-8 8'],
'Trickshot':['2,3,4','การโจมตีและสกิลเด้งไปโดนเป้าหมายอื่น','M2 4l6 15 6-12 6 12M15 19h5v-5'],
'True Damage':['3,5','เลือกหน้าแผ่นเสียง ด้านหนึ่งได้ดาเมจจริง อีกด้านได้เงินและ XP','M12 2l11 19H1zM12 9v6M12 18v.5']};
const STAR='M12 2l3 7 7 .5-5.500 4.800 1.800 7.200L12 17.500 5.700 21.500l1.800-7.200L2 9.500 9 9z';
const UQ={'8-Bit':'นับคะแนนดาเมจทีม คะแนนสูงได้รางวัล','Beat Master':'เลือดครึ่งเดียวขึ้นม้าและฟื้นเต็ม','Boy Band':'วางร่างโคลนที่ก๊อปไอเทม','Composer':'ร้านมีเครื่องดนตรีที่เพิ่มพลังเวท','Country':'เลือดเสริมมากพอแล้วลดดาเมจได้','Disco':'ทีมฟื้นเลือดต่อเนื่อง','Emo':'ได้เกราะและต้านเวทเมื่อไม่มีเพื่อนอยู่ติดกัน','Freestyle':'ความสามารถเปลี่ยนตามหน้าแผ่นเสียง','Goth':'ค้างคาวขโมยพลังโจมตี','Hype Man':'เก็บ Hype เพิ่มจากดาเมจก้อนใหญ่','Indie':'จบไฟต์ได้ตัวละครฟรี และอัปเกรดเมื่อทำ 3 ดาว','Mariachi':'สกิลเปลี่ยนตามเลือด','Melodic Heart':'ต้นไฟต์มีหมอกทำให้เลือกเป็นเป้าไม่ได้','One Monster Band':'ใช้ 2 ช่องทีม และขโมยค่าพลังศัตรู','Producer':'เลือกเทรตวงดนตรีได้หนึ่งอย่าง','Record Mogul':'เซ็นสัญญาให้เพื่อนได้ดาเมจ ฆ่าแล้วเลือดเพิ่ม','Synthwave':'ได้โล่เมื่อเลือดเหลือ 35%','Tango':'คู่เต้นได้ความเร็วโจมตี และเผาศัตรู','Windblessed':'ต้นไฟต์ปล่อยพายุยกศัตรู'};
const UN={Kobuko:'Ziggs 2 ดาวถือไอเทม 1 ชิ้น',Ashe:'ลงตัว Beach Pop ที่ถือไอเทม 2 ชิ้น',Lulu:'ตัว Hyperpop ใช้สกิลรวม 10 ครั้งตอนเปิดเทรต',Samira:'ตัว Classical, Renegade หรือ Trickshot ถือไอเทม 2 ชิ้น',Seraphine:'รีโรล 4 ครั้งก่อน Carousel ของ Stage 2',Tristana:'ฆ่าได้ 5 ตัวตอนเปิด Hyperpop',Evelynn:'ลงตัว K/DA หรือ Renegade ไม่ซ้ำ 3 ตัว',Tibbers:'Annie 2 ดาวถือไอเทม 1 ชิ้น',Alistar:'เลเวล 7+ ใส่ Chain Vest ให้ตัวใช้สกิลหรือตัวยิงไกล',Alune:'เลเวล 7+ ลงตัว Heartsteel หรือ Prodigy ไม่ซ้ำ 4 ตัว',Jinx:'เลเวล 7+ ตัว Ionic Spark หรือ Hitmaker ถือไอเทม 3 ชิ้น',Kayle:'เลเวล 7+ ลงตัว Pentakill หรือ Swiftstriker ไม่ซ้ำ 4 ตัว',Thresh:'ศัตรูติด Captivated รวมราว 250-275 วินาที (แหล่งข้อมูลให้เลขไม่ตรงกัน)',Vayne:'เลเวล 7+ ดาวรวมของตัว Rock หรือ Trickshot ไม่ซ้ำครบ 5',Wukong:'ลง Xayah แล้วทีมทำดาเมจรวม 25,000',Yasuo:'เลเวล 7+ ดาวรวมของตัว True Damage หรือ Slayer ไม่ซ้ำครบ 6',Zac:'เลเวล 7+ ลงตัว Beach Pop หรือ Juggernaut ไม่ซ้ำ 5 ตัว','Akali K/DA':'ดาวรวม K/DA ไม่ซ้ำครบ 12 และยังไม่ปลดล็อก Akali อีกแบบ','Akali TD':'สะสม Bling ของ True Damage ครบ 320 และยังไม่ปลดล็อก Akali อีกแบบ',Aphelios:'ลง Alune หรือ Yone 2 ดาว',Gwen:'แฟนคลับ Ionic Spark เชียร์ครบ 250 ครั้ง',Janna:'ได้ดอกเบี้ยรวม 25 ขณะลง Xayah','Lee Sin':'ทำดาเมจผู้เล่นรวม 40 ขณะลง Xayah',Mordekaiser:'ดาวรวม Pentakill ไม่ซ้ำครบ 9',Pyke:'เลเวล 7+ จบไฟต์โดยมีเงิน 85 ขึ้นไป',Taliyah:'มีตัวครบทุกราคายืนบนช่อง Beach Pop ตอนเริ่มไฟต์',Teemo:'สะสม Hype ของ Hyperpop ครบ 900',Vladimir:'เลเวล 8+ มีตัวในสองแถวหน้าแค่ 1 ตัว','Baron Nashor':'สะสมเครื่องดนตรีครบ 5 ชิ้น และ Malzahar ตัวเก่งทำดาเมจครบ 60,000',Rakan:'เลเวล 8+ ชนะติดกัน 4 และแพ้ติดกัน 3',Smeech:'เลเวล 9+ เปิดเทรตที่ไม่ใช่แบบเฉพาะตัวครบ 9',Sona:'เลเวล 10+ ตัว Collab ได้แรงบันดาลใจรวม 20 ครั้ง'};
// ชิ้นส่วน: ชื่อ, สี, ไอคอน
const CP={S:['B.F. Sword','#d9683c','M19 3l-11 11M19 3h-4M19 3v4M5 11l6 6M8 14l-5 5'],B:['Recurve Bow','#c9a227','M6 3c10 2 13 8 13 9s-3 7-13 9M6 3v18M3 12h12'],R:['Needlessly Large Rod','#4f7fe0','M5 21L16 8M17 2l1.500 3.500L22 7l-3.500 1.500L17 12l-1.500-3.500L12 7l3.500-1.500z'],T:['Tear of the Goddess','#2aa6c9','M12 2c5 7 7 10 7 13a7 7 0 0 1-14 0c0-3 2-6 7-13z'],V:['Chain Vest','#8b9099','M7 3l5 3 5-3 4 4-3 3v11H6V10L3 7z'],C:['Negatron Cloak','#a457b8','M8 3h8l5 18-9-4-9 4zM8 3l4 5 4-5'],G:["Giant's Belt",'#3f9a5a','M2 8h20v8H2zM9 6h6v12H9z'],L:['Sparring Gloves','#c94a63','M6 11V6a2 2 0 0 1 4 0V4a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v8c0 4-2 7-6 7s-6-3-8-7l2-3z'],P:['Spatula','#d8b04a','M8 2h8v9H8zM12 11v11M11 4v4M13 4v4'],F:['Frying Pan','#6d7079','M9 2a7 7 0 1 0 0 14A7 7 0 0 0 9 2zM14 14l7 7']};
const IT=Object.fromEntries(`AH|Adaptive Helm|TC|ต้านเวท 20, มานา +3|ได้มานาเพิ่ม 15% และโบนัสตามบทบาท
AA|Archangel's Staff|RT|พลังเวท 30%, มานา +1|พลังเวทเพิ่ม 20% ทุก 5 วินาที
BT|Bloodthirster|SC|โจมตี 15%, เวท 15%, ต้านเวท 20, ดูดเลือด 20%|เลือดเหลือครึ่งได้โล่หนึ่งครั้ง
BB|Blue Buff|TT|โจมตี 15%, เวท 15%, มานา +6|เริ่มไฟต์ได้มานา 10
BV|Bramble Vest|VV|เกราะ 50|ลดดาเมจ และปล่อยเวทสวนเมื่อโดนตี
CG|Crownguard|RV|เลือด 100, เวท 10%, เกราะ 20|เริ่มไฟต์ได้โล่ การฮีลและโล่แรงขึ้น
DB|Deathblade|SS|โจมตี 60%|พลังโจมตีจากทุกแหล่งเพิ่มอีก 15%
DC|Dragon's Claw|CC|ต้านเวท 60|เลือดสูงสุดเพิ่ม และฟื้นเลือดเป็นช่วง
EN|Edge of Night|SV|โจมตี 10%, เวท 10%, เกราะ 20, เร็ว 15%|เลือดเหลือ 40% หายตัวชั่วครู่และฟื้นเลือด
EV|Evenshroud|CG|ต้านเวท 20, เลือด 250|ลดเกราะศัตรูใกล้ตัว ต้นไฟต์ถึกขึ้น
GS|Gargoyle Stoneplate|VC|เลือด 100, เกราะ 25, ต้านเวท 25|ยิ่งโดนรุมยิ่งได้เกราะและต้านเวท
GK|Giant Slayer|BS|โจมตี 15%, เวท 15%, เร็ว 15%, ดาเมจ 15%|ตีแทงก์แรงขึ้น
GR|Guinsoo's Rageblade|BR|เวท 10%, เร็ว 10%|ความเร็วโจมตีซ้อนทุกวินาที
HJ|Hand of Justice|TL|คริ 20%, มานา +1|ได้ดาเมจกับดูดเลือด ค่าหนึ่งเพิ่มเท่าตัวตามเลือด
HG|Hextech Gunblade|SR|โจมตี 20%, เวท 20%, ดูดเลือด 15%, มานา +1|ฮีลเพื่อนที่เลือดน้อยสุดตามดาเมจที่ทำ
IE|Infinity Edge|SL|โจมตี 35%, คริ 35%|สกิลติดคริได้
IS|Ionic Spark|RC|เลือด 350, เวท 15%, ต้านเวท 35|ลดต้านเวทศัตรู และลงโทษเมื่อศัตรูใช้สกิล
JG|Jeweled Gauntlet|LR|เวท 35%, คริ 35%|สกิลติดคริได้
KF|Kraken's Fury|BC|โจมตี 10%, ต้านเวท 20, เร็ว 10%|ตีแล้วพลังโจมตีซ้อน 3.5% สูงสุด 15 ครั้ง
LW|Last Whisper|BL|โจมตี 15%, เร็ว 20%, คริ 20%|ลดเกราะเป้าหมาย
MO|Morellonomicon|GR|เลือด 150, เวท 20%, มานา +1|เผาและลดการฮีล
NT|Nashor's Tooth|BG|เลือด 150, เวท 15%, เร็ว 15%, คริ 20%|ตีแล้วได้มานาเพิ่ม ยิ่งคริยิ่งได้มาก
PV|Protector's Vow|VT|เกราะ 25, ต้านเวท 25, มานา +1|เริ่มไฟต์ได้มานา เลือด 40% ได้มานาและโล่
QS|Quicksilver|CL|ต้านเวท 20, เร็ว 15%, คริ 20%|ต้นไฟต์ไม่ติดสถานะ และเร็วขึ้นเรื่อยๆ
RD|Rabadon's Deathcap|RR|เวท 60%|พลังเวทจากทุกแหล่งเพิ่มอีก 15%
RB|Red Buff|BB|เร็ว 45%, ดาเมจ 3%|เผาและลดการฮีล
SS|Spear of Shojin|TS|โจมตี 18%, เวท 18%, มานา +1|ตีแต่ละครั้งได้มานาเพิ่ม 5
SV|Spirit Visage|GT|เลือด 300, ลดดาเมจ 10%, มานา +2|ฟื้นเลือดที่เสียไป 2% ทุกวินาที
SH|Steadfast Heart|VL|เกราะ 20, คริ 20%|ลดดาเมจ และลดมากขึ้นตอนเลือดเกินครึ่ง
SG|Sterak's Gage|SG|เลือด 300, โจมตี 45%|เลือดเหลือ 60% ได้โล่
SF|Striker's Flail|GL|เลือด 150, เร็ว 10%, คริ 20%, ดาเมจ 10%|ติดคริแล้วดาเมจซ้อน 5% สูงสุด 4 ชั้น
SU|Sunfire Cape|VG|เลือด 150, เกราะ 20|เผาศัตรูเป็นช่วง
TG|Thief's Gloves|LL|เลือด 150, คริ 20%|สุ่มไอเทม 2 ชิ้นใหม่ทุกรอบ
TR|Titan's Resolve|BV|เกราะ 20, เร็ว 10%|ซ้อนโจมตีกับเวท ครบแล้วได้เลือดและไม่ติดสถานะ
VS|Void Staff|BT|เวท 35%, เร็ว 15%, มานา +1|ลดต้านเวทเป้าหมาย
WA|Warmog's Armor|GG|เลือด 550|เลือดสูงสุดเพิ่มอีก 18%
TP|Tactician's Cape|PF|-|เพิ่มขนาดทีม 1 ช่อง
TN|Tactician's Crown|PP|-|เพิ่มขนาดทีม 1 ช่อง
TS|Tactician's Shield|FF|-|เพิ่มขนาดทีม 1 ช่อง`.split('\n').map(l=>{const[k,n,r,s,e]=l.split('|');return[k,{k,n,r,s,e}]}));
// id|ชื่อ|สาย|เลเวล|ความยาก|เฉลี่ย|ที่1|top4|เกม|ตัว:ไอเทม+ตรา (สถิติ OP.GG)
const TK='GS.SV.WA';
const CO=`morde|Choreographer Mordekaiser|f|9|3|3.93|15.61|60.55|74894|Mordekaiser:GR.EN.BT;Yorick:${TK};Nidalee:JG.HJ.VS;Garen:SG.GS.SV;Rell;Mel;Viego;Karthus;Olaf
qiyana|Renegade Qiyana|r|6|1|4.10|14.34|58.19|360458|Qiyana:HJ.EN.DB;Gragas:GS.EV.SU;Evelynn:NT.RD.JG;Ekko:EV.SU.GS;Graves;Aurora;Kennen;K'Sante
ashe|Juggernaut Ashe|r|6|1|4.17|9.33|58.11|137655|Ashe:IE.LW.DB;Annie:GS.CG.SV;Lulu:SS.AA.BB;Taric:WA.GS.SV;Zac;Syndra;Ziggs;Yorick
draven|Illbeats Draven/Kai'Sa|r|7|2|4.20|16.08|54.74|418133|Draven:IE.SS.SF;Kai'Sa:GR.KF.LW;Braum:GS.SV.CG;Swain:${TK};Vayne;Illaoi;Olaf;Gnar
trick|Trickshot Draven/Kai'Sa|r|7|2|4.21|17.45|54.46|16591|Draven:IE.SS.LW;Kai'Sa:GR.KF.LW;Amumu:GS.SV.CG;Braum:${TK};Twisted Fate;Vayne;Gragas
renegade|Renegade Graves/Aurora|f|8|2|4.26|14.49|54.56|10340|Graves:HJ.BT.EN;Aurora:JG.SS.RD;Pyke:HJ.EN.BT;Leona:${TK};Evelynn;Qiyana;Shyvana;Samira
jax|Bodyguard Jax|r|6|1|4.29|17.31|53.56|305549|Jax:TR.SS.BT;Seraphine:MO.VS.SS;Nasus:SV.CG.WA;Lillia;Kennen;Leona;K'Sante;Vi
kayle|Swiftstriker Kayle|f|8|2|4.31|8.70|55.06|243144|Kayle:JG.GR.SF;Yorick:${TK};Locke:TG;Mel:VS.SS.MO;Galio;Bard;Swain;Olaf
viego|Slayer Viego|r|7|2|4.33|10.92|53.23|78627|Viego:IE.HJ.EN;Briar:TR.BT.SG;Amumu:GS.SV.CG;Yasuo:HJ.IE.BT;Yone;Camille;Kayn;Garen
aphelios|Choreographer Aphelios|f|9|3|4.34|15.78|51.43|12666|Aphelios:GR.IE.KF;Nidalee:JG.SS.HJ;Garen:GS.SG.SV;Dr. Mundo:${TK};Ahri;Alune;Leona;K'Sante;Twisted Fate
jinx|Jazz Jinx|f|8|2|4.37|9.53|53.13|145477|Jinx:GR.IE.LW;Shyvana:${TK};Yuumi:SS.JG.MO;Mel;Galio;Braum;Lucian;Annie
malz|Prodigy Malzahar|r|7|2|4.37|12.42|52.16|119393|Malzahar:JG.SF.RD;Amumu:GS.SV+Prodigy;Alune:MO.VS.SS;Ekko:${TK};Braum;Lux;Neeko;Leona
jhin|Classical Jhin|f|8|2|4.41|13.44|51.50|320734|Jhin:IE.LW.DB;Thresh:GS.SV.CG;Vladimir:MO.BB.SS;Mel:MO.VS.SS;Galio;K'Sante;Nasus;Lucian
spark|Ionic Spark Jinx|f|8|2|4.42|11.96|50.89|305197|Jinx:GR.IE.LW;Shyvana:${TK};Gwen:JG.HJ.MO;Miss Fortune;Aurora;Tibbers;Annie;Elise;Leona
vayne|Juggernaut Vayne|f|8|2|4.46|9.04|52.21|314035|Vayne:GR.KF.LW;Graves:SG.HJ.SF;Zac:${TK};Yorick:${TK};Pyke;Twisted Fate;Gnar;Olaf;Taric
ahri|Bodyguard Ahri|f|8|2|4.55|13.21|48.63|342214|Ahri:JG.SS.RD;Yuumi:VS.MO.SS;Garen:SG.GS.CG;Leona:GS.SV.CG;Galio;K'Sante;Lucian;Illaoi
beach|Beach Pop Taliyah/Graves|f|9|2|4.57|9.12|49.06|60320|Taliyah:JG.SS.RD;Graves:HJ.SG.BT;Zac:GS.WA.SV;Yuumi:VS.MO+Beach Pop;Pyke;Syndra;Renekton;Illaoi;Taric
hyper|Hyperpop Seraphine|r|5|1|4.60|14.35|47.68|132549|Seraphine:VS.SS.MO;Ziggs:GR.JG.SF;Kobuko:${TK};Teemo:JG.SS.SF;Lulu;Tristana;Garen;Swain
penta|Pentakill Mordekaiser|f|9|2|4.61|10.51|47.46|160380|Mordekaiser:GR.EN.BT;Yorick:${TK};Kayle:GR.JG.VS;Nidalee:+Pentakill;Garen;Mel;Viego;Karthus;Olaf
vlad|Arcanist Vladimir|f|9|3|4.64|16.56|45.79|244429|Vladimir:SS.JG.BB;Thresh:GS.SV.CG;Smeech:BT.SG+Juggernaut;Bard:VS.MO.RB;Vi;Nunu;Mel;K'Sante;Jax
yuumi|Juggernaut Yuumi|f|8|2|4.65|9.91|47.84|15828|Yuumi:JG.SS.AA;Zac:${TK};Taliyah:VS.SS.JG;Yorick:GS.WA.SV;Vi;Braum;Annie;Taric;Mel
yone|Choreographer Yasuo/Yone|f|8|2|4.66|6.75|47.85|21058|Yasuo:IE.HJ.EN;Yone:TR.BT.HJ;Garen:SG.GS.CG;Leona:GS.SV.EV;Ahri;Viego;K'Sante;Kayn
aurora|Arcanist Aurora|f|8|2|4.66|9.35|48.48|131170|Aurora:JG.SS.SF;Alistar:PV.GS.SV;Pyke:EN.BT.SG;Locke:TG;Mel;Galio;Bard;Swain
avayne|Arcanist Vayne|f|9|3|4.67|14.30|45.50|8211|Vayne:GR.IE.LW;Yorick:${TK};Twisted Fate:GR.VS.JG;Smeech:IE.SG.BT;Mel;Galio;Viego;Swain;Olaf
cahri|Choreographer Ahri|f|8|2|4.68|10.04|46.60|51585|Ahri:JG.SS.SF;Garen:SG.GS.CG;Alune:VS.MO.SS;Leona:${TK};Yone;Malzahar;Viego;K'Sante
heart|Heartsteel Aphelios|f|9|2|4.70|9.83|46.29|279296|Aphelios:GR.IE.LW;K'Sante:GS.SV.EV;Leona:GS.SV.CG;Yone:BT.SG.HJ;Dr. Mundo;Alune;Ezreal;Sett;Kayn
senna|True Damage Senna|r|7|2|4.70|12.90|45.79|103739|Senna:SS.IE.BB;Amumu:GS.CG.SV;Akali TD:JG.HJ.EN;Yasuo:SG.HJ.BT;Ekko;Yone;Kennen;Xayah
xayah|Gu Feng Xayah|f|9|3|4.71|13.66|44.62|170482|Xayah:IE.SS.LW;Wukong:${TK};Janna:MO.SS.VS;Lee Sin:BT.SG.EN;Dr. Mundo;Miss Fortune;Leona;Alune;K'Sante
bard|Arcanist Bard|r|7|2|4.81|9.28|45.13|14586|Bard:JG.SS.SF;Amumu:GS.SV.CG;Mel:VS.MO.SS;Galio:${TK};Swain;K'Sante;Jax
yasuo|Jazz Yasuo|f|9|3|4.90|13.84|39.69|16492|Yasuo:HJ.IE.EN;Smeech:TR.BT.SG;Nunu:EV.SU.IS;Vi:TR.SG.BT;Ekko;Galio;Bard;Jax;Kennen
jbard|Jazz Bard/Lucian|r|7|2|4.95|10.23|41.49|17582|Bard:JG.SS.VS;Lucian:IE.SS.LW;Galio:${TK};Swain:GS.SU.SV;Ezreal;Tristana;Ziggs
kda|K/DA Seraphine|r|5|1|4.99|11.32|41.14|37768|Seraphine:VS.MO+K/DA;Neeko:JG.SS.SF;Gragas:GS.WA.SV;Evelynn:JG.HJ.RD;Lillia;Leona;Ekko
ezreal|Encore Ezreal|r|6|1|5.08|4.64|39.01|10645|Ezreal:IE.BB.SF;Lucian:SS.LW.RB;Nasus:GS.CG.WA;K'Sante:GS.CG.WA;Yuumi;Jhin;Galio;Sett
exayah|Encore Xayah|f|9|2|5.10|7.91|38.03|9629|Xayah:IE.SS.LW;Wukong:${TK};Yuumi:MO.VS.SS;Rell;Yone;Galio;Lucian;Illaoi;Smeech
tali|Juggernaut Taliyah/Vladimir|f|9|3|5.22|6.96|37.11|11501|Taliyah:JG.RD.SF;Vladimir:SS.VS.MO;Zac:${TK};Vi:TG;Yorick;Jhin;Braum;Annie;Taric
tdyasuo|True Damage Yasuo|f|8|3|5.29|7.66|34.23|7920|Yasuo:BT.IE.SG;Dr. Mundo:${TK};Akali TD:JG.HJ.EN;Leona:${TK};Ekko;Yone;Senna;Kennen;Miss Fortune
tf|R&B Twisted Fate|f|9|3|5.38|8.10|32.84|10570|Twisted Fate:GR.JG.VS;Vladimir:SS.JG.BB;Rell:${TK};Pyke:EN.BT.IE;Leona;Dr. Mundo;Mel;K'Sante;Samira
zeri|Swiftstriker Zeri|f|9|3|5.43|8.05|31.48|49942|Zeri:SS.IE.LW;Dr. Mundo:GS.WA.SV;Nunu:MO.AH.IS;Vi:BT.SG.TR;Leona;Galio;Bard;Jax;Gragas
mel|Arcanist Mel|f|8|2|5.64|3.36|26.82|7708|Mel:JG.VS.SS;Swain:GS.WA.SV;Vladimir:SS.JG.BB;Rell:GS.WA.SV;Annie;Karthus;Shyvana;Zoe
kdahri|K/DA Ahri|f|8|2|5.69|3.69|26.31|22968|Ahri:JG.SS.BB;Kai'Sa:GR.IE.KF;Akali K/DA:EN.HJ.IE;Leona:GS.WA.SV;Gragas;Evelynn;Neeko;Lillia`;
// ตำแหน่งที่จัดมือ (A แถวหน้า) และแผนการเล่นเฉพาะคอมป์
const PO={morde:"Yorick A3,Garen A4,Rell A5,Mordekaiser B3,Viego B5,Olaf A2,Nidalee B6,Karthus D2,Mel D1",qiyana:"Qiyana A1,Gragas A2,Evelynn C1,K'Sante A7,Ekko B7,Kennen C7,Graves B1,Aurora D1",ashe:"Annie A4,Taric A3,Zac A5,Yorick A2,Ashe D1,Lulu D2,Syndra D3,Ziggs D6",jax:"Nasus A4,Kennen A3,Lillia A5,K'Sante A2,Leona A6,Vi A7,Jax C3,Seraphine D2",viego:"Amumu A7,Garen A4,Viego B3,Briar B5,Yasuo B4,Yone B2,Camille A2,Kayn A1",aurora:"Alistar A2,Locke A3,Aurora D1,Bard D2,Mel D3,Pyke B1,Galio A5,Swain A6",trick:"Amumu A7,Braum A4,Gragas A3,Draven D1,Kai'Sa D2,Twisted Fate D3,Vayne D6",senna:"Amumu A7,Ekko A4,Kennen A3,Yasuo B4,Yone B3,Akali TD B2,Senna D1,Xayah D2",malz:"Amumu A7,Ekko A4,Braum A3,Leona A5,Malzahar D1,Alune D2,Lux D3,Neeko D4",bard:"Amumu A7,Galio A4,Swain A3,K'Sante A5,Jax B3,Bard D1,Mel D2"};
const PN={qiyana:'ตำแหน่งแกนหลักอิงไกด์ BunnyMuffins',jax:'แถวของ Jax และ Seraphine อิงไกด์ TFTGuides',aurora:'ตำแหน่ง Alistar และ Locke อิงไกด์ BunnyMuffins'};
const Z3={ashe:"Ashe,Annie,Lulu,Taric",qiyana:"Qiyana,Gragas,Evelynn,Ekko",jax:"Jax,Seraphine,Nasus,Kennen,Lillia",draven:"Draven,Kai'Sa,Braum,Illaoi",viego:"Viego,Briar,Amumu"};
const PL={
morde:['เปิดด้วยตัว Pentakill ราคาถูกแล้วเก็บดาวไว้ปลดล็อก Mordekaiser','เลเวล 8 หา Yorick, Mel, Garen 2 ดาวเพื่อรักษาเลือด','ขึ้นเลเวล 9 แล้วหา Mordekaiser กับตัวราคา 5','ต้องมีทั้งเงินและเลือด ถ้าเลือดเหลือน้อยอย่าฝืนลากเลเวล'],
qiyana:['รีบทำไอเทมจากดาบให้ Qiyana และเก็บตัว K/DA ไว้','3-2 ขึ้นเลเวล 6 โรลหา Qiyana 2 ดาว','Qiyana 3 ดาวแล้วขึ้นเลเวล 7 หา Evelynn 3 ดาว','หา Evelynn ไม่ครบ ให้ต่อด้วย Aurora กับ Graves หรือ Pyke','เปิดช่องกลางให้ Qiyana มุดเข้าแนวหลัง สลับซ้ายขวาทั้งกระดานได้'],
ashe:['เล่นเมื่อได้ Ziggs 2 ดาวตั้งแต่ 2-1 และปลดล็อก Kobuko ทัน เพราะต้องใช้ไปถึง Lulu','3-2 โรลหา Lulu, Ashe, Annie ให้ครบ 2 ดาว','Stage 4 ค่อยๆ โรลหา 3 ดาว แล้วขึ้นเลเวล 7','เลเวล 8 ใส่ Juggernaut ให้ครบ 4','ให้ Lulu ถือไอเทมมานา 1-2 ชิ้น'],
draven:["เล่นเมื่อได้ Draven เร็วและไอเทมเยอะ","3-5 หรือ 4-1 ขึ้นเลเวล 7 โรลให้ Draven กับ Kai'Sa ครบ 2 ดาว",'เก็บเงินเกิน 50 แล้วค่อยๆ โรลหา 3 ดาว','ครบแล้วขึ้นเลเวล 8 ใส่ Trickshot ให้ครบ 4','วาง Braum ตรงที่ศัตรูจะรุม'],
jax:['ช่วงแรกใช้ Kennen กับ Lillia เป็นแนวหน้า และโรล 4 ครั้งเพื่อปลดล็อก Seraphine','3-2 ขึ้นเลเวล 6 โรลให้กระดานนิ่ง','Stage 4 หา 3 ดาวโดยเอา Jax ก่อน','Seraphine แรงสุดเมื่อมีตัว 3 ดาวครบ 4 ตัว และ Kennen มักหาง่ายสุด','คอมป์นี้พึ่งไอเทมตรงมาก ไม่มีของ Jax ให้เปลี่ยนแผน'],
kayle:['เปิดด้วยตัว Swiftstriker หรือ Pentakill ที่แรงสุดที่หาได้','เลือดน้อยให้ขึ้นเลเวล 7 ใน Stage 3 เพื่อปลดล็อก Kayle','4-2 ขึ้นเลเวล 8 โรลให้ครบ 2 ดาว','เลเวล 9 เพิ่ม Smeech',"Kayle ต้องมี Guinsoo's หรือ Red Buff คู่กับของดาเมจ 2 ชิ้น"],
viego:['เล่นเมื่อได้ Viego ก่อน 2-5 และมีดาบเยอะ มาช้ากว่านั้นให้เลี่ยง','3-5 ขึ้นเลเวล 7 และปลดล็อก Yasuo','Stage 4 ค่อยๆ โรลหา Viego, Amumu, Briar 3 ดาว','ครบแล้วขึ้นเลเวล 8 หา Yasuo กับ Yone 2 ดาว','วาง Amumu แยกเดี่ยวให้เทรตทำงาน'],
jinx:['ทำไอเทมของ Jinx หรือ Yuumi ก่อน ฝากไว้กับ Yunara หรือ Ziggs','ขึ้นเลเวล 7 ช่วง 3-2 ถึง 3-5 เพื่อปลดล็อก Jinx','4-2 ขึ้นเลเวล 8 โรลให้กระดานครบ','เลเวล 9 เพิ่ม Smeech','ให้ไอเทม Jinx ก่อน ตามด้วย Yuumi แล้วค่อย Mel'],
jhin:['เปิดด้วย Classical ราคา 2 เช่น Nasus ถือของแทงก์ หรือ Renata ถือของมานา','ต้องปลดล็อก Thresh ให้ทันก่อนโรลใน Stage 4','4-2 โรลหา Thresh กับ Jhin 2 ดาว','ตอนปลดล็อก Vladimir ย้ายตัวลงหลังชั่วคราวแล้วค่อยจัดกลับ','เลเวล 9 เพิ่ม Smeech'],
spark:['เล่นเมื่อได้ตรา Ionic Spark จะดีที่สุด และไม่เหมาะเปลี่ยนมาเล่นกลางเกม','เปิดเทรตตั้งแต่ต้นเพื่อสะสมเสียงเชียร์ปลดล็อก Gwen','ขึ้นเลเวล 7 ใน Stage 3 เพื่อปลดล็อก Jinx','เลเวล 8 หา Jinx กับ Shyvana 2 ดาว','เลเวล 9 หา Gwen กับ Miss Fortune 2 ดาว'],
vayne:['เปิดด้วยตัว Trickshot และเก็บ Taric กับ Olaf ไว้','เงินเกิน 30 ให้ขึ้นเลเวล 7 ใน Stage 3 เพื่อปลดล็อก Vayne','จะเอา Pyke ให้เก็บเงินถึง 85 ก่อนขึ้นเลเวล 8','Stage 4 โรลหา Vayne กับแนวหน้า 2 ดาว','เลเวล 9 หา Twisted Fate และ Pyke'],
ahri:['เล่นเมื่อมีไอเทมเวทพอสำหรับสองตัว และ Tear สำคัญสุด','ฝากของไว้กับ Karthus หรือ Ziggs ช่วงแรก','4-2 ขึ้นเลเวล 8 เอา Ahri 2 ดาวก่อน ตามด้วย Yuumi','กระดานนิ่งแล้วเก็บเงินไปเลเวล 9 หา Smeech','อย่าลืมไอเทมลดการฮีลและลดต้านเวท'],
beach:['ต้องได้ตรา Beach Pop ถึงควรตัดสินใจเล่น','เตรียมปลดล็อก Pyke, Taliyah, Zac ล่วงหน้าเพราะเงื่อนไขเยอะ','ขึ้นเลเวล 8 หลัง 4-2 เมื่อปลดล็อก Pyke แล้ว','เลเวล 9 ลงกระดานเต็ม','Graves ต้องมีไอเทมครบ ไม่งั้นล้มเป้าเดี่ยวไม่ไหว'],
hyper:['เล่นเฉพาะเมื่อได้ Ziggs 2 ดาวไม่เกิน 2-2','ปลดล็อก Kobuko ไม่เกิน 2-3 และโรล 4 ครั้งเพื่อ Seraphine','3-1 โรลหาตัวราคา 1 ให้ครบ 3 ดาว อย่าเพิ่งขึ้นเลเวล','ครบแล้วขึ้นเลเวล 6 หา Seraphine กับ Lulu 3 ดาว','ช่วงท้ายขึ้นเลเวล 9 หา Teemo'],
aurora:["ทำ Protector's Vow ให้ Alistar อย่างน้อย 1 ชิ้น",'ดูว่าตัวเก่งศัตรูอยู่ฝั่งไหน แล้ววาง Alistar กับ Locke ไปฝั่งนั้นเป็นคู่','เก็บเงิน 85 ปลดล็อก Pyke ก่อนขึ้นเลเวล 8','วาง Aurora กับ Bard ฝั่งเดียวกับ Alistar','เลเวล 9 เมื่อกระดานครบ 2 ดาว'],
xayah:['ทุกอย่างเริ่มจาก Xayah หาได้ใน Stage 3 จะดีที่สุด','ต้องมีเลือดเยอะเข้า Stage 4','4-2 โรลหา Xayah กับแนวหน้า แล้วโรลอีกรอบหา Wukong','เลเวล 9 หา Janna กับ Lee Sin',"Xayah ต้องการไอเทมมานา 1 ชิ้นกับ Infinity Edge เลี่ยง Guinsoo's และ Kraken's"],
zeri:['ต้องเปิดเกมแรงและชนะติดกันตั้งแต่ต้น','รีบไปเลเวล 9 ช่วง 5-1 ถึง 5-2','หา Zeri 2 ดาวให้ได้ เพราะทั้งคอมป์พึ่งตัวนี้','ไอเทมของ Zeri ต้องเกือบตรงทั้งหมด']};
const GP={r5:['เก็บตัวราคา 1-2 ให้ได้คู่ตั้งแต่ Stage 2','อย่าเพิ่งขึ้นเลเวล โรลหา 3 ดาวช่วง Stage 3','ตัวหลักครบ 3 ดาวแล้วค่อยขึ้นเลเวลเติมเทรต'],r6:['ให้ตัวหลักถือไอเทมตั้งแต่ Stage 2','3-2 ขึ้นเลเวล 6 โรลให้ครบ 2 ดาว','เก็บเงินเกิน 50 แล้วโรลเฉพาะส่วนเกินหา 3 ดาว','ครบแล้วขึ้นเลเวล 7-8 เติมเทรต'],r7:['เก็บเงินช่วง Stage 2 และฝากไอเทมไว้กับตัวราคาถูก','3-5 หรือ 4-1 ขึ้นเลเวล 7 โรลหาตัวหลัก 2 ดาว','เก็บเงินเกิน 50 แล้วค่อยๆ โรลหา 3 ดาว','ครบแล้วขึ้นเลเวล 8 เติมเทรต'],f8:['เล่นกระดานที่แรงสุดเท่าที่มี และฝากไอเทมไว้กับตัวราคาถูก','Stage 3 ขึ้นเลเวล 7 ถ้าต้องปลดล็อกตัวราคา 4','4-2 ขึ้นเลเวล 8 โรลหาตัวหลักและแทงก์ 2 ดาว','เลือดยังเหลือให้เก็บเงินไปเลเวล 9'],f9:['ต้องรักษาเลือดและเงินตั้งแต่ต้น','4-2 ขึ้นเลเวล 8 โรลพอให้กระดานนิ่ง','เก็บเงินแล้วขึ้นเลเวล 9 หาตัวราคา 5','เลือดต่ำเกินไปให้หยุดที่เลเวล 8']};
const LV={r5:{4:'2-1',5:'4-1',6:'4-5',7:'5-1+',8:'5-5+',9:'6-1+'},r6:{4:'2-1',5:'2-5',6:'3-2',7:'4-1+',8:'5-1+',9:'6-1+'},r7:{4:'2-1',5:'2-5',6:'3-2',7:'4-1',8:'5-1+',9:'6-1+'},f8:{4:'2-1',5:'2-5',6:'3-2',7:'3-5',8:'4-2',9:'5-5'}};LV.f9=LV.f8;
const OD=[,[100,0,0,0,0],[100,0,0,0,0],[75,25,0,0,0],[55,30,15,0,0],[45,33,20,2,0],[30,40,25,5,0],[16,30,43,10,1],[15,20,32,30,3],[10,17,25,33,15],[5,10,20,40,25]];
const BAG=[,30,25,18,10,9],XP={2:2,3:6,4:10,5:20,6:36,7:60,8:68,9:68};
// ความเห็นจากเว็บอื่น: [MetaTFT.lol อันดับเฉลี่ย, BunnyMuffins, TFT Academy, TFTactics] ณ 1 ม.ค. 2027
const SRC={qiyana:[4.13,'S','S','S'],jax:[4.14,'A','A','S'],ashe:[4.15,'A','B','S'],draven:[4.22,'A','S','S'],trick:[4.30,0,0,'A'],kayle:[4.31,'S','A','S'],viego:[4.34,'B','B','A'],jhin:[4.39,'B','B','S'],jinx:[4.40,'A',0,'A'],spark:[4.41,'B','B','A'],vayne:[4.46,'A','A','A'],heart:[4.47,0,'B','A'],malz:[4.50,0,'B','A'],ahri:[4.54,'A','A','A'],beach:[4.56,'B','B','A'],hyper:[4.62,'B','C','A'],aurora:[4.66,'A','A','A'],vlad:[4.66,0,'B',0],yone:[4.69,0,'C','A'],yuumi:[4.70,0,'C',0],xayah:[4.73,'A','B','A'],senna:[4.74,0,'B','A'],bard:[4.75,'B',0,0],jbard:[4.94,0,0,'A'],yasuo:[4.95,0,0,0],kda:[4.98,0,'C',0],ezreal:[5.08,0,'C',0],exayah:[5.08,0,0,0],tf:[5.32,0,0,0],zeri:[5.39,'A','B',0],mel:[5.64,0,0,0],kdahri:[5.74,0,0,'A'],morde:[0,0,'B',0],penta:[0,0,0,'A']};
// สกิลย่อภาษาไทย (เรียบเรียงเอง)
const AB=Object.fromEntries(`Elise|กลายร่างเป็นแมงมุม ได้เลือด แล้วยิงใยสตันศัตรูที่ทำดาเมจมากสุด
Gnar|ตีครบทุก 3 ครั้งขว้างหิน และตีเร็วขึ้น
Katarina|หมุนฟันศัตรูรอบตัวเป็นเวท แล้วปิดท้ายที่เป้าหมาย
Kayn|พุ่งฟันเป็นเส้นสั้นๆ ถ้าเป็นแนวหลักของ Heartsteel จะกลายเป็นนักฆ่าเมื่อเลือดลด
Kennen|ลดดาเมจที่ได้รับ และช็อตศัตรูที่ติดกันทุกวินาที
Kobuko|ได้เลือดจาก Hype และฮีลตัวเองต่อเนื่อง
Lillia|ฮีลตัวเอง ฟาดศัตรูรอบตัว และทำให้ตีเบาลง
Neeko|ปากระดาษสีใส่เป้าหมาย ฆ่าได้แล้วพลังเวทเพิ่มถาวร
Olaf|ตีแล้วฮีล ใกล้ตายจะฟื้นเต็มและตีเร็ว แต่เลือดสูงสุดค่อยๆ ลด
Sett|เพิ่มเลือดสูงสุด แล้วชกเป้าหมายสองที
Taric|ให้โล่ตัวเองกับเพื่อนใกล้ตัวที่บาดเจ็บ
Varus|ยิงธนูใส่เป้าหมายและตัวที่ติดกัน ทำให้ช้าลง
Yunara|การโจมตียิงลูกพลังเพิ่มไปจนจบไฟต์
Ziggs|การโจมตีมีดาเมจเวทเสริม สกิลปาระเบิดโดนเป้าหมายและรอบข้าง
Zoe|ยิงลูกใส่ศัตรูไกลสุด ดาเมจที่เกินตอนฆ่าจะเด้งไปตัวถัดไป
Annie|ได้โล่ แล้วพ่นไฟเป็นกรวย เผาและลดการฮีล
Ashe|ตีเร็วขึ้นหลายนัดติด แต่ละนัดเป็นห่าธนู
Camille|เป้าหมายตายแล้วเกี่ยวไปตัวถัดไป สกิลเตะกวาดเป็นกรวย
Ezreal|ยิงมาร์ก แล้วจุดระเบิดโดนศัตรูรอบข้าง
Gragas|ฮีลทุกวินาทีและตีมีเวทเสริม ยิ่งมี K/DA 3 ดาวยิ่งแรง
Illaoi|ฮีลตัวเองและฟาดเป็นเส้น ใช้สกิลสะสมชื่อเสียงไปเรื่อยๆ
Jax|ฟาดเป้าหมาย ฮีล และตีเร็วขึ้น ถ้าเปิด EDM จะยิงลำแสงรอบตัวด้วย
Karthus|ระเบิดเวทแบบหน่วงเวลา ถ้าเป้าหมายตายจะใช้ซ้ำแบบเบาลง
Lucian|พุ่งไปช่องใกล้ๆ แล้วยิงสองนัด
Lulu|สลับระหว่างบัฟการโจมตีให้เพื่อน กับให้โล่เพื่อนพร้อมทำดาเมจ
Lux|ยิงลำแสงโดนเป้าหมายและอีกตัว ฆ่าได้แล้วได้มานา
Nasus|วางพื้นที่ที่ฮีลทีมและทำดาเมจศัตรู
Qiyana|พุ่งฟันเป็นเส้น สีของห่วงเปลี่ยนผลเป็นดาเมจ ฮีล มานา หรือเงิน
Renata Glasc|ใส่พิษซ้อนบนเป้าหมายและกระจายไปตัวอื่น ช่วยเร่งปลดล็อก Thresh
Renekton|เพิ่มเลือดสูงสุด แล้วหมุนฟันรอบตัว
Samira|ยิงรัวใส่เป้าหมาย การติดคริทำให้ศัตรูติด Captivated
Seraphine|ส่งโน้ตเพลงใส่เป้าหมายต่อเนื่อง ดาวสูงขึ้นโดนหลายตัวขึ้น
Tristana|ปาระเบิดใส่ 3 ตัวใกล้ๆ ลูกสุดท้ายแรงสุด
Amumu|ฮีลตัวเองและพันผ้าสตันศัตรูใกล้สุด
Bard|เรียกมีปทำดาเมจเวท และมีแตรที่ให้มานาเพิ่ม
Braum|ได้โล่ แล้วทุบสตันศัตรูรอบตัว
Briar|ฮีล เตะขนมใส่ศัตรูไกลแล้วพุ่งตาม จากนั้นตีเร็วและฟันเป็นวง
Draven|ขว้างแผ่นเสียง ทิ้งวังวนที่ทำดาเมจไว้
Ekko|ย้อนดาเมจบางส่วนกลับเป็นเลือด แล้วฟาดเป้าหมาย
Evelynn|วาร์ปไปหลังเป้าหมาย เลือกเป็นเป้าไม่ได้ชั่วครู่ แล้วฟันครึ่งวงกลม
Galio|ได้โล่ และสตันศัตรูที่ตีเขาแรงสุด
K'Sante|ได้โล่ พุ่งชนสตันและผลัก แล้วยั่วศัตรูรอบตัว
Kai'Sa|ตีครบทุกไม่กี่ครั้งยิงมิสไซล์ สกิลเพิ่มความเร็วโจมตีไปจนจบไฟต์
Malzahar|ยิงลำแสง แล้วระเบิดเป็นพื้นที่ ลดต้านเวท
Senna|ยิงและมาร์กเป้าหมาย จุดมาร์กหรือฆ่าตัวที่มาร์กแล้วดาเมจเพิ่ม
Swain|แปลงร่างปีศาจ ได้เลือด และทำดาเมจรอบตัวทุกวินาที
Syndra|ตบลูกใส่เป้าหมายแล้วเด้งไปตัวที่มีไอเทมน้อยสุด
Tibbers|โกรธเมื่อเลือดน้อยหรือ Annie ตาย สกิลให้โล่
Viego|เรียกดาบเสียบเป้าหมาย ฆ่าครบจำนวนแล้วได้ดาบเพิ่ม
Ahri|สะสมไฟจิ้งจอกทุกครั้งที่ใช้สกิลแล้วยิงออกไป เต็มแล้วตีเร็วขึ้น
Alistar|เลือดยิ่งน้อยยิ่งฮีลมาก แล้วทุบให้ศัตรูลอย
Alune|ส่องไฟใส่เป้าหมาย กระจายดาเมจให้ตัวรอบข้าง
Aurora|วาร์ปแล้วยิงเป็นเส้น ศัตรูเลือดมากสุด 2 ตัวโดนหนักกว่า
Garen|ฮีลตัวเอง แล้วปล่อยคลื่นทำดาเมจและทำให้ตีเบาลง
Graves|ตีเร็วขึ้นและพุ่งยิงเป็นกรวย ฆ่าได้แล้วนัดถัดไปแรงขึ้น
Jhin|ความเร็วโจมตีกลายเป็นดาเมจ ช่วงท้ายยิงไกลทั้งสนามและทะลุ
Jinx|ยิงมิสไซล์รัว ยิ่งความเร็วโจมตีสูงยิ่งได้หลายลูก
Kayle|การโจมตีมีเวทเสริม สกิลเรียกดาบตกใส่เป้าหมาย
Leona|ได้โล่ และยิงลำแสงใส่ศัตรูใกล้ๆ ลดต้านเวท
Locke|การโจมตีมาร์กศัตรู สกิลปาตะปูแล้ววาร์ปเข้าหา
Mel|ยิงมิสไซล์กระจายใส่ตัวใกล้สุด ดาเมจเพิ่มขึ้นเรื่อยๆ
Shyvana|ได้โล่ และกลายเป็นมังกรเมื่อเลือดน้อย
Thresh|ฮีลตัวเองและดูดเลือดสูงสุดของศัตรูรอบตัว
Vayne|กลิ้งเมื่อใช้สกิลหรือโดนตี และการโจมตีมีดาเมจจริงเพิ่ม
Wukong|ฮีล แล้วส่งร่างแยกไปขโมยเกราะกับต้านเวท
Xayah|เรียกขนนกพุ่งใส่เป้าหมายและลดเกราะ
Yasuo|พุ่งแทงเป็นเส้น ทุกครั้งที่ 3 งัดเป้าหมายลอยแล้วฟาดลง
Yone|ฟันเป้าหมายกับตัวรอบข้าง แล้วปิดด้วยฟันใหญ่
Yorick|ฮีล และสร้างพื้นที่ทำดาเมจ ท้ายสกิลทำให้ช้า
Yuumi|ปาแผ่นเสียงซ้อนบนเป้าหมาย ลดต้านเวท ซ้อนครบแล้วล้มทับ
Zac|ชาร์จพร้อมฮีล แล้วกระโดดทับให้ศัตรูลอย
Akali K/DA|ไถสเก็ตผ่านแนวศัตรูที่ยาวสุด ตัวที่โดนพ่นสีรับดาเมจเพิ่ม
Akali TD|ฟันเป้าหมายโดยรับดาเมจน้อยลง แล้ววาร์ประเบิดรอบตัว
Aphelios|ตีแล้วได้จักร สกิลยิงกระสุนแตกทะลุและตีเร็วขึ้น
Dr. Mundo|เลือดสูงสุดมากพอแล้วตีมีเวทเสริม สกิลฮีลและทำดาเมจรอบตัว
Gwen|พุ่งสลับเป้าหมาย สกิลตัดเป็นเส้นทะลุศัตรู
Janna|ยิงมังกรใส่ศัตรูใกล้ๆ ช่วงท้ายเรียกพายุโดนทั้งสนาม
Lee Sin|ปล่อยคอมโบที่ยาวขึ้นทุกครั้ง มีดาเมจจริงเสริม
Miss Fortune|ยิงพินบอลเด้งไปมาระหว่างศัตรู
Mordekaiser|ลดดาเมจที่ได้รับ แล้วเรียกกรงเล็บดึงศัตรูเข้ามา
Nidalee|ร่างเสือกระโจนใส่ศัตรู ร่างคนฮีลและขว้างหอก
Nunu|กลิ้งบอลดิสโก้ทับศัตรู ใช้สกิลแต่ละครั้งบอลใหญ่ขึ้น
Pyke|ประหารศัตรูเลือดน้อย สกิลแทงเป็นรูปตัว X
Rell|ให้โล่ตัวเองและเรียกลำโพง เลือดน้อยแล้วขึ้นม้าและฟื้นเต็ม
Taliyah|ปาหินใส่เป้าหมาย ทุกครั้งที่ 3 โต้คลื่นเป็นเส้นให้ศัตรูลอย
Teemo|การโจมตีติดพิษ ตัวที่ตายกลายเป็นซอมบี้ระเบิด
Twisted Fate|ตี 5 ครั้งถัดไปเป็นไพ่เร็วโดน 3 ตัว และได้ไพ่รางวัลต้นไฟต์
Vi|เรียกกำปั้นยักษ์ให้โล่ทีม แล้วทุบเป้าหมายรัว
Vladimir|ดูดเลือดตัวใกล้สุด และมีโคมไฟทำดาเมจทั้งสนามเป็นช่วง
Zeri|พุ่งไปรอบสนามพร้อมยิงเลเซอร์ที่ทะลุเกราะบางส่วน
Baron Nashor|เรียกวงออร์เคสตราและ Riff Herald ออกมาช่วยตี
Rakan|พุ่งเข้าหาศัตรูและปล่อยขนนกเวท ตัวหลักทำให้ศัตรูลอย
Smeech|สะสมจังหวะจากการตี สกิลได้โล่และฟาดแรงตามจังหวะ
Sona|โจมตีปกติไม่ได้ แต่ทำดาเมจและให้โล่เป็นช่วง สกิลสตันศัตรูทั้งสนาม`.split('\n').map(l=>l.split('|')));
// ออกเมนต์: เทียร์จาก TFT Analytics (คำอธิบายไทยและรูปโหลดจาก Riot ตอนเปิดหน้า)
const AGT={P:{S:"Pain into Passion|Baron's Lair|Bronze For Life II|Prismatic Ticket|Hold the Line|The Trait Tree|The Trait Tree+|Three Steps Ahead",A:"Golden Gamble|Golden Gamble+|Golden Gamble++|Shopping Spree|Swiftstriker Crown|Worth the Wait II|Expected Unexpectedness|Component Quest|Buried Treasures III|Mad Science|Sword Overflow|Pandora's Items III|Shimmerscale Essence|Prismatic Destiny+|Wand Overflow|TONS of Stats!|Commerce Core|Invested++|Trait Ladder|Management Track|One Buff Two Buff|Renegade Crown|Renegade Circlet|Nesting Anvils|Nesting Anvils+|Call To Chaos",B:"Retribution|We Stick Together|Comeback Story|Giant and Mighty|Verticality III|Illbeats Crown|Illbeats Circlet|Money Monsoon|Star of the Show|Forged In Strength|Deadlier Caps|Heartsteel Crown|Cheat Code III|Band of Thieves II+|Band of Thieves II++|Radiant Rascal|Radiant Relics|Belt Overflow|Classical Crown|Cloning|Choreographer Circlet|Min-Max|Jeweled Lotus II|Pentakill Crown|Beach Pop Crown|Hitmaker Crown|Soul Awakening|Pyramid Scheme|Hedge Fund|Tactician's Kitchen|Supercombobulator|Booster Box|Sweet Treats|Royalties|True Damage Crown|Strange Duet III|Urf's Grab Bag|Living Forge|Duplicator Deal|Deadlier Blades|Management Track+|Lucky Gloves|Lucky Gloves+",C:"The Golden Egg|Swiftstriker Circlet|Slayer Crown|Slayer Circlet|Jazz Crown|Jazz Circlet|Upward Mobility|Birthday Present|Flexible|Going Long|Unearthed Treasure|Heartsteel Prismatic Tour+|Heartsteel Prismatic Tour|Heartsteel Circlet|Band of Thieves II|Ionic Spark Prismatic Tour+|Ionic Spark Prismatic Tour|Ionic Spark Crown|Ionic Spark Circlet|K/DA Prismatic Tour|K/DA Prismatic Tour+|K/DA Crown|K/DA Circlet|Classical Circlet|Choreographer Crown|Cursed Crown|Luxury Subscription|Pentakill Prismatic Tour+|Pentakill Prismatic Tour|Pentakill Circlet|Beach Pop Circlet|Prismatic Destiny|Hitmaker Circlet|Rock Crown|Rock Circlet|Celestial Blessing III|Level Up!|Arcanist Crown|Arcanist Circlet|Build A Bud|True Damage Prismatic Tour|True Damage Circlet|Investment Strategy II|Invested+|The Immortal Journey"},
G:{S:"High Rolling|Epic Rolldown|Blind Box II|All That Shimmers|Promised Protection|Calculated Loss",A:"Knowledge Download II|Explosive Growth|Explosive Growth+|Slammin'+|Death by a Thousand Cuts|Aim High|Big Grab Bag|Magic Roll|Frontline Foundation|Woven Magic|Light up the Sky|Cry Me A River|All That Shimmers+|Chalice of Power|Glass Cannon II|Patient Study|Cheat Code II|Heroic Grab Bag|Heroic Grab Bag+|Heroic Grab Bag++|Spirit Of Redemption|Exclusive Customization|Replication|Swordsmith II|Salvage Bin|Salvage Bin+|Rare Collection|Submit to the Pit|Cybernetic Uplink|Staffsmith II|Booster Pack|Booster Pack+|Booster Pack++|Portable Forge|Trade Sector|The Drop II|Solo Plate|Spreading Roots|Advanced Loan|Time Skip|Cluttered Mind|Duo Queue",B:"Gold Destiny|Gold Destiny+|Plot Armor|Slammin'|Backline Blueprint|Challenger's Grace|Max Build|Worth the Wait|Solo Leveling|Cognitive Overload|Bronze For Life|Lifeguard on Duty|Verticality II|Fighter Flight II|Infinity Protection|Electrocharge II|Espresso|Makeshift Armor II|Group Hug II|Speedy Double Kill|Our Hearts Aligned|Reunion Show II|Beltsmith II|Bodyguard Training|Caretaker's Favor|Malicious Monetization|Seraphim's Staff|Jeweled Lotus|Battle of the Bands|Pandora's Items II|Pandora's Items II+|Pandora's Items II++|Money Hungry|Money Hungry+|Stakeholder Management|Stakeholder Management+|Know Your Enemy|Randuin's Omen|Warpath|Cooking Pot|Celestial Blessing II|Capital Gains II|Cybernetic Implants|Armed and Generous|Construct a Companion|Big Solo|Trade Sector+|Immortalized in Theater|Tons of Stats!|Strange Duet II|It's Me, Baby|Arcane Viktor-y|NO SCOUT NO PIVOT|Running Wild|Gathering Storm|Gilded Steel|Spreading Roots+|Epoch|Epoch+|Advanced Loan+|Ascension|Zeke's Herald|Zz'Rot Portal|Heart of Steel|Double Trouble|Legion Of Threes|Bonus Gifts|Bonus Gifts+|Champion Airdrop|Good FOURtune|Healing Orbs II|Dig on This",C:"100% Chance of Slay|The Golden Dragon|Pilfer|Dance Party|Birthday Reunion|Hustler|Sacrificial Dummy|Rock All Nite|Small Squad|Clockwork Accelerator|Stats On Stats II|Piñata|Forever Burning Brighter|Hard Bargain|Tibbers! I Can't See the Stage|U.R.F|Investment Strategy|Clear Mind|Armor Stand|reroll.exe|Deathbringer|Late Game Scaling|Early Learnings"},
V:{S:"World Tour|Cheat Code|The Tower|Patience Is A Virtue|The Drop|Twin Guardians",A:"Flowing Tears|Component Buffet|Knowledge Download|Carve a Path|Stand United|Boxing Lessons|Rolling For Days|Electrocharge|Item Grab Bag|Silver Destiny|Silver Destiny+|Silver Destiny++|Slice of Life|Beltsmith|Kingslayer|Crit Rune+|Swordsmith|Slightly Magic Roll|Iron Assets|Bundle o' Shrooms|Marksman Apprentice|Caster Apprentice|Capital Gains|Staffsmith|Tank Apprentice|Missed Connections|Small Grab Bag|Backup Bows|Champ Delivery+|Champ Delivery++|Feeling Lucky+",B:"3/4 Time|4/4 Time|Cognitive Tax|Cognitive Tax+|Branching Out|Branching Out+|Verticality|Fighter Flight|Fighter Apprentice|Team Building|Crafted Crafting|He's Electric|Recombobulator|Makeshift Armor|Silver Spoon|Future Focused|Augmented Power|Young and Wild and Free|Blind Box|Group Hug|Glass Cannon|Forge A Friend|Loaded Dice|Band of Thieves|Kick Start|Reunion Show|Good For Something|Expedition|Caretaker's Ally|Dummify|Partial Ascension|Find Your Center|Latent Forge|Focused Fire|Pandora's Items|Pandora's Bench|Celestial Blessing|Quick Streaks|Keeping Tempo|Strange Duet|Called Shot|Extra Buckles|Late Game Specialist|Champ Delivery|Healing Orbs",C:"Axe Crescendo|One Twos Three|One, Two, Five!|Dancin' n' Prancin'|Bite Marks|Corrosion|Stats On Stats|Punch Line"}};
// ออกเมนต์ที่ไกด์ BunnyMuffins แนะนำรายคอมป์ และสัดส่วนที่ควรหยิบ
const AGC={qiyana:["High Rolling|All That Shimmers","ไอเทม 1-2 ต่อสู้ 1-2 เงิน 1"],kayle:["Death by a Thousand Cuts","ไอเทม 1 เงิน 1 ต่อสู้ 1"],jax:["","ไอเทม 1-2 เงิน 1-2 ต่อสู้ 1 ถ้าได้อาร์ติแฟกต์ให้ Jax หรือ Seraphine จะดีมาก"],draven:["Sword Overflow","ไอเทม 1-2 เงิน 1 ต่อสู้ 1"],aurora:["Promised Protection","เงิน 1 ไอเทม 1-2 ต่อสู้ 1"],vayne:["Royalties","ไอเทม 2-3 เงิน 1 ต่อสู้ 1"],ahri:["","ไอเทม 1-3 เงิน 1 ต่อสู้ 1"],ashe:["All That Shimmers|Death by a Thousand Cuts","ไอเทม 1-2 เงิน 1 ต่อสู้ 1"],jinx:["Bodyguard Training","ไอเทม 1-2 ต่อสู้ 1 เงินไม่เกิน 1"],zeri:["Level Up!","เงิน 1-2 ไอเทม 1 ต่อสู้ 1"],xayah:["Promised Protection|Frontline Foundation","เงิน 1-2 ไอเทม 1-2 ต่อสู้ 1"],viego:["All That Shimmers","ไอเทม 1-2 เงิน 1 ต่อสู้ 1"],beach:["Beach Pop Crown|Beach Pop Circlet","ตราเทรต 1 ไอเทม 1-2 เงิน 1"],jhin:["Bodyguard Training|Spirit Of Redemption","ไอเทม 1-2 ต่อสู้ 1-2 เงิน 1"],hyper:["reroll.exe","ไอเทม 1-2 ต่อสู้ 1-2 เงิน 1"],spark:["Ionic Spark Prismatic Tour","ต่อสู้ 1-2 ไอเทม 1 เงิน 1"]};
