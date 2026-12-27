// evaluate.cpp
#include "evaluate.h"

#include <algorithm>
#include <chrono>
#include <cmath>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <sstream>

namespace {

std::string pct(double a) {
    std::ostringstream os;
    os << std::fixed << std::setprecision(2) << a * 100 << "%";
    return os.str();
}

std::string fixed(double v, int prec) {
    std::ostringstream os;
    os << std::fixed << std::setprecision(prec) << v;
    return os.str();
}

std::string sampleText(const double x[]) {
    std::string s = "(";
    for (int f = 0; f < numFeatures(); ++f) s += (f ? ", " : "") + featureName(f) + "=" + fmtNum(x[f]);
    return s + ")";
}

}  // namespace

ModelResult evaluateModel(const Tree& t, const std::vector<Sample>& train, const std::vector<Sample>& test,
                          double buildMs) {
    ModelResult r;
    r.name = t.name;
    r.params = t.params;
    r.nodes = countNodes(t.root.get());
    r.leaves = countLeaves(t.root.get());
    r.depth = treeDepth(t.root.get());
    r.trainAcc = accuracy(t, train);
    r.importance = featureImportance(t);
    r.buildMs = buildMs;

    const int REPEAT = 50;
    int sink = 0;
    auto t0 = std::chrono::steady_clock::now();
    for (int k = 0; k < REPEAT; ++k)
        for (const Sample& s : test) sink += predict(t, s.x);
    auto t1 = std::chrono::steady_clock::now();
    r.predictUs = std::chrono::duration<double, std::micro>(t1 - t0).count() / REPEAT;
    (void)sink;

    int ok = 0;
    for (const Sample& s : test) {
        int p = predict(t, s.x);
        r.cm[s.y][p]++;
        ok += (p == s.y);
    }
    r.testAcc = test.empty() ? 0 : (double)ok / test.size();
    return r;
}

void printComparison(const std::vector<ModelResult>& rs, std::ostream& os) {
    os << "\n" << std::left << std::setw(16) << "Phien ban" << std::right << std::setw(7) << "So nut"
       << std::setw(7) << "So la" << std::setw(8) << "Do sau" << std::setw(11) << "Acc train" << std::setw(11)
       << "Acc test" << std::setw(12) << "Xay (ms)" << std::setw(14) << "Du doan (us)" << "\n";
    os << std::string(86, '-') << "\n";
    for (const auto& r : rs)
        os << std::left << std::setw(16) << r.name << std::right << std::setw(7) << r.nodes << std::setw(7)
           << r.leaves << std::setw(8) << r.depth << std::setw(11) << pct(r.trainAcc) << std::setw(11)
           << pct(r.testAcc) << std::setw(12) << fixed(r.buildMs, 3) << std::setw(14) << fixed(r.predictUs, 1)
           << "\n";
    os << "\nTham so:\n";
    for (const auto& r : rs) os << "  - " << r.name << ": " << r.params << "\n";
    os << "\nMa tran nham lan tren tap kiem tra [hang = nhan that, cot = du doan]:\n";
    for (const auto& r : rs) {
        int tp = r.cm[1][1], fp = r.cm[0][1], fn = r.cm[1][0];
        double prec = tp + fp ? (double)tp / (tp + fp) : 0, rec = tp + fn ? (double)tp / (tp + fn) : 0;
        os << "  " << r.name << ":  that0 -> [" << r.cm[0][0] << ", " << r.cm[0][1] << "]   that1 -> ["
           << r.cm[1][0] << ", " << r.cm[1][1] << "]   precision(lop1)=" << pct(prec)
           << "  recall(lop1)=" << pct(rec) << "\n";
    }
    os << "\nMuc do quan trong cua dac trung (tong = 100%):\n";
    for (const auto& r : rs) {
        os << "  " << std::left << std::setw(16) << r.name << std::right;
        for (size_t f = 0; f < r.importance.size(); ++f)
            os << "  " << featureName((int)f) << "=" << std::setw(7) << pct(r.importance[f]);
        os << "\n";
    }
    os << "(Thoi gian xay cay la trung binh nhieu lan chay, khong tinh thoi gian doc tep.)\n";
}

