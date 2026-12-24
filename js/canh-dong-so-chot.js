/* SỐ CHỐT GIỚI THIỆU — không gọi API, không thay đổi khi đổi mùa vụ.
 * Nguồn: ORIGINAL DATABASE > NÔNG DÂN > Thông tin Thửa Đất, đọc 14/09/2026.
 * Cập nhật Đồng Mẫu theo Layout1 của DXF ngày 17/11/2026.
 * Diện tích Đồng Mẫu DX27 đã đối chiếu 32 mã thửa với danh mục ngày 24/12/2026.
 * Trường Lệ 1 ĐX 2027 đã đối chiếu đủ 12 thửa và 12 mã sản phẩm ngày 24/12/2026.
 * https://app.notion.com/37e1c9d219fa8005b438f85823107346
 * Đã đọc đầy đủ 82 dòng (has_more=false), không mã trùng, không thiếu diện tích/người.
 * Thửa: Mã Thửa phân biệt. Hộ: relation Người Canh tác phân biệt trong mỗi đồng.
 * Diện tích: tổng Diện tích thửa (m2), mỗi mã chỉ cộng một lần.
 * Bao gồm mọi thửa, không lọc hữu cơ, không cộng Mã Sản phẩm theo mùa vụ.
 * Muốn chốt lại: đối chiếu Notion rồi sửa có chủ đích file này.
 */
const SO_CHOT_CANH_DONG = Object.freeze({
  ngayChot:'2026-12-08',
  CKOD:Object.freeze({soThua:21,soHo:18,dienTich:17056.1}),
  CTDC:Object.freeze({soThua:41,soHo:32,dienTich:15479}),
  CTDM:Object.freeze({soThua:32,soHo:25,dienTich:23398}),
  TL1:Object.freeze({soThua:12,soHo:1,dienTich:30000}),
  VH1:Object.freeze({soThua:1,soHo:1,dienTich:4650}),
  TL2:Object.freeze({soThua:1,soHo:1,dienTich:5000})
});

/* Tổng mục Tác động lấy từ đúng các số cố định ở trên.
 * Chỉ cần sửa CKOD/CTDC/CTDM khi muốn cập nhật, không sửa tổng ở nơi khác. */
function tongSoChotCanhDong(){
  const ds=Object.values(SO_CHOT_CANH_DONG).filter(s=>s && typeof s==='object' && Number.isFinite(s.soThua));
  return Object.freeze({
    soDong:ds.length,
    soThua:ds.reduce((sum,s)=>sum+s.soThua,0),
    soHo:ds.reduce((sum,s)=>sum+s.soHo,0),
    dienTich:ds.reduce((sum,s)=>sum+Math.round(s.dienTich*10),0)/10
  });
}
