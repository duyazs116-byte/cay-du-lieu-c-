// cart.h - Thuật toán CART (chỉ số Gini, tách nhị phân theo ngưỡng) và cải tiến cắt tỉa
#pragma once
#include <vector>

#include "tree.h"

struct CartParams {
    int maxDepth = 1000;       // gần như không giới hạn -> cây đầy đủ (bản gốc)
    int minSamplesSplit = 2;   // nút có ít hơn số mẫu này thì không tách nữa
    int minSamplesLeaf = 1;    // mỗi nhánh con phải có ít nhất số mẫu này
};

Tree buildCART(const std::vector<Sample>& train, const CartParams& p);

// ---------- Cải tiến: cắt tỉa theo độ phức tạp chi phí (cost-complexity pruning) ----------
// Với mỗi nút trong t:  g(t) = (R(t) - R(T_t)) / (|la(T_t)| - 1)
//   R(t)  : tỉ lệ lỗi trên tập huấn luyện nếu biến t thành lá
//   R(T_t): tỉ lệ lỗi của cả nhánh con gốc t
// g(t) nhỏ = nhánh con thêm nhiều lá nhưng giảm lỗi rất ít -> nên cắt trước ("mắt xích yếu nhất").

struct PruneStep {
    double alpha;   // giá trị alpha mà tại đó cây này trở thành tối ưu
    int leaves;
    int nodes;
    double trainAcc;
    double valAcc;
};

// Cắt tỉa tại chỗ mọi nhánh có g(t) <= alpha. nTrain: số mẫu huấn luyện dùng để chuẩn hóa lỗi.
void pruneToAlpha(Node* root, int nTrain, double alpha);

// Chọn alpha: dựng cây đầy đủ trên phần train con, cắt dần từng mắt xích yếu,
// đo độ chính xác trên tập xác thực, chọn alpha tốt nhất (hòa -> chọn cây nhỏ hơn).
double chooseAlpha(const std::vector<Sample>& subTrain, const std::vector<Sample>& val,
                   const CartParams& p, std::vector<PruneStep>* path);

// Bản cải tiến hoàn chỉnh: tách 20% train làm tập xác thực để chọn alpha,
// sau đó dựng lại cây trên TOÀN BỘ train và cắt tỉa với alpha đã chọn.
Tree buildPrunedCART(const std::vector<Sample>& train, const CartParams& p, double valRatio,
                     unsigned seed, double* chosenAlpha, std::vector<PruneStep>* path);
