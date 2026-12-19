#include "id3.h"

#include <algorithm>
#include <cmath>
#include <iomanip>
#include <numeric>
#include <sstream>

namespace {
std::string fmtNum(double v) {
    std::ostringstream oss;
    oss << std::setprecision(4) << v;
    return oss.str();
}
} // namespace

ID3Tree::ID3Tree(ID3Params params) : params_(params) {
    if (params_.numBins < 2) params_.numBins = 2;
}

FeatureDiscretizer ID3Tree::computeCuts(const std::vector<double>& values, int maxBins) {
    FeatureDiscretizer disc;
    if (values.empty()) {
        disc.numBins = 1;
        return disc;
    }

    int k = std::max(2, maxBins);
    std::vector<double> sorted = values;
    std::sort(sorted.begin(), sorted.end());

    std::vector<double> uniqueVals;
    uniqueVals.reserve(sorted.size());
    for (double v : sorted) {
        if (uniqueVals.empty() || v > uniqueVals.back()) {
            uniqueVals.push_back(v);
        }
    }

    if (static_cast<int>(uniqueVals.size()) <= k) {
        disc.discreteExact = true;
        disc.uniqueValues = uniqueVals;
        disc.numBins = static_cast<int>(uniqueVals.size());
        return disc;
    }

    // Chia theo phan vi: moi nhom co so mau xap xi nhau
    disc.discreteExact = false;
    disc.cutEdges.clear();
    for (int i = 1; i < k; ++i) {
        size_t idx = (static_cast<size_t>(i) * sorted.size()) / static_cast<size_t>(k);
        if (idx > 0 && idx < sorted.size()) {
            double edge = 0.5 * (sorted[idx - 1] + sorted[idx]);
            if (disc.cutEdges.empty() || edge > disc.cutEdges.back()) {
                disc.cutEdges.push_back(edge);
            }
        }
    }
    disc.numBins = static_cast<int>(disc.cutEdges.size()) + 1;
    return disc;
}

int ID3Tree::binIndexForValue(const FeatureDiscretizer& disc, double value) {
    if (disc.discreteExact) {
        auto it = std::lower_bound(disc.uniqueValues.begin(), disc.uniqueValues.end(), value);
        if (it == disc.uniqueValues.end()) {
            return disc.uniqueValues.empty() ? 0 : static_cast<int>(disc.uniqueValues.size()) - 1;
        }
        int idx = static_cast<int>(it - disc.uniqueValues.begin());
        if (idx > 0 && std::abs(value - disc.uniqueValues[idx - 1]) < std::abs(value - *it)) {
            return idx - 1;
        }
        return idx;
    }

    int bin = 0;
    while (bin < static_cast<int>(disc.cutEdges.size()) && value > disc.cutEdges[bin]) {
        ++bin;
    }
    return bin;
}

std::string ID3Tree::describeBin(const FeatureDiscretizer& disc, int binIdx) {
    if (disc.discreteExact) {
        if (binIdx >= 0 && binIdx < static_cast<int>(disc.uniqueValues.size())) {
            return "== " + fmtNum(disc.uniqueValues[binIdx]);
        }
        return "[nhom " + std::to_string(binIdx) + "]";
    }

    if (disc.cutEdges.empty()) return "[tat ca]";
    if (binIdx == 0) return "<= " + fmtNum(disc.cutEdges[0]);
    if (binIdx >= static_cast<int>(disc.cutEdges.size())) {
        return "> " + fmtNum(disc.cutEdges.back());
    }
    return "(" + fmtNum(disc.cutEdges[binIdx - 1]) + ", " + fmtNum(disc.cutEdges[binIdx]) + "]";
}

double ID3Tree::calcEntropy(const std::vector<int>& indices,
                            const std::vector<int>& y,
                            int numClasses) {
    if (indices.empty()) return 0.0;
    std::vector<int> counts(std::max(2, numClasses), 0);
    for (int idx : indices) {
        int c = y[idx];
        if (c >= 0 && c < static_cast<int>(counts.size())) {
            ++counts[c];
        }
    }

    double n = static_cast<double>(indices.size());
    double entropy = 0.0;
    for (int c : counts) {
        if (c > 0) {
            double p = static_cast<double>(c) / n;
            entropy -= p * std::log2(p);
        }
    }
    return entropy;
}

