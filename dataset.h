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

// Thống kê quá trình đọc tệp: bao nhiêu dòng hợp lệ, bao nhiêu dòng bị loại và vì sao
struct LoadReport {
    std::string path;
    int totalRows = 0;      // số dòng dữ liệu (không tính tiêu đề, dòng trống)
    int validRows = 0;
    int missingValue = 0;   // thiếu cột hoặc ô rỗng
    int badNumber = 0;      // giá trị không phải số hợp lệ
    int badLabel = 0;       // nhãn ngoài tập {0,1}
    int numFeatures = 0;    // số cột đặc trưng tìm thấy
    std::vector<std::string> featureNames;  // tên cột đặc trưng theo tiêu đề
    std::string labelName;  // tên cột nhãn
    std::vector<std::string> examples;  // vài dòng lỗi để minh họa
};

// Đọc tệp CSV. Trả về false nếu không mở được tệp hoặc không tìm thấy cột cần thiết.
bool loadCSV(const std::string& path, std::vector<Sample>& out, LoadReport& rep);
void printLoadReport(const LoadReport& rep);

// Chia phân tầng (giữ tỉ lệ lớp 0/1) thành tập huấn luyện con và tập xác thực
void stratifiedSplit(const std::vector<Sample>& data, double valRatio, unsigned seed,
                     std::vector<Sample>& trainPart, std::vector<Sample>& valPart);

std::string featureName(int f);       // 0 -> "x1", ...
std::string fmtNum(double v);         // in số gọn: 3 thay vì 3.000000
