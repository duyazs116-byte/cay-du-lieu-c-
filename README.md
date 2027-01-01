# Đề tài 03 – Xây dựng cây quyết định bằng C++ (CART & ID3)

Bài tập lớn môn **Cấu trúc dữ liệu và Giải thuật** – Trường Đại học Thăng Long.

Chương trình học quy tắc phân loại (lớp 0 / lớp 1) từ dữ liệu có nhãn với 4 đặc trưng `x1..x4`, gồm:

| Phiên bản | Tiêu chí tách | Kiểu tách | Ghi chú |
|---|---|---|---|
| **CART** (gốc) | Chỉ số Gini | Nhị phân theo ngưỡng `x <= t` | Cây đầy đủ, không giới hạn độ sâu |
| **ID3** (gốc) | Độ lợi thông tin (entropy) | Nhiều nhánh theo nhóm giá trị | Đặc trưng số được chia nhóm theo phân vị trên tập train |
| **CART + cắt tỉa** (cải tiến) | Gini + cost-complexity pruning | Nhị phân | Chọn `alpha` trên 20% train làm tập xác thực |

## 1. Cấu trúc thư mục

```
dtree/
├── src/
│   ├── dataset.h/.cpp   # đọc CSV, kiểm tra dòng lỗi, chia tập xác thực phân tầng
│   ├── tree.h/.cpp      # cấu trúc Node, dự đoán + truy vết đường đi, đếm nút, in cây
│   ├── cart.h/.cpp      # CART (Gini) và cải tiến cắt tỉa cost-complexity
│   ├── id3.h/.cpp       # ID3 (entropy) và rời rạc hóa đặc trưng số
│   ├── evaluate.h/.cpp  # bảng so sánh, ma trận nhầm lẫn, phân tích mẫu sai, quét độ sâu
│   └── main.cpp         # menu tương tác và chế độ --batch
├── tests/               # các ca kiểm thử nhóm tự xây dựng
├── data/                # đặt train.csv, test.csv, sample.csv của thư mục 03_Tree vào đây
├── Makefile
└── README.md
```

## 2. Biên dịch

Yêu cầu trình biên dịch hỗ trợ C++17 (g++ ≥ 8, MinGW-w64, clang, hoặc MSVC 2019+).

```bash
g++ -std=c++17 -O2 -Wall src/*.cpp -o dtree        # Linux / macOS
g++ -std=c++17 -O2 -Wall src/*.cpp -o dtree.exe    # Windows (MinGW-w64)
# hoặc
make
```

## 3. Chạy chương trình

Giải nén `Dataset_BTL.zip`, chép `train.csv`, `test.csv`, `sample.csv` trong thư mục `03_Tree` vào `data/`.

```bash
./dtree                                       # menu, mặc định đọc data/train.csv và data/test.csv
./dtree data/train.csv data/test.csv          # menu với tệp chỉ định
./dtree data/train.csv data/test.csv --batch  # chạy toàn bộ và in kết quả (dùng khi lấy số liệu cho báo cáo)
./dtree data/sample.csv --batch               # một tệp: dùng làm cả train và test (ví dụ minh họa)
./dtree data/train.csv data/test.csv --batch --out=ket_qua   # đổi thư mục xuất kết quả
```

Menu:

```
 1. Nap du lieu tu tep khac
 2. Thiet lap tham so
 3. Xay dung 3 cay (CART, ID3, CART + cat tia)
 4. Hien thi cau truc cay
 5. Du doan mot mau nhap tay (xem duong di tren ca 3 cay)
 6. Bang so sanh 3 phien ban (+ xuat CSV)
 7. Phan tich mau kiem tra bi phan loai sai
 8. Thi nghiem: cay lon hon co du doan tot hon? (quet do sau)
 9. Xuat toan bo cay ra tep
 0. Thoat
```

> Chuỗi hiển thị trên màn hình viết **không dấu** để không bị lỗi font trên console Windows.

