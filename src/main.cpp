// main.cpp - Chương trình chính: menu tương tác và chế độ chạy tự động (--batch)
//
// Biên dịch: g++ -std=c++17 -O2 -Wall src/*.cpp -o dtree
// Chạy     : ./dtree data/train.csv data/test.csv          (menu)
//            ./dtree data/train.csv data/test.csv --batch  (chạy toàn bộ, in kết quả)

#include <algorithm>
#include <cctype>
#include <chrono>
#include <filesystem>
#include <fstream>
#include <iostream>
#include <limits>
#include <string>
#include <vector>

#include "cart.h"
#include "dataset.h"
#include "evaluate.h"
#include "id3.h"

namespace fs = std::filesystem;

struct App {
    std::string trainPath = "data/train.csv", testPath = "data/test.csv";
    std::vector<Sample> train, test;
    CartParams cartP;
    Id3Params id3P;
    double valRatio = 0.2;
    unsigned seed = 42;
    std::string outDir = "output";

    Tree cart, id3, pruned;
    bool built = false;
    double alpha = 0;
    std::vector<PruneStep> prunePath;
    std::vector<ModelResult> results;
};

// ---------------- Nhập liệu an toàn ----------------
static std::string trimStr(const std::string& s) {
    size_t b = 0, e = s.size();
    while (b < e && std::isspace((unsigned char)s[b])) ++b;
    while (e > b && std::isspace((unsigned char)s[e - 1])) --e;
    return s.substr(b, e - b);
}

static bool readLine(std::string& s) {
    if (!std::getline(std::cin, s)) return false;
    if (!s.empty() && s.back() == '\r') s.pop_back();
    return true;
}

static int askInt(const std::string& prompt, int lo, int hi, int def) {
    while (true) {
        std::cout << prompt << " [" << def << "]: ";
        std::string s;
        if (!readLine(s)) std::exit(0);
        s = trimStr(s);
        if (s.empty()) return def;
        try {
            size_t pos;
            int v = std::stoi(s, &pos);
            if (pos == s.size() && v >= lo && v <= hi) return v;
        } catch (...) {
        }
        std::cout << "  Gia tri khong hop le, nhap so nguyen trong [" << lo << ", " << hi << "].\n";
    }
}

static double askDouble(const std::string& prompt) {
    while (true) {
        std::cout << prompt << ": ";
        std::string s;
        if (!readLine(s)) std::exit(0);
        s = trimStr(s);
        try {
            size_t pos;
            double v = std::stod(s, &pos);
            if (pos == s.size()) return v;
        } catch (...) {
        }
        std::cout << "  Khong phai so hop le, nhap lai.\n";
    }
}

static std::string askStr(const std::string& prompt, const std::string& def) {
    std::cout << prompt << " [" << def << "]: ";
    std::string s;
    if (!readLine(s)) std::exit(0);
    s = trimStr(s);
    return s.empty() ? def : s;
}

// ---------------- Các chức năng ----------------
static void classBalance(const std::vector<Sample>& d) {
    int c1 = 0;
    for (const auto& s : d) c1 += s.y;
    std::cout << "  Phan bo lop: lop0=" << ((int)d.size() - c1) << ", lop1=" << c1 << "\n";
}

static bool loadData(App& a) {
    LoadReport r1, r2;
    a.built = false;
    a.train.clear();
    a.test.clear();
    if (!loadCSV(a.trainPath, a.train, r1) || !loadCSV(a.testPath, a.test, r2)) {
        a.train.clear();
        a.test.clear();
        return false;
    }
    if (r1.featureNames != r2.featureNames) {
        std::cout << "[Loi] Tep train va tep test khong cung cac cot dac trung.\n";
        a.train.clear();
        a.test.clear();
        return false;
    }
    setNumFeatures(r1.numFeatures);
    setFeatureNames(r1.featureNames);
    printLoadReport(r1);
    classBalance(a.train);
    printLoadReport(r2);
    classBalance(a.test);
    if (a.train.empty()) {
        std::cout << "[Loi] Tap huan luyen khong co mau hop le.\n";
        a.train.clear();
        a.test.clear();
        return false;
    }
    if (a.test.empty())
        std::cout << "[Canh bao] Tap kiem tra khong co mau hop le: cot Acc test se khong co y nghia.\n";
    return true;
}

template <class F>
static double avgMs(F f, int repeat) {
    auto t0 = std::chrono::steady_clock::now();
    for (int i = 0; i < repeat; ++i) f();
    auto t1 = std::chrono::steady_clock::now();
    return std::chrono::duration<double, std::milli>(t1 - t0).count() / repeat;
}

