// id3.h - Thuật toán ID3 (độ lợi thông tin / entropy, tách nhiều nhánh theo nhóm giá trị)

#pragma once
#include <vector>

#include "tree.h"

struct Id3Params {
    int numBins = 4;          // số nhóm giá trị tối đa cho mỗi đặc trưng số
    int maxDepth = 1000;      // ID3 cổ điển: mỗi đặc trưng dùng 1 lần trên một đường đi -> sâu tối đa 4
    int minSamplesSplit = 2;
};

// Rời rạc hóa: tính ranh giới nhóm cho từng đặc trưng chỉ từ tập huấn luyện.
std::vector<std::vector<double>> computeCuts(const std::vector<Sample>& train, int numBins);

Tree buildID3(const std::vector<Sample>& train, const Id3Params& p);
