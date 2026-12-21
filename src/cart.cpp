// cart.cpp
#include "cart.h"

#include <algorithm>
#include <limits>

namespace {

const double EPS = 1e-12;

// Gini = 1 - p0^2 - p1^2 : bằng 0 khi nút thuần nhất, lớn nhất 0.5 khi hai lớp ngang nhau
double gini(int c0, int c1) {
    int n = c0 + c1;
    if (n == 0) return 0.0;
    double p0 = (double)c0 / n, p1 = (double)c1 / n;
    return 1.0 - p0 * p0 - p1 * p1;
}

struct Builder {
    const std::vector<Sample>& data;
    CartParams p;

    std::unique_ptr<Node> build(std::vector<int>& idx, int depth, int parentLabel) {
        auto node = std::make_unique<Node>();
        node->depth = depth;
        for (int i : idx) node->count[data[i].y]++;
        node->label = majorityLabel(node->count[0], node->count[1], parentLabel);

        int n = (int)idx.size();
        // Điều kiện dừng 1-3: nút thuần nhất, đạt độ sâu tối đa, quá ít mẫu để tách
        if (node->count[0] == 0 || node->count[1] == 0) return node;
        if (depth >= p.maxDepth || n < p.minSamplesSplit) return node;

        // Tìm (đặc trưng, ngưỡng) làm giảm Gini nhiều nhất
        double parentG = gini(node->count[0], node->count[1]);
        double bestGain = EPS;
        int bestF = -1;
        double bestT = 0;
        std::vector<int> order = idx;
        for (int f = 0; f < numFeatures(); ++f) {
            std::sort(order.begin(), order.end(),
                      [&](int a, int b) { return data[a].x[f] < data[b].x[f]; });
            int l[2] = {0, 0};
            for (int k = 0; k < n - 1; ++k) {
                l[data[order[k]].y]++;
                double v = data[order[k]].x[f], vNext = data[order[k + 1]].x[f];
                if (v == vNext) continue;  // chỉ đặt ngưỡng giữa hai giá trị khác nhau
                int nl = k + 1, nr = n - nl;
                if (nl < p.minSamplesLeaf || nr < p.minSamplesLeaf) continue;
                int r0 = node->count[0] - l[0], r1 = node->count[1] - l[1];
                double w = (nl * gini(l[0], l[1]) + nr * gini(r0, r1)) / n;
                double gain = parentG - w;
                if (gain > bestGain + EPS) {
                    bestGain = gain;
                    bestF = f;
                    bestT = (v + vNext) / 2.0;  // ngưỡng = trung điểm hai giá trị liền kề
                }
            }
        }
        // Điều kiện dừng 4: không có phép tách nào làm giảm Gini
        if (bestF < 0) return node;

        node->feature = bestF;
        node->threshold = bestT;
        node->gain = bestGain;
        std::vector<int> left, right;
        for (int i : idx) (data[i].x[bestF] <= bestT ? left : right).push_back(i);
        idx.clear();
        idx.shrink_to_fit();  // giải phóng bộ nhớ trước khi đệ quy
        node->children.push_back(build(left, depth + 1, node->label));
        node->children.push_back(build(right, depth + 1, node->label));
        return node;
    }
};

// Tổng số lỗi (trên tập huấn luyện) và số lá của nhánh con
void subtreeStats(const Node* n, int& errors, int& leaves) {
    if (n->isLeaf()) {
        errors += n->errorsAsLeaf();
        leaves += 1;
        return;
    }
    for (const auto& c : n->children) subtreeStats(c.get(), errors, leaves);
}

// Tìm nút trong có g(t) nhỏ nhất
void findWeakest(Node* n, int nTrain, Node*& best, double& bestG) {
    if (n->isLeaf()) return;
    int err = 0, leaves = 0;
    subtreeStats(n, err, leaves);
    double g = (double)(n->errorsAsLeaf() - err) / nTrain / (leaves - 1);
    if (g < bestG - EPS) {
        bestG = g;
        best = n;
    }
    for (auto& c : n->children) findWeakest(c.get(), nTrain, best, bestG);
}

void collapse(Node* n) {
    n->children.clear();
    n->feature = -1;
}

}  // namespace

Tree buildCART(const std::vector<Sample>& train, const CartParams& p) {
    Tree t;
    t.name = "CART";
    t.kind = TreeKind::CART;
    t.params = "Gini, maxDepth=" + (p.maxDepth >= 1000 ? std::string("khong gioi han") : std::to_string(p.maxDepth)) +
               ", minSplit=" + std::to_string(p.minSamplesSplit) + ", minLeaf=" + std::to_string(p.minSamplesLeaf);
    std::vector<int> idx(train.size());
    for (size_t i = 0; i < idx.size(); ++i) idx[i] = (int)i;
    Builder b{train, p};
    t.root = b.build(idx, 0, 0);
    return t;
}

void pruneToAlpha(Node* root, int nTrain, double alpha) {
    while (!root->isLeaf()) {
        Node* weakest = nullptr;
        double g = std::numeric_limits<double>::infinity();
        findWeakest(root, nTrain, weakest, g);
        if (!weakest || g > alpha + EPS) break;
        collapse(weakest);
    }
}

double chooseAlpha(const std::vector<Sample>& subTrain, const std::vector<Sample>& val, const CartParams& p,
                   std::vector<PruneStep>* path) {
    Tree t = buildCART(subTrain, p);
    std::vector<PruneStep> steps;
    double alpha = 0.0;
    int nTrain = (int)subTrain.size();
    while (true) {
        steps.push_back({alpha, countLeaves(t.root.get()), countNodes(t.root.get()), accuracy(t, subTrain),
                         accuracy(t, val)});
        if (t.root->isLeaf()) break;
        Node* weakest = nullptr;
        double g = std::numeric_limits<double>::infinity();
        findWeakest(t.root.get(), nTrain, weakest, g);
        alpha = std::max(alpha, g);
        collapse(weakest);
    }
    // Chọn bước có độ chính xác xác thực cao nhất; hòa thì chọn bước sau (cây nhỏ hơn)
    size_t best = 0;
    for (size_t i = 1; i < steps.size(); ++i)
        if (steps[i].valAcc >= steps[best].valAcc - EPS) best = i;
    // alpha đại diện: trung điểm khoảng [alpha_k, alpha_{k+1}) mà cây k là tối ưu
    double chosen = steps[best].alpha;
    for (size_t j = best + 1; j < steps.size(); ++j)
        if (steps[j].alpha > steps[best].alpha + EPS) {
            chosen = (steps[best].alpha + steps[j].alpha) / 2.0;
            break;
        }
    if (path) *path = steps;
    return chosen;
}

Tree buildPrunedCART(const std::vector<Sample>& train, const CartParams& p, double valRatio, unsigned seed,
                     double* chosenAlpha, std::vector<PruneStep>* path) {
    std::vector<Sample> sub, val;
    stratifiedSplit(train, valRatio, seed, sub, val);
    double alpha = chooseAlpha(sub, val, p, path);

    Tree t = buildCART(train, p);
    pruneToAlpha(t.root.get(), (int)train.size(), alpha);
    t.name = "CART + cat tia";
    t.params = "cost-complexity, alpha=" + fmtNum(alpha) + " (chon tren " + std::to_string((int)(valRatio * 100)) +
               "% train lam tap xac thuc)";
    if (chosenAlpha) *chosenAlpha = alpha;
    return t;
}
