# Vườn Học 1 — Đông Xuân 2027

Cập nhật ngày 30/11/2026 theo **Vườn Học 1 Nam phước(1).dxf**, là file người dùng gửi lại và chọn thay cho bản trước.

- SHA-256 nguồn: `0353938b9441d27e005b70afbe8ad0ccdddb8f5b6b90ccabd8af53539a450fc8`.
- Mã cánh đồng: `VH1`. Vị trí: Nam Phước. Một hồ sơ nông dân: **Anh Gia**.
- A1: **4.650 m²** theo đính chính của HTX ngày 30/11/2026; REGION `113F` tại Layout1. Giữ nguyên ranh giới từ DXF.
- A2: **4.850 m²**, REGION `1141` tại Layout1.
- Tổng: **9.500 m²**, giống **VNR20**, vụ đầu tiên **Đông Xuân 2027**.

## Quy tắc dữ liệu

| Nhãn bản đồ | Mã Thửa Notion | Mã sản phẩm |
|---|---|---|
| A1 | VH1-A1 | VH1-A1-DX27-VNR20 |
| A2 | VH1-A2 | VH1-A2-DX27-VNR20 |

Nhãn gốc VHA1/VHA2 trong DXF đổi thành A1/A2 theo yêu cầu mới nhất của người dùng, tránh lặp VH khi ghép với mã cánh đồng VH1. Tiền tố VH1 theo quy tắc `cánh đồng-thửa-vụ-giống` đang dùng. Hai thửa cùng liên kết một Anh Gia; hai mã sản phẩm liên kết đúng thửa và vụ. Vụ liên kết ngược cả hai mã sản phẩm để tổng hợp diện tích. Vụ ở trạng thái Kế hoạch; ngày gieo sạ và nhãn canh tác hữu cơ chưa được xác nhận nên để trống.

Các view Nông dân, Thửa đất, Mã sản phẩm dùng cùng danh sách và thứ tự cột với Đồng Mẫu. Có view Vườn Học 1 trong Vụ mùa và Thời tiết ngày. GPS người dùng cung cấp ngày 30/11/2026 đã lưu trong hồ sơ thửa: A1 `15.849644, 108.307814`; A2 `15.849295, 108.307052`. Điểm giữa dùng cho thời tiết cả cánh đồng là `15.8494695, 108.307433`. Chưa tạo bản ghi thời tiết khi chưa có ngày gieo sạ và vụ vẫn ở trạng thái Kế hoạch.

## Hình học và hiển thị

Chỉ dùng Layout1. Model chứa nhãn Trần Cước cũ, không thuộc hai thửa này. Diện tích A1 theo đính chính mới nhất của HTX; A2 theo nhãn DXF. Không suy ra diện tích từ tỷ lệ bản vẽ. Tọa độ DXF không dùng làm GPS.

Hai thửa là đa giác đóng, hợp lệ, không chồng lấn nhau hoặc mương tiêu. REGION `113E` là mương tiêu; hai đầu SPLINE được nội suy từ đúng đường cong gốc với sai số 1 đơn vị bản vẽ. REGION `1143` là lớp nền bờ cách ly bao gồm nền dưới A2; vẽ dưới hai thửa để chỉ hiện phần bờ. Địa hình không bấm chọn và không cộng vào diện tích canh tác.

Chữ BỜ CÁCH LY dùng chung quy tắc nhãn rõ cho AO/KÊNH/MƯƠNG/SÔNG/ĐƯỜNG/BỜ ở mọi cánh đồng. Màu trạng thái thửa dùng bộ màu chung; không tự nhận canh tác hữu cơ từ giống lúa.

## Kết nối và kiểm tra

- API `getMapData(field=VH1, season=DX27)` đã trả đúng 2 mã sản phẩm, từng diện tích 4.650/4.850 m², tên vụ và tổng 9.500 m².
- API `getSeasonTimeline(VH1, DX27)` đã trả đúng vụ Kế hoạch, nhật ký và thời tiết rỗng.
- `getCauHinh` hiện chưa liệt kê VH1 trong mặc định theo đồng. Website dùng vụ đầu tiên DX27 khi chưa có cấu hình từ máy chủ. Vụ chọn bằng URL/tay và mặc định tương lai từ máy chủ vẫn ưu tiên.
- Tên, slug, tab, lựa chọn bản đồ, trang chi tiết, thẻ trang chủ và số liệu tổng đã bổ sung VH1.
- Tổng sau bổ sung: 5 cánh đồng, 108 thửa, 77 hộ theo tổng từng cánh đồng, 94.013,1 m².
- Bản Apps Script `Code_VH1.gs` gửi riêng đã bổ sung VH1 vào tọa độ thời tiết, tên hộ A1/A2, ba danh sách mã cánh đồng được phép, bộ nhận diện tên vụ và cấu hình vụ mặc định. Các phần còn lại được giữ nguyên từng byte, kể cả kết thúc dòng CRLF. Cần cập nhật phiên bản triển khai Apps Script hiện tại để những bổ sung này có hiệu lực; giữ URL `/exec` đang dùng. Mã nguồn backend được giao riêng, không đưa vào kho GitHub công khai.
