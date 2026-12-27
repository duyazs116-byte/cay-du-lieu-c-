import random, sys
random.seed(2026)
def mot_sv():
    vang = random.choices(range(9), weights=[30,22,15,10,8,6,4,3,2])[0]
    diem = round(min(10, max(0, random.gauss(6.5, 1.7))), 1)
    nop = int(min(100, max(20, 100 - abs(random.gauss(0, 28)))))
    thang = random.randint(1, 12)
    y = 1 if (vang >= 4 or (diem < 5 and nop < 60)) else 0
    if random.random() < 0.06: y = 1 - y
    return [vang, diem, nop, thang, y]
def ghi(ten, n):
    with open(ten, "w") as f:
        f.write("so_buoi_vang,diem_giua_ky,ty_le_nop_bai,thang_sinh,nguy_co\n")
        for _ in range(n): f.write(",".join(str(v) for v in mot_sv()) + "\n")
out = sys.argv[1]
ghi(out + "/sinh_vien_train.csv", 400)
ghi(out + "/sinh_vien_test.csv", 100)