static void buildAll(App& a) {
    const int R = 5;
    double msCart = avgMs([&] { a.cart = buildCART(a.train, a.cartP); }, R);
    double msId3 = avgMs([&] { a.id3 = buildID3(a.train, a.id3P); }, R);
    double msPr = avgMs(
        [&] { a.pruned = buildPrunedCART(a.train, a.cartP, a.valRatio, a.seed, &a.alpha, &a.prunePath); }, R);
    a.built = true;
    a.results = {evaluateModel(a.cart, a.train, a.test, msCart), evaluateModel(a.id3, a.train, a.test, msId3),
                 evaluateModel(a.pruned, a.train, a.test, msPr)};
    std::cout << "Da xay 3 cay: CART (" << countNodes(a.cart.root.get()) << " nut), ID3 ("
              << countNodes(a.id3.root.get()) << " nut), CART + cat tia (" << countNodes(a.pruned.root.get())
              << " nut).\n";
}

static const Tree& pickTree(App& a) {
    int k = askInt("Chon cay: 1=CART, 2=ID3, 3=CART + cat tia", 1, 3, 1);
    return k == 1 ? a.cart : (k == 2 ? a.id3 : a.pruned);
}

static void exportTrees(App& a) {
    fs::create_directories(a.outDir);
    const Tree* ts[3] = {&a.cart, &a.id3, &a.pruned};
    const char* files[3] = {"cay_cart.txt", "cay_id3.txt", "cay_cart_cat_tia.txt"};
    for (int i = 0; i < 3; ++i) {
        std::ofstream f(a.outDir + "/" + files[i]);
        printTree(*ts[i], f);
        std::cout << "Da ghi " << a.outDir << "/" << files[i] << "\n";
    }
}

static void setParams(App& a) {
    int d = askInt("CART - do sau toi da (0 = khong gioi han)", 0, 100, a.cartP.maxDepth >= 1000 ? 0 : a.cartP.maxDepth);
    a.cartP.maxDepth = d == 0 ? 1000 : d;
    a.cartP.minSamplesSplit = askInt("CART - so mau toi thieu de tach", 2, 100000, a.cartP.minSamplesSplit);
    a.cartP.minSamplesLeaf = askInt("CART - so mau toi thieu moi la", 1, 100000, a.cartP.minSamplesLeaf);
    a.id3P.numBins = askInt("ID3 - so nhom gia tri moi dac trung", 2, 20, a.id3P.numBins);
    a.valRatio = askInt("Cat tia - % train dung lam tap xac thuc", 5, 50, (int)(a.valRatio * 100)) / 100.0;
    a.seed = (unsigned)askInt("Hat ngau nhien khi chia tap xac thuc", 0, 1000000, (int)a.seed);
    a.built = false;
    std::cout << "Da cap nhat tham so. Hay xay lai cay (muc 3).\n";
}

static void predictManual(App& a) {
    double x[MAX_FEATURES] = {0};
    for (int f = 0; f < numFeatures(); ++f) x[f] = askDouble("Nhap " + featureName(f));
    int y = askInt("Nhan that neu biet (0/1), -1 neu khong biet", -1, 1, -1);
    std::cout << "\n";
    explainSample(a.cart, a.train, x, y, std::cout);
    explainSample(a.id3, a.train, x, y, std::cout);
    explainSample(a.pruned, a.train, x, y, std::cout);

    std::cout << "\n########## SO SANH NUT RE NHANH DAU TIEN ##########\n";
    comparePaths(a.cart, a.id3, x, std::cout);
    comparePaths(a.cart, a.pruned, x, std::cout);
    comparePaths(a.id3, a.pruned, x, std::cout);
}

static void runBatch(App& a) {
    std::cout << "\n########## 1. DOC VA KIEM TRA DU LIEU ##########\n";
    if (!loadData(a)) return;
    std::cout << "\n########## 2. XAY DUNG CAY ##########\n";
    buildAll(a);
    std::cout << "\n########## 3. CAU TRUC CAY (in toi do sau 3; ban day du trong thu muc " << a.outDir << ") ##########\n";
    printTree(a.cart, std::cout, 3);
    printTree(a.id3, std::cout, 3);
    printTree(a.pruned, std::cout, 3);
    exportTrees(a);
    std::cout << "\n########## 4. CAI TIEN: CHON ALPHA ##########\n";
    printPrunePath(a.prunePath, a.alpha, std::cout, a.outDir + "/duong_cat_tia.csv");
    std::cout << "\n########## 5. SO SANH 3 PHIEN BAN ##########\n";
    printComparison(a.results, std::cout);
    exportComparisonCSV(a.results, a.outDir + "/so_sanh.csv");
    std::cout << "\n########## 6. MAU BI PHAN LOAI SAI (toi da 3 mau moi cay) ##########\n";
    analyzeMistakes(a.cart, a.train, a.test, std::cout, 3);
    analyzeMistakes(a.id3, a.train, a.test, std::cout, 3);
    analyzeMistakes(a.pruned, a.train, a.test, std::cout, 3);

    std::cout << "\n########## 6b. NUT RE NHANH DAU TIEN KHI CART vs ID3 DOAN KHAC NHAU ##########\n";
    int shown = 0;
    for (const Sample& s : a.test) {
        int p1 = predict(a.cart, s.x), p2 = predict(a.id3, s.x);
        if (p1 != p2) {
            std::cout << "\n# Mau test dong " << s.line << " (nhan that=" << s.y << ")\n";
            comparePaths(a.cart, a.id3, s.x, std::cout);
            if (++shown >= 2) break;
        }
    }
    if (shown == 0) std::cout << "(Khong co mau nao CART va ID3 doan khac nhau trong tap test)\n";

    std::cout << "\n########## 7. CAY LON HON CO TOT HON? ##########\n";
    CartParams base = a.cartP;
    depthSweep(a.train, a.test, base, std::min(15, std::max(1, treeDepth(a.cart.root.get()))), std::cout,
               a.outDir + "/quet_do_sau.csv");
}

