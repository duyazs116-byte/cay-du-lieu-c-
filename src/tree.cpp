#include "tree.h"
#include <algorithm>
#include <iomanip>
#include <iostream>
#include <sstream>

namespace {
std::string formatDouble(double v) {
    std::ostringstream oss;
    oss << std::setprecision(4) << v;
    return oss.str();
}
} 

int majorityLabel(const std::vector<int>& counts, int fallbackLabel) {
    if (counts.empty()) return fallbackLabel;
    int bestLabel = fallbackLabel;
    int bestCount = -1;
    for (int c = 0; c < static_cast<int>(counts.size()); ++c) {
        if (counts[c] > bestCount) {
            bestCount = counts[c];
            bestLabel = c;
        }
    }
    return bestLabel;
}

int countNodes(const TreeNode* node) {
    if (!node) return 0;
    int total = 1;
    for (const auto& child : node->children) {
        total += countNodes(child.get());
    }
    return total;
}

int countLeaves(const TreeNode* node) {
    if (!node) return 0;
    if (node->isLeaf||node->children.empty()) return 1;
    int total = 0;
    for (const auto& child : node->children) {
        total += countLeaves(child.get());
    }
    return total;
}

int treeDepth(const TreeNode* node) {
    if (!node) return 0;
    if (node->isLeaf||node->children.empty()) return 0;
    int maxChildDepth = 0;
    for (const auto& child : node->children) {
        maxChildDepth = std::max(maxChildDepth, treeDepth(child.get()));
    }
    return 1 + maxChildDepth;
}

void PrintTree(const TreeNode* node, const std::vector<std::string>& featureNames, int depth, const std::string& prefix, bool isLast) {
    if (!node) return;
    std::string fname = (node->featureIndex >= 0 && node->featureIndex < static_cast<int>(featureNames.size())) ? featureNames[node->featureIndex] : ("x" + std::to_string(node->featureIndex + 1));
    int c0 = (node->counts.size() > 0) ? node->counts[0] : 0;
    int c1 = (node->counts.size() > 1) ? node->counts[1] : 0;
    if (depth == 0) {
        if (node->isLeaf) {
            std::cout << "GOC -> LA: lop " << node->label << " [n=" << node->sampleCount << ", lop0=" << c0 << ", lop1=" << c1 << "]\n";
            return;
        }
        std::cout << "GOC: tach theo " << fname << " [n=" << node->sampleCount << ", lop0=" << c0 << ", lop1=" << c1 << ", gain=" << formatDouble(node->gain) << "]\n";
    } else {
        std::string edgeText;
        if (depth - 1 < static_cast<int>(node->branchLabels.size()) &&
            !node->branchLabels[depth - 1].empty()) {
            edgeText = node->branchLabels[depth - 1];
        } else {
            edgeText = "nhanh";
        }
        std::cout << prefix << (isLast ? "`-- " : "|-- ") << edgeText << " => ";
        if (node->isLeaf) {
            std::cout << "LA: lop " << node->label << " [n=" << node->sampleCount << ", lop0=" << c0 << ", lop1=" << c1 << "]\n";
            return;
        }
        std::cout << "tach theo " << fname << " [n=" << node->sampleCount << ", lop0=" << c0 << ", lop1=" << c1 << "]\n";
    }

    for (size_t i = 0; i < node->children.size(); ++i) {
        const TreeNode* child = node->children[i].get();
        if (!child) continue;
        bool childIsLast = (i + 1 == node->children.size());
        std::string childEdge;
        if (node->isBinary) {
            childEdge = fname + (i == 0 ? " <= " : " > ") + formatDouble(node->threshold);
        } else if (i < node->branchLabels.size() && !node->branchLabels[i].empty()) {
            childEdge = fname + " " + node->branchLabels[i];
        } else {
            childEdge = fname + " [nhom " + std::to_string(i) + "]";
        }
        TreeNode* mutableChild = const_cast<TreeNode*>(child);
        if (mutableChild->branchLabels.size() < static_cast<size_t>(depth + 1)) {
            mutableChild->branchLabels.resize(depth + 1);
        }
        mutableChild->branchLabels[depth] = childEdge;
        std::string nextPrefix = (depth == 0) ? "" : (prefix + (isLast ? "    " : "|   "));
        PrintTree(child, featureNames, depth + 1, nextPrefix, childIsLast);
    }
}

int predictWithPath(const TreeNode* node, const std::vector<double>& sample, const std::vector<std::string>& featureNames, std::vector<std::string>& trace) {
    if (!node) {
        trace.push_back("Nut rong -> mac dinh lop 0");
        return 0;
    }
    if (node->isLeaf||node->children.empty()) {
        trace.push_back("LA: lop " + std::to_string(node->label));
        return node->label;
    }

    int f = node->featureIndex;
    std::string fname = (f >= 0 && f < static_cast<int>(featureNames.size())) ? featureNames[f] : ("x" + std::to_string(f + 1));
    double val = (f >= 0 && f < static_cast<int>(sample.size())) ? sample[f] : 0.0;
    if (node->isBinary) {
        int idx = (val <= node->threshold) ? 0 : 1;
        trace.push_back(fname + "=" + formatDouble(val) + (idx == 0 ? " <= " : " > ") + formatDouble(node->threshold));
        if (idx < static_cast<int>(node->children.size()) && node->children[idx]) {
            return predictWithPath(node->children[idx].get(), sample, featureNames, trace);
        }
        trace.push_back("LA (fallback): lop " + std::to_string(node->label));
        return node->label;
    }

    int binIdx = 0;
    if (!node->binEdges.empty()) {
        while (binIdx < static_cast<int>(node->binEdges.size()) && val > node->binEdges[binIdx]) {
            ++binIdx;
        }
    }
    if (binIdx >= static_cast<int>(node->children.size())) {
        binIdx = static_cast<int>(node->children.size()) - 1;
    }
    std::string edgeDesc = (binIdx < static_cast<int>(node->branchLabels.size()) && !node->branchLabels[binIdx].empty()) ? node->branchLabels[binIdx] : ("nhom " + std::to_string(binIdx));
    trace.push_back(fname + "=" + formatDouble(val) + " -> " + edgeDesc);

    if (node->children[binIdx]) {
        return predictWithPath(node->children[binIdx].get(), sample, featureNames, trace);
    }
    trace.push_back("LA (fallback): lop " + std::to_string(node->label));
    return node->label;
}