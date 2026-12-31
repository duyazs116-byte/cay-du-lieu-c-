// tree.cpp

#include "tree.h"

#include <algorithm>
#include <ostream>
#include <sstream>

int majorityLabel(int c0, int c1, int tieLabel) {
    if (c0 > c1) return 0;
    if (c1 > c0) return 1;
    return tieLabel;
}

int childIndex(const Node* node, TreeKind kind, const double x[]) {
    double v = x[node->feature];
    if (kind == TreeKind::CART) return v <= node->threshold ? 0 : 1;
    return (int)(std::lower_bound(node->cuts.begin(), node->cuts.end(), v) - node->cuts.begin());
}

std::string branchText(const Node* node, TreeKind kind, int idx) {
    std::string f = featureName(node->feature);
    if (kind == TreeKind::CART)
        return idx == 0 ? f + " <= " + fmtNum(node->threshold) : f + " > " + fmtNum(node->threshold);
    const auto& c = node->cuts;
    if (c.empty()) return f + " (moi gia tri)";
    if (idx == 0) return f + " <= " + fmtNum(c[0]);
    if (idx == (int)c.size()) return f + " > " + fmtNum(c.back());
    return fmtNum(c[idx - 1]) + " < " + f + " <= " + fmtNum(c[idx]);
}

static std::string countsText(const Node* n) {
    return "n=" + std::to_string(n->n()) + ", lop0=" + std::to_string(n->count[0]) +
           ", lop1=" + std::to_string(n->count[1]);
}

int predict(const Tree& t, const double x[], std::vector<std::string>* trace, const Node** leafOut) {
    const Node* cur = t.root.get();
    while (cur && !cur->isLeaf()){
        int idx = childIndex(cur, t.kind, x);
        if (trace) {
            std::string step = "[do sau " + std::to_string(cur->depth) + "] " + featureName(cur->feature) +
                               " = " + fmtNum(x[cur->feature]) + "  ->  di nhanh: " + branchText(cur, t.kind, idx);
            if (t.kind == TreeKind::CART) step += idx == 0 ? "  (Dung)" : "  (Sai)";
            trace->push_back(step);
        }
        cur = cur->children[idx].get();
    }
    if (!cur) return 0;
    if (trace)
        trace->push_back("[la] du doan lop " + std::to_string(cur->label) + "  (" + countsText(cur) + ")");
    if (leafOut) *leafOut = cur;
    return cur->label;
}

int countNodes(const Node* n) {
    if (!n) return 0;
    int s = 1;
    for (const auto& c : n->children) s += countNodes(c.get());
    return s;
}

int countLeaves(const Node* n) {
    if (!n) return 0;
    if (n->isLeaf()) return 1;
    int s = 0;
    for (const auto& c : n->children) s += countLeaves(c.get());
    return s;
}

int treeDepth(const Node* n) {
    if (!n || n->isLeaf()) return 0;
    int d = 0;
    for (const auto& c : n->children) d = std::max(d, treeDepth(c.get()));
    return d + 1;
}

static std::string gainText(const Node* n, TreeKind kind) {
    std::ostringstream os;
    os.precision(4);
    os << (kind == TreeKind::CART ? ", giam Gini " : ", IG ") << n->gain;
    return os.str();
}

static void printRec(const Node* n, TreeKind kind, std::ostream& os, const std::string& prefix,
                     int maxDepth) {
    for (size_t i = 0; i < n->children.size(); ++i) {
        const Node* c = n->children[i].get();
        bool last = (i + 1 == n->children.size());
        os << prefix << (last ? "`-- " : "|-- ") << branchText(n, kind, (int)i);
        if (kind == TreeKind::CART) os << (i == 0 ? " (Dung)" : " (Sai)");
        if (c->isLeaf()) {
            os << "  =>  LA: lop " << c->label << "  [" << countsText(c) << "]\n";
        } else if (maxDepth >= 0 && c->depth >= maxDepth) {
            os << "  ...  [nhanh con an, " << countNodes(c) << " nut; " << countsText(c) << "]\n";
        } else {
            os << "  [" << countsText(c) << gainText(c, kind) << "]\n";
            printRec(c, kind, os, prefix + (last ? "    " : "|   "), maxDepth);
        }
    }
}

void printTree(const Tree& t, std::ostream& os, int maxDepth) {
    const Node* r = t.root.get();
    if (!r) {
        os << "=== Cay " << t.name << ": (cay rong) ===\n";
        return;
    }
    os << "=== Cay " << t.name << " (" << t.params << ") ===\n";
    os << "So nut: " << countNodes(r) << " | so la: " << countLeaves(r) << " | do sau: " << treeDepth(r)
       << "\n";
    if (r->isLeaf()) {
        os << "GOC LA LA: luon du doan lop " << r->label << "  [" << countsText(r) << "]\n";
        return;
    }
    os << "GOC: tach theo " << featureName(r->feature) << "  [" << countsText(r) << gainText(r, t.kind) << "]\n";
    printRec(r, t.kind, os, "", maxDepth);
}

double accuracy(const Tree& t, const std::vector<Sample>& data) {
    if (data.empty()) return 0.0;
    int ok = 0;
    for (const Sample& s : data) ok += (predict(t, s.x) == s.y);
    return (double)ok / data.size();
}

static void impRec(const Node* n, int nRoot, std::vector<double>& imp) {
    if (n->isLeaf()) return;
    imp[n->feature] += (double)n->n() / nRoot * n->gain;
    for (const auto& c : n->children) impRec(c.get(), nRoot, imp);
}

std::vector<double> featureImportance(const Tree& t) {
    std::vector<double> imp(numFeatures(), 0.0);
    if (!t.root || t.root->n() == 0) return imp;
    impRec(t.root.get(), t.root->n(), imp);
    double s = 0;
    for (double v : imp) s += v;
    if (s > 0)
        for (double& v : imp) v /= s;
    return imp;
}