int main(int argc, char** argv) {
    App a;
    bool batch = false;
    std::vector<std::string> paths;
    for (int i = 1; i < argc; ++i) {
        std::string s = argv[i];
        if (s == "--batch") batch = true;
        else if (s.rfind("--out=", 0) == 0) a.outDir = s.substr(6);
        else paths.push_back(s);
    }
    if (paths.size() >= 1) a.trainPath = paths[0];
    if (paths.size() >= 2) a.testPath = paths[1];
    if (paths.size() == 1) a.testPath = paths[0];

    if (batch) {
        runBatch(a);
        return 0;
    }

    std::cout << "Dang nap du lieu mac dinh...\n";
    loadData(a);
    while (true) {
        std::cout << "\n=========== CAY QUYET DINH: CART & ID3 ===========\n"
                  << "Train: " << a.trainPath << " (" << a.train.size() << " mau) | Test: " << a.testPath << " ("
                  << a.test.size() << " mau) | Cay: " << (a.built ? "da xay" : "CHUA xay") << "\n"
                  << " 1. Nap du lieu tu tep khac\n"
                  << " 2. Thiet lap tham so\n"
                  << " 3. Xay dung 3 cay (CART, ID3, CART + cat tia)\n"
                  << " 4. Hien thi cau truc cay\n"
                  << " 5. Du doan mot mau nhap tay (xem duong di tren ca 3 cay + so sanh nut re)\n"
                  << " 6. Bang so sanh 3 phien ban (+ xuat CSV)\n"
                  << " 7. Phan tich mau kiem tra bi phan loai sai\n"
                  << " 8. Thi nghiem: cay lon hon co du doan tot hon? (quet do sau)\n"
                  << " 9. Xuat toan bo cay ra tep\n"
                  << " 0. Thoat\n";
        int c = askInt("Chon", 0, 9, 3);
        if (c == 0) break;
        if (c == 1) {
            a.trainPath = askStr("Duong dan train", a.trainPath);
            a.testPath = askStr("Duong dan test", a.testPath);
            loadData(a);
            continue;
        }
        if (c == 2) {
            setParams(a);
            continue;
        }
        if (a.train.empty()) {
            std::cout << "Chua co du lieu huan luyen hop le. Chon muc 1.\n";
            continue;
        }
        if (c == 3) {
            buildAll(a);
            continue;
        }
        if (!a.built) {
            std::cout << "Chua xay cay, dang xay tu dong...\n";
            buildAll(a);
        }
        switch (c) {
            case 4: {
                const Tree& t = pickTree(a);
                int d = askInt("In toi do sau (-1 = toan bo)", -1, 100, 3);
                printTree(t, std::cout, d);
                break;
            }
            case 5: predictManual(a); break;
            case 6: {
                printComparison(a.results, std::cout);
                fs::create_directories(a.outDir);
                printPrunePath(a.prunePath, a.alpha, std::cout, a.outDir + "/duong_cat_tia.csv");
                exportComparisonCSV(a.results, a.outDir + "/so_sanh.csv");
                break;
            }
            case 7: {
                const Tree& t = pickTree(a);
                int k = askInt("So mau sai toi da muon xem", 1, 1000, 5);
                analyzeMistakes(t, a.train, a.test, std::cout, k);
                break;
            }
            case 8: {
                fs::create_directories(a.outDir);
                int m = askInt("Do sau toi da can quet", 1, 50, 12);
                depthSweep(a.train, a.test, a.cartP, m, std::cout, a.outDir + "/quet_do_sau.csv");
                break;
            }
            case 9: exportTrees(a); break;
        }
    }
    return 0;
}