void exportComparisonCSV(const std::vector<ModelResult>& rs, const std::string& path) {
    std::ofstream f(path);
    f << "phien_ban,so_nut,so_la,do_sau,acc_train,acc_test,xay_ms,du_doan_us,tn,fp,fn,tp,tham_so\n";
    for (const auto& r : rs)
        f << r.name << "," << r.nodes << "," << r.leaves << "," << r.depth << "," << fixed(r.trainAcc, 4) << ","
          << fixed(r.testAcc, 4) << "," << fixed(r.buildMs, 4) << "," << fixed(r.predictUs, 2) << "," << r.cm[0][0]
          << "," << r.cm[0][1] << "," << r.cm[1][0] << "," << r.cm[1][1] << ",\"" << r.params << "\"\n";
    std::cout << "Da ghi " << path << "\n";
}

void explainSample(const Tree& t, const std::vector<Sample>& train, const double x[], int trueLabel,
                   std::ostream& os) {
    std::vector<std::string> trace;
    const Node* leaf = nullptr;
    int pred = predict(t, x, &trace, &leaf);
    os << "  Cay " << t.name << ":\n";
    for (const auto& s : trace) os << "    " << s << "\n";
    if (trueLabel < 0) return;

    os << "    Nhan that = " << trueLabel << ", du doan = " << pred << (pred == trueLabel ? "  (DUNG)" : "  (SAI)")
       << "\n";
    if (pred == trueLabel) return;

    // ---- Gợi ý nguyên nhân ----
    double purity = leaf->n() ? (double)leaf->count[leaf->label] / leaf->n() : 0;
    os << "    Phan tich:\n";
    if (leaf->n() == 0)
        os << "     - Mau roi vao nhom gia tri khong co mau huan luyen nao: la lay nhan da so cua nut cha.\n";
    else if (leaf->n() <= 3)
        os << "     - La chi co " << leaf->n()
           << " mau huan luyen: cay da tach qua sau theo vai mau le (co the la nhan nhieu) -> qua khop.\n";
    else if (purity < 0.8)
        os << "     - La lan ca hai lop (do thuan " << pct(purity)
           << "): vung nay hai lop chong lan, dac trung khong du phan biet.\n";
    else
        os << "     - La kha thuan (do thuan " << pct(purity) << ", n=" << leaf->n()
           << ") nhung mau nam o phia lop kia: mau nay co the la ngoai le hoac nhan nhieu.\n";

    // 5 láng giềng gần nhất trong tập huấn luyện (khoảng cách Euclid)
    std::vector<std::pair<double, int>> d;
    for (size_t i = 0; i < train.size(); ++i) {
        double s = 0;
        for (int f = 0; f < numFeatures(); ++f) s += (train[i].x[f] - x[f]) * (train[i].x[f] - x[f]);
        d.push_back({std::sqrt(s), (int)i});
    }
    size_t k = std::min<size_t>(5, d.size());
    std::partial_sort(d.begin(), d.begin() + k, d.end());
    int same = 0;
    os << "     - 5 mau huan luyen gan nhat:\n";
    for (size_t j = 0; j < k; ++j) {
        const Sample& s = train[d[j].second];
        same += (s.y == trueLabel);
        os << "         train dong " << s.line << " " << sampleText(s.x) << " y=" << s.y
           << "  (khoang cach " << fixed(d[j].first, 3) << ")\n";
    }
    if (same <= (int)k / 2)
        os << "       -> Da so lang gieng mang nhan " << 1 - trueLabel
           << ": ngay ca mo hinh khac cung de doan sai; nhan that cua mau co the la nhieu.\n";
    else
        os << "       -> Da so lang gieng mang dung nhan that: loi do cach cay chia vung (nguong/nhom chua phu hop).\n";
}

