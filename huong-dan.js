/* Huong dan + 20 video cho PG An Giang.
   Noi dung chep tu trang Region Marketing TG (mrdt1988.github.io/dashboard-phu-kien/video-pg.html, ban 26/11/2026),
   bo phan dang nhap ERP TG, doi vi du sang An Giang. Sua 20 video / loi nhac AI trong video20.js.
   Can: video20.js (VIDEO20, CHU_DE_KENH, loiNhacVideo, KY_KB) va ham esc() + moTab() trong index.html. */
var NV = null;
function $(id){ return document.getElementById(id); }
function LS(k, v){ try{ if(v === undefined) return localStorage.getItem(k) || ''; if(v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }catch(e){ return ''; } }
function khoi(tieuDe, noiDung, phu){ return '<div class="card"><h2>' + esc(tieuDe) + '</h2>' + (phu ? '<div class="sub">' + esc(phu) + '</div>' : '') + noiDung + '</div>'; }
function denMuc(id){ var e = $(id); if(e) window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 70); }

var GD = { 1: ['Dám xuất hiện', 'Video 1–5'], 2: ['Tạo giá trị', 'Video 6–10'], 3: ['Xây niềm tin', 'Video 11–15'], 4: ['Kết nối & mời tới shop', 'Video 16–20'] };
var LICH = { 1: 'Tuần 1', 2: 'Tuần 1', 3: 'Tuần 1', 4: 'Tuần 2', 5: 'Tuần 2', 6: 'Tuần 2' };
function tuanCua(n){ return LICH[n] || (n <= 13 ? 'Tuần 3' : 'Tuần 4'); }

function dauMuc(so, ten, phu, id){ return '<div class="tkmuc" id="' + id + '"><span class="tkso">' + so + '</span><div><b>' + esc(ten) + '</b>' + (phu ? '<small>' + esc(phu) + '</small>' : '') + '</div></div>'; }
function moRong(ds, kyHieu, moSo){
  return ds.map(function(b, i){
    return '<details class="vd"' + (i === moSo ? ' open' : '') + '><summary><div class="vso">' + (kyHieu ? kyHieu(i) : i + 1) + '</div><div class="vt"><b>' + esc(b[0]) + '</b>' + (typeof b[1] === 'string' ? '<small>' + esc(b[1]) + '</small>' : '') + '</div></summary><div class="nd"><ul class="ds" style="margin:0">' + (typeof b[1] === 'string' ? b[2] : b[1]).map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul></div></details>';
  }).join('');
}

/* ================= TAB 1: HUONG DAN ================= */
function veHD(){
  var h = '<div class="tkhero"><div class="tkt">Xây kênh TikTok<br>cho PG OPPO</div><p>Kênh của PG là <b>quầy thứ 2 trên mạng</b>. Mỗi video giúp khách hiểu 1 điều, rồi mời nhắn tin hoặc ghé shop.</p>'
    + '<div class="tkchip"><button onclick="denMuc(\'m1\')">01 Vì sao tạo kênh mới</button><button onclick="denMuc(\'m2\')">02 Kịch bản bằng AI</button><button onclick="denMuc(\'mq\')">03 Quay tại quầy</button><button onclick="denMuc(\'m3\')">04 Hậu kỳ đơn giản</button><button onclick="denMuc(\'m4\')">05 Đặt tên & lưu file</button><button onclick="denMuc(\'ms\')">06 Sau khi đăng</button></div></div>';
  h += secKenh() + secAI() + secQuay() + secHK() + secTen() + secSau();   /* 26/11 them Quay + Sau khi dang (rut tu bo 8 chang 30 kinh nghiem) */
  return h;
}

/* --- 01 vi sao tao kenh moi + hieu thuat toan --- */
function secKenh(){
  var h = dauMuc('01', 'Vì sao tạo kênh mới', 'Hiểu TikTok trước khi làm · đọc 5 phút', 'm1');
  h += khoi('Kênh mới làm việc, tách khỏi kênh cá nhân',
      '<ul class="ds"><li><b>Đúng chủ đề ngay từ video đầu.</b> Kênh cá nhân cũ đã đăng đủ thứ (đi chơi, ăn uống, nhảy). Khách lạ vào trang thấy lẫn lộn, TikTok cũng khó biết nên đưa video điện thoại cho ai.</li>'
    + '<li><b>Không thiệt vì 0 follower.</b> TikTok cho biết số follower không phải yếu tố trực tiếp để đề xuất video. Kênh mới có video hay vẫn có view.</li>'
    + '<li><b>Tách đời tư khỏi công việc.</b> Khách xem kênh tư vấn, không xem ảnh gia đình, chuyện riêng của bạn.</li>'
    + '<li><b>Đo được kết quả.</b> Gửi link kênh mới cho Sale hoặc Trainer để robot đếm view, tim, bình luận mỗi sáng.</li></ul>'
    + '<p class="sub" style="margin:8px 0 0">Ngoại lệ: kênh cũ đã chuyên về điện thoại và có view tốt thì giữ kênh cũ, không cần mở mới.</p>');
  h += moRong(KENH_TT, function(i){ return String.fromCharCode(65 + i); }, 1);
  return h;
}

