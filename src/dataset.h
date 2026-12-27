// dataset.h - Đọc, kiểm tra và chia dữ liệu CSV cho bài toán cây quyết định
#pragma once
#include <string>
#include <vector>

constexpr int MAX_FEATURES = 8;   // tối đa x1..x8 (đề dùng x1..x4; sample.csv chỉ có x1, x2)

int numFeatures();          // số đặc trưng của bộ dữ liệu đang dùng
void setNumFeatures(int k);
// Tên đặc trưng lấy từ dòng tiêu đề (vd. "so_buoi_vang"); rỗng -> dùng x1, x2, ...
void setFeatureNames(const std::vector<std::string>& names);

struct Sample {
    double x[MAX_FEATURES];  // đặc trưng x1..xk
    int y;                   // nhãn 0 hoặc 1 (KHÔNG dùng làm đặc trưng)
    int line;                // số dòng trong tệp gốc, để truy vết khi phân tích lỗi
};

struct LoadReport {
    std::string path;
    int totalRows = 0;
    int validRows = 0;
    int missingValue = 0;
    int badNumber = 0;
    int badLabel = 0;
    int numFeatures = 0;
    std::vector<std::string> featureNames;
    std::string labelName;
    std::vector<std::string> examples;
};

bool loadCSV(const std::string& path, std::vector<Sample>& out, LoadReport& rep);
void printLoadReport(const LoadReport& rep);

void stratifiedSplit(const std::vector<Sample>& data, double valRatio, unsigned seed,
                     std::vector<Sample>& trainPart, std::vector<Sample>& valPart);

std::string featureName(int f);
std::string fmtNum(double v);