void analyzeMistakes(const Tree& t, const std::vector<Sample>& train, const std::vector<Sample>& test,
                     std::ostream& os, int maxShow) {
    std::vector<const Sample*> wrong;
    for (const Sample& s : test)
        if (predict(t, s.x) != s.y) wrong.push_back(&s);
    os << "\n=== " << t.name << ": " << wrong.size() << "/" << test.size() << " mau kiem tra bi phan loai sai ===\n";
    for (int i = 0; i < (int)wrong.size() && i < maxShow; ++i) {
        const Sample& s = *wrong[i];
        os << "\n# Mau test dong " << s.line << " " << sampleText(s.x) << "\n";
        explainSample(t, train, s.x, s.y, os);
    }
    if ((int)wrong.size() > maxShow) os << "\n... (an " << wrong.size() - maxShow << " mau sai con lai)\n";
}
void comparePaths(const Tree& t1, const Tree& t2, const double x[], std::ostream& os) {
    if (!t1.root || !t2.root) { os << "  (mot trong hai cay rong)\n"; return; }
    int pred1 = predict(t1, x), pred2 = predict(t2, x);
    os << "\n--- So sanh duong di: " << t1.name << " vs " << t2.name << " ---\n";
    os << "  Du doan: " << t1.name << " = " << pred1 << ", " << t2.name << " = " << pred2
       << (pred1 == pred2 ? "  [GIONG NHAU]" : "  [KHAC NHAU]") << "\n";
    const Node* n1 = t1.root.get();
    const Node* n2 = t2.root.get();
    int step = 0;
    while (!n1->isLeaf() && !n2->isLeaf()) {
        int b1 = childIndex(n1, t1.kind, x);
        int b2 = childIndex(n2, t2.kind, x);
        std::string br1 = branchText(n1, t1.kind, b1);
        std::string br2 = branchText(n2, t2.kind, b2);
        if (n1->feature != n2->feature || br1 != br2) {
            os << "  => RE NHANH DAU TIEN tai do sau " << step << ":\n";
            os << "     - " << t1.name << ": tach theo " << featureName(n1->feature)
               << ", gia tri mau = " << fmtNum(x[n1->feature]) << " -> nhanh " << br1 << "\n";
            os << "     - " << t2.name << ": tach theo " << featureName(n2->feature)
               << ", gia tri mau = " << fmtNum(x[n2->feature]) << " -> nhanh " << br2 << "\n";
            return;
        }
        n1 = n1->children[b1].get();
        n2 = n2->children[b2].get();
        ++step;
    }
    os << "  => Hai cay di cung huong den khi mot cay dung o la (do sau " << step << ").\n";
}
void depthSweep(const std::vector<Sample>& train, const std::vector<Sample>& test, const CartParams& base,
                int maxD, std::ostream& os, const std::string& csvPath) {
    std::ofstream csv(csvPath);
    csv << "max_depth,so_nut,do_sau_thuc,acc_train,acc_test\n";
    os << "\nThi nghiem CART theo do sau toi da (chi de PHAN TICH, khong dung tap test de chon tham so):\n";
    os << std::setw(9) << "maxDepth" << std::setw(8) << "So nut" << std::setw(11) << "Acc train" << std::setw(11)
       << "Acc test" << "\n";
    for (int d = 1; d <= maxD; ++d) {
        CartParams p = base;
        p.maxDepth = d;
        Tree t = buildCART(train, p);
        double a = accuracy(t, train), b = accuracy(t, test);
        int nodes = countNodes(t.root.get());
        os << std::setw(9) << d << std::setw(8) << nodes << std::setw(11) << pct(a) << std::setw(11) << pct(b) << "\n";
        csv << d << "," << nodes << "," << treeDepth(t.root.get()) << "," << fixed(a, 4) << "," << fixed(b, 4) << "\n";
    }
    os << "Da ghi " << csvPath << " (dung de ve bieu do trong bao cao)\n";
}

void printPrunePath(const std::vector<PruneStep>& path, double chosen, std::ostream& os, const std::string& csvPath) {
    std::ofstream csv(csvPath);
    csv << "buoc,alpha,so_la,so_nut,acc_subtrain,acc_val\n";
    os << "\nDuong cat tia (cay day du tren 80% train -> chi con goc), danh gia tren 20% xac thuc:\n";
    os << std::setw(5) << "Buoc" << std::setw(12) << "alpha" << std::setw(7) << "So la" << std::setw(12) << "Acc train"
       << std::setw(10) << "Acc val" << "\n";
    for (size_t i = 0; i < path.size(); ++i) {
        const auto& s = path[i];
        csv << i << "," << fixed(s.alpha, 6) << "," << s.leaves << "," << s.nodes << "," << fixed(s.trainAcc, 4) << ","
            << fixed(s.valAcc, 4) << "\n";
        // in gọn: chỉ in khi số lá thay đổi đáng kể hoặc ở cuối
        bool show = path.size() <= 25 || i % (path.size() / 20 + 1) == 0 || i + 1 == path.size();
        if (show)
            os << std::setw(5) << i << std::setw(12) << fixed(s.alpha, 6) << std::setw(7) << s.leaves << std::setw(12)
               << pct(s.trainAcc) << std::setw(10) << pct(s.valAcc) << "\n";
    }
    os << "alpha duoc chon = " << fixed(chosen, 6) << "  (Da ghi day du vao " << csvPath << ")\n";
}
