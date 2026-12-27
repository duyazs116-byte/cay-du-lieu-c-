// dataset.cpp
#include "dataset.h"

#include <algorithm>
#include <cctype>
#include <cmath>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <random>
#include <sstream>

namespace {

std::string trim(const std::string& s) {
    size_t b = 0, e = s.size();
    if (s.size() >= 3 && (unsigned char)s[0] == 0xEF &&
        (unsigned char)s[1] == 0xBB && (unsigned char)s[2] == 0xBF)
        b = 3;
    while (b < e && (std::isspace((unsigned char)s[b]) || s[b] == '"')) ++b;
    while (e > b && (std::isspace((unsigned char)s[e - 1]) || s[e - 1] == '"')) --e;
    return s.substr(b, e - b);
}

std::string lower(std::string s) {
    for (char& c : s) c = (char)std::tolower((unsigned char)c);
    return s;
}

std::vector<std::string> splitLine(const std::string& line) {
    std::vector<std::string> cells;
    std::string cell;
    std::stringstream ss(line);
    while (std::getline(ss, cell, ',')) cells.push_back(trim(cell));
    if (!line.empty() && line.back() == ',') cells.push_back("");  // ô cuối rỗng
    return cells;
}

// Chuyển chuỗi sang số thực; từ chối chuỗi rỗng, chữ, NaN, vô cực
bool parseNumber(const std::string& s, double& v) {
    if (s.empty()) return false;
    char* end = nullptr;
    v = std::strtod(s.c_str(), &end);
    if (end == s.c_str() || *end != '\0') return false;
    return std::isfinite(v);
}

void addExample(LoadReport& rep, int lineNo, const std::string& reason, const std::string& raw) {
    if (rep.examples.size() < 8)
        rep.examples.push_back("dong " + std::to_string(lineNo) + " (" + reason + "): " + raw);
}

}  // namespace

static int g_numFeatures = 4;
int numFeatures() { return g_numFeatures; }
void setNumFeatures(int k) { g_numFeatures = k; }

static std::vector<std::string> g_names;
void setFeatureNames(const std::vector<std::string>& names) { g_names = names; }

static std::string defaultName(int f) { return "x" + std::to_string(f + 1); }

std::string featureName(int f) {
    if (f >= 0 && f < (int)g_names.size() && !g_names[f].empty()) return g_names[f];
    return defaultName(f);
}

std::string fmtNum(double v) {
    if (std::fabs(v - std::round(v)) < 1e-9) return std::to_string((long long)std::llround(v));
    std::ostringstream os;
    os.precision(4);
    os << v;
    return os.str();
}

