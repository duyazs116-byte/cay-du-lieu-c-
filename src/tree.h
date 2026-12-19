#pragma once
#include <memory>
#include <string>
#include <vector>

struct TreeNode {
    bool isLeaf = false;
    int label = 0;
    int featureIndex = -1;
    double threshold = 0.0;
    bool isBinary = false;
    double gain = 0.0;
    int sampleCount = 0;
    std::vector<int> counts;
    std::vector<double> binEdges;
    std::vector<std::string> branchLabels;
    std::vector<std::unique_ptr<TreeNode>> children;
};

struct Dataset {
    std::vector<std::string> featureNames;
    std::vector<std::vector<double>> X;
    std::vector<int> y;
    int numClasses = 2;
};

int majorityLabel(const std::vector<int>& counts, int fallbackLabel);
int countNodes(const TreeNode* node);
int countLeaves(const TreeNode* node);
int treeDepth(const TreeNode* node);

void PrintTree(const TreeNode* node, const std::vector<std::string>& featureNames, int depth = 0, const std::string& prefix = "", bool isLast = true);

int predictWithPath(const TreeNode* node, const std::vector<double>& sample, const std::vector<std::string>& featureNames, std::vector<std::string>& trace);