void ID3Tree::fit(const Dataset& trainData) {
    featureNames_ = trainData.featureNames;
    discretizers_.clear();
    root_.reset();

    if (trainData.X.empty() || trainData.y.empty()) return;

    int numFeatures = static_cast<int>(trainData.X[0].size());
    if (static_cast<int>(featureNames_.size()) != numFeatures) {
        featureNames_.clear();
        for (int f = 0; f < numFeatures; ++f) {
            featureNames_.push_back("x" + std::to_string(f + 1));
        }
    }

    // Tinh nguong roi rac hoa chi tren tap train
    discretizers_.resize(numFeatures);
    for (int f = 0; f < numFeatures; ++f) {
        std::vector<double> col;
        col.reserve(trainData.X.size());
        for (const auto& row : trainData.X) {
            col.push_back(row[f]);
        }
        discretizers_[f] = computeCuts(col, params_.numBins);
    }

    std::vector<int> allIndices(trainData.X.size());
    std::iota(allIndices.begin(), allIndices.end(), 0);

    std::vector<int> rootCounts(std::max(2, trainData.numClasses), 0);
    for (int yv : trainData.y) {
        if (yv >= 0 && yv < static_cast<int>(rootCounts.size())) ++rootCounts[yv];
    }
    int rootMajority = majorityLabel(rootCounts, 0);

    std::vector<bool> usedFeatures(numFeatures, false);
    root_ = buildNode(trainData, allIndices, usedFeatures, 0, rootMajority);
}

std::unique_ptr<TreeNode> ID3Tree::buildNode(const Dataset& data,
                                             const std::vector<int>& indices,
                                             std::vector<bool> usedFeatures,
                                             int depth,
                                             int parentMajority) const {
    auto node = std::make_unique<TreeNode>();
    node->isBinary = false;
    node->sampleCount = static_cast<int>(indices.size());
    node->counts.assign(std::max(2, data.numClasses), 0);

    for (int idx : indices) {
        int c = data.y[idx];
        if (c >= 0 && c < static_cast<int>(node->counts.size())) {
            ++node->counts[c];
        }
    }

    int label = majorityLabel(node->counts, parentMajority);
    node->label = label;

    int activeClasses = 0;
    for (int c : node->counts) {
        if (c > 0) ++activeClasses;
    }

    int numFeatures = static_cast<int>(discretizers_.size());
    bool anyUnused = false;
    for (int f = 0; f < numFeatures; ++f) {
        if (!usedFeatures[f] && discretizers_[f].numBins > 1) {
            anyUnused = true;
            break;
        }
    }

    if (activeClasses <= 1 || depth >= params_.maxDepth ||
        static_cast<int>(indices.size()) < params_.minSamplesSplit || !anyUnused) {
        node->isLeaf = true;
        return node;
    }

    double baseEntropy = calcEntropy(indices, data.y, data.numClasses);
    int bestFeature = -1;
    double bestGain = 0.0;

    for (int f = 0; f < numFeatures; ++f) {
        if (usedFeatures[f]) continue;
        const auto& disc = discretizers_[f];
        if (disc.numBins <= 1) continue;

        std::vector<std::vector<int>> buckets(disc.numBins);
        for (int idx : indices) {
            int b = binIndexForValue(disc, data.X[idx][f]);
            buckets[b].push_back(idx);
        }

        double weightedEntropy = 0.0;
        double total = static_cast<double>(indices.size());
        for (const auto& bucket : buckets) {
            if (!bucket.empty()) {
                weightedEntropy += (static_cast<double>(bucket.size()) / total) *
                                   calcEntropy(bucket, data.y, data.numClasses);
            }
        }

        double gain = baseEntropy - weightedEntropy;
        if (gain > bestGain + 1e-12) {
            bestGain = gain;
            bestFeature = f;
        }
    }

    if (bestFeature == -1) {
        node->isLeaf = true;
        return node;
    }

    const auto& bestDisc = discretizers_[bestFeature];
    node->featureIndex = bestFeature;
    node->gain = bestGain;
    node->binEdges = bestDisc.cutEdges;

    std::vector<std::vector<int>> buckets(bestDisc.numBins);
    for (int idx : indices) {
        int b = binIndexForValue(bestDisc, data.X[idx][bestFeature]);
        buckets[b].push_back(idx);
    }

    usedFeatures[bestFeature] = true; // Moi dac trung chi dung 1 lan tren 1 duong di

    node->branchLabels.resize(bestDisc.numBins);
    for (int b = 0; b < bestDisc.numBins; ++b) {
        node->branchLabels[b] = describeBin(bestDisc, b);
        if (buckets[b].empty()) {
            // Nhom khong co mau -> la mang nhan da so cua nut cha
            auto leaf = std::make_unique<TreeNode>();
            leaf->isLeaf = true;
            leaf->label = label;
            leaf->counts.assign(std::max(2, data.numClasses), 0);
            leaf->sampleCount = 0;
            node->children.push_back(std::move(leaf));
        } else {
            node->children.push_back(
                buildNode(data, buckets[b], usedFeatures, depth + 1, label));
        }
    }

    return node;
}

int ID3Tree::predict(const std::vector<double>& sample) const {
    std::vector<std::string> trace;
    return predict(sample, trace);
}

int ID3Tree::predict(const std::vector<double>& sample, std::vector<std::string>& trace) const {
    return predictWithPath(root_.get(), sample, featureNames_, trace);
}

std::vector<int> ID3Tree::predictBatch(const std::vector<std::vector<double>>& X) const {
    std::vector<int> preds;
    preds.reserve(X.size());
    for (const auto& row : X) {
        preds.push_back(predict(row));
    }
    return preds;
}