// id3.cpp
#include "id3.h"

#include <algorithm>
#include <cmath>

namespace {

const double EPS = 1e-12;

double entropy(int c0, int c1) {
    int n = c0 + c1;
    if (n == 0) return 0.0;
    double h = 0;
    for (int c : {c0, c1})
        if (c > 0) {
            double q = (double)c / n;
            h -= q * std::log2(q);
        }
    return h;
}

int binOf(const std::vector<double>& cuts, double v) {
    return (int)(std::lower_bound(cuts.begin(), cuts.end(), v) - cuts.begin());
}

struct Builder {
    const std::vector<Sample>& data;
    Id3Params p;
    std::vector<std::vector<double>> cuts;

    std::unique_ptr<Node> build(const std::vector<int>& idx, std::vector<bool> used, int depth, int parentLabel) {
        auto node = std::make_unique<Node>();
        node->depth = depth;
        for (int i : idx) node->count[data[i].y]++;
        node->label = majorityLabel(node->count[0], node->count[1], parentLabel);

        int n = (int)idx.size();
        if (n == 0 || node->count[0] == 0 || node->count[1] == 0) return node;
        if (depth >= p.maxDepth || n < p.minSamplesSplit) return node;

        double H = entropy(node->count[0], node->count[1]);
        double bestGain = EPS;
        int bestF = -1;
        for (int f = 0; f < numFeatures(); ++f) {
            if (used[f] || cuts[f].empty()) continue;
            int nb = (int)cuts[f].size() + 1;
            std::vector<int> c0(nb, 0), c1(nb, 0);
            for (int i : idx) {
                int b = binOf(cuts[f], data[i].x[f]);
                (data[i].y == 0 ? c0 : c1)[b]++;
            }
            double rem = 0;
            for (int b = 0; b < nb; ++b) rem += (double)(c0[b] + c1[b]) / n * entropy(c0[b], c1[b]);
            double gain = H - rem;
            if (gain > bestGain + EPS) {
                bestGain = gain;
                bestF = f;
            }
        }
        if (bestF < 0) return node;

        node->feature = bestF;
        node->gain = bestGain;
        node->cuts = cuts[bestF];
        int nb = (int)node->cuts.size() + 1;
        std::vector<std::vector<int>> groups(nb);
        for (int i : idx) groups[binOf(node->cuts, data[i].x[bestF])].push_back(i);
        used[bestF] = true;
        for (int b = 0; b < nb; ++b)
            node->children.push_back(build(groups[b], used, depth + 1, node->label));
        return node;
    }
};

}  // namespace

std::vector<std::vector<double>> computeCuts(const std::vector<Sample>& train, int numBins) {
    std::vector<std::vector<double>> all(numFeatures());
    if (train.empty() || numBins < 2) return all;
    for (int f = 0; f < numFeatures(); ++f) {
        std::vector<double> v;
        for (const Sample& s : train) v.push_back(s.x[f]);
        std::sort(v.begin(), v.end());
        std::vector<double> distinct = v;
        distinct.erase(std::unique(distinct.begin(), distinct.end()), distinct.end());
        std::vector<double>& c = all[f];
        if ((int)distinct.size() <= numBins) {
            for (size_t i = 0; i + 1 < distinct.size(); ++i) c.push_back((distinct[i] + distinct[i + 1]) / 2.0);
        } else {
            size_t n = v.size();
            for (int q = 1; q < numBins; ++q) {
                size_t k = q * n / numBins;
                double a = v[k - 1], b = v[k];
                c.push_back(a < b ? (a + b) / 2.0 : a);
            }
            std::sort(c.begin(), c.end());
            c.erase(std::unique(c.begin(), c.end()), c.end());
            double maxV = distinct.back();
            c.erase(std::remove_if(c.begin(), c.end(), [&](double x) { return x >= maxV; }), c.end());
        }
    }
    return all;
}

Tree buildID3(const std::vector<Sample>& train, const Id3Params& p) {
    Tree t;
    t.name = "ID3";
    t.kind = TreeKind::ID3;
    t.params = "Entropy, " + std::to_string(p.numBins) + " nhom/dac trung (phan vi)" +
               (p.maxDepth < 1000 ? ", maxDepth=" + std::to_string(p.maxDepth) : std::string());
    Builder b{train, p, computeCuts(train, p.numBins)};
    std::vector<int> idx(train.size());
    for (size_t i = 0; i < idx.size(); ++i) idx[i] = (int)i;
    t.root = b.build(idx, std::vector<bool>(numFeatures(), false), 0, 0);
    return t;
}