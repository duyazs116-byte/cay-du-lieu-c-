// tree.h - Cấu trúc nút cây dùng chung cho CART và ID3; dự đoán, đếm nút, in cây
#pragma once
#include <iosfwd>
#include <memory>
#include <string>
#include <vector>

#include "dataset.h"

struct Node {
    int feature = -1;
    double threshold = 0.0;
    std::vector<double> cuts;
    std::vector<std::unique_ptr<Node>> children;
    int count[2] = {0, 0};
    int label = 0;
    int depth = 0;
    double gain = 0.0;

    bool isLeaf() const { return children.empty(); }
    int n() const { return count[0] + count[1]; }
    int errorsAsLeaf() const { return n() - count[label]; }
};

enum class TreeKind { CART, ID3 };

struct Tree {
    std::string name;
    std::string params;
    TreeKind kind = TreeKind::CART;
    std::unique_ptr<Node> root;
};

int childIndex(const Node* node, TreeKind kind, const double x[]);
std::string branchText(const Node* node, TreeKind kind, int idx);

int predict(const Tree& t, const double x[], std::vector<std::string>* trace = nullptr,
            const Node** leafOut = nullptr);

int countNodes(const Node* n);
int countLeaves(const Node* n);
int treeDepth(const Node* n);

void printTree(const Tree& t, std::ostream& os, int maxDepth = -1);

double accuracy(const Tree& t, const std::vector<Sample>& data);

std::vector<double> featureImportance(const Tree& t);
int majorityLabel(int c0, int c1, int tieLabel);
