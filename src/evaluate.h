// evaluate.h - Đánh giá, so sánh các phiên bản cây và phân tích mẫu bị phân loại sai
#pragma once
#include <iosfwd>
#include <string>
#include <vector>

#include "cart.h"
#include "id3.h"

struct ModelResult {
    std::string name, params;
    int nodes = 0, leaves = 0, depth = 0;
    double trainAcc = 0, testAcc = 0;
    double buildMs = 0;      // thời gian xây cây (trung bình nhiều lần, KHÔNG tính đọc tệp)
    double predictUs = 0;    // thời gian dự đoán cả tập kiểm tra (micro giây)
    int cm[2][2] = {{0, 0}, {0, 0}};
    std::vector<double> importance;  // mức độ quan trọng từng đặc trưng  // ma trận nhầm lẫn: cm[nhãn thật][nhãn dự đoán]
};

ModelResult evaluateModel(const Tree& t, const std::vector<Sample>& train, const std::vector<Sample>& test,
                          double buildMs);
void printComparison(const std::vector<ModelResult>& rs, std::ostream& os);
void exportComparisonCSV(const std::vector<ModelResult>& rs, const std::string& path);

// Liệt kê các mẫu kiểm tra bị phân loại sai, kèm đường đi, thống kê lá và 5 láng giềng gần nhất
void analyzeMistakes(const Tree& t, const std::vector<Sample>& train, const std::vector<Sample>& test,
                     std::ostream& os, int maxShow);

// Phân tích chi tiết một mẫu (dùng cho cả mẫu nhập tay)
void explainSample(const Tree& t, const std::vector<Sample>& train, const double x[], int trueLabel,
                   std::ostream& os);

// Thí nghiệm: cây lớn hơn có dự đoán tốt hơn không? Quét maxDepth = 1..maxD
void depthSweep(const std::vector<Sample>& train, const std::vector<Sample>& test, const CartParams& base,
                int maxD, std::ostream& os, const std::string& csvPath);

void printPrunePath(const std::vector<PruneStep>& path, double chosen, std::ostream& os, const std::string& csvPath);
// So sánh đường đi 2 cây trên cùng 1 mẫu; chỉ ra nút rẽ nhánh đầu tiên khác nhau
void comparePaths(const Tree& t1, const Tree& t2, const double x[], std::ostream& os);