/* --- 02 kich ban bang AI: khung 5 buoc + tao loi nhac tu dong --- */
var CHU_DE = CHU_DE_KENH;
function secAI(){
  var vd = Number(LS('vpg_ai_vd') || 2), cd = LS('vpg_ai_cd') || CHU_DE[0];
  var h = dauMuc('02', 'Cách tạo kịch bản từ AI', 'Điền 4 ô → chép lời nhắc → dán vào ChatGPT hoặc Gemini', 'm2');
  h += khoi('Mọi kịch bản đều theo 5 bước',
      '<div class="buoc"><div><b>1. Mở</b>Nêu vấn đề khách gặp</div><div><b>2. Bối cảnh</b>Ai, khi nào hay gặp</div><div><b>3. Cách làm</b>2–3 bước dễ làm</div><div><b>4. Demo</b>Làm thật trên máy</div><div><b>5. Mời</b>1 hành động cụ thể</div></div>'
    + '<p class="sub" style="margin:6px 0 0">3 giây đầu quyết định người xem ở lại hay lướt đi: mở bằng vấn đề hoặc cho thấy máy ngay khung đầu.</p>');
  h += moRong([
    ['Câu mở = Đ + C + I + K', 'công thức viết 3 giây đầu', [
      '<b>Đ – Đối tượng:</b> gọi đúng người cần xem. <i>“Ai đang tìm máy cho bố mẹ…”</i>',
      '<b>C – Điểm gây chú ý:</b> một con số, một điều lạ. <i>“…chỉ 3 bước…”</i>',
      '<b>I – Nỗi lo / mong muốn:</b> điều họ đang khổ hoặc đang muốn. <i>“…để bố mẹ đọc chữ to, gọi Zalo không cần nhờ con…”</i>',
      '<b>K – Bối cảnh:</b> máy, nơi chốn. <i>“…làm ngay trên máy OPPO.”</i>',
      'Ghép lại thành 1 câu dưới 15 chữ là đẹp. Không cần đủ cả 4, nhưng <b>luôn có Đ và I</b>.']],
    ['Mỗi video chỉ hứa 1 chuyện', 'tự kiểm trước khi quay', [
      'Điền câu: <b>“Xem xong video này, người xem làm được …”</b>. Không điền được 1 việc cụ thể là video đang ôm đồm.',
      'Không nhồi camera + pin + sạc + khuyến mãi vào 1 clip, nghe giống đọc tờ rơi, khách không nhớ gì.',
      '1 máy tách được 10–15 video, mỗi video 1 tính năng hoặc 1 tình huống.']],
    ['Học khung, đổi chuyện', 'mượn cấu trúc, không mượn nội dung', [
      '<b>Giữ khung</b> của video đang nhiều view: cách mở, góc quay, nhịp chia đoạn, độ dài từng phần.',
      '<b>Đổi chuyện</b> thành của mình: khách thật ghé quầy hỏi gì, mình đã giúp thế nào, nói bằng giọng của mình.',
      '<b>Không</b> đăng lại TVC của hãng hay clip của người khác: bị hạn chế hiển thị và mất chất riêng.']],
    ['Nói như kể cho bạn thân', 'giọng văn', [
      'Đọc to kịch bản 1 lượt. Câu nào nghe như văn viết, quảng cáo (“Kính thưa quý khách, siêu phẩm…”) thì đổi sang văn nói.',
      'Mẹo: kể chuyện đó cho đồng nghiệp nghe lúc nghỉ, ghi âm lại, lấy đúng những từ mình hay dùng.',
      'Ví dụ chuyện thật ở quầy luôn hay hơn lý thuyết: <i>“Hôm qua có chị khách…”</i> (không nêu tên, không quay mặt khách).']]
  ], null, -1);
  h += '<div class="card tkai"><h2>✍️ Tạo lời nhắc cho AI</h2><div class="sub">Lời nhắc tự ghép đúng video bạn chọn trong 20 video. Không điền thông tin khách hàng.</div>'
    + '<div class="tkform">'
    + '<label>Tên bạn<input id="aiTen" oninput="taoPrompt()" placeholder="vd: Ngọc Hân" value="' + esc(LS('vpg_ai_ten') || (NV && NV.vai === 'PG' ? NV.ten : '')) + '"></label>'
    + '<label>Shop<input id="aiShop" oninput="taoPrompt()" placeholder="vd: Thế Giới Di Động Quận 1" value="' + esc(LS('vpg_ai_shop')) + '"></label>'
    + '<label>Chủ đề kênh<select id="aiCd" onchange="taoPrompt()">' + CHU_DE.map(function(c){ return '<option' + (c === cd ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></label>'
    + '<label>Video số<select id="aiVd" onchange="taoPrompt()">' + VIDEO20.map(function(v){ return '<option value="' + v[0] + '"' + (v[0] === vd ? ' selected' : '') + '>' + v[0] + '. ' + esc(v[3]) + '</option>'; }).join('') + '</select></label>'
    + '<label class="full">Máy bạn dùng để demo<input id="aiMay" oninput="taoPrompt()" placeholder="vd: OPPO Find X10" value="' + esc(LS('vpg_ai_may')) + '"></label>'
    + '</div><textarea id="aiOut" class="tkout" readonly></textarea>'
    + '<div class="tkbtn"><button class="btn" onclick="chepPrompt()">📋 Chép lời nhắc</button><a class="btn l" href="https://chatgpt.com/" target="_blank" rel="noopener">Mở ChatGPT</a><a class="btn l" href="https://gemini.google.com/" target="_blank" rel="noopener">Mở Gemini</a></div>'
    + '<div class="sub" id="aiBao" style="margin:8px 0 0">AI chỉ giúp chuẩn bị. Bạn tự kiểm thông tin, thử thao tác trên máy và nói bằng giọng của mình.</div></div>';
  h += khoi('Nhận kịch bản từ AI xong, làm tiếp 3 việc',
      '<ol class="ds"><li>Đọc to 1 lượt, câu nào khó nói thì sửa theo cách nói của mình.</li><li>Phần AI đánh dấu <b>[CẦN KIỂM]</b> (thông số, tính năng) thì kiểm trên máy hoặc hỏi Sale. <b>Giá và khuyến mãi luôn hỏi Sale trước.</b></li><li>Quay theo đúng danh sách cảnh AI đưa, rồi qua bước 03 để dựng.</li></ol>');
  return h;
}
function taoPrompt(){
  if(!$('aiOut')) return;
  var ten = $('aiTen').value.trim(), shop = $('aiShop').value.trim(), cd = $('aiCd').value, n = Number($('aiVd').value), may = $('aiMay').value.trim();
  LS('vpg_ai_ten', ten); LS('vpg_ai_shop', shop); LS('vpg_ai_cd', cd); LS('vpg_ai_vd', String(n)); LS('vpg_ai_may', may);
  var p = loiNhacVideo(n, { ten: ten, shop: shop, cd: cd, may: may });
  $('aiOut').value = p;
}
function chepPrompt(){
  var t = $('aiOut'), ok = function(){ $('aiBao').innerHTML = '<b style="color:var(--tk2)">✅ Đã chép.</b> Mở ChatGPT hoặc Gemini, dán vào ô chat rồi gửi.'; };
  try{ navigator.clipboard.writeText(t.value).then(ok, function(){ t.select(); document.execCommand('copy'); ok(); }); }catch(e){ t.select(); try{ document.execCommand('copy'); }catch(x){} ok(); }
}
function vietAI(n){ LS('vpg_ai_vd', String(n)); moTab('hd', 'm2'); }

/* --- 04 dat ten kenh + dat ten, luu file video (26/11 anh Thai) --- */
function secTen(){
  var h = dauMuc('05', 'Đặt tên & lưu file', 'Đặt tên kênh 1 lần · đặt tên và lưu video mỗi ngày', 'm4');
  h += moRong([
    ['Đặt tên kênh', 'làm 1 lần khi tạo kênh · theo quy định khu vực', [
      '<b>Tên hiển thị = OPPO + nơi làm</b> (tên shop / kênh bán bạn đang đứng). Ví dụ: <i>OPPO TGDĐ Long Xuyên</i>, <i>OPPO FPT Châu Đốc</i>, <i>OPPO Điện Máy Xanh Tân Châu</i>. Khách nhìn tên là biết tới đâu để thử máy.',
      '<b>Tên người dùng (@)</b>: cùng công thức, không dấu, ngắn, dễ gõ. Ví dụ: <i>@oppo.tgdd.longxuyen</i>, <i>@oppo.fpt.chaudoc</i>. Tránh số dài, nhiều dấu gạch dưới, ký tự lạ.',
      '<b>Tên bạn và chủ đề kênh</b> đặt ở <b>Bio</b> (câu định vị ở mục 01) và nói trong video 1, không cần đưa vào tên kênh.',
      '<b>Không</b> dùng chữ dễ hiểu nhầm là kênh của hãng: “OPPO Việt Nam”, “OPPO Official”, “OPPO chính hãng”, logo hãng làm ảnh đại diện. Ảnh đại diện là ảnh rõ mặt bạn.',
      'Đặt xong thì <b>giữ nguyên</b>: TikTok giới hạn số lần đổi @tên, khách đã lưu kênh sẽ khó tìm lại. Chuyển shop thì hỏi Sale trước khi đổi tên.',
      'Có kênh rồi: gửi link kênh cho Sale hoặc Trainer để robot đếm số.']],
    ['Đặt tên file video', 'mỗi video', [
      'Công thức: <b>V + số video _ chủ đề ngắn _ ngày</b>. Ví dụ: <b>V05_MeoChupAnh_2611</b> (video số 5 trong 20 video, mẹo chụp ảnh, ngày 26/11).',
      'Dùng <b>cùng 1 tên</b> cho: bản xuất CapCut, ghi chú kịch bản AI, dự án CapCut. Tìm lại rất nhanh khi cần sửa hoặc đăng lại nơi khác.',
      'Không dấu, không khoảng trắng: mở trên máy nào, gửi qua Zalo hay Drive cũng không lỗi tên.']],
    ['Lưu file ở đâu', 'trên điện thoại + sao lưu', [
      'Trong thư viện ảnh của điện thoại tạo 2 album: <b>TikTok-Quay</b> (clip quay thô) và <b>TikTok-DaDang</b> (bản đã dựng, đã đăng).',
      '<b>Sao lưu</b> album TikTok-DaDang lên Google Photos hoặc Google Drive của bạn. Đổi máy hoặc mất máy vẫn còn video.',
      'Kịch bản AI: dán vào app Ghi chú, đặt tiêu đề trùng tên file (vd V05_MeoChupAnh_2611).',
      '<b>Dọn máy:</b> video đã đăng quá 7 ngày thì xoá clip thô trong TikTok-Quay để nhẹ máy. Giữ bản đã dựng.',
      'Không lưu ảnh hay video có mặt khách, số điện thoại, phiếu, giấy tờ nội bộ, kể cả trong album thô.']],
    ['Kênh đồng bộ 70–80%', 'để khách lướt qua nhận ra ngay', [
      'Giữ cố định 4 thứ: <b>1 kiểu chữ</b> · <b>1 kiểu ảnh bìa</b> (cùng vị trí chữ, cùng màu) · <b>đồng phục</b> · <b>1 góc quầy</b> quen thuộc.',
      '20–30% còn lại để thử bối cảnh mới (ra trước shop chụp ngược sáng, thử máy ngoài trời…).',
      'Trang kênh nhìn đồng bộ thì người lạ dễ bấm <b>Theo dõi</b> hơn.']]
  ], null, 0);
  return h;
}

/* --- 03 quay tai quay (26/11, rut tu bo 8 chang) --- */
function secQuay(){
  var h = dauMuc('03', 'Quay tại quầy', 'Điện thoại đang dùng là đủ · 15–20 phút cho 3 clip', 'mq');
  h += moRong([
    ['Thiết bị', 'không cần mua thêm', [
      'Điện thoại đang dùng + <b>1 chân máy nhỏ</b> (hoặc dựa vào kệ, hộp máy cho chắc). Máy ảnh, gimbal, đèn studio chưa cần.',
      'Khung <b>dọc 9:16</b>, ống kính sau, lau sạch ống kính trước khi quay.',
      'Quay thử 10 giây, xem lại: có rung, nghiêng, ồn không.']],
    ['Ánh sáng', 'quan trọng nhất là hướng đứng', [
      'Đứng <b>đối diện hoặc chếch</b> với cửa kính / đèn quầy: mặt sáng rõ.',
      '<b>Không</b> quay lưng ra cửa kính lớn (mặt tối thui), không đứng ngay dưới đèn rọi đỉnh đầu.',
      'Quay màn hình máy: nghiêng nhẹ để <b>không lóa đèn</b> trên mặt kính.']],
    ['Mỗi thao tác quay đủ 3 cỡ cảnh', 'xa · vừa · gần', [
      '<b>Xa:</b> thấy bạn + quầy OPPO, dùng khi mở đầu, kể chuyện.',
      '<b>Vừa:</b> thấy bạn và 2 tay cầm máy, dùng khi dẫn vào từng bước.',
      '<b>Gần:</b> sát màn hình, thấy rõ ngón tay bấm và kết quả.',
      'Có đủ 3 cỡ thì lúc dựng đổi cảnh liên tục, người xem không chán.']],
    ['3 giây đầu: hình + chữ + giọng', 'quay cảnh kết quả trước', [
      '3 giây đầu là cả <b>hình</b> (cảnh kết quả đẹp nhất), <b>chữ to</b> trên màn hình và <b>câu mở</b> bạn nói, không riêng câu nói.',
      'Mẹo: quay cảnh kết quả (ảnh đã chụp đẹp, màn hình đã cài xong) rồi <b>kéo lên đầu video</b> khi dựng.',
      'Góc quay khó: chụp màn hình video mẫu, gửi ChatGPT hoặc Gemini hỏi “đặt máy, ánh sáng thế nào để quay giống ảnh này ở quầy điện thoại”.']],
    ['Quay dồn, đăng rải', 'giữ nhịp đều theo ca', [
      'Buổi sáng vắng khách quay dồn <b>2–3 clip</b>, tối dựng, đăng rải trong tuần.',
      'Đăng đều mỗi tuần quan trọng hơn săn “giờ vàng”. Video hay giờ nào cũng lên.',
      'Quay xong cho clip vào album <b>TikTok-Quay</b> (mục 05).']]
  ], null, 0);
  return h;
}

/* --- 06 sau khi dang (26/11) --- */
function secSau(){
  var h = dauMuc('06', 'Sau khi đăng', 'Mỗi video 1 dòng ghi chú · đủ 20 video là thấy công thức của kênh mình', 'ms');
  h += moRong([
    ['Mỗi video ghi 1 dòng', 'sau 24 giờ, 1 phút', [
      'Trong app Ghi chú, dưới kịch bản của video đó, ghi: <b>View sau 24h · vì sao khá / vì sao ít · lần sau sửa gì</b>.',
      'Ví dụ: <i>V05 · 420 view · giây 12 đứng nói chay · lần sau chèn cận màn hình.</i>',
      'Xem giây người xem bỏ đi: TikTok → Công cụ cho nhà sáng tạo → Phân tích → bấm vào video. Không hiểu biểu đồ thì chụp màn hình hỏi ChatGPT, chọn <b>1 việc</b> để sửa ở video sau.']],
    ['Video khá thì làm tiếp kiểu đó: quy tắc 4–1', 'khi có video trên 1.000 view', [
      '<b>4 video</b> giữ y khung đang ăn (cách mở, cách quay), chỉ đổi tính năng hoặc tình huống.',
      '<b>1 video</b> thử kiểu mới.',
      'Xem video nào của bạn đang ở nhóm 🔥 trong tab Kết quả.']],
    ['Đọc số cho đúng', 'đừng vui hay buồn quá sớm', [
      '<b>1 video bùng lên chưa phải kênh đã lên.</b> Làm thêm 2 video cùng kiểu để chắc không phải ăn may.',
      '<b>View giảm mà người xem ở lại lâu hơn vẫn là tin vui</b>: người xem kỹ mới hỏi mua máy.',
      '<b>Video ít view:</b> mở 3–5 kênh PG, kênh điện thoại khác. Họ cũng giảm thì đổi chủ đề, kiểu video. Họ vẫn lên đều thì xem họ mở đầu, kể chuyện khác mình ở đâu.']],
    ['Đi đường dài', 'giai đoạn tập sự', [
      'Mấy chục video đầu ít view là <b>bình thường</b>: TikTok cần thời gian hiểu kênh, bạn cần thời gian hết ngại ống kính.',
      'Đừng so tuần đầu của mình với kênh đã làm 3–4 năm.',
      '<b>20 video</b> là xong giai đoạn định hình kênh. Chưa tới <b>30 video</b> thì đừng kết luận mình không hợp làm kênh.',
      'Thế mạnh không ai lấy được của PG: <b>chuyện thật ở quầy mỗi ngày · giải thích bình dân · năng lượng của chính bạn</b>.']]
  ], null, -1);
  h += '<button class="btnai" onclick="moTab(\'bc\')">📊 Xem kết quả video của bạn</button>';
  return h;
}

/* --- 04 hau ky don gian --- */
function secHK(){ return dauMuc('04', 'Cách xử lý hậu kỳ đơn giản', 'Chọn 1 trong 3 cách, từ dễ đến chỉn chu', 'm3') + veHK() + KIEM5(); }
function KIEM5(){
  var h = '';
  h += khoi('Kiểm 5 điều trước khi đăng',
      '<ul class="ds"><li><b>Đúng:</b> tên máy, tính năng, khuyến mãi có căn cứ. Giá và chương trình phải hỏi Sale trước.</li><li><b>Rõ:</b> 1 ý chính, nghe rõ, phụ đề đọc được trên điện thoại.</li><li><b>Thật:</b> demo việc mình đã tự làm, không mượn ảnh hay clip người khác.</li><li><b>Tôn trọng:</b> không lộ mặt khách, số điện thoại, phiếu, giấy tờ nội bộ.</li><li><b>Có ích:</b> xem xong khách hiểu thêm 1 điều hoặc biết hỏi bạn điều gì.</li></ul>');
  return h;
}

/* ================= TAB 2: 20 VIDEO DINH HINH KENH ================= */
function ve20(){
  var h = '<div class="tkhero sm"><div class="tkt">20 video định hình kênh · kịch bản ' + esc((window.KY_KB || {}).ten || '') + '</div><p>Khoảng 4 tuần. Tuần 1–2 ít nhất <b>3 video/tuần</b>, từ tuần 3 <b>mỗi ngày 1 video</b>. Đây là khung chung: đổi ví dụ cho khớp <b>chủ đề kênh</b> của bạn. Quay dồn 2–3 clip buổi sáng vắng khách, đăng rải trong tuần. Hết 20 video là xong định hình; chưa tới 30 video thì đừng vội kết luận.</p>'
    + '<div class="tkchip"><span>Hashtag khu vực bắt buộc</span><span>Dọc 9:16</span><span>45 phút/video</span></div></div>';
  var g = 0;
  VIDEO20.forEach(function(v){
    if(v[1] !== g){ g = v[1]; h += '<div class="gd">Giai đoạn ' + g + ' · ' + esc(GD[g][0]) + ' <span>' + esc(GD[g][1]) + '</span></div>'; }
    h += '<details class="vd"' + (v[0] === 1 ? ' open' : '') + '><summary><div class="vso">' + v[0] + '</div><div class="vt"><b>' + esc(v[3]) + '</b><small>' + esc(tuanCua(v[0])) + ' · ' + esc(v[2]) + ' · ' + esc(v[9]) + ' giây</small></div></summary><div class="nd"><dl>'
      + '<dt>Mục tiêu</dt><dd>' + esc(v[4]) + '</dd>'
      + '<dt>Câu mở</dt><dd><div class="hook">“' + esc(v[5]) + '”</div></dd>'
      + '<dt>Dàn ý</dt><dd><ol class="ds" style="padding-left:16px;margin:0">' + v[6].map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></dd>'
      + '<dt>Cảnh quay</dt><dd>' + esc(v[7]) + '</dd>'
      + '<dt>Lời mời</dt><dd>“' + esc(v[8]) + '”</dd>'
      + '<dt>Chú ý</dt><dd>' + esc(v[10]) + '</dd>'
      + (v[0] === 1 ? '<dt>Kịch bản</dt><dd><p class="kb">1. Xin chào những người lạ!<br>2. Cảm ơn bạn đã ở lại và không lướt qua video này.<br>3. Mình tên là …, hiện đang là Tư vấn bán hàng OPPO tại cửa hàng …, tỉnh ….<br>4. Đây là video đầu tiên của mình nên cũng có chút hồi hộp.<br>5. Còn bạn thì sao? Bạn tên gì, đến từ đâu? Hãy comment cho mình biết nhé!<br>6. Mình muốn xem video đầu tiên này sẽ đi được bao xa và kết nối được với bao nhiêu người.<br>7. Cảm ơn bạn đã ở đây!</p></dd>' : '')
      + '</dl>' + (v[0] > 1 ? '<button class="btnai" onclick="vietAI(' + v[0] + ')">✍️ Viết kịch bản video này bằng AI</button>' : '') + '</div></details>';
  });
  return h;
}

/* --- noi dung muc 01 (hieu TikTok) --- */
var KENH_TT = [
  ['TikTok chia video cho ai xem?', [
      'TikTok xếp video dựa trên <b>cách người xem phản ứng</b> (xem hết, xem lại, thích, bình luận, chia sẻ, theo dõi), <b>thông tin của video</b> (chữ mô tả, âm thanh, hashtag) và cài đặt máy (ngôn ngữ, quốc gia).',
      'Hiểu đơn giản: video được đưa cho <b>một nhóm nhỏ</b> xem thử. Nhóm này xem hết và tương tác thì TikTok đưa tiếp cho nhóm lớn hơn. Họ lướt qua ngay thì video dừng lại.',
      'TikTok cho biết <b>số người theo dõi và video cũ từng nổi không phải yếu tố trực tiếp</b>. Vì vậy kênh mới 0 follower vẫn có view nếu video giữ được người xem.',
      'Video trong khoảng 90 ngày gần nhất vẫn có thể được đề xuất. Video ít view <b>đừng xoá</b>, cứ làm video tiếp.']],
  ['Vì sao phải có chủ đề xuyên suốt?', [
      'TikTok cần hiểu <b>kênh bạn nói về gì</b> để đưa video tới đúng người quan tâm. Hôm nay nhảy, mai ăn uống, mốt điện thoại thì TikTok không biết đưa cho ai.',
      'Người lạ vào trang cá nhân thấy các video cùng một chủ đề mới có lý do bấm <b>Theo dõi</b>.',
      'Chủ đề = <b>1 nhóm khách + 1 vấn đề họ hay gặp</b>, đúng việc bạn giúp được ở quầy.',
      'Quy tắc <b>8/2</b>: 8 trên 10 video thuộc chủ đề chính, 2 video còn lại về con người bạn (một ngày đi làm, hậu trường) để khách nhớ mặt.']],
  ['Chọn chủ đề cho kênh của bạn', [
      'Gợi ý 4 chủ đề hợp với PG: <b>Chụp ảnh đẹp bằng điện thoại</b> · <b>Chọn máy và hướng dẫn cho bố mẹ</b> · <b>Mẹo dùng điện thoại hằng ngày</b> · <b>Chọn máy theo ngân sách</b>.',
      'Chọn đúng 1 chủ đề bằng 3 câu hỏi: (1) Khách ở quầy có hay hỏi chuyện này không? (2) Mình nghĩ ra được <b>30 video</b> về nó không? (3) Gõ tìm trên TikTok có video về chủ đề này được nhiều người xem không?',
      'Viết 1 câu định vị cho bio: “Mình là [tên], tư vấn OPPO tại [shop]. Mình chia sẻ [chủ đề] cho [nhóm khách].”',
      'Chọn xong thì giữ ít nhất 20 video đầu. Đổi chủ đề liên tục là TikTok phải học lại từ đầu.',
      '<b>20 video ở tab 🎬 là khung chung.</b> Khi làm, đổi ví dụ cho khớp chủ đề của mình. Vd chủ đề <i>Chụp ảnh</i>: video 4 = câu khách hỏi nhiều nhất <u>về camera</u> · video 6 = 1 mẹo chụp ảnh · video 9 = 3 câu tự hỏi trước khi chọn máy chụp ảnh đẹp · video 11 = dạy bố mẹ chụp ảnh cháu.']],
  ['Tạo kênh mới đúng từ ngày đầu', [
      '<b>Tên kênh</b> = OPPO + nơi làm (xem mục 04). <b>Ảnh đại diện</b> rõ mặt, giống người trong video. <b>Bio</b> = câu định vị ở trên.',
      'Mấy ngày đầu dùng chính tài khoản này để xem, thích, lưu video <b>cùng chủ đề</b>. Vừa có ý tưởng học hỏi, vừa giúp trang Dành cho bạn của chính bạn gần đúng chủ đề.',
      'Mỗi video: mô tả có <b>từ khoá người ta hay tìm</b> (vd “chụp ảnh đẹp bằng điện thoại”) + <b>hashtag khu vực</b> (An Giang: #OPPOAnGiang) + 2–3 hashtag đúng chủ đề.',
      'Video 1 “Xin chào những người lạ” ghim lên đầu trang cá nhân.',
      '<b>Không</b> mua follow, mua view, nhờ nhóm bấm thích ảo. Người xem ảo làm TikTok hiểu sai ai mới là khách thật của bạn.']],
  ['Đọc 3 tín hiệu để biết video có đi xa không', [
      '<b>3 giây đầu:</b> nhiều người lướt đi ngay thì sửa câu mở, cho thấy máy hoặc vấn đề ngay khung đầu.',
      '<b>Xem hết video:</b> video ngắn, gọn, mỗi cảnh có ý mới thì người xem ở lại tới cuối.',
      '<b>Bình luận, chia sẻ, lưu:</b> cuối video luôn hỏi 1 câu dễ trả lời. Trả lời bình luận sớm để cuộc trò chuyện tiếp tục.',
      'Xem trong <b>Công cụ dành cho nhà sáng tạo → Phân tích</b> (nếu tài khoản đã có): thời gian xem trung bình, tỉ lệ xem hết, người xem đến từ Dành cho bạn hay Tìm kiếm.']],
  ['5 hiểu lầm hay gặp', [
      '“Kênh mới bị bóp view”: <b>không đúng</b>. Mỗi video được thử theo phản ứng người xem.',
      '“Phải đông follow mới có view”: <b>không đúng</b>. Follow không phải yếu tố trực tiếp.',
      '“Đăng xong xoá rồi đăng lại cho nhiều view”: <b>không nên</b>. Mất bình luận cũ, kênh lộn xộn.',
      '“1 video ít view là kênh hỏng”: <b>không đúng</b>. Nhìn cả nhóm 5–10 video gần nhất, mỗi lần sửa 1 điều.',
      '“Càng nhiều hashtag càng tốt”: <b>không đúng</b>. 3–5 hashtag đúng chủ đề hơn 20 hashtag lung tung.']]
];

/* --- noi dung muc 03 (hau ky) --- */
function veHK(){
  /* 25/11 anh Thai: huong dan hau ky cho PG — CapCut ban mien phi tren dien thoai, 15 phut/video */
  var HK = [
    ['Mở dự án đúng khổ', '1 phút', ['CapCut bản miễn phí → <b>Dự án mới</b> → chọn các clip theo đúng thứ tự dàn ý.', 'Bấm <b>Tỷ lệ → 9:16</b>. Kéo clip cho kín khung, không để viền đen.']],
    ['Cắt thô: giây đầu tiên phải là câu mở', '4 phút', ['Xoá đoạn chờ trước khi nói và đoạn với tay tắt máy ở cuối.', 'Xoá câu nói vấp, chỉ giữ lần nói tốt nhất.', '<b>Không</b> chèn logo, màn đen hay chữ giới thiệu lên trước câu mở. Người xem lướt đi trong 3 giây đầu.']],
    ['Làm nhịp nhanh', '3 phút', ['Cắt khoảng lặng giữa các câu (dài hơn nửa giây là cắt).', 'Cảnh tay thao tác giữ 2–4 giây mỗi cảnh, đủ để nhìn rõ là chuyển.', 'Nói hơi chậm: chỉnh <b>tốc độ 1.1–1.2x</b> cho dứt khoát, giọng vẫn tự nhiên.', 'Đoạn đứng nói lâu: chèn <b>lớp phủ</b> (cảnh cận màn hình) lên trên, tắt tiếng lớp phủ. Nói tới đâu hình tới đó, khoảng 1,5–2 giây đổi cảnh 1 lần.', 'Khi demo màn hình máy: kéo 2 ngón để <b>phóng to</b> chỗ cần xem (nút bấm, ảnh vừa chụp).']],
    ['Phụ đề: bắt buộc', '4 phút', ['<b>Văn bản → Phụ đề tự động</b> → chọn tiếng Việt.', 'Đọc lại <b>từng dòng</b>: sửa tên máy, tên shop, số, chữ “OPPO” viết hoa. Phụ đề tự động hay sai ở giọng địa phương và tên riêng.', 'Kiểu chữ: trắng viền đen, cỡ to, đặt khoảng giữa màn hình. Tránh mép dưới và mép phải vì nút TikTok che.', 'Nếu CapCut đòi bản trả phí: bỏ qua, khi đăng lên TikTok bật <b>Phụ đề tự động</b> của TikTok rồi sửa chữ sai.']],
    ['Chữ tiêu đề 3 giây đầu', '1 phút', ['Thêm 1 dòng chữ to ở đầu video, tối đa 7–8 chữ, nói đúng vấn đề. Ví dụ: “Mua máy cho bố mẹ, thử gì?”', 'Giữ chữ này khi chọn ảnh bìa lúc đăng.']],
    ['Âm thanh', '1 phút', ['Giọng nói là chính, phải nghe rõ trên loa điện thoại.', 'Có nhạc nền thì để nhỏ khoảng 10–15%. Nên chọn nhạc trong thư viện TikTok lúc đăng để không dính bản quyền.', 'Không dùng bài hát có lời đè lên giọng mình.']],
    ['Xuất video', '1 phút', ['Xuất <b>1080p · 30 khung hình</b>.', 'Xoá đoạn kết mặc định của CapCut ở cuối dòng thời gian (nếu có).', 'Không dùng mẫu, hiệu ứng, phông chữ gắn nhãn <b>Pro</b>: bản miễn phí xuất ra sẽ dính hình mờ.']]
  ];
  /* 25/11 anh Thai: cach don gian hon CapCut de co chu chay + hieu ung */
  var h = khoi('⚡ Cách nhanh nhất: làm ngay trong TikTok (5 phút)',
      '<p style="margin:4px 0 8px">Không cần cài thêm app. Hợp với video <b>có nói</b> (video 1, 4, 6, 9, 12, 16…).</p>'
    + '<ol class="ds"><li>Bấm <b>+</b> → <b>Tải lên</b> → chọn các clip đã quay theo thứ tự → <b>Tiếp</b>.</li>'
    + '<li><b>Điều chỉnh clip</b>: cắt đoạn chờ đầu và cuối để giây đầu tiên là câu mở.</li>'
    + '<li><b>Phụ đề</b> (Captions): TikTok tự nghe và ra chữ chạy theo lời nói. Bấm vào để sửa chữ sai (tên máy, tên shop).</li>'
    + '<li><b>Văn bản</b> (Aa): gõ 1 dòng tiêu đề to ở đầu video. Chọn kiểu chữ có nền, giữ trong 3 giây đầu.</li>'
    + '<li><b>Hiệu ứng</b>: chọn 1 hiệu ứng chuyển cảnh nhẹ hoặc sticker mũi tên chỉ vào máy. <b>Tối đa 1–2 hiệu ứng</b>, nhiều quá rối mắt.</li>'
    + '<li><b>Âm thanh</b>: chọn nhạc trong thư viện TikTok, kéo nhỏ nhạc dưới giọng nói.</li></ol>'
    + '<p class="sub" style="margin:8px 0 0">Phụ đề tự động có thể sai giọng địa phương và tên riêng. Luôn đọc lại trước khi đăng.</p>')
    + khoi('🎞️ Cách có sẵn hiệu ứng: dùng Mẫu của CapCut (3 phút)',
      '<p style="margin:4px 0 8px">Hợp với video <b>không cần nói nhiều</b>: một ngày đi làm, hậu trường chuẩn bị máy, khoe máy mới về shop (video 2, 3, 19).</p>'
    + '<ol class="ds"><li>Mở CapCut → <b>Mẫu</b> (Template) → gõ tìm: “vlog”, “day in my life”, “unboxing”, “cửa hàng”.</li>'
    + '<li>Chọn mẫu <b>không có nhãn Pro</b> (mẫu Pro xuất ra dính hình mờ).</li>'
    + '<li>Bấm <b>Sử dụng mẫu</b> → chọn đúng số clip mẫu yêu cầu → mẫu tự ghép chữ chạy, hiệu ứng, nhạc.</li>'
    + '<li>Bấm vào chữ trong mẫu để đổi thành nội dung của mình (tên shop, tên máy) → <b>Xuất</b> → đăng TikTok.</li></ol>'
    + '<p class="sub" style="margin:8px 0 0">Mẫu hợp với cảnh đẹp và nhạc, không hợp với video giải thích. Video có nói vẫn dùng cách trong TikTok ở trên.</p>')
    + khoi('Cách đầy đủ: hậu kỳ 15 phút bằng CapCut', '<p style="margin:4px 0 0">Dùng khi muốn video chỉn chu hơn: cắt nhịp nhanh, phóng to màn hình, phụ đề đẹp. Bấm từng bước để xem chi tiết.</p>');
  HK.forEach(function(b, i){
    h += '<details class="vd"' + (i === 0 ? ' open' : '') + '><summary><div class="vso">' + (i + 1) + '</div><div class="vt"><b>' + esc(b[0]) + '</b><small>' + esc(b[1]) + '</small></div></summary><div class="nd"><ul class="ds" style="margin:0">' + b[2].map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</ul></div></details>';
  });
  h += khoi('Đăng lên TikTok',
      '<ul class="ds"><li><b>Mô tả:</b> 1 câu nói video giúp gì + 1 câu hỏi cho người xem + <b>hashtag khu vực</b> (An Giang: #OPPOAnGiang) + 2–3 hashtag chủ đề (vd #meodienthoai #chonmaychobome).</li><li><b>Ảnh bìa:</b> chọn khung có chữ tiêu đề và mặt bạn rõ.</li><li><b>Phụ đề:</b> chưa làm trong CapCut thì bật Phụ đề tự động của TikTok và sửa lỗi.</li><li><b>Sau khi đăng:</b> trả lời bình luận trong 2 giờ, câu hỏi riêng thì mời nhắn tin.</li></ul>')
    + khoi('Xem lại 1 lần trước khi đăng',
      '<ul class="ds"><li>Giây đầu tiên là câu mở hoặc chữ tiêu đề, không có màn chờ.</li><li><b>Xem 2 lượt:</b> lượt 1 tắt tiếng, chỉ nhìn hình và chữ vẫn hiểu; lượt 2 nhắm mắt, chỉ nghe vẫn rõ từng chữ, nhạc không lấn giọng.</li><li>Phụ đề đúng tên máy, tên shop, không sai chính tả.</li><li>Không lộ mặt khách, số điện thoại, phiếu, giá nội bộ.</li><li>Ảnh và video demo camera <b>giữ nguyên ảnh gốc</b>, không thêm bộ lọc làm đẹp. Khách sẽ so với máy thật.</li><li>Không có hình mờ CapCut, không có nhạc có lời đè giọng.</li></ul>',
      'Cảnh thật + phụ đề rõ là đủ, không cần hiệu ứng cầu kỳ. Video nào cần sửa nhiều thì gửi Sale hoặc Trainer xem trước khi đăng.');
  return h;
}
