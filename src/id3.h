#pragma once

#include "tree.h"
#include <vector>

struct ID3Params {
    int maxDepth = 4;          
    int minSamplesSplit = 2;  
    int numBins = 4;          
};

struct FeatureDiscretizer {
    bool discreteExact = false;       
    std::vector<double> uniqueValues; 
    std::vector<double> cutEdges;     
    int numBins = 1;
};

class ID3Tree {
public:
    explicit ID3Tree(ID3Params params = {});

    void fit(const Dataset& trainData);
    int predict(const std::vector<double>& sample) const;
    int predict(const std::vector<double>& sample, std::vector<std::string>& trace) const;
    std::vector<int> predictBatch(const std::vector<std::vector<double>>& X) const;

    const TreeNode* root() const { return root_.get(); }
    const ID3Params& params() const { return params_; }

    // Tinh cac nguong/nhom chi tren tap train theo dung dac ta ID3
    static FeatureDiscretizer computeCuts(const std::vector<double>& values, int maxBins);

private:
    ID3Params params_;
    std::vector<std::string> featureNames_;
    std::vector<FeatureDiscretizer> discretizers_;
    std::unique_ptr<TreeNode> root_;

    static int binIndexForValue(const FeatureDiscretizer& disc, double value);
    static std::string describeBin(const FeatureDiscretizer& disc, int binIdx);
    static double calcEntropy(const std::vector<int>& indices,
                              const std::vector<int>& y,
                              int numClasses);

    std::unique_ptr<TreeNode> buildNode(const Dataset& data,
                                        const std::vector<int>& indices,
                                        std::vector<bool> usedFeatures,
                                        int depth,
                                        int parentMajority) const;
};