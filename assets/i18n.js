/* ============================================================
   VILLA AMA — internationalisation
   English is the baseline, taken straight from the HTML on load.
   Thai · Chinese (Simplified) · Russian live in the dictionaries below.
   All values are author-controlled constants, so innerHTML is safe.
   ============================================================ */
(() => {
  'use strict';

  const SUPPORTED = ['en', 'th', 'zh', 'ru'];
  const SHORT = { en: 'EN', th: 'ไทย', zh: '中文', ru: 'РУС' };

  const T = {
    /* -------------------------------- THAI -------------------------------- */
    th: {
      'nav.house': 'บ้านพัก', 'nav.explore': 'สำรวจ', 'nav.location': 'ที่ตั้ง', 'nav.enquire': 'สอบถาม',
      'hero.locale': 'ริมหาด · ภูเก็ต · ประเทศไทย',
      'hero.tag': 'ชายฝั่งอันเงียบสงบ ที่สงวนไว้เพื่อคุณเท่านั้น',
      'hero.cta': 'สอบถาม', 'hero.scroll': 'เลื่อนลง',
      'essence.eyebrow': 'ยินดีต้อนรับ',
      'essence.h': 'บ้านพักของคุณตลอดสัปดาห์พร้อมแล้ว<br />ก้าวเข้ามา ผ่อนคลาย<br />และปล่อยให้วันเวลาคลายขอบของมันลง',
      'essence.lead': '“อามา” เป็นคำอ่อนโยนที่ปรากฏอย่างอบอุ่นในหลายภาษา — ในภาษาหนึ่งหมายถึงความรัก อีกภาษาหนึ่งหมายถึงแม่ ชื่อที่เหมาะกับบ้านซึ่งตั้งใจให้รู้สึกเป็นทั้งสองสิ่ง ริมทะเล',
      'arrival.caption': 'ธรณีประตู · ไม้ หิน และร่มเงา',
      'arrival.eyebrow': 'การมาถึง',
      'arrival.h': 'มีคนรอต้อนรับคุณ<br />ตั้งแต่หน้าประตู',
      'arrival.sub': 'โลกเงียบลงในวินาทีที่คุณเลี้ยวออกจากถนน',
      'arrival.p1': 'บ้านหลังยาวต่ำสร้างด้วยไม้วอลนัทและหินปูนตั้งอยู่ในสวน เมื่อก้าวข้ามธรณีประตู เสียงวุ่นวายของการเดินทางก็จางหาย — กระเป๋าถูกหยิบ เครื่องดื่มเย็น ๆ ถูกรินให้ และเสียงคลื่นอยู่แค่เอื้อม',
      'arrival.p2': 'จากตรงนี้ ทุกอย่างได้รับการดูแล ไม่มีอะไรต้องทำ นอกจากพักผ่อน',
      'strip.approach': 'ทางเข้า', 'strip.palms': 'ผ่านแมกไม้',
      'strip.longroom': 'ห้องโถงยาว', 'strip.lookingout': 'มองออกไป', 'strip.terrace': 'ระเบียง',
      'strip.poolside': 'ริมสระ', 'strip.water': 'ผืนน้ำ', 'strip.acrosspool': 'อีกฝั่งของสระ',
      'garage.caption': 'ใต้ตัวบ้าน · ควบคุมอุณหภูมิ',
      'garage.eyebrow': 'ใต้ดิน',
      'garage.h': 'โรงจอดรถ<br />ใต้ดินส่วนตัว',
      'garage.sub': 'มาถึงโดยไม่มีใครเห็น และทิ้งถนนไว้เบื้องหลัง',
      'garage.p1': 'ใต้เรือนพัก โรงจอดรถส่วนตัวที่เย็นสบายต้อนรับคุณอย่างมิดชิด รถถูกเก็บไว้อย่างใกล้ชิดและปกปิด ทางเข้าเรียบง่าย — เพื่อให้สิ่งเดียวที่ต้อนรับแขกของคุณคือตัวบ้านเอง',
      'pool.eyebrow': 'สระน้ำนิ่ง',
      'pool.quote': 'สระน้ำผืนเดียวราบเรียบดั่งกระจกใจกลางบ้าน — และพ้นไปคือทิวมะพร้าว หาดทราย และทะเลอันดามัน',
      'house.caption': 'เรือนนั่งเล่น · เปิดสู่สวน',
      'house.eyebrow': 'ตัวบ้าน',
      'house.h': 'สี่เรือนพัก<br />หนึ่งสระน้ำนิ่ง',
      'house.sub': 'ทันสมัย ผ่อนคลาย และสร้างมาเพื่อใช้ชีวิตอย่างเนิบช้า',
      'house.p1': 'เรือนพักสี่หลังเปิดออกสู่ผืนน้ำ สถาปัตยกรรมผ่านการคิดมาอย่างดีและไม่อึกทึก: ชายคาลึก เส้นขอบฟ้ายาว ห้องที่เปิดออกสู่สวนและทะเลเบื้องหลังได้ทั้งหมด',
      'house.p2': 'งานไม้วอลนัท หินปูนอุ่นไอแดด ผ้าลินินสีทราย ความหรูหราที่นี่ไม่ป่าวประกาศ — แต่สัมผัสได้ ในความเงียบและความใส่ใจทุกรายละเอียด',
      'setting.eyebrow': 'ผืนแผ่นดิน',
      'setting.h': 'คฤหาสน์ส่วนตัวที่<br />ทิวมะพร้าวจรดทะเลอันดามัน',
      'setting.quote': 'เวลาที่เป็นของคุณอย่างแท้จริง ข้างทะเลที่ไม่เรียกร้องสิ่งใด',
      'bedrooms.eyebrow': 'ห้องนอน',
      'bedrooms.h': 'เจ็ดห้องนอน<br />ทุกห้องเปิดรับแสง',
      'bedrooms.lead': 'ห้องนอนเจ็ดห้องเรียงรอบสวนและสระน้ำ — ผ้าลินินสีทราย ห้องน้ำหินอ่อน ห้องที่เปิดออกสู่อากาศได้ทั้งหมด ทั้งบ้านรองรับได้ถึงสิบสี่คน เป็นของคุณเพียงผู้เดียว',
      'bedrooms.cap.a': 'หันหน้าสู่สระ · เปิดรับแสงยามเช้า',
      'bedrooms.cap.b': 'หันหน้าสู่สวน · โอบล้อมด้วยความเขียวขจี',
      'bedrooms.cap.c': 'ห้องเตียงคู่ · เหมาะสำหรับครอบครัว',
      'bedrooms.cap.d': 'เหนือยอดไม้ · วิวกว้างเหนือสวน',
      'bedrooms.cap.e': 'ห้องน้ำหิน · แสงธรรมชาติ',
      'bedrooms.cap.f': 'ชั้นบนส่วนตัว เงียบสงบเหนือตัวบ้าน',
      'service.eyebrow': 'พร้อมรับใช้',
      'service.h': 'มีพนักงานประจำตลอดเวลา<br />ไม่มีสิ่งใดต้องกังวล นอกจากการพักผ่อน',
      'service.lead': 'ทีมงานเต็มรูปแบบประจำอยู่ตลอดการเข้าพักของคุณ — เงียบ ใส่ใจ และปรากฏตัวเฉพาะเมื่อจำเป็น',
      'service.l1.t': 'เชฟส่วนตัว',
      'service.l1.d': 'เมนูตามใจคุณ — อาหารเช้าบนระเบียง มื้อค่ำริมสระ หรืออะไรก็ตามที่วันนั้นต้องการ',
      'service.l2.t': 'แม่บ้านดูแลทุกวัน',
      'service.l2.d': 'ห้องได้รับการจัดใหม่ทุกวัน บ้านสะอาดสงบงามตั้งแต่ต้นจนจบ',
      'service.l3.t': 'ทีมงานประจำบ้าน',
      'service.l3.d': 'ผู้จัดการและพนักงานพร้อมให้บริการตลอดยี่สิบสี่ชั่วโมง ดูแลทุกรายละเอียดของการเข้าพัก',
      'service.l4.t': 'สุขุมโดยธรรมชาติ',
      'service.l4.d': 'ปรากฏเมื่อจำเป็น ล่องหนเมื่อไม่ต้องการ ความเป็นส่วนตัวคือมารยาทที่เรามอบให้',
      'daynight.eyebrow': 'จากรุ่งสางถึงราตรี',
      'daynight.h': 'บ้านหลังเดิม<br />ในห้วงเวลาที่ต่างกัน',
      'daynight.firstlight': 'แสงแรก', 'daynight.golden': 'ยามเย็นสีทอง', 'daynight.afterdark': 'หลังพลบค่ำ', 'daynight.midnight': 'เที่ยงคืน',
      'stillness.eyebrow': 'ความนิ่งงัน',
      'stillness.quote': 'พูดให้น้อย แต่ลึกซึ้งให้มาก<br />มีเพียงท้องทะเล และความเงียบงัน',
      'explore.eyebrow': 'สำรวจ',
      'explore.h': 'เกาะแห่งนี้ ยามที่คุณ<br />อยากลุกจากริมสระ',
      'explore.lead': 'วิลล่าอามายังคงความเงียบสงบของตนเองบนชายฝั่งตะวันตก ทว่าภูเก็ตอยู่ไม่ไกล — เมืองเก่าเพียงยี่สิบนาที และชายฝั่งของวัด แหลม และเกาะแก่งรออยู่เบื้องหน้า ผู้จัดการบ้านพร้อมจัดรถและคนขับให้คุณทุกเมื่อ',
      'explore.oldtown.time': '20 นาที', 'explore.oldtown.t': 'เมืองเก่าภูเก็ต',
      'explore.oldtown.d': 'ถนนชิโน-โปรตุกีสสีพาสเทล ร้านกาแฟและแกลเลอรี — ประวัติศาสตร์ของเกาะ ห่างจากหน้าประตูเพียงยี่สิบนาที',
      'explore.buddha.time': '30 นาที', 'explore.buddha.t': 'พระใหญ่',
      'explore.buddha.d': 'พระพุทธรูปหินอ่อนสูง 45 เมตรบนเขานาคเกิด พร้อมทิวทัศน์ทางใต้ของเกาะทอดยาวอยู่เบื้องล่าง',
      'explore.chalong.time': '25 นาที', 'explore.chalong.t': 'วัดฉลอง',
      'explore.chalong.d': 'วัดที่ศักดิ์สิทธิ์ที่สุดของภูเก็ต — วิหารปิดทองและเจดีย์หลายชั้น สงบแม้ในยามที่เกาะคึกคัก',
      'explore.promthep.time': '35 นาที', 'explore.promthep.t': 'แหลมพรหมเทพ',
      'explore.promthep.d': 'ปลายสุดทางใต้ของเกาะ และพระอาทิตย์ตกที่เป็นที่รักที่สุด — ทะเลอันดามันพับแสงทองลงสู่ขอบฟ้า',
      'explore.kata.time': '15 นาที', 'explore.kata.t': 'หาดกะตะและกมลา',
      'explore.kata.d': 'อ่าวทรายนุ่มเหมาะแก่การว่ายน้ำตลอดชายฝั่งตะวันตก — หาดทรายทอดยาวสำหรับบ่ายอันเอื่อยเฉื่อย',
      'explore.phangnga.time': 'ทริปหนึ่งวัน', 'explore.phangnga.t': 'อ่าวพังงา',
      'explore.phangnga.d': 'เกาะหินปูนผุดขึ้นชันจากผืนน้ำสีหยก — โดยเรือหางยาวส่วนตัวหรือเรือยอชต์ หนึ่งวันท่ามกลางเขาหินปูน',
      'reviews.eyebrow': 'ประสบการณ์ของแขก',
      'reviews.h': 'สิ่งที่แขกของเรา<br />นำกลับบ้านไปด้วย',
      'reviews.count': '/ 5 · 87 รีวิว',
      'reviews.r1.from': 'สหราชอาณาจักร',
      'reviews.r1.q': '“สัปดาห์ที่ผ่อนคลายที่สุดเท่าที่เคยมีมา เชฟจำความชอบของเราได้ทุกอย่างตั้งแต่วันที่สอง และบ้านรู้สึกเป็นของเราเพียงผู้เดียว เราวางแผนจะกลับมาอีกแล้ว”',
      'reviews.r2.from': 'รัสเซีย',
      'reviews.r2.q': '“ความเป็นส่วนตัว ทะเล และระดับการบริการที่เราคาดไม่ถึง โรงจอดรถใต้ดินเป็นรายละเอียดที่ใส่ใจ ภาพถ่ายไม่อาจถ่ายทอดความงามของสระยามค่ำคืนได้เลย”',
      'reviews.r3.from': 'สิงคโปร์',
      'reviews.r3.q': '“เราเช่าทั้งบ้านสำหรับครอบครัวสามรุ่น สิบสี่คน แต่ไม่เคยรู้สึกแออัดเลยสักครั้ง ทีมงานคาดการณ์ทุกอย่างล่วงหน้า ไร้ที่ติ”',
      'reviews.r4.from': 'ฝรั่งเศส',
      'reviews.r4.q': '“การจองตรงกับวิลล่าง่ายดายและคุ้มค่ากว่าตัวแทนมาก พวกเขาจัดคนขับ วันบนเรือยอชต์ มื้อค่ำใต้แสงดาวให้เรา ยอดเยี่ยมเหนือคำบรรยาย”',
      'reviews.disclaimer': 'ย่อชื่อแขกเพื่อความเป็นส่วนตัว',
      'location.eyebrow': 'ที่ตั้ง',
      'location.h': 'บนชายฝั่งตะวันตกของภูเก็ต ที่ซึ่งวันสิ้นสุดลงในทะเล',
      'location.p': 'วิลล่าอามาตั้งอยู่บนชายฝั่งอันดามัน — หาดส่วนตัวบนฝั่งตะวันตกอันเงียบสงบของภูเก็ต ที่ซึ่งอาทิตย์ตกเหนือผืนน้ำนิ่ง และหาดทรายอยู่ห่างจากหน้าประตูเพียงไม่กี่ก้าว เมืองภูเก็ตอยู่ลึกเข้าไปยี่สิบนาที ส่วนสนามบินนานาชาติราวสี่สิบห้านาที',
      'location.k1': 'สถานที่', 'location.k2': 'ชายฝั่ง', 'location.v2': 'อันดามัน หันหน้าทางตะวันตก',
      'location.k3': 'เมืองภูเก็ต', 'location.v3': '20 นาที', 'location.k4': 'พิกัด',
      'book.eyebrow': 'จองการเข้าพัก',
      'book.h': 'จองตรง คุ้มค่าที่สุดเสมอ',
      'book.badge': '★ รับประกันราคาต่ำสุด · จองตรง',
      'book.official': 'เว็บไซต์ทางการ',
      'book.directH': 'จองตรงกับวิลล่าอามา แล้วจ่ายน้อยกว่า',
      'book.perk1': 'ไม่มีค่าคอมมิชชันตัวแทน — ราคาต่อคืนถูกกว่า',
      'book.perk2': 'ติดต่อผู้จัดการบ้านได้โดยตรง',
      'book.perk3': 'เลือกวันได้ก่อนใคร พร้อมข้อเสนอสำหรับการพักยาว',
      'book.directBtn': 'จองตรง →', 'book.hint': 'เราตอบกลับภายในหนึ่งวัน',
      'book.also': 'มีให้จองบนแพลตฟอร์มอื่นด้วย',
      'book.rate.superb': 'ยอดเยี่ยม', 'book.rate.exceptional': 'เหนือความคาดหมาย', 'book.rate.excellent': 'ดีเยี่ยม', 'book.rate.guest': 'แขกชื่นชอบ',
      'book.viewBtn': 'ดู →', 'book.reviewsBtn': 'รีวิว →',
      'book.soft': 'ลิงก์รายการจะมาเร็ว ๆ นี้ เพื่อราคาที่ดีที่สุด โปรดสอบถามกับเราโดยตรง',
      'enquire.eyebrow': 'สอบถาม', 'enquire.h': 'เช่าทั้งหลัง',
      'enquire.lead': 'บอกเราว่าคุณอยากมาเมื่อไรและเดินทางกันกี่คน เราจะดูแลส่วนที่เหลือเอง',
      'enquire.direct': 'ติดต่อโดยตรง &mdash; <a href="mailto:stay@villaama.com">stay@villaama.com</a>',
      'form.name': 'ชื่อ', 'form.name.ph': 'ชื่อของคุณ', 'form.email': 'อีเมล',
      'form.arrive': 'วันเข้าพัก', 'form.depart': 'วันออก', 'form.guests': 'จำนวนผู้เข้าพัก', 'form.occasion': 'โอกาส',
      'form.occ.escape': 'พักผ่อนอย่างสงบ', 'form.occ.family': 'วันหยุดครอบครัว', 'form.occ.friends': 'กลุ่มเพื่อน เช่าทั้งหลัง', 'form.occ.celebration': 'งานฉลอง', 'form.occ.other': 'อื่น ๆ',
      'form.message': 'ข้อความ', 'form.message.ph': 'สิ่งที่อยากให้เราทราบ', 'form.send': 'ส่งคำสอบถาม', 'form.reply': 'เราตอบกลับภายในหนึ่งวัน',
      'footer.tagline': 'วิลล่าริมหาดส่วนตัว มีเพียงท้องทะเล และความเงียบงัน',
      'footer.visit': 'ที่ตั้ง', 'footer.fromtown': 'ห่างจากเมืองภูเก็ต 20 นาที',
      'footer.enquiries': 'ติดต่อสอบถาม', 'footer.enquireLink': 'แบบฟอร์มสอบถาม', 'footer.bookLink': 'จองตรง — ราคาดีที่สุด', 'footer.reply': 'เราตอบกลับภายในหนึ่งวัน',
      'footer.rights': '© วิลล่าอามา · ภูเก็ต ประเทศไทย',
      'chat.line': 'ไลน์', 'chat.msg': 'เมสเซนเจอร์',
    },

    /* ----------------------------- CHINESE (SIMPLIFIED) ----------------------------- */
    zh: {
      'nav.house': '别墅', 'nav.explore': '探索', 'nav.location': '位置', 'nav.enquire': '咨询',
      'hero.locale': '海滨 · 普吉岛 · 泰国',
      'hero.tag': '一片静谧海岸，只为您而留。',
      'hero.cta': '咨询', 'hero.scroll': '向下滚动',
      'essence.eyebrow': '欢迎',
      'essence.h': '为期一周的家，已为您备好。<br />走进来，慢下来，<br />让日子卸下棱角。',
      'essence.lead': '“Ama”是一个柔和而开阔的词，在许多语言中温暖地回响——一种语言里它意为爱，另一种里意为母亲。这正适合一栋意在让人同时感受这两者的海边之家。',
      'arrival.caption': '门槛 · 木、石与树荫',
      'arrival.eyebrow': '抵达',
      'arrival.h': '一踏入门口，<br />便有人相迎。',
      'arrival.sub': '当您驶离公路的那一刻，世界便安静下来。',
      'arrival.p1': '一栋以胡桃木与石灰石筑成的低长居所静卧于花园之中。跨过门槛，旅途的喧嚣随之消散——行李有人接过，冷饮已为您斟上，海声近在耳畔。',
      'arrival.p2': '从此刻起，一切自有安排。您无需做任何事，只管安住。',
      'strip.approach': '入口小径', 'strip.palms': '穿过棕榈',
      'strip.longroom': '长厅', 'strip.lookingout': '远眺', 'strip.terrace': '露台',
      'strip.poolside': '泳池畔', 'strip.water': '水面', 'strip.acrosspool': '池的另一端',
      'garage.caption': '宅邸之下 · 恒温',
      'garage.eyebrow': '地下',
      'garage.h': '私人<br />地下车库',
      'garage.sub': '悄然抵达，把公路抛在身后。',
      'garage.p1': '在各栋楼阁之下，一处清凉私密的车库不动声色地迎接您。座驾被妥善遮蔽地停放于近旁，入口低调——于是迎接宾客的，唯有别墅本身。',
      'pool.eyebrow': '静谧泳池',
      'pool.quote': '一池如镜的静水居于宅邸中央——池外，是棕榈、沙滩与安达曼海。',
      'house.caption': '起居楼阁 · 向花园敞开',
      'house.eyebrow': '别墅',
      'house.h': '四座楼阁，<br />一池静水。',
      'house.sub': '现代、从容，为缓慢的生活而建。',
      'house.p1': '四座楼阁向水面敞开。建筑考究而不喧哗：深远的屋檐、绵长的地平线，房间可完全向花园与远处的大海开启。',
      'house.p2': '胡桃木细工、被阳光晒暖的石灰石、沙色的亚麻。这里的奢华无需声张——它在静默与每一处细节的用心中被感知。',
      'setting.eyebrow': '环境',
      'setting.h': '一处私人庄园，<br />棕榈在此与安达曼海相会。',
      'setting.quote': '真正属于您的时光，伴着一片无所求于您的大海。',
      'bedrooms.eyebrow': '卧室',
      'bedrooms.h': '七间卧室，<br />皆向光而开。',
      'bedrooms.lead': '七间卧室环绕花园与泳池而布——沙色的亚麻、石材浴室、可完全向空气敞开的房间。整栋别墅可容纳至多十四人，专属于您。',
      'bedrooms.cap.a': '面向泳池 · 迎接晨光',
      'bedrooms.cap.b': '面向花园 · 满目苍翠',
      'bedrooms.cap.c': '双床房 · 为家庭而设',
      'bedrooms.cap.d': '树梢之上 · 俯瞰花园',
      'bedrooms.cap.e': '石材浴室 · 自然采光',
      'bedrooms.cap.f': '私属上层，静居于宅邸之上',
      'service.eyebrow': '常驻服务',
      'service.h': '全程有人照料。<br />除了享受时光，别无所求。',
      'service.lead': '整支管家团队在您入住期间常驻于此——安静、细致，仅在需要时出现。',
      'service.l1.t': '私人厨师',
      'service.l1.d': '菜单随您喜好——露台上的早餐、泳池边的晚宴，无论这一天想要什么。',
      'service.l2.t': '每日客房整理',
      'service.l2.d': '房间每日焕新；宅邸自始至终保持宁静而无瑕。',
      'service.l3.t': '常驻管家团队',
      'service.l3.d': '经理与员工全天候待命，照料入住的每一处细节。',
      'service.l4.t': '天性低调',
      'service.l4.d': '需要时在场，不需要时隐形。私密，是我们奉上的礼遇。',
      'daynight.eyebrow': '从破晓到夜幕',
      'daynight.h': '同一栋宅邸，<br />不同的时刻。',
      'daynight.firstlight': '晨曦', 'daynight.golden': '黄金时刻', 'daynight.afterdark': '入夜', 'daynight.midnight': '午夜',
      'stillness.eyebrow': '静物',
      'stillness.quote': '言少，意深。<br />唯有大海，别无其他。',
      'explore.eyebrow': '探索',
      'explore.h': '当您想离开泳池时，<br />这座岛在等候。',
      'explore.lead': '阿玛别墅在西海岸独享一份静谧，而普吉岛近在咫尺——老城仅二十分钟车程，远处更有寺庙、海岬与岛屿绵延的海岸线。您的管家可随时为您安排车辆与司机。',
      'explore.oldtown.time': '20 分钟', 'explore.oldtown.t': '普吉老城',
      'explore.oldtown.d': '粉彩色的中葡式街区、咖啡馆与画廊——岛屿的历史，距门前仅二十分钟。',
      'explore.buddha.time': '30 分钟', 'explore.buddha.t': '大佛',
      'explore.buddha.d': '矗立于奈罕山上的 45 米大理石坐佛，岛屿南部尽收眼底。',
      'explore.chalong.time': '25 分钟', 'explore.chalong.t': '查龙寺',
      'explore.chalong.d': '普吉最受尊崇的寺庙——鎏金殿堂与层叠宝塔，即便岛上喧嚣，这里依旧宁静。',
      'explore.promthep.time': '35 分钟', 'explore.promthep.t': '神仙半岛',
      'explore.promthep.d': '岛屿的最南端，也是最受钟爱的日落——安达曼海将金光折入地平线。',
      'explore.kata.time': '15 分钟', 'explore.kata.t': '卡塔与卡马拉海滩',
      'explore.kata.d': '西海岸柔软宜泳的海湾——绵长的沙滩，正适合慵懒的午后。',
      'explore.phangnga.time': '一日游', 'explore.phangnga.t': '攀牙湾',
      'explore.phangnga.d': '石灰岩岛屿自翡翠色海水中陡然耸立——乘私人长尾船或游艇，于群峰间度过一日。',
      'reviews.eyebrow': '宾客体验',
      'reviews.h': '宾客们<br />带回家的，是什么。',
      'reviews.count': '/ 5 · 87 条评价',
      'reviews.r1.from': '英国',
      'reviews.r1.q': '“这是我们度过的最放松的一周。第二天起，厨师便记住了我们每一项喜好，整栋别墅仿佛只属于我们。我们已经在计划再来了。”',
      'reviews.r2.from': '俄罗斯',
      'reviews.r2.q': '“私密、大海，以及我们未曾预料的服务水准。地下车库是个贴心的设计。照片完全无法呈现夜晚泳池的美。”',
      'reviews.r3.from': '新加坡',
      'reviews.r3.q': '“我们一家三代包下了整栋别墅。十四个人，却从未觉得拥挤。团队预见了一切。无可挑剔。”',
      'reviews.r4.from': '法国',
      'reviews.r4.q': '“直接向别墅预订既轻松，又远比中介划算。他们为我们安排了司机、一日游艇与星空下的晚宴。妙不可言。”',
      'reviews.disclaimer': '为保护隐私，宾客姓名已作简写。',
      'location.eyebrow': '位置',
      'location.h': '在普吉岛的西岸，白昼在此沉入大海。',
      'location.p': '阿玛别墅坐落于安达曼海岸——位于普吉岛宁静西侧的一片私人海滨，夕阳沉入静水，沙滩离门前不过数步之遥。普吉镇向内陆二十分钟，国际机场约四十五分钟。',
      'location.k1': '地点', 'location.k2': '海岸', 'location.v2': '安达曼海，面朝西方',
      'location.k3': '普吉镇', 'location.v3': '20 分钟', 'location.k4': '坐标',
      'book.eyebrow': '预订入住',
      'book.h': '官网直订，始终最优惠。',
      'book.badge': '★ 最低价保证 · 官网直订',
      'book.official': '官方网站',
      'book.directH': '直接向阿玛别墅预订，享更低价格。',
      'book.perk1': '免中介佣金——每晚价格更低',
      'book.perk2': '与您的管家直接联系',
      'book.perk3': '优先选择日期，并享长住优惠',
      'book.directBtn': '官网直订 →', 'book.hint': '我们将于一日内回复。',
      'book.also': '亦可在以下平台预订',
      'book.rate.superb': '超棒', 'book.rate.exceptional': '卓越', 'book.rate.excellent': '优秀', 'book.rate.guest': '宾客之选',
      'book.viewBtn': '查看 →', 'book.reviewsBtn': '评价 →',
      'book.soft': '平台链接即将上线。如需最优价格，请直接向我们咨询。',
      'enquire.eyebrow': '咨询', 'enquire.h': '包下整栋别墅。',
      'enquire.lead': '告诉我们您想何时到来、几位同行，其余交由我们打理。',
      'enquire.direct': '直接联系 &mdash; <a href="mailto:stay@villaama.com">stay@villaama.com</a>',
      'form.name': '姓名', 'form.name.ph': '您的姓名', 'form.email': '电子邮箱',
      'form.arrive': '入住日期', 'form.depart': '离店日期', 'form.guests': '宾客人数', 'form.occasion': '出行目的',
      'form.occ.escape': '静谧之旅', 'form.occ.family': '家庭度假', 'form.occ.friends': '好友同行，包下整栋', 'form.occ.celebration': '庆典', 'form.occ.other': '其他',
      'form.message': '留言', 'form.message.ph': '任何想让我们知道的事。', 'form.send': '发送咨询', 'form.reply': '我们将于一日内回复。',
      'footer.tagline': '一栋私人海滨别墅。唯有大海，别无其他。',
      'footer.visit': '位置', 'footer.fromtown': '距普吉镇 20 分钟',
      'footer.enquiries': '咨询', 'footer.enquireLink': '咨询表单', 'footer.bookLink': '官网直订 — 最优价格', 'footer.reply': '我们将于一日内回复。',
      'footer.rights': '© 阿玛别墅 · 泰国普吉岛',
      'chat.line': 'LINE', 'chat.msg': 'Messenger',
    },

    /* -------------------------------- RUSSIAN -------------------------------- */
    ru: {
      'nav.house': 'Вилла', 'nav.explore': 'Окрестности', 'nav.location': 'Расположение', 'nav.enquire': 'Запрос',
      'hero.locale': 'Первая линия · Пхукет · Таиланд',
      'hero.tag': 'Тихий берег, что хранится лишь для вас.',
      'hero.cta': 'Запрос', 'hero.scroll': 'Вниз',
      'essence.eyebrow': 'Добро пожаловать',
      'essence.h': 'Ваш дом на неделю готов.<br />Войдите, замедлитесь —<br />и пусть дни теряют свои края.',
      'essence.lead': '«Ama» — мягкое, открытое слово, тепло звучащее во многих языках: в одном оно значит «любовь», в другом — «мать». Подходящее имя для дома, который хочет быть и тем, и другим — у самого моря.',
      'arrival.caption': 'Порог · дерево, камень и тень',
      'arrival.eyebrow': 'Прибытие',
      'arrival.h': 'Вас встречают<br />у самых дверей.',
      'arrival.sub': 'Мир затихает в тот миг, когда вы сворачиваете с дороги.',
      'arrival.p1': 'Длинный низкий дом из ореха и известняка утопает в саду. Переступите порог — и шум дороги растворяется: багаж принят, прохладный напиток налит, шум моря уже слышен.',
      'arrival.p2': 'Отныне обо всём позаботятся. Остаётся лишь одно — отдыхать.',
      'strip.approach': 'Подъезд', 'strip.palms': 'Сквозь пальмы',
      'strip.longroom': 'Длинный зал', 'strip.lookingout': 'Взгляд наружу', 'strip.terrace': 'Терраса',
      'strip.poolside': 'У бассейна', 'strip.water': 'Вода', 'strip.acrosspool': 'Через бассейн',
      'garage.caption': 'Под домом · с климат-контролем',
      'garage.eyebrow': 'Под землёй',
      'garage.h': 'Частный<br />подземный гараж.',
      'garage.sub': 'Прибыть незамеченным и оставить дорогу позади.',
      'garage.p1': 'Под павильонами вас незаметно принимает прохладный частный гараж. Автомобили стоят рядом и укрыты, въезд скрыт от глаз — так что гостей встречает лишь сам дом.',
      'pool.eyebrow': 'Тихий бассейн',
      'pool.quote': 'Единственный зеркально-гладкий бассейн в сердце дома — а за ним пальмы, песок и Андаманское море.',
      'house.caption': 'Жилой павильон · открыт в сад',
      'house.eyebrow': 'Вилла',
      'house.h': 'Четыре павильона,<br />один тихий бассейн.',
      'house.sub': 'Современно, неспешно и создано для медленной жизни.',
      'house.p1': 'Четыре павильона раскрываются к воде. Архитектура продумана и ничто не кричит: глубокие свесы крыш, длинные горизонты, комнаты, целиком открытые в сад и к морю за ним.',
      'house.p2': 'Ореховая столярка, согретый солнцем известняк, лён цвета песка. Роскошь здесь не объявляют — её чувствуют, в тишине и заботе о каждой детали.',
      'setting.eyebrow': 'Окружение',
      'setting.h': 'Частное поместье там, где<br />пальмы встречают Андаманское море.',
      'setting.quote': 'Время, что принадлежит вам, у моря, которое ничего от вас не требует.',
      'bedrooms.eyebrow': 'Спальни',
      'bedrooms.h': 'Семь спален,<br />и каждая открыта свету.',
      'bedrooms.lead': 'Семь спален расположены вокруг сада и бассейна — лён цвета песка, каменные ванные, комнаты, целиком открытые воздуху. Весь дом вмещает до четырнадцати человек и принадлежит только вам.',
      'bedrooms.cap.a': 'К бассейну · навстречу утреннему свету',
      'bedrooms.cap.b': 'В сад · в обрамлении зелени',
      'bedrooms.cap.c': 'Комната с двумя кроватями · для семьи',
      'bedrooms.cap.d': 'Над кронами · долгие виды на сад',
      'bedrooms.cap.e': 'Каменные ванные · естественный свет',
      'bedrooms.cap.f': 'Отдельный верхний этаж, в тиши над домом',
      'service.eyebrow': 'Всегда рядом',
      'service.h': 'Персонал всегда на месте.<br />От вас — лишь наслаждаться днями.',
      'service.lead': 'Полная команда дома живёт здесь на протяжении всего вашего пребывания — тихая, внимательная, появляющаяся лишь тогда, когда нужна.',
      'service.l1.t': 'Личный шеф-повар',
      'service.l1.d': 'Меню по вашему вкусу — завтрак на террасе, ужин у бассейна, что бы ни просил этот день.',
      'service.l2.t': 'Ежедневная уборка',
      'service.l2.d': 'Комнаты обновляют каждый день; дом остаётся спокойным и безупречным от начала до конца.',
      'service.l3.t': 'Команда дома рядом',
      'service.l3.d': 'Управляющий и персонал доступны круглосуточно, заботясь о каждой детали пребывания.',
      'service.l4.t': 'Деликатность по натуре',
      'service.l4.d': 'Рядом, когда нужно, незримы, когда нет. Приватность мы предлагаем как любезность.',
      'daynight.eyebrow': 'От рассвета до тьмы',
      'daynight.h': 'Тот же дом —<br />иной час.',
      'daynight.firstlight': 'Первый свет', 'daynight.golden': 'Золотой час', 'daynight.afterdark': 'После заката', 'daynight.midnight': 'Полночь',
      'stillness.eyebrow': 'Тишина',
      'stillness.quote': 'Меньше слов — больше смысла.<br />Море — и почти ничего больше.',
      'explore.eyebrow': 'Окрестности',
      'explore.h': 'Остров — для тех мгновений,<br />когда хочется уйти от бассейна.',
      'explore.lead': 'Вилла Ama хранит свою тишину на западном побережье, и всё же Пхукет совсем рядом — старый город всего в двадцати минутах, а за ним побережье храмов, мысов и островов. Управляющий домом организует автомобиль с водителем в любой момент.',
      'explore.oldtown.time': '20 минут', 'explore.oldtown.t': 'Старый город Пхукета',
      'explore.oldtown.d': 'Пастельные китайско-португальские улицы, кофейни и галереи — история острова в двадцати минутах от порога.',
      'explore.buddha.time': '30 минут', 'explore.buddha.t': 'Большой Будда',
      'explore.buddha.d': 'Мраморная статуя высотой 45 метров на холмах Наккерд, у её подножия — весь юг острова.',
      'explore.chalong.time': '25 минут', 'explore.chalong.t': 'Ват Чалонг',
      'explore.chalong.d': 'Самый почитаемый храм Пхукета — золочёные залы и многоярусная пагода, спокойные даже когда остров шумит.',
      'explore.promthep.time': '35 минут', 'explore.promthep.t': 'Мыс Промтеп',
      'explore.promthep.d': 'Южная оконечность острова и его самый любимый закат — Андаманское море складывает золото в горизонт.',
      'explore.kata.time': '15 минут', 'explore.kata.t': 'Пляжи Ката и Камала',
      'explore.kata.d': 'Мягкие бухты для купания вдоль западного берега — длинные песчаные дуги для праздного дня.',
      'explore.phangnga.time': 'На целый день', 'explore.phangnga.t': 'Залив Пханг Нга',
      'explore.phangnga.d': 'Известняковые острова отвесно встают из нефритовой воды — на частной лодке или яхте, день среди карстов.',
      'reviews.eyebrow': 'Впечатления гостей',
      'reviews.h': 'Что наши гости<br />увозят с собой домой.',
      'reviews.count': '/ 5 · 87 отзывов',
      'reviews.r1.from': 'Великобритания',
      'reviews.r1.q': '«Самая спокойная неделя в нашей жизни. Шеф запомнил все наши предпочтения уже ко второму дню, и дом ощущался только нашим. Мы уже планируем вернуться».',
      'reviews.r2.from': 'Россия',
      'reviews.r2.q': '«Уединение, море и уровень сервиса, которого мы не ожидали. Подземный гараж — продуманная деталь. Фотографии не передают и доли красоты бассейна ночью».',
      'reviews.r3.from': 'Сингапур',
      'reviews.r3.q': '«Мы сняли весь дом для трёх поколений семьи. Нас было четырнадцать — и ни разу не было тесно. Команда предугадывала всё. Безупречно».',
      'reviews.r4.from': 'Франция',
      'reviews.r4.q': '«Бронировать напрямую у виллы было легко и куда выгоднее, чем через агентства. Нам организовали водителей, день на яхте, ужин под звёздами. Великолепно».',
      'reviews.disclaimer': 'Имена гостей сокращены ради приватности.',
      'location.eyebrow': 'Расположение',
      'location.h': 'На западном берегу Пхукета, где день завершается в море.',
      'location.p': 'Вилла Ama стоит на Андаманском побережье — частный пляж на тихой западной стороне Пхукета, где солнце садится над спокойной водой, а песок в нескольких неспешных шагах от двери. До города Пхукет двадцать минут вглубь острова, до международного аэропорта — около сорока пяти.',
      'location.k1': 'Место', 'location.k2': 'Побережье', 'location.v2': 'Андаманское, к западу',
      'location.k3': 'Город Пхукет', 'location.v3': '20 минут', 'location.k4': 'Координаты',
      'book.eyebrow': 'Забронировать',
      'book.h': 'Напрямую — всегда выгоднее.',
      'book.badge': '★ Гарантия лучшей цены · бронируйте напрямую',
      'book.official': 'Официальный сайт',
      'book.directH': 'Бронируйте напрямую у виллы Ama и платите меньше.',
      'book.perk1': 'Без агентской комиссии — ниже цена за ночь',
      'book.perk2': 'Прямая связь с управляющим домом',
      'book.perk3': 'Первый выбор дат и предложения для долгого пребывания',
      'book.directBtn': 'Бронировать напрямую →', 'book.hint': 'Ответим в течение дня.',
      'book.also': 'Также доступно на',
      'book.rate.superb': 'Превосходно', 'book.rate.exceptional': 'Исключительно', 'book.rate.excellent': 'Отлично', 'book.rate.guest': 'Выбор гостей',
      'book.viewBtn': 'Открыть →', 'book.reviewsBtn': 'Отзывы →',
      'book.soft': 'Ссылки на площадки появятся скоро. За лучшей ценой обращайтесь к нам напрямую.',
      'enquire.eyebrow': 'Запрос', 'enquire.h': 'Снимите весь дом.',
      'enquire.lead': 'Расскажите, когда вы хотели бы приехать и кто путешествует. Об остальном позаботимся мы.',
      'enquire.direct': 'Напрямую &mdash; <a href="mailto:stay@villaama.com">stay@villaama.com</a>',
      'form.name': 'Имя', 'form.name.ph': 'Ваше имя', 'form.email': 'Эл. почта',
      'form.arrive': 'Заезд', 'form.depart': 'Отъезд', 'form.guests': 'Гости', 'form.occasion': 'Повод',
      'form.occ.escape': 'Тихий отдых', 'form.occ.family': 'Семейный отпуск', 'form.occ.friends': 'Друзья, весь дом', 'form.occ.celebration': 'Торжество', 'form.occ.other': 'Другое',
      'form.message': 'Несколько слов', 'form.message.ph': 'Всё, что вы хотели бы сообщить нам.', 'form.send': 'Отправить запрос', 'form.reply': 'Ответим в течение дня.',
      'footer.tagline': 'Частная вилла на первой линии. Море — и почти ничего больше.',
      'footer.visit': 'Расположение', 'footer.fromtown': '20 минут от города Пхукет',
      'footer.enquiries': 'Запросы', 'footer.enquireLink': 'Форма запроса', 'footer.bookLink': 'Бронируйте напрямую — лучшая цена', 'footer.reply': 'Ответим в течение дня.',
      'footer.rights': '© Вилла Ama · Пхукет, Таиланд',
      'chat.line': 'LINE', 'chat.msg': 'Messenger',
    },
  };

  /* ---- Snapshot the English baseline straight from the DOM ---- */
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const phNodes = [...document.querySelectorAll('[data-i18n-ph]')];
  const baseEN = new Map();
  nodes.forEach((el) => baseEN.set(el, el.innerHTML));
  const basePH = new Map();
  phNodes.forEach((el) => basePH.set(el, el.getAttribute('placeholder') || ''));

  function apply(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'en';
    const dict = T[lang] || {};

    nodes.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (lang === 'en') { el.innerHTML = baseEN.get(el); return; }
      if (key in dict) el.innerHTML = dict[key];
      else el.innerHTML = baseEN.get(el); // graceful fallback to English
    });
    phNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      el.setAttribute('placeholder', lang === 'en' ? basePH.get(el) : (dict[key] || basePH.get(el)));
    });

    document.documentElement.setAttribute('lang', lang);
    const cur = document.getElementById('langCurrent');
    if (cur) cur.textContent = SHORT[lang];
    document.querySelectorAll('#langMenu [data-lang]').forEach((b) =>
      b.setAttribute('aria-current', String(b.dataset.lang === lang)));
    try { localStorage.setItem('villaama_lang', lang); } catch (e) { /* private mode */ }
  }

  /* ---- Switcher wiring ---- */
  const langWrap = document.getElementById('lang');
  const langBtn = document.getElementById('langBtn');
  if (langBtn && langWrap) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = langWrap.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('#langMenu [data-lang]').forEach((b) =>
      b.addEventListener('click', () => {
        apply(b.dataset.lang);
        langWrap.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      }));
    document.addEventListener('click', (e) => {
      if (!langWrap.contains(e.target)) {
        langWrap.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Initial language: saved choice → browser hint → English ---- */
  let initial = 'en';
  try { initial = localStorage.getItem('villaama_lang') || ''; } catch (e) { initial = ''; }
  if (!initial) {
    const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    initial = SUPPORTED.includes(nav) ? nav : 'en';
  }
  apply(initial);
})();