### Tệp kết quả (thư mục `output/`)

| Tệp | Nội dung | Dùng trong báo cáo |
|---|---|---|
| `so_sanh.csv` | số nút, số lá, độ sâu, độ chính xác train/test, thời gian, ma trận nhầm lẫn | Bảng so sánh chương 4 |
| `duong_cat_tia.csv` | alpha, số lá, độ chính xác train/val từng bước cắt | Biểu đồ chọn alpha |
| `quet_do_sau.csv` | độ chính xác train/test theo maxDepth | Biểu đồ "cây lớn hơn có tốt hơn?" |
| `cay_*.txt` | toàn bộ cấu trúc từng cây | Phụ lục |

## 4. Tóm tắt thuật toán

**Đọc dữ liệu.** Tìm cột theo tên `x1..x4, y`; nếu không có tiêu đề thì lấy 5 cột cuối. Dòng bị loại nếu thiếu cột/ô rỗng, có giá trị không phải số, hoặc nhãn ngoài `{0,1}`; chương trình in số dòng bị loại theo từng lý do. Nhãn `y` không bao giờ được dùng làm đặc trưng.

**CART.** Tại mỗi nút, với từng đặc trưng: sắp xếp mẫu theo giá trị, quét một lượt để thử mọi ngưỡng là trung điểm giữa hai giá trị liền kề khác nhau, chọn ngưỡng làm Gini có trọng số nhỏ nhất. Độ phức tạp mỗi nút: `O(d · n log n)` (d = 4 đặc trưng).
Điều kiện dừng: nút thuần nhất; đạt `maxDepth`; ít hơn `minSamplesSplit` mẫu; hoặc không phép tách nào làm giảm Gini. Nhãn lá = nhãn đa số; hòa thì lấy nhãn của nút cha.

**ID3.** Trước khi dựng cây, mỗi đặc trưng số được chia thành tối đa `k` nhóm (mặc định 4) **chỉ dựa trên train**: nếu đặc trưng có ≤ k giá trị khác nhau thì mỗi giá trị là một nhóm, ngược lại chia theo phân vị (mỗi nhóm có số mẫu xấp xỉ nhau). Tại mỗi nút, chọn đặc trưng có độ lợi thông tin lớn nhất, tạo một nhánh cho mỗi nhóm; mỗi đặc trưng chỉ dùng một lần trên một đường đi (nên độ sâu tối đa là 4). Nhóm không có mẫu → lá mang nhãn đa số của nút cha.

**Cải tiến – cắt tỉa cost-complexity.** Cây đầy đủ học thuộc cả nhãn nhiễu. Với mỗi nút trong `t`:
`g(t) = (R(t) − R(T_t)) / (số lá của T_t − 1)` – mức giảm lỗi trên mỗi lá thêm vào. Lặp lại việc cắt nút có `g(t)` nhỏ nhất ("mắt xích yếu nhất") để được chuỗi cây nhỏ dần. Chọn `alpha` bằng cách tách 20% train (phân tầng, seed 42) làm tập xác thực, chọn cây có độ chính xác xác thực cao nhất (hòa → cây nhỏ hơn); sau đó dựng lại cây trên **toàn bộ train** và cắt với `alpha` đó. Tập test chỉ dùng để đánh giá cuối cùng.

**Độ quan trọng đặc trưng.** Tổng (số mẫu tại nút / số mẫu gốc) × độ giảm Gini (hoặc độ lợi thông tin) của các nút tách theo đặc trưng đó. Dữ liệu đề có `x4` là nhiễu, nên cây dùng `x4` nhiều là dấu hiệu học thuộc nhiễu.

**Phân tích mẫu sai.** Với mỗi mẫu bị đoán sai, chương trình in đường đi từ gốc đến lá, thống kê mẫu trong lá, và 5 mẫu train gần nhất, kèm gợi ý nguyên nhân: lá quá nhỏ (quá khớp), lá lẫn hai lớp (đặc trưng không đủ phân biệt), hay mẫu có thể là nhãn nhiễu.