bool loadCSV(const std::string& path, std::vector<Sample>& out, LoadReport& rep) {
    out.clear();
    rep = LoadReport();
    rep.path = path;
    std::ifstream fin(path);
    if (!fin) {
        std::cerr << "[Loi] Khong mo duoc tep: " << path << "\n";
        return false;
    }

    std::string line;
    int lineNo = 0;
    // Vị trí cột của x1..xk (col[0..k-1]) và y (colY)
    std::vector<int> col;
    int colY = -1;
    size_t expectedCols = 0;

    // ---- Dòng tiêu đề ----
    while (std::getline(fin, line)) {
        ++lineNo;
        if (!line.empty() && line.back() == '\r') line.pop_back();
        if (trim(line).empty()) continue;
        std::vector<std::string> head = splitLine(line);
        expectedCols = head.size();
        std::vector<int> byName(MAX_FEATURES, -1);
        for (size_t i = 0; i < head.size(); ++i) {
            std::string h = lower(head[i]);
            for (int f = 0; f < MAX_FEATURES; ++f)
                if (h == defaultName(f)) byName[f] = (int)i;
            if (h == "y" || h == "label" || h == "nhan") colY = (int)i;
        }
        double tmp;
        bool allNumeric = std::all_of(head.begin(), head.end(),
                                      [&](const std::string& c) { return parseNumber(c, tmp); });
        // Cách 1: tiêu đề chuẩn x1, x2, ..., y (dữ liệu của đề)
        for (int f = 0; f < MAX_FEATURES && byName[f] >= 0; ++f) col.push_back(byName[f]);
        if (!col.empty() && colY >= 0) {
            for (int f = 0; f < (int)col.size(); ++f) rep.featureNames.push_back(defaultName(f));
            rep.labelName = head[colY];
        } else if (!allNumeric) {
            // Cách 2: tiêu đề có tên riêng (vd. so_buoi_vang, diem_giua_ky, ..., nguy_co)
            // Nhãn = cột tên y/label/nhan, nếu không có thì là cột cuối. Bỏ qua cột mã (id, stt, mssv).
            col.clear();
            if (head.size() < 2) {
                std::cerr << "[Loi] Tep " << path << " can it nhat 1 cot dac trung va 1 cot nhan\n";
                return false;
            }
            if (colY < 0) colY = (int)head.size() - 1;
            for (size_t i = 0; i < head.size() && (int)col.size() < MAX_FEATURES; ++i) {
                std::string h = lower(head[i]);
                if ((int)i == colY || h == "id" || h == "stt" || h == "mssv" || h == "ma_sv") continue;
                col.push_back((int)i);
                rep.featureNames.push_back(head[i]);
            }
            rep.labelName = head[colY];
        } else {
            // Cách 3: không có tiêu đề: cột cuối là nhãn, tối đa 4 cột ngay trước nó là đặc trưng
            col.clear();
            if (head.size() < 2) {
                std::cerr << "[Loi] Tep " << path << " can it nhat 1 cot dac trung va 1 cot nhan\n";
                return false;
            }
            int k = std::min<int>((int)head.size() - 1, 4);
            size_t start = head.size() - 1 - k;
            for (int f = 0; f < k; ++f) {
                col.push_back((int)(start + f));
                rep.featureNames.push_back(defaultName(f));
            }
            colY = (int)head.size() - 1;
            rep.labelName = "y";
            fin.clear();  // dòng đầu là dữ liệu -> đọc lại từ đầu
            fin.seekg(0);
            lineNo = 0;
        }
        break;
    }
    const int K = (int)col.size();
    rep.numFeatures = K;

    // ---- Các dòng dữ liệu ----
    while (std::getline(fin, line)) {
        ++lineNo;
        if (!line.empty() && line.back() == '\r') line.pop_back();
        if (trim(line).empty()) continue;
        ++rep.totalRows;
        std::vector<std::string> cells = splitLine(line);

        if (cells.size() < expectedCols) {
            ++rep.missingValue;
            addExample(rep, lineNo, "thieu cot", line);
            continue;
        }
        Sample s{};
        s.line = lineNo;
        bool ok = true;
        for (int f = 0; f < K && ok; ++f) {
            const std::string& c = cells[col[f]];
            if (c.empty()) {
                ++rep.missingValue;
                addExample(rep, lineNo, "thieu " + rep.featureNames[f], line);
                ok = false;
            } else if (!parseNumber(c, s.x[f])) {
                ++rep.badNumber;
                addExample(rep, lineNo, rep.featureNames[f] + " khong phai so", line);
                ok = false;
            }
        }
        if (!ok) continue;

        const std::string& yc = cells[colY];
        double yv;
        if (yc.empty()) {
            ++rep.missingValue;
            addExample(rep, lineNo, "thieu nhan " + rep.labelName, line);
            continue;
        }
        if (!parseNumber(yc, yv) || (yv != 0.0 && yv != 1.0)) {
            ++rep.badLabel;
            addExample(rep, lineNo, "nhan ngoai {0,1}", line);
            continue;
        }
        s.y = (int)yv;
        out.push_back(s);
        ++rep.validRows;
    }
    return true;
}

void printLoadReport(const LoadReport& rep) {
    std::cout << "Tep: " << rep.path << "\n"
              << "  So dong du lieu      : " << rep.totalRows << "\n"
              << "  Hop le               : " << rep.validRows << "\n"
              << "  Loai - thieu gia tri : " << rep.missingValue << "\n"
              << "  Loai - khong phai so : " << rep.badNumber << "\n"
              << "  Loai - nhan sai      : " << rep.badLabel << "\n"
              << "  Dac trung (" << rep.numFeatures << ")      :";
    for (const auto& n : rep.featureNames) std::cout << " " << n;
    std::cout << "  | nhan: " << rep.labelName << "\n";
    for (const auto& e : rep.examples) std::cout << "    * " << e << "\n";
}

void stratifiedSplit(const std::vector<Sample>& data, double valRatio, unsigned seed,
                     std::vector<Sample>& trainPart, std::vector<Sample>& valPart) {
    trainPart.clear();
    valPart.clear();
    std::mt19937 rng(seed);
    for (int cls = 0; cls <= 1; ++cls) {
        std::vector<Sample> group;
        for (const Sample& s : data)
            if (s.y == cls) group.push_back(s);
        std::shuffle(group.begin(), group.end(), rng);
        size_t nVal = (size_t)std::llround(group.size() * valRatio);
        for (size_t i = 0; i < group.size(); ++i)
            (i < nVal ? valPart : trainPart).push_back(group[i]);
    }
    // giữ thứ tự theo dòng gốc cho dễ đọc
    auto byLine = [](const Sample& a, const Sample& b) { return a.line < b.line; };
    std::sort(trainPart.begin(), trainPart.end(), byLine);
    std::sort(valPart.begin(), valPart.end(), byLine);
}