## 5. Ví dụ với sample.csv

`sample.csv` chỉ có hai cột đặc trưng `x1, x2` (chương trình tự nhận số cột `x1..xk`). Bốn dòng có `x1 = 1, 2, 4, 5`, nhãn `0, 0, 1, 1`, `x2 = 0` ở cả bốn dòng.
CART chọn ngưỡng `x1 <= 3` (trung điểm của 2 và 4), Gini giảm 0,5 – khớp README của dữ liệu:

```
GOC: tach theo x1  [n=4, lop0=2, lop1=2, giam Gini 0.5]
|-- x1 <= 3 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]
`-- x1 > 3 (Sai)    =>  LA: lop 1  [n=2, lop0=0, lop1=2]
```

- `x1 = 2` → `2 <= 3` đúng → nhánh trái → **lớp 0**.
- `x1 = 4` → `4 <= 3` sai → nhánh phải → **lớp 1**.
- `x2` chỉ có một giá trị nên không tồn tại ngưỡng nào chia được dữ liệu thành hai phần khác rỗng → độ giảm Gini bằng 0 → `x2` không phân biệt được hai lớp.

## 6. Kiểm thử

| Ca | Tệp | Mục đích | Kết quả mong đợi |
|---|---|---|---|
| 1 | `03_Tree/sample.csv` | Ví dụ đề bài (2 đặc trưng) | CART tách `x1 <= 3`, Gini giảm 0,5, đúng 4/4 |
| 2 | `03_Tree/train.csv` + `test.csv` | Dữ liệu chính 1.200 / 300 mẫu | Bảng so sánh 3 phiên bản |
| 3 | `03_Tree/constant.csv` | Mọi cột hằng, nhãn 2–2 | Không có ngưỡng nào → gốc là lá |
| 4 | `03_Tree/invalid.csv` | Ô thiếu, nhãn 2 | Loại cả 2 dòng, báo lý do, không xây cây |
| 5 | `tests/tc02_du_lieu_loi.csv` | (Nhóm tự dựng) ô rỗng, chữ, nhãn 2 / −1 / abc, thiếu cột, dòng trống | Giữ 5 dòng hợp lệ, liệt kê từng dòng bị loại |
| 6 | `tests/tc03_mot_lop.csv` | (Nhóm tự dựng) toàn nhãn 1 | Gốc là lá, luôn đoán lớp 1 |
| 7 | `tests/tc04_xor.csv` | (Nhóm tự dựng) XOR: không phép tách đơn nào giảm Gini | Gốc là lá – hạn chế của chiến lược tham lam |
| 8 | `tests/tc05_trung_dac_trung_khac_nhan.csv` | (Nhóm tự dựng) cùng đặc trưng, khác nhãn | Lá mang nhãn đa số |
| 9 | `tests/tc06_khong_tieu_de_co_cot_id.csv` | (Nhóm tự dựng) không tiêu đề, có cột id | Tự lấy cột cuối làm nhãn |
| 11 | `data/ung_dung/sinh_vien_*.csv` | (Nhóm tự dựng) ứng dụng cảnh báo sớm, tên cột riêng, có cột nhiễu `thang_sinh` | Cây cắt tỉa tìm lại đúng quy tắc giả định, không dùng `thang_sinh` |
| 10 | `tests/tc01_vi_du_de_bai.csv` | (Nhóm tự dựng) ví dụ đề với 4 cột | Bản cắt tỉa thành 1 lá vì tập xác thực quá nhỏ – cải tiến **chưa** có ích |

`all.csv` = `train.csv` + `test.csv` nối tiếp (đã kiểm tra), chỉ dùng để thử hàm chia, **không** ghép với train/test khi so sánh.

Chạy tất cả:

```bash
for f in tests/*.csv; do ./dtree "$f" --batch --out=output_test; done
```

## 7. Ứng dụng minh họa: cảnh báo sớm sinh viên có nguy cơ trượt môn

**Dữ liệu tổng hợp, không phải điểm thật của sinh viên nào.** File `data/ung_dung/tao_du_lieu.py` sinh 400 dòng train và 100 dòng test (hạt giống 2026) theo quy tắc nhóm tự đặt:

- `nguy_co = 1` nếu `so_buoi_vang >= 4`, hoặc (`diem_giua_ky < 5` **và** `ty_le_nop_bai < 60`).
- Đảo ngẫu nhiên 6% nhãn để mô phỏng nhiễu.
- `thang_sinh` (1–12) là cột nhiễu, không ảnh hưởng tới nhãn – vai trò giống `x4` trong dữ liệu của đề.

Chương trình tự đọc tên cột từ dòng tiêu đề (cột cuối là nhãn), nên cây in ra điều kiện dễ hiểu:

```bash
./dtree data/ung_dung/sinh_vien_train.csv data/ung_dung/sinh_vien_test.csv --batch
```

```
GOC: tach theo so_buoi_vang  [n=400, lop0=294, lop1=106, giam Gini 0.2468]
|-- so_buoi_vang <= 3.5 (Dung)
|   |-- ty_le_nop_bai <= 59.5 (Dung)
|   |   |-- diem_giua_ky <= 5.05 (Dung)  =>  LA: lop 1  [n=9, lop0=0, lop1=9]
|   |   `-- diem_giua_ky > 5.05 (Sai)    =>  LA: lop 0  [n=39, lop0=35, lop1=4]
|   `-- ty_le_nop_bai > 59.5 (Sai)       =>  LA: lop 0  [n=267, lop0=254, lop1=13]
`-- so_buoi_vang > 3.5 (Sai)             =>  LA: lop 1  [n=85, lop0=5, lop1=80]
```

| Phiên bản | Số nút | Đúng trên test | Mức dùng `thang_sinh` |
|---|---|---|---|
| CART đầy đủ | 107 | 82,0% | 2,4% |
| ID3 | 137 | 89,0% | 13,7% |
| CART + cắt tỉa | 7 | 94,0% | 0% |

Cây cắt tỉa tìm lại đúng quy tắc giả định (ngưỡng 3,5 buổi, 59,5%, 5,05 điểm) và bỏ hẳn cột nhiễu. Ở chế độ menu, mục 5 cho phép nhập một sinh viên mới và xem lý do được xếp vào nhóm nguy cơ.

## 8. Làm việc nhóm trên GitHub

- Mỗi việc là một **Issue** được giao cho một thành viên (vd. "Cài CART", "Cài ID3", "Cắt tỉa", "Đọc & kiểm tra dữ liệu", "Bảng so sánh & phân tích lỗi", "Báo cáo chương 3").
- Mỗi thành viên làm trên nhánh riêng (`feature/cart`, `feature/id3`, …), commit bằng **tài khoản cá nhân**, mở **Pull Request** để thành viên khác rà soát trước khi gộp vào `main`.
- Gợi ý chia module theo tệp nguồn: `dataset` · `cart` · `id3` · `evaluate` + `main`.
- Nếu kho để riêng tư, thêm giảng viên làm collaborator (quyền đọc).

  ## Cách chạy trên Windows

Cần g++ (ví dụ MinGW đi kèm Code::Blocks). Mở Terminal (PowerShell) tại thư mục dự án và chạy lần lượt:

```
$env:Path = "C:\Program Files\CodeBlocks\MinGW\bin;" + $env:Path
g++ -std=c++17 src/*.cpp -o dtree -lstdc++fs
./dtree data/train.csv data/test.csv
```

Chạy tự động và lưu kết quả:
```
./dtree data/train.csv data/test.csv --batch --out=ket_qua/03_Tree
```
chạy thử:
```
cd /workspaces/cay-du-lieu-c-/demo
python3 -m http.server 8000
```


