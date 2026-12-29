window.TREES_DATA = {
 "student": {
  "cart": {
   "meta": {
    "name": "CART",
    "params": "Gini, maxDepth=khong gioi han, minSplit=2, minLeaf=1",
    "nodes": 107,
    "leaves": 54,
    "depth": 12
   },
   "root": {
    "leaf": false,
    "feature": "so_buoi_vang",
    "cond": {
     "type": "all",
     "feature": "so_buoi_vang"
    },
    "n": 400,
    "c0": 294,
    "c1": 106,
    "children": [
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "le",
       "feature": "so_buoi_vang",
       "threshold": 3.5
      },
      "cond_text": "so_buoi_vang <= 3.5 (Dung)",
      "gain": 0.01275,
      "n": 315,
      "c0": 289,
      "c1": 26,
      "children": [
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "le",
         "feature": "ty_le_nop_bai",
         "threshold": 59.5
        },
        "cond_text": "ty_le_nop_bai <= 59.5 (Dung)",
        "gain": 0.2454,
        "n": 48,
        "c0": 35,
        "c1": 13,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 9,
          "c0": 0,
          "c1": 9,
          "cond": {
           "type": "le",
           "feature": "diem_giua_ky",
           "threshold": 5.05
          },
          "cond_text": "diem_giua_ky <= 5.05 (Dung)",
          "text": "diem_giua_ky <= 5.05 (Dung)  =>  LA: lop 1  [n=9, lop0=0, lop1=9]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "gt",
           "feature": "diem_giua_ky",
           "threshold": 5.05
          },
          "cond_text": "diem_giua_ky > 5.05 (Sai)",
          "gain": 0.05304,
          "n": 39,
          "c0": 35,
          "c1": 4,
          "children": [
           {
            "leaf": false,
            "feature": "ty_le_nop_bai",
            "cond": {
             "type": "le",
             "feature": "ty_le_nop_bai",
             "threshold": 57.0
            },
            "cond_text": "ty_le_nop_bai <= 57 (Dung)",
            "gain": 0.006899,
            "n": 36,
            "c0": 34,
            "c1": 2,
            "children": [
             {
              "leaf": false,
              "feature": "ty_le_nop_bai",
              "cond": {
               "type": "le",
               "feature": "ty_le_nop_bai",
               "threshold": 45.0
              },
              "cond_text": "ty_le_nop_bai <= 45 (Dung)",
              "gain": 0.03899,
              "n": 17,
              "c0": 15,
              "c1": 2,
              "children": [
               {
                "leaf": false,
                "feature": "ty_le_nop_bai",
                "cond": {
                 "type": "le",
                 "feature": "ty_le_nop_bai",
                 "threshold": 43.5
                },
                "cond_text": "ty_le_nop_bai <= 43.5 (Dung)",
                "gain": 0.01016,
                "n": 15,
                "c0": 14,
                "c1": 1,
                "children": [
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 8,
                  "c0": 8,
                  "c1": 0,
                  "cond": {
                   "type": "le",
                   "feature": "so_buoi_vang",
                   "threshold": 1.5
                  },
                  "cond_text": "so_buoi_vang <= 1.5 (Dung)",
                  "text": "so_buoi_vang <= 1.5 (Dung)  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
                 },
                 {
                  "leaf": false,
                  "feature": "so_buoi_vang",
                  "cond": {
                   "type": "gt",
                   "feature": "so_buoi_vang",
                   "threshold": 1.5
                  },
                  "cond_text": "so_buoi_vang > 1.5 (Sai)",
                  "gain": 0.102,
                  "n": 7,
                  "c0": 6,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "diem_giua_ky",
                    "cond": {
                     "type": "le",
                     "feature": "diem_giua_ky",
                     "threshold": 8.05
                    },
                    "cond_text": "diem_giua_ky <= 8.05 (Dung)",
                    "gain": 0.5,
                    "n": 2,
                    "c0": 1,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 1,
                      "c0": 1,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "diem_giua_ky",
                       "threshold": 6.95
                      },
                      "cond_text": "diem_giua_ky <= 6.95 (Dung)",
                      "text": "diem_giua_ky <= 6.95 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "gt",
                       "feature": "diem_giua_ky",
                       "threshold": 6.95
                      },
                      "cond_text": "diem_giua_ky > 6.95 (Sai)",
                      "text": "diem_giua_ky > 6.95 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     }
                    ],
                    "text": "diem_giua_ky <= 8.05 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 5,
                    "c0": 5,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "diem_giua_ky",
                     "threshold": 8.05
                    },
                    "cond_text": "diem_giua_ky > 8.05 (Sai)",
                    "text": "diem_giua_ky > 8.05 (Sai)  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
                   }
                  ],
                  "text": "so_buoi_vang > 1.5 (Sai)  [n=7, lop0=6, lop1=1, giam Gini 0.102]"
                 }
                ],
                "text": "ty_le_nop_bai <= 43.5 (Dung)  [n=15, lop0=14, lop1=1, giam Gini 0.01016]"
               },
               {
                "leaf": false,
                "feature": "ty_le_nop_bai",
                "cond": {
                 "type": "gt",
                 "feature": "ty_le_nop_bai",
                 "threshold": 43.5
                },
                "cond_text": "ty_le_nop_bai > 43.5 (Sai)",
                "gain": 0.5,
                "n": 2,
                "c0": 1,
                "c1": 1,
                "children": [
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 1,
                  "c0": 1,
                  "c1": 0,
                  "cond": {
                   "type": "le",
                   "feature": "diem_giua_ky",
                   "threshold": 6.55
                  },
                  "cond_text": "diem_giua_ky <= 6.55 (Dung)",
                  "text": "diem_giua_ky <= 6.55 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                 },
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 1,
                  "c0": 0,
                  "c1": 1,
                  "cond": {
                   "type": "gt",
                   "feature": "diem_giua_ky",
                   "threshold": 6.55
                  },
                  "cond_text": "diem_giua_ky > 6.55 (Sai)",
                  "text": "diem_giua_ky > 6.55 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                 }
                ],
                "text": "ty_le_nop_bai > 43.5 (Sai)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
               }
              ],
              "text": "ty_le_nop_bai <= 45 (Dung)  [n=17, lop0=15, lop1=2, giam Gini 0.03899]"
             },
             {
              "leaf": true,
              "label": 0,
              "n": 19,
              "c0": 19,
              "c1": 0,
              "cond": {
               "type": "gt",
               "feature": "ty_le_nop_bai",
               "threshold": 45.0
              },
              "cond_text": "ty_le_nop_bai > 45 (Sai)",
              "text": "ty_le_nop_bai > 45 (Sai)  =>  LA: lop 0  [n=19, lop0=19, lop1=0]"
             }
            ],
            "text": "ty_le_nop_bai <= 57 (Dung)  [n=36, lop0=34, lop1=2, giam Gini 0.006899]"
           },
           {
            "leaf": false,
            "feature": "ty_le_nop_bai",
            "cond": {
             "type": "gt",
             "feature": "ty_le_nop_bai",
             "threshold": 57.0
            },
            "cond_text": "ty_le_nop_bai > 57 (Sai)",
            "gain": 0.1111,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "children": [
             {
              "leaf": true,
              "label": 1,
              "n": 1,
              "c0": 0,
              "c1": 1,
              "cond": {
               "type": "le",
               "feature": "diem_giua_ky",
               "threshold": 6.9
              },
              "cond_text": "diem_giua_ky <= 6.9 (Dung)",
              "text": "diem_giua_ky <= 6.9 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
             },
             {
              "leaf": false,
              "feature": "diem_giua_ky",
              "cond": {
               "type": "gt",
               "feature": "diem_giua_ky",
               "threshold": 6.9
              },
              "cond_text": "diem_giua_ky > 6.9 (Sai)",
              "gain": 0.5,
              "n": 2,
              "c0": 1,
              "c1": 1,
              "children": [
               {
                "leaf": true,
                "label": 0,
                "n": 1,
                "c0": 1,
                "c1": 0,
                "cond": {
                 "type": "le",
                 "feature": "diem_giua_ky",
                 "threshold": 7.8
                },
                "cond_text": "diem_giua_ky <= 7.8 (Dung)",
                "text": "diem_giua_ky <= 7.8 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
               },
               {
                "leaf": true,
                "label": 1,
                "n": 1,
                "c0": 0,
                "c1": 1,
                "cond": {
                 "type": "gt",
                 "feature": "diem_giua_ky",
                 "threshold": 7.8
                },
                "cond_text": "diem_giua_ky > 7.8 (Sai)",
                "text": "diem_giua_ky > 7.8 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
               }
              ],
              "text": "diem_giua_ky > 6.9 (Sai)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
             }
            ],
            "text": "ty_le_nop_bai > 57 (Sai)  [n=3, lop0=1, lop1=2, giam Gini 0.1111]"
           }
          ],
          "text": "diem_giua_ky > 5.05 (Sai)  [n=39, lop0=35, lop1=4, giam Gini 0.05304]"
         }
        ],
        "text": "ty_le_nop_bai <= 59.5 (Dung)  [n=48, lop0=35, lop1=13, giam Gini 0.2454]"
       },
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "gt",
         "feature": "ty_le_nop_bai",
         "threshold": 59.5
        },
        "cond_text": "ty_le_nop_bai > 59.5 (Sai)",
        "gain": 0.0007868,
        "n": 267,
        "c0": 254,
        "c1": 13,
        "children": [
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "le",
           "feature": "thang_sinh",
           "threshold": 10.5
          },
          "cond_text": "thang_sinh <= 10.5 (Dung)",
          "gain": 0.0008216,
          "n": 229,
          "c0": 216,
          "c1": 13,
          "children": [
           {
            "leaf": false,
            "feature": "diem_giua_ky",
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 6.25
            },
            "cond_text": "diem_giua_ky <= 6.25 (Dung)",
            "gain": 0.002492,
            "n": 93,
            "c0": 90,
            "c1": 3,
            "children": [
             {
              "leaf": false,
              "feature": "ty_le_nop_bai",
              "cond": {
               "type": "le",
               "feature": "ty_le_nop_bai",
               "threshold": 61.5
              },
              "cond_text": "ty_le_nop_bai <= 61.5 (Dung)",
              "gain": 0.2778,
              "n": 6,
              "c0": 5,
              "c1": 1,
              "children": [
               {
                "leaf": true,
                "label": 1,
                "n": 1,
                "c0": 0,
                "c1": 1,
                "cond": {
                 "type": "le",
                 "feature": "diem_giua_ky",
                 "threshold": 5.0
                },
                "cond_text": "diem_giua_ky <= 5 (Dung)",
                "text": "diem_giua_ky <= 5 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
               },
               {
                "leaf": true,
                "label": 0,
                "n": 5,
                "c0": 5,
                "c1": 0,
                "cond": {
                 "type": "gt",
                 "feature": "diem_giua_ky",
                 "threshold": 5.0
                },
                "cond_text": "diem_giua_ky > 5 (Sai)",
                "text": "diem_giua_ky > 5 (Sai)  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
               }
              ],
              "text": "ty_le_nop_bai <= 61.5 (Dung)  [n=6, lop0=5, lop1=1, giam Gini 0.2778]"
             },
             {
              "leaf": false,
              "feature": "ty_le_nop_bai",
              "cond": {
               "type": "gt",
               "feature": "ty_le_nop_bai",
               "threshold": 61.5
              },
              "cond_text": "ty_le_nop_bai > 61.5 (Sai)",
              "gain": 0.002349,
              "n": 87,
              "c0": 85,
              "c1": 2,
              "children": [
               {
                "leaf": false,
                "feature": "so_buoi_vang",
                "cond": {
                 "type": "le",
                 "feature": "so_buoi_vang",
                 "threshold": 0.5
                },
                "cond_text": "so_buoi_vang <= 0.5 (Dung)",
                "gain": 0.01372,
                "n": 27,
                "c0": 25,
                "c1": 2,
                "children": [
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 15,
                  "c0": 15,
                  "c1": 0,
                  "cond": {
                   "type": "le",
                   "feature": "thang_sinh",
                   "threshold": 6.5
                  },
                  "cond_text": "thang_sinh <= 6.5 (Dung)",
                  "text": "thang_sinh <= 6.5 (Dung)  =>  LA: lop 0  [n=15, lop0=15, lop1=0]"
                 },
                 {
                  "leaf": false,
                  "feature": "thang_sinh",
                  "cond": {
                   "type": "gt",
                   "feature": "thang_sinh",
                   "threshold": 6.5
                  },
                  "cond_text": "thang_sinh > 6.5 (Sai)",
                  "gain": 0.07778,
                  "n": 12,
                  "c0": 10,
                  "c1": 2,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "thang_sinh",
                    "cond": {
                     "type": "le",
                     "feature": "thang_sinh",
                     "threshold": 8.5
                    },
                    "cond_text": "thang_sinh <= 8.5 (Dung)",
                    "gain": 0.48,
                    "n": 5,
                    "c0": 3,
                    "c1": 2,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 2,
                      "c0": 0,
                      "c1": 2,
                      "cond": {
                       "type": "le",
                       "feature": "diem_giua_ky",
                       "threshold": 5.6
                      },
                      "cond_text": "diem_giua_ky <= 5.6 (Dung)",
                      "text": "diem_giua_ky <= 5.6 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 3,
                      "c0": 3,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "diem_giua_ky",
                       "threshold": 5.6
                      },
                      "cond_text": "diem_giua_ky > 5.6 (Sai)",
                      "text": "diem_giua_ky > 5.6 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                     }
                    ],
                    "text": "thang_sinh <= 8.5 (Dung)  [n=5, lop0=3, lop1=2, giam Gini 0.48]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 7,
                    "c0": 7,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "thang_sinh",
                     "threshold": 8.5
                    },
                    "cond_text": "thang_sinh > 8.5 (Sai)",
                    "text": "thang_sinh > 8.5 (Sai)  =>  LA: lop 0  [n=7, lop0=7, lop1=0]"
                   }
                  ],
                  "text": "thang_sinh > 6.5 (Sai)  [n=12, lop0=10, lop1=2, giam Gini 0.07778]"
                 }
                ],
                "text": "so_buoi_vang <= 0.5 (Dung)  [n=27, lop0=25, lop1=2, giam Gini 0.01372]"
               },
               {
                "leaf": true,
                "label": 0,
                "n": 60,
                "c0": 60,
                "c1": 0,
                "cond": {
                 "type": "gt",
                 "feature": "so_buoi_vang",
                 "threshold": 0.5
                },
                "cond_text": "so_buoi_vang > 0.5 (Sai)",
                "text": "so_buoi_vang > 0.5 (Sai)  =>  LA: lop 0  [n=60, lop0=60, lop1=0]"
               }
              ],
              "text": "ty_le_nop_bai > 61.5 (Sai)  [n=87, lop0=85, lop1=2, giam Gini 0.002349]"
             }
            ],
            "text": "diem_giua_ky <= 6.25 (Dung)  [n=93, lop0=90, lop1=3, giam Gini 0.002492]"
           },
           {
            "leaf": false,
            "feature": "diem_giua_ky",
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 6.25
            },
            "cond_text": "diem_giua_ky > 6.25 (Sai)",
            "gain": 0.003049,
            "n": 136,
            "c0": 126,
            "c1": 10,
            "children": [
             {
              "leaf": false,
              "feature": "diem_giua_ky",
              "cond": {
               "type": "le",
               "feature": "diem_giua_ky",
               "threshold": 6.85
              },
              "cond_text": "diem_giua_ky <= 6.85 (Dung)",
              "gain": 0.0686,
              "n": 26,
              "c0": 22,
              "c1": 4,
              "children": [
               {
                "leaf": false,
                "feature": "ty_le_nop_bai",
                "cond": {
                 "type": "le",
                 "feature": "ty_le_nop_bai",
                 "threshold": 94.5
                },
                "cond_text": "ty_le_nop_bai <= 94.5 (Dung)",
                "gain": 0.04285,
                "n": 23,
                "c0": 21,
                "c1": 2,
                "children": [
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 17,
                  "c0": 17,
                  "c1": 0,
                  "cond": {
                   "type": "le",
                   "feature": "thang_sinh",
                   "threshold": 7.5
                  },
                  "cond_text": "thang_sinh <= 7.5 (Dung)",
                  "text": "thang_sinh <= 7.5 (Dung)  =>  LA: lop 0  [n=17, lop0=17, lop1=0]"
                 },
                 {
                  "leaf": false,
                  "feature": "thang_sinh",
                  "cond": {
                   "type": "gt",
                   "feature": "thang_sinh",
                   "threshold": 7.5
                  },
                  "cond_text": "thang_sinh > 7.5 (Sai)",
                  "gain": 0.2222,
                  "n": 6,
                  "c0": 4,
                  "c1": 2,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "ty_le_nop_bai",
                    "cond": {
                     "type": "le",
                     "feature": "ty_le_nop_bai",
                     "threshold": 85.5
                    },
                    "cond_text": "ty_le_nop_bai <= 85.5 (Dung)",
                    "gain": 0.4444,
                    "n": 3,
                    "c0": 1,
                    "c1": 2,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 2,
                      "c0": 0,
                      "c1": 2,
                      "cond": {
                       "type": "le",
                       "feature": "so_buoi_vang",
                       "threshold": 1.5
                      },
                      "cond_text": "so_buoi_vang <= 1.5 (Dung)",
                      "text": "so_buoi_vang <= 1.5 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 1,
                      "c0": 1,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "so_buoi_vang",
                       "threshold": 1.5
                      },
                      "cond_text": "so_buoi_vang > 1.5 (Sai)",
                      "text": "so_buoi_vang > 1.5 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                     }
                    ],
                    "text": "ty_le_nop_bai <= 85.5 (Dung)  [n=3, lop0=1, lop1=2, giam Gini 0.4444]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 3,
                    "c0": 3,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "ty_le_nop_bai",
                     "threshold": 85.5
                    },
                    "cond_text": "ty_le_nop_bai > 85.5 (Sai)",
                    "text": "ty_le_nop_bai > 85.5 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                   }
                  ],
                  "text": "thang_sinh > 7.5 (Sai)  [n=6, lop0=4, lop1=2, giam Gini 0.2222]"
                 }
                ],
                "text": "ty_le_nop_bai <= 94.5 (Dung)  [n=23, lop0=21, lop1=2, giam Gini 0.04285]"
               },
               {
                "leaf": false,
                "feature": "ty_le_nop_bai",
                "cond": {
                 "type": "gt",
                 "feature": "ty_le_nop_bai",
                 "threshold": 94.5
                },
                "cond_text": "ty_le_nop_bai > 94.5 (Sai)",
                "gain": 0.4444,
                "n": 3,
                "c0": 1,
                "c1": 2,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 2,
                  "c0": 0,
                  "c1": 2,
                  "cond": {
                   "type": "le",
                   "feature": "ty_le_nop_bai",
                   "threshold": 97.5
                  },
                  "cond_text": "ty_le_nop_bai <= 97.5 (Dung)",
                  "text": "ty_le_nop_bai <= 97.5 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                 },
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 1,
                  "c0": 1,
                  "c1": 0,
                  "cond": {
                   "type": "gt",
                   "feature": "ty_le_nop_bai",
                   "threshold": 97.5
                  },
                  "cond_text": "ty_le_nop_bai > 97.5 (Sai)",
                  "text": "ty_le_nop_bai > 97.5 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                 }
                ],
                "text": "ty_le_nop_bai > 94.5 (Sai)  [n=3, lop0=1, lop1=2, giam Gini 0.4444]"
               }
              ],
              "text": "diem_giua_ky <= 6.85 (Dung)  [n=26, lop0=22, lop1=4, giam Gini 0.0686]"
             },
             {
              "leaf": false,
              "feature": "diem_giua_ky",
              "cond": {
               "type": "gt",
               "feature": "diem_giua_ky",
               "threshold": 6.85
              },
              "cond_text": "diem_giua_ky > 6.85 (Sai)",
              "gain": 0.003563,
              "n": 110,
              "c0": 104,
              "c1": 6,
              "children": [
               {
                "leaf": false,
                "feature": "thang_sinh",
                "cond": {
                 "type": "le",
                 "feature": "thang_sinh",
                 "threshold": 3.5
                },
                "cond_text": "thang_sinh <= 3.5 (Dung)",
                "gain": 0.01307,
                "n": 34,
                "c0": 30,
                "c1": 4,
                "children": [
                 {
                  "leaf": false,
                  "feature": "thang_sinh",
                  "cond": {
                   "type": "le",
                   "feature": "thang_sinh",
                   "threshold": 2.5
                  },
                  "cond_text": "thang_sinh <= 2.5 (Dung)",
                  "gain": 0.02,
                  "n": 20,
                  "c0": 19,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 16,
                    "c0": 16,
                    "c1": 0,
                    "cond": {
                     "type": "le",
                     "feature": "ty_le_nop_bai",
                     "threshold": 97.5
                    },
                    "cond_text": "ty_le_nop_bai <= 97.5 (Dung)",
                    "text": "ty_le_nop_bai <= 97.5 (Dung)  =>  LA: lop 0  [n=16, lop0=16, lop1=0]"
                   },
                   {
                    "leaf": false,
                    "feature": "ty_le_nop_bai",
                    "cond": {
                     "type": "gt",
                     "feature": "ty_le_nop_bai",
                     "threshold": 97.5
                    },
                    "cond_text": "ty_le_nop_bai > 97.5 (Sai)",
                    "gain": 0.375,
                    "n": 4,
                    "c0": 3,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "le",
                       "feature": "ty_le_nop_bai",
                       "threshold": 98.5
                      },
                      "cond_text": "ty_le_nop_bai <= 98.5 (Dung)",
                      "text": "ty_le_nop_bai <= 98.5 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 3,
                      "c0": 3,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "ty_le_nop_bai",
                       "threshold": 98.5
                      },
                      "cond_text": "ty_le_nop_bai > 98.5 (Sai)",
                      "text": "ty_le_nop_bai > 98.5 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                     }
                    ],
                    "text": "ty_le_nop_bai > 97.5 (Sai)  [n=4, lop0=3, lop1=1, giam Gini 0.375]"
                   }
                  ],
                  "text": "thang_sinh <= 2.5 (Dung)  [n=20, lop0=19, lop1=1, giam Gini 0.02]"
                 },
                 {
                  "leaf": false,
                  "feature": "thang_sinh",
                  "cond": {
                   "type": "gt",
                   "feature": "thang_sinh",
                   "threshold": 2.5
                  },
                  "cond_text": "thang_sinh > 2.5 (Sai)",
                  "gain": 0.03832,
                  "n": 14,
                  "c0": 11,
                  "c1": 3,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "ty_le_nop_bai",
                    "cond": {
                     "type": "le",
                     "feature": "ty_le_nop_bai",
                     "threshold": 88.0
                    },
                    "cond_text": "ty_le_nop_bai <= 88 (Dung)",
                    "gain": 0.1975,
                    "n": 9,
                    "c0": 8,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "le",
                       "feature": "diem_giua_ky",
                       "threshold": 7.45
                      },
                      "cond_text": "diem_giua_ky <= 7.45 (Dung)",
                      "text": "diem_giua_ky <= 7.45 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 8,
                      "c0": 8,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "diem_giua_ky",
                       "threshold": 7.45
                      },
                      "cond_text": "diem_giua_ky > 7.45 (Sai)",
                      "text": "diem_giua_ky > 7.45 (Sai)  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
                     }
                    ],
                    "text": "ty_le_nop_bai <= 88 (Dung)  [n=9, lop0=8, lop1=1, giam Gini 0.1975]"
                   },
                   {
                    "leaf": false,
                    "feature": "ty_le_nop_bai",
                    "cond": {
                     "type": "gt",
                     "feature": "ty_le_nop_bai",
                     "threshold": 88.0
                    },
                    "cond_text": "ty_le_nop_bai > 88 (Sai)",
                    "gain": 0.48,
                    "n": 5,
                    "c0": 3,
                    "c1": 2,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 2,
                      "c0": 0,
                      "c1": 2,
                      "cond": {
                       "type": "le",
                       "feature": "ty_le_nop_bai",
                       "threshold": 92.5
                      },
                      "cond_text": "ty_le_nop_bai <= 92.5 (Dung)",
                      "text": "ty_le_nop_bai <= 92.5 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 3,
                      "c0": 3,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "ty_le_nop_bai",
                       "threshold": 92.5
                      },
                      "cond_text": "ty_le_nop_bai > 92.5 (Sai)",
                      "text": "ty_le_nop_bai > 92.5 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                     }
                    ],
                    "text": "ty_le_nop_bai > 88 (Sai)  [n=5, lop0=3, lop1=2, giam Gini 0.48]"
                   }
                  ],
                  "text": "thang_sinh > 2.5 (Sai)  [n=14, lop0=11, lop1=3, giam Gini 0.03832]"
                 }
                ],
                "text": "thang_sinh <= 3.5 (Dung)  [n=34, lop0=30, lop1=4, giam Gini 0.01307]"
               },
               {
                "leaf": false,
                "feature": "thang_sinh",
                "cond": {
                 "type": "gt",
                 "feature": "thang_sinh",
                 "threshold": 3.5
                },
                "cond_text": "thang_sinh > 3.5 (Sai)",
                "gain": 0.001645,
                "n": 76,
                "c0": 74,
                "c1": 2,
                "children": [
                 {
                  "leaf": false,
                  "feature": "diem_giua_ky",
                  "cond": {
                   "type": "le",
                   "feature": "diem_giua_ky",
                   "threshold": 8.85
                  },
                  "cond_text": "diem_giua_ky <= 8.85 (Dung)",
                  "gain": 0.0009839,
                  "n": 66,
                  "c0": 65,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "thang_sinh",
                    "cond": {
                     "type": "le",
                     "feature": "thang_sinh",
                     "threshold": 6.5
                    },
                    "cond_text": "thang_sinh <= 6.5 (Dung)",
                    "gain": 0.01134,
                    "n": 21,
                    "c0": 20,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 15,
                      "c0": 15,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "thang_sinh",
                       "threshold": 5.5
                      },
                      "cond_text": "thang_sinh <= 5.5 (Dung)",
                      "text": "thang_sinh <= 5.5 (Dung)  =>  LA: lop 0  [n=15, lop0=15, lop1=0]"
                     },
                     {
                      "leaf": false,
                      "feature": "thang_sinh",
                      "cond": {
                       "type": "gt",
                       "feature": "thang_sinh",
                       "threshold": 5.5
                      },
                      "cond_text": "thang_sinh > 5.5 (Sai)",
                      "gain": 0.05556,
                      "n": 6,
                      "c0": 5,
                      "c1": 1,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 3,
                        "c0": 3,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "so_buoi_vang",
                         "threshold": 1.5
                        },
                        "cond_text": "so_buoi_vang <= 1.5 (Dung)",
                        "text": "so_buoi_vang <= 1.5 (Dung)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                       },
                       {
                        "leaf": false,
                        "feature": "so_buoi_vang",
                        "cond": {
                         "type": "gt",
                         "feature": "so_buoi_vang",
                         "threshold": 1.5
                        },
                        "cond_text": "so_buoi_vang > 1.5 (Sai)",
                        "gain": 0.1111,
                        "n": 3,
                        "c0": 2,
                        "c1": 1,
                        "children": [
                         {
                          "leaf": false,
                          "feature": "so_buoi_vang",
                          "cond": {
                           "type": "le",
                           "feature": "so_buoi_vang",
                           "threshold": 2.5
                          },
                          "cond_text": "so_buoi_vang <= 2.5 (Dung)",
                          "gain": 0.5,
                          "n": 2,
                          "c0": 1,
                          "c1": 1,
                          "children": [
                           {
                            "leaf": true,
                            "label": 0,
                            "n": 1,
                            "c0": 1,
                            "c1": 0,
                            "cond": {
                             "type": "le",
                             "feature": "diem_giua_ky",
                             "threshold": 7.85
                            },
                            "cond_text": "diem_giua_ky <= 7.85 (Dung)",
                            "text": "diem_giua_ky <= 7.85 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                           },
                           {
                            "leaf": true,
                            "label": 1,
                            "n": 1,
                            "c0": 0,
                            "c1": 1,
                            "cond": {
                             "type": "gt",
                             "feature": "diem_giua_ky",
                             "threshold": 7.85
                            },
                            "cond_text": "diem_giua_ky > 7.85 (Sai)",
                            "text": "diem_giua_ky > 7.85 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                           }
                          ],
                          "text": "so_buoi_vang <= 2.5 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                         },
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 1,
                          "c0": 1,
                          "c1": 0,
                          "cond": {
                           "type": "gt",
                           "feature": "so_buoi_vang",
                           "threshold": 2.5
                          },
                          "cond_text": "so_buoi_vang > 2.5 (Sai)",
                          "text": "so_buoi_vang > 2.5 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                         }
                        ],
                        "text": "so_buoi_vang > 1.5 (Sai)  [n=3, lop0=2, lop1=1, giam Gini 0.1111]"
                       }
                      ],
                      "text": "thang_sinh > 5.5 (Sai)  [n=6, lop0=5, lop1=1, giam Gini 0.05556]"
                     }
                    ],
                    "text": "thang_sinh <= 6.5 (Dung)  [n=21, lop0=20, lop1=1, giam Gini 0.01134]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 45,
                    "c0": 45,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "thang_sinh",
                     "threshold": 6.5
                    },
                    "cond_text": "thang_sinh > 6.5 (Sai)",
                    "text": "thang_sinh > 6.5 (Sai)  =>  LA: lop 0  [n=45, lop0=45, lop1=0]"
                   }
                  ],
                  "text": "diem_giua_ky <= 8.85 (Dung)  [n=66, lop0=65, lop1=1, giam Gini 0.0009839]"
                 },
                 {
                  "leaf": false,
                  "feature": "diem_giua_ky",
                  "cond": {
                   "type": "gt",
                   "feature": "diem_giua_ky",
                   "threshold": 8.85
                  },
                  "cond_text": "diem_giua_ky > 8.85 (Sai)",
                  "gain": 0.08,
                  "n": 10,
                  "c0": 9,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "diem_giua_ky",
                    "cond": {
                     "type": "le",
                     "feature": "diem_giua_ky",
                     "threshold": 9.05
                    },
                    "cond_text": "diem_giua_ky <= 9.05 (Dung)",
                    "gain": 0.5,
                    "n": 2,
                    "c0": 1,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 1,
                      "c0": 1,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "ty_le_nop_bai",
                       "threshold": 74.5
                      },
                      "cond_text": "ty_le_nop_bai <= 74.5 (Dung)",
                      "text": "ty_le_nop_bai <= 74.5 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "gt",
                       "feature": "ty_le_nop_bai",
                       "threshold": 74.5
                      },
                      "cond_text": "ty_le_nop_bai > 74.5 (Sai)",
                      "text": "ty_le_nop_bai > 74.5 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     }
                    ],
                    "text": "diem_giua_ky <= 9.05 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 8,
                    "c0": 8,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "diem_giua_ky",
                     "threshold": 9.05
                    },
                    "cond_text": "diem_giua_ky > 9.05 (Sai)",
                    "text": "diem_giua_ky > 9.05 (Sai)  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
                   }
                  ],
                  "text": "diem_giua_ky > 8.85 (Sai)  [n=10, lop0=9, lop1=1, giam Gini 0.08]"
                 }
                ],
                "text": "thang_sinh > 3.5 (Sai)  [n=76, lop0=74, lop1=2, giam Gini 0.001645]"
               }
              ],
              "text": "diem_giua_ky > 6.85 (Sai)  [n=110, lop0=104, lop1=6, giam Gini 0.003563]"
             }
            ],
            "text": "diem_giua_ky > 6.25 (Sai)  [n=136, lop0=126, lop1=10, giam Gini 0.003049]"
           }
          ],
          "text": "thang_sinh <= 10.5 (Dung)  [n=229, lop0=216, lop1=13, giam Gini 0.0008216]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 38,
          "c0": 38,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "thang_sinh",
           "threshold": 10.5
          },
          "cond_text": "thang_sinh > 10.5 (Sai)",
          "text": "thang_sinh > 10.5 (Sai)  =>  LA: lop 0  [n=38, lop0=38, lop1=0]"
         }
        ],
        "text": "ty_le_nop_bai > 59.5 (Sai)  [n=267, lop0=254, lop1=13, giam Gini 0.0007868]"
       }
      ],
      "text": "so_buoi_vang <= 3.5 (Dung)  [n=315, lop0=289, lop1=26, giam Gini 0.01275]"
     },
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "gt",
       "feature": "so_buoi_vang",
       "threshold": 3.5
      },
      "cond_text": "so_buoi_vang > 3.5 (Sai)",
      "gain": 0.004306,
      "n": 85,
      "c0": 5,
      "c1": 80,
      "children": [
       {
        "leaf": false,
        "feature": "so_buoi_vang",
        "cond": {
         "type": "le",
         "feature": "so_buoi_vang",
         "threshold": 4.5
        },
        "cond_text": "so_buoi_vang <= 4.5 (Dung)",
        "gain": 0.01333,
        "n": 35,
        "c0": 4,
        "c1": 31,
        "children": [
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "le",
           "feature": "ty_le_nop_bai",
           "threshold": 83.5
          },
          "cond_text": "ty_le_nop_bai <= 83.5 (Dung)",
          "gain": 0.01927,
          "n": 21,
          "c0": 1,
          "c1": 20,
          "children": [
           {
            "leaf": false,
            "feature": "ty_le_nop_bai",
            "cond": {
             "type": "le",
             "feature": "ty_le_nop_bai",
             "threshold": 51.5
            },
            "cond_text": "ty_le_nop_bai <= 51.5 (Dung)",
            "gain": 0.375,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "children": [
             {
              "leaf": true,
              "label": 1,
              "n": 3,
              "c0": 0,
              "c1": 3,
              "cond": {
               "type": "le",
               "feature": "diem_giua_ky",
               "threshold": 7.7
              },
              "cond_text": "diem_giua_ky <= 7.7 (Dung)",
              "text": "diem_giua_ky <= 7.7 (Dung)  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
             },
             {
              "leaf": true,
              "label": 0,
              "n": 1,
              "c0": 1,
              "c1": 0,
              "cond": {
               "type": "gt",
               "feature": "diem_giua_ky",
               "threshold": 7.7
              },
              "cond_text": "diem_giua_ky > 7.7 (Sai)",
              "text": "diem_giua_ky > 7.7 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
             }
            ],
            "text": "ty_le_nop_bai <= 51.5 (Dung)  [n=4, lop0=1, lop1=3, giam Gini 0.375]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 17,
            "c0": 0,
            "c1": 17,
            "cond": {
             "type": "gt",
             "feature": "ty_le_nop_bai",
             "threshold": 51.5
            },
            "cond_text": "ty_le_nop_bai > 51.5 (Sai)",
            "text": "ty_le_nop_bai > 51.5 (Sai)  =>  LA: lop 1  [n=17, lop0=0, lop1=17]"
           }
          ],
          "text": "ty_le_nop_bai <= 83.5 (Dung)  [n=21, lop0=1, lop1=20, giam Gini 0.01927]"
         },
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "gt",
           "feature": "ty_le_nop_bai",
           "threshold": 83.5
          },
          "cond_text": "ty_le_nop_bai > 83.5 (Sai)",
          "gain": 0.02721,
          "n": 14,
          "c0": 3,
          "c1": 11,
          "children": [
           {
            "leaf": false,
            "feature": "diem_giua_ky",
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.75
            },
            "cond_text": "diem_giua_ky <= 5.75 (Dung)",
            "gain": 0.5,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "children": [
             {
              "leaf": true,
              "label": 1,
              "n": 1,
              "c0": 0,
              "c1": 1,
              "cond": {
               "type": "le",
               "feature": "diem_giua_ky",
               "threshold": 5.5
              },
              "cond_text": "diem_giua_ky <= 5.5 (Dung)",
              "text": "diem_giua_ky <= 5.5 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
             },
             {
              "leaf": true,
              "label": 0,
              "n": 1,
              "c0": 1,
              "c1": 0,
              "cond": {
               "type": "gt",
               "feature": "diem_giua_ky",
               "threshold": 5.5
              },
              "cond_text": "diem_giua_ky > 5.5 (Sai)",
              "text": "diem_giua_ky > 5.5 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
             }
            ],
            "text": "diem_giua_ky <= 5.75 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
           },
           {
            "leaf": false,
            "feature": "diem_giua_ky",
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 5.75
            },
            "cond_text": "diem_giua_ky > 5.75 (Sai)",
            "gain": 0.03968,
            "n": 12,
            "c0": 2,
            "c1": 10,
            "children": [
             {
              "leaf": true,
              "label": 1,
              "n": 5,
              "c0": 0,
              "c1": 5,
              "cond": {
               "type": "le",
               "feature": "diem_giua_ky",
               "threshold": 6.85
              },
              "cond_text": "diem_giua_ky <= 6.85 (Dung)",
              "text": "diem_giua_ky <= 6.85 (Dung)  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
             },
             {
              "leaf": false,
              "feature": "diem_giua_ky",
              "cond": {
               "type": "gt",
               "feature": "diem_giua_ky",
               "threshold": 6.85
              },
              "cond_text": "diem_giua_ky > 6.85 (Sai)",
              "gain": 0.1701,
              "n": 7,
              "c0": 2,
              "c1": 5,
              "children": [
               {
                "leaf": true,
                "label": 0,
                "n": 1,
                "c0": 1,
                "c1": 0,
                "cond": {
                 "type": "le",
                 "feature": "diem_giua_ky",
                 "threshold": 7.25
                },
                "cond_text": "diem_giua_ky <= 7.25 (Dung)",
                "text": "diem_giua_ky <= 7.25 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
               },
               {
                "leaf": false,
                "feature": "diem_giua_ky",
                "cond": {
                 "type": "gt",
                 "feature": "diem_giua_ky",
                 "threshold": 7.25
                },
                "cond_text": "diem_giua_ky > 7.25 (Sai)",
                "gain": 0.1111,
                "n": 6,
                "c0": 1,
                "c1": 5,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 4,
                  "c0": 0,
                  "c1": 4,
                  "cond": {
                   "type": "le",
                   "feature": "ty_le_nop_bai",
                   "threshold": 96.5
                  },
                  "cond_text": "ty_le_nop_bai <= 96.5 (Dung)",
                  "text": "ty_le_nop_bai <= 96.5 (Dung)  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
                 },
                 {
                  "leaf": false,
                  "feature": "ty_le_nop_bai",
                  "cond": {
                   "type": "gt",
                   "feature": "ty_le_nop_bai",
                   "threshold": 96.5
                  },
                  "cond_text": "ty_le_nop_bai > 96.5 (Sai)",
                  "gain": 0.5,
                  "n": 2,
                  "c0": 1,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 1,
                    "c0": 1,
                    "c1": 0,
                    "cond": {
                     "type": "le",
                     "feature": "diem_giua_ky",
                     "threshold": 8.1
                    },
                    "cond_text": "diem_giua_ky <= 8.1 (Dung)",
                    "text": "diem_giua_ky <= 8.1 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                   },
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 1,
                    "c0": 0,
                    "c1": 1,
                    "cond": {
                     "type": "gt",
                     "feature": "diem_giua_ky",
                     "threshold": 8.1
                    },
                    "cond_text": "diem_giua_ky > 8.1 (Sai)",
                    "text": "diem_giua_ky > 8.1 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                   }
                  ],
                  "text": "ty_le_nop_bai > 96.5 (Sai)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                 }
                ],
                "text": "diem_giua_ky > 7.25 (Sai)  [n=6, lop0=1, lop1=5, giam Gini 0.1111]"
               }
              ],
              "text": "diem_giua_ky > 6.85 (Sai)  [n=7, lop0=2, lop1=5, giam Gini 0.1701]"
             }
            ],
            "text": "diem_giua_ky > 5.75 (Sai)  [n=12, lop0=2, lop1=10, giam Gini 0.03968]"
           }
          ],
          "text": "ty_le_nop_bai > 83.5 (Sai)  [n=14, lop0=3, lop1=11, giam Gini 0.02721]"
         }
        ],
        "text": "so_buoi_vang <= 4.5 (Dung)  [n=35, lop0=4, lop1=31, giam Gini 0.01333]"
       },
       {
        "leaf": false,
        "feature": "so_buoi_vang",
        "cond": {
         "type": "gt",
         "feature": "so_buoi_vang",
         "threshold": 4.5
        },
        "cond_text": "so_buoi_vang > 4.5 (Sai)",
        "gain": 0.0032,
        "n": 50,
        "c0": 1,
        "c1": 49,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 40,
          "c0": 0,
          "c1": 40,
          "cond": {
           "type": "le",
           "feature": "thang_sinh",
           "threshold": 10.5
          },
          "cond_text": "thang_sinh <= 10.5 (Dung)",
          "text": "thang_sinh <= 10.5 (Dung)  =>  LA: lop 1  [n=40, lop0=0, lop1=40]"
         },
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "gt",
           "feature": "thang_sinh",
           "threshold": 10.5
          },
          "cond_text": "thang_sinh > 10.5 (Sai)",
          "gain": 0.18,
          "n": 10,
          "c0": 1,
          "c1": 9,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "ty_le_nop_bai",
             "threshold": 71.5
            },
            "cond_text": "ty_le_nop_bai <= 71.5 (Dung)",
            "text": "ty_le_nop_bai <= 71.5 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 9,
            "c0": 0,
            "c1": 9,
            "cond": {
             "type": "gt",
             "feature": "ty_le_nop_bai",
             "threshold": 71.5
            },
            "cond_text": "ty_le_nop_bai > 71.5 (Sai)",
            "text": "ty_le_nop_bai > 71.5 (Sai)  =>  LA: lop 1  [n=9, lop0=0, lop1=9]"
           }
          ],
          "text": "thang_sinh > 10.5 (Sai)  [n=10, lop0=1, lop1=9, giam Gini 0.18]"
         }
        ],
        "text": "so_buoi_vang > 4.5 (Sai)  [n=50, lop0=1, lop1=49, giam Gini 0.0032]"
       }
      ],
      "text": "so_buoi_vang > 3.5 (Sai)  [n=85, lop0=5, lop1=80, giam Gini 0.004306]"
     }
    ],
    "text": "GOC: tach theo so_buoi_vang  [n=400, lop0=294, lop1=106, giam Gini 0.2468]"
   }
  },
  "id3": {
   "meta": {
    "name": "ID3",
    "params": "Entropy, 4 nhom/dac trung (phan vi)",
    "nodes": 137,
    "leaves": 103,
    "depth": 4
   },
   "root": {
    "leaf": false,
    "feature": "so_buoi_vang",
    "cond": {
     "type": "all",
     "feature": "so_buoi_vang"
    },
    "n": 400,
    "c0": 294,
    "c1": 106,
    "children": [
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "le",
       "feature": "so_buoi_vang",
       "threshold": 0.0
      },
      "cond_text": "so_buoi_vang <= 0",
      "gain": 0.03721,
      "n": 103,
      "c0": 98,
      "c1": 5,
      "children": [
       {
        "leaf": false,
        "feature": "diem_giua_ky",
        "cond": {
         "type": "le",
         "feature": "diem_giua_ky",
         "threshold": 5.45
        },
        "cond_text": "diem_giua_ky <= 5.45",
        "gain": 0.17,
        "n": 21,
        "c0": 18,
        "c1": 3,
        "children": [
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "le",
           "feature": "ty_le_nop_bai",
           "threshold": 67.0
          },
          "cond_text": "ty_le_nop_bai <= 67",
          "gain": 0.3219,
          "n": 5,
          "c0": 4,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           }
          ],
          "text": "ty_le_nop_bai <= 67  [n=5, lop0=4, lop1=1, IG 0.3219]"
         },
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "range",
           "feature": "ty_le_nop_bai",
           "low": 67.0,
           "high": 81.0
          },
          "cond_text": "67 < ty_le_nop_bai <= 81",
          "gain": 0.8113,
          "n": 4,
          "c0": 3,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           }
          ],
          "text": "67 < ty_le_nop_bai <= 81  [n=4, lop0=3, lop1=1, IG 0.8113]"
         },
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "range",
           "feature": "ty_le_nop_bai",
           "low": 81.0,
           "high": 91.0
          },
          "cond_text": "81 < ty_le_nop_bai <= 91",
          "gain": 1.0,
          "n": 2,
          "c0": 1,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           }
          ],
          "text": "81 < ty_le_nop_bai <= 91  [n=2, lop0=1, lop1=1, IG 1]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 10,
          "c0": 10,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "ty_le_nop_bai",
           "threshold": 91.0
          },
          "cond_text": "ty_le_nop_bai > 91",
          "text": "ty_le_nop_bai > 91  =>  LA: lop 0  [n=10, lop0=10, lop1=0]"
         }
        ],
        "text": "diem_giua_ky <= 5.45  [n=21, lop0=18, lop1=3, IG 0.17]"
       },
       {
        "leaf": false,
        "feature": "diem_giua_ky",
        "cond": {
         "type": "range",
         "feature": "diem_giua_ky",
         "low": 5.45,
         "high": 6.7
        },
        "cond_text": "5.45 < diem_giua_ky <= 6.7",
        "gain": 0.119,
        "n": 30,
        "c0": 29,
        "c1": 1,
        "children": [
         {
          "leaf": true,
          "label": 0,
          "n": 10,
          "c0": 10,
          "c1": 0,
          "cond": {
           "type": "le",
           "feature": "ty_le_nop_bai",
           "threshold": 67.0
          },
          "cond_text": "ty_le_nop_bai <= 67",
          "text": "ty_le_nop_bai <= 67  =>  LA: lop 0  [n=10, lop0=10, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 4,
          "c0": 4,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "ty_le_nop_bai",
           "low": 67.0,
           "high": 81.0
          },
          "cond_text": "67 < ty_le_nop_bai <= 81",
          "text": "67 < ty_le_nop_bai <= 81  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 13,
          "c0": 13,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "ty_le_nop_bai",
           "low": 81.0,
           "high": 91.0
          },
          "cond_text": "81 < ty_le_nop_bai <= 91",
          "text": "81 < ty_le_nop_bai <= 91  =>  LA: lop 0  [n=13, lop0=13, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 3,
          "c0": 2,
          "c1": 1,
          "cond": {
           "type": "gt",
           "feature": "ty_le_nop_bai",
           "threshold": 91.0
          },
          "cond_text": "ty_le_nop_bai > 91",
          "text": "ty_le_nop_bai > 91  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
         }
        ],
        "text": "5.45 < diem_giua_ky <= 6.7  [n=30, lop0=29, lop1=1, IG 0.119]"
       },
       {
        "leaf": false,
        "feature": "diem_giua_ky",
        "cond": {
         "type": "range",
         "feature": "diem_giua_ky",
         "low": 6.7,
         "high": 7.8
        },
        "cond_text": "6.7 < diem_giua_ky <= 7.8",
        "gain": 0.07358,
        "n": 29,
        "c0": 28,
        "c1": 1,
        "children": [
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "le",
           "feature": "thang_sinh",
           "threshold": 3.0
          },
          "cond_text": "thang_sinh <= 3",
          "gain": 0.1281,
          "n": 7,
          "c0": 6,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "ty_le_nop_bai",
             "threshold": 67.0
            },
            "cond_text": "ty_le_nop_bai <= 67",
            "text": "ty_le_nop_bai <= 67  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "ty_le_nop_bai",
             "low": 67.0,
             "high": 81.0
            },
            "cond_text": "67 < ty_le_nop_bai <= 81",
            "text": "67 < ty_le_nop_bai <= 81  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "ty_le_nop_bai",
             "low": 81.0,
             "high": 91.0
            },
            "cond_text": "81 < ty_le_nop_bai <= 91",
            "text": "81 < ty_le_nop_bai <= 91  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "ty_le_nop_bai",
             "threshold": 91.0
            },
            "cond_text": "ty_le_nop_bai > 91",
            "text": "ty_le_nop_bai > 91  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           }
          ],
          "text": "thang_sinh <= 3  [n=7, lop0=6, lop1=1, IG 0.1281]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 3.0,
           "high": 6.0
          },
          "cond_text": "3 < thang_sinh <= 6",
          "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 10,
          "c0": 10,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 6.0,
           "high": 9.0
          },
          "cond_text": "6 < thang_sinh <= 9",
          "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=10, lop0=10, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "thang_sinh",
           "threshold": 9.0
          },
          "cond_text": "thang_sinh > 9",
          "text": "thang_sinh > 9  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         }
        ],
        "text": "6.7 < diem_giua_ky <= 7.8  [n=29, lop0=28, lop1=1, IG 0.07358]"
       },
       {
        "leaf": true,
        "label": 0,
        "n": 23,
        "c0": 23,
        "c1": 0,
        "cond": {
         "type": "gt",
         "feature": "diem_giua_ky",
         "threshold": 7.8
        },
        "cond_text": "diem_giua_ky > 7.8",
        "text": "diem_giua_ky > 7.8  =>  LA: lop 0  [n=23, lop0=23, lop1=0]"
       }
      ],
      "text": "so_buoi_vang <= 0  [n=103, lop0=98, lop1=5, IG 0.03721]"
     },
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "range",
       "feature": "so_buoi_vang",
       "low": 0.0,
       "high": 1.0
      },
      "cond_text": "0 < so_buoi_vang <= 1",
      "gain": 0.08817,
      "n": 108,
      "c0": 95,
      "c1": 13,
      "children": [
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "le",
         "feature": "ty_le_nop_bai",
         "threshold": 67.0
        },
        "cond_text": "ty_le_nop_bai <= 67",
        "gain": 0.2533,
        "n": 32,
        "c0": 23,
        "c1": 9,
        "children": [
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "le",
           "feature": "thang_sinh",
           "threshold": 3.0
          },
          "cond_text": "thang_sinh <= 3",
          "gain": 0.3556,
          "n": 11,
          "c0": 7,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.45
            },
            "cond_text": "diem_giua_ky <= 5.45",
            "text": "diem_giua_ky <= 5.45  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 5.45,
             "high": 6.7
            },
            "cond_text": "5.45 < diem_giua_ky <= 6.7",
            "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 6.7,
             "high": 7.8
            },
            "cond_text": "6.7 < diem_giua_ky <= 7.8",
            "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 7.8
            },
            "cond_text": "diem_giua_ky > 7.8",
            "text": "diem_giua_ky > 7.8  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           }
          ],
          "text": "thang_sinh <= 3  [n=11, lop0=7, lop1=4, IG 0.3556]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 3.0,
           "high": 6.0
          },
          "cond_text": "3 < thang_sinh <= 6",
          "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 6.0,
           "high": 9.0
          },
          "cond_text": "6 < thang_sinh <= 9",
          "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "gt",
           "feature": "thang_sinh",
           "threshold": 9.0
          },
          "cond_text": "thang_sinh > 9",
          "gain": 0.2294,
          "n": 9,
          "c0": 4,
          "c1": 5,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 2,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.45
            },
            "cond_text": "diem_giua_ky <= 5.45",
            "text": "diem_giua_ky <= 5.45  =>  LA: lop 1  [n=5, lop0=2, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 5.45,
             "high": 6.7
            },
            "cond_text": "5.45 < diem_giua_ky <= 6.7",
            "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 6.7,
             "high": 7.8
            },
            "cond_text": "6.7 < diem_giua_ky <= 7.8",
            "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 1  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 7.8
            },
            "cond_text": "diem_giua_ky > 7.8",
            "text": "diem_giua_ky > 7.8  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           }
          ],
          "text": "thang_sinh > 9  [n=9, lop0=4, lop1=5, IG 0.2294]"
         }
        ],
        "text": "ty_le_nop_bai <= 67  [n=32, lop0=23, lop1=9, IG 0.2533]"
       },
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "range",
         "feature": "ty_le_nop_bai",
         "low": 67.0,
         "high": 81.0
        },
        "cond_text": "67 < ty_le_nop_bai <= 81",
        "gain": 0.0512,
        "n": 31,
        "c0": 28,
        "c1": 3,
        "children": [
         {
          "leaf": true,
          "label": 0,
          "n": 9,
          "c0": 9,
          "c1": 0,
          "cond": {
           "type": "le",
           "feature": "diem_giua_ky",
           "threshold": 5.45
          },
          "cond_text": "diem_giua_ky <= 5.45",
          "text": "diem_giua_ky <= 5.45  =>  LA: lop 0  [n=9, lop0=9, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 5.45,
           "high": 6.7
          },
          "cond_text": "5.45 < diem_giua_ky <= 6.7",
          "gain": 0.1992,
          "n": 8,
          "c0": 7,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           }
          ],
          "text": "5.45 < diem_giua_ky <= 6.7  [n=8, lop0=7, lop1=1, IG 0.1992]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 6.7,
           "high": 7.8
          },
          "cond_text": "6.7 < diem_giua_ky <= 7.8",
          "gain": 0.306,
          "n": 7,
          "c0": 6,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           }
          ],
          "text": "6.7 < diem_giua_ky <= 7.8  [n=7, lop0=6, lop1=1, IG 0.306]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "gt",
           "feature": "diem_giua_ky",
           "threshold": 7.8
          },
          "cond_text": "diem_giua_ky > 7.8",
          "gain": 0.306,
          "n": 7,
          "c0": 6,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           }
          ],
          "text": "diem_giua_ky > 7.8  [n=7, lop0=6, lop1=1, IG 0.306]"
         }
        ],
        "text": "67 < ty_le_nop_bai <= 81  [n=31, lop0=28, lop1=3, IG 0.0512]"
       },
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "range",
         "feature": "ty_le_nop_bai",
         "low": 81.0,
         "high": 91.0
        },
        "cond_text": "81 < ty_le_nop_bai <= 91",
        "gain": 0.0759,
        "n": 26,
        "c0": 25,
        "c1": 1,
        "children": [
         {
          "leaf": true,
          "label": 0,
          "n": 8,
          "c0": 8,
          "c1": 0,
          "cond": {
           "type": "le",
           "feature": "thang_sinh",
           "threshold": 3.0
          },
          "cond_text": "thang_sinh <= 3",
          "text": "thang_sinh <= 3  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 3,
          "c0": 3,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 3.0,
           "high": 6.0
          },
          "cond_text": "3 < thang_sinh <= 6",
          "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 6.0,
           "high": 9.0
          },
          "cond_text": "6 < thang_sinh <= 9",
          "gain": 0.306,
          "n": 7,
          "c0": 6,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.45
            },
            "cond_text": "diem_giua_ky <= 5.45",
            "text": "diem_giua_ky <= 5.45  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 5.45,
             "high": 6.7
            },
            "cond_text": "5.45 < diem_giua_ky <= 6.7",
            "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 6.7,
             "high": 7.8
            },
            "cond_text": "6.7 < diem_giua_ky <= 7.8",
            "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 7.8
            },
            "cond_text": "diem_giua_ky > 7.8",
            "text": "diem_giua_ky > 7.8  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           }
          ],
          "text": "6 < thang_sinh <= 9  [n=7, lop0=6, lop1=1, IG 0.306]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 8,
          "c0": 8,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "thang_sinh",
           "threshold": 9.0
          },
          "cond_text": "thang_sinh > 9",
          "text": "thang_sinh > 9  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
         }
        ],
        "text": "81 < ty_le_nop_bai <= 91  [n=26, lop0=25, lop1=1, IG 0.0759]"
       },
       {
        "leaf": true,
        "label": 0,
        "n": 19,
        "c0": 19,
        "c1": 0,
        "cond": {
         "type": "gt",
         "feature": "ty_le_nop_bai",
         "threshold": 91.0
        },
        "cond_text": "ty_le_nop_bai > 91",
        "text": "ty_le_nop_bai > 91  =>  LA: lop 0  [n=19, lop0=19, lop1=0]"
       }
      ],
      "text": "0 < so_buoi_vang <= 1  [n=108, lop0=95, lop1=13, IG 0.08817]"
     },
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "range",
       "feature": "so_buoi_vang",
       "low": 1.0,
       "high": 3.0
      },
      "cond_text": "1 < so_buoi_vang <= 3",
      "gain": 0.05781,
      "n": 104,
      "c0": 96,
      "c1": 8,
      "children": [
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "le",
         "feature": "ty_le_nop_bai",
         "threshold": 67.0
        },
        "cond_text": "ty_le_nop_bai <= 67",
        "gain": 0.3323,
        "n": 21,
        "c0": 17,
        "c1": 4,
        "children": [
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "le",
           "feature": "diem_giua_ky",
           "threshold": 5.45
          },
          "cond_text": "diem_giua_ky <= 5.45",
          "gain": 0.3113,
          "n": 4,
          "c0": 1,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 1  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 1  [n=0, lop0=0, lop1=0]"
           }
          ],
          "text": "diem_giua_ky <= 5.45  [n=4, lop0=1, lop1=3, IG 0.3113]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 3,
          "c0": 3,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 5.45,
           "high": 6.7
          },
          "cond_text": "5.45 < diem_giua_ky <= 6.7",
          "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 5,
          "c0": 5,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 6.7,
           "high": 7.8
          },
          "cond_text": "6.7 < diem_giua_ky <= 7.8",
          "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "gt",
           "feature": "diem_giua_ky",
           "threshold": 7.8
          },
          "cond_text": "diem_giua_ky > 7.8",
          "gain": 0.1427,
          "n": 9,
          "c0": 8,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           }
          ],
          "text": "diem_giua_ky > 7.8  [n=9, lop0=8, lop1=1, IG 0.1427]"
         }
        ],
        "text": "ty_le_nop_bai <= 67  [n=21, lop0=17, lop1=4, IG 0.3323]"
       },
       {
        "leaf": true,
        "label": 0,
        "n": 28,
        "c0": 28,
        "c1": 0,
        "cond": {
         "type": "range",
         "feature": "ty_le_nop_bai",
         "low": 67.0,
         "high": 81.0
        },
        "cond_text": "67 < ty_le_nop_bai <= 81",
        "text": "67 < ty_le_nop_bai <= 81  =>  LA: lop 0  [n=28, lop0=28, lop1=0]"
       },
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "range",
         "feature": "ty_le_nop_bai",
         "low": 81.0,
         "high": 91.0
        },
        "cond_text": "81 < ty_le_nop_bai <= 91",
        "gain": 0.2185,
        "n": 28,
        "c0": 25,
        "c1": 3,
        "children": [
         {
          "leaf": true,
          "label": 0,
          "n": 8,
          "c0": 8,
          "c1": 0,
          "cond": {
           "type": "le",
           "feature": "diem_giua_ky",
           "threshold": 5.45
          },
          "cond_text": "diem_giua_ky <= 5.45",
          "text": "diem_giua_ky <= 5.45  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 5.45,
           "high": 6.7
          },
          "cond_text": "5.45 < diem_giua_ky <= 6.7",
          "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 6.7,
           "high": 7.8
          },
          "cond_text": "6.7 < diem_giua_ky <= 7.8",
          "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "gt",
           "feature": "diem_giua_ky",
           "threshold": 7.8
          },
          "cond_text": "diem_giua_ky > 7.8",
          "gain": 0.7044,
          "n": 8,
          "c0": 5,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 0,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "thang_sinh",
             "threshold": 3.0
            },
            "cond_text": "thang_sinh <= 3",
            "text": "thang_sinh <= 3  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 3.0,
             "high": 6.0
            },
            "cond_text": "3 < thang_sinh <= 6",
            "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "thang_sinh",
             "low": 6.0,
             "high": 9.0
            },
            "cond_text": "6 < thang_sinh <= 9",
            "text": "6 < thang_sinh <= 9  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "thang_sinh",
             "threshold": 9.0
            },
            "cond_text": "thang_sinh > 9",
            "text": "thang_sinh > 9  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           }
          ],
          "text": "diem_giua_ky > 7.8  [n=8, lop0=5, lop1=3, IG 0.7044]"
         }
        ],
        "text": "81 < ty_le_nop_bai <= 91  [n=28, lop0=25, lop1=3, IG 0.2185]"
       },
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "gt",
         "feature": "ty_le_nop_bai",
         "threshold": 91.0
        },
        "cond_text": "ty_le_nop_bai > 91",
        "gain": 0.06748,
        "n": 27,
        "c0": 26,
        "c1": 1,
        "children": [
         {
          "leaf": true,
          "label": 0,
          "n": 10,
          "c0": 10,
          "c1": 0,
          "cond": {
           "type": "le",
           "feature": "thang_sinh",
           "threshold": 3.0
          },
          "cond_text": "thang_sinh <= 3",
          "text": "thang_sinh <= 3  =>  LA: lop 0  [n=10, lop0=10, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 3,
          "c0": 3,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 3.0,
           "high": 6.0
          },
          "cond_text": "3 < thang_sinh <= 6",
          "text": "3 < thang_sinh <= 6  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "thang_sinh",
          "cond": {
           "type": "range",
           "feature": "thang_sinh",
           "low": 6.0,
           "high": 9.0
          },
          "cond_text": "6 < thang_sinh <= 9",
          "gain": 0.2936,
          "n": 8,
          "c0": 7,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.45
            },
            "cond_text": "diem_giua_ky <= 5.45",
            "text": "diem_giua_ky <= 5.45  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 5.45,
             "high": 6.7
            },
            "cond_text": "5.45 < diem_giua_ky <= 6.7",
            "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 6.7,
             "high": 7.8
            },
            "cond_text": "6.7 < diem_giua_ky <= 7.8",
            "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 7.8
            },
            "cond_text": "diem_giua_ky > 7.8",
            "text": "diem_giua_ky > 7.8  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           }
          ],
          "text": "6 < thang_sinh <= 9  [n=8, lop0=7, lop1=1, IG 0.2936]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 6,
          "c0": 6,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "thang_sinh",
           "threshold": 9.0
          },
          "cond_text": "thang_sinh > 9",
          "text": "thang_sinh > 9  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
         }
        ],
        "text": "ty_le_nop_bai > 91  [n=27, lop0=26, lop1=1, IG 0.06748]"
       }
      ],
      "text": "1 < so_buoi_vang <= 3  [n=104, lop0=96, lop1=8, IG 0.05781]"
     },
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "gt",
       "feature": "so_buoi_vang",
       "threshold": 3.0
      },
      "cond_text": "so_buoi_vang > 3",
      "gain": 0.05837,
      "n": 85,
      "c0": 5,
      "c1": 80,
      "children": [
       {
        "leaf": true,
        "label": 1,
        "n": 23,
        "c0": 0,
        "c1": 23,
        "cond": {
         "type": "le",
         "feature": "thang_sinh",
         "threshold": 3.0
        },
        "cond_text": "thang_sinh <= 3",
        "text": "thang_sinh <= 3  =>  LA: lop 1  [n=23, lop0=0, lop1=23]"
       },
       {
        "leaf": false,
        "feature": "thang_sinh",
        "cond": {
         "type": "range",
         "feature": "thang_sinh",
         "low": 3.0,
         "high": 6.0
        },
        "cond_text": "3 < thang_sinh <= 6",
        "gain": 0.1488,
        "n": 26,
        "c0": 3,
        "c1": 23,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 7,
          "c0": 0,
          "c1": 7,
          "cond": {
           "type": "le",
           "feature": "diem_giua_ky",
           "threshold": 5.45
          },
          "cond_text": "diem_giua_ky <= 5.45",
          "text": "diem_giua_ky <= 5.45  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 5.45,
           "high": 6.7
          },
          "cond_text": "5.45 < diem_giua_ky <= 6.7",
          "gain": 0.469,
          "n": 10,
          "c0": 1,
          "c1": 9,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "ty_le_nop_bai",
             "threshold": 67.0
            },
            "cond_text": "ty_le_nop_bai <= 67",
            "text": "ty_le_nop_bai <= 67  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "ty_le_nop_bai",
             "low": 67.0,
             "high": 81.0
            },
            "cond_text": "67 < ty_le_nop_bai <= 81",
            "text": "67 < ty_le_nop_bai <= 81  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "ty_le_nop_bai",
             "low": 81.0,
             "high": 91.0
            },
            "cond_text": "81 < ty_le_nop_bai <= 91",
            "text": "81 < ty_le_nop_bai <= 91  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "ty_le_nop_bai",
             "threshold": 91.0
            },
            "cond_text": "ty_le_nop_bai > 91",
            "text": "ty_le_nop_bai > 91  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           }
          ],
          "text": "5.45 < diem_giua_ky <= 6.7  [n=10, lop0=1, lop1=9, IG 0.469]"
         },
         {
          "leaf": false,
          "feature": "diem_giua_ky",
          "cond": {
           "type": "range",
           "feature": "diem_giua_ky",
           "low": 6.7,
           "high": 7.8
          },
          "cond_text": "6.7 < diem_giua_ky <= 7.8",
          "gain": 0.571,
          "n": 5,
          "c0": 2,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "ty_le_nop_bai",
             "threshold": 67.0
            },
            "cond_text": "ty_le_nop_bai <= 67",
            "text": "ty_le_nop_bai <= 67  =>  LA: lop 1  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "ty_le_nop_bai",
             "low": 67.0,
             "high": 81.0
            },
            "cond_text": "67 < ty_le_nop_bai <= 81",
            "text": "67 < ty_le_nop_bai <= 81  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "ty_le_nop_bai",
             "low": 81.0,
             "high": 91.0
            },
            "cond_text": "81 < ty_le_nop_bai <= 91",
            "text": "81 < ty_le_nop_bai <= 91  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "ty_le_nop_bai",
             "threshold": 91.0
            },
            "cond_text": "ty_le_nop_bai > 91",
            "text": "ty_le_nop_bai > 91  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           }
          ],
          "text": "6.7 < diem_giua_ky <= 7.8  [n=5, lop0=2, lop1=3, IG 0.571]"
         },
         {
          "leaf": true,
          "label": 1,
          "n": 4,
          "c0": 0,
          "c1": 4,
          "cond": {
           "type": "gt",
           "feature": "diem_giua_ky",
           "threshold": 7.8
          },
          "cond_text": "diem_giua_ky > 7.8",
          "text": "diem_giua_ky > 7.8  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
         }
        ],
        "text": "3 < thang_sinh <= 6  [n=26, lop0=3, lop1=23, IG 0.1488]"
       },
       {
        "leaf": true,
        "label": 1,
        "n": 18,
        "c0": 0,
        "c1": 18,
        "cond": {
         "type": "range",
         "feature": "thang_sinh",
         "low": 6.0,
         "high": 9.0
        },
        "cond_text": "6 < thang_sinh <= 9",
        "text": "6 < thang_sinh <= 9  =>  LA: lop 1  [n=18, lop0=0, lop1=18]"
       },
       {
        "leaf": false,
        "feature": "thang_sinh",
        "cond": {
         "type": "gt",
         "feature": "thang_sinh",
         "threshold": 9.0
        },
        "cond_text": "thang_sinh > 9",
        "gain": 0.1063,
        "n": 18,
        "c0": 2,
        "c1": 16,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 2,
          "c0": 0,
          "c1": 2,
          "cond": {
           "type": "le",
           "feature": "ty_le_nop_bai",
           "threshold": 67.0
          },
          "cond_text": "ty_le_nop_bai <= 67",
          "text": "ty_le_nop_bai <= 67  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
         },
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "range",
           "feature": "ty_le_nop_bai",
           "low": 67.0,
           "high": 81.0
          },
          "cond_text": "67 < ty_le_nop_bai <= 81",
          "gain": 0.8113,
          "n": 4,
          "c0": 1,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 0,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.45
            },
            "cond_text": "diem_giua_ky <= 5.45",
            "text": "diem_giua_ky <= 5.45  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 5.45,
             "high": 6.7
            },
            "cond_text": "5.45 < diem_giua_ky <= 6.7",
            "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 1  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 6.7,
             "high": 7.8
            },
            "cond_text": "6.7 < diem_giua_ky <= 7.8",
            "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 7.8
            },
            "cond_text": "diem_giua_ky > 7.8",
            "text": "diem_giua_ky > 7.8  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           }
          ],
          "text": "67 < ty_le_nop_bai <= 81  [n=4, lop0=1, lop1=3, IG 0.8113]"
         },
         {
          "leaf": true,
          "label": 1,
          "n": 6,
          "c0": 0,
          "c1": 6,
          "cond": {
           "type": "range",
           "feature": "ty_le_nop_bai",
           "low": 81.0,
           "high": 91.0
          },
          "cond_text": "81 < ty_le_nop_bai <= 91",
          "text": "81 < ty_le_nop_bai <= 91  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
         },
         {
          "leaf": false,
          "feature": "ty_le_nop_bai",
          "cond": {
           "type": "gt",
           "feature": "ty_le_nop_bai",
           "threshold": 91.0
          },
          "cond_text": "ty_le_nop_bai > 91",
          "gain": 0.65,
          "n": 6,
          "c0": 1,
          "c1": 5,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "diem_giua_ky",
             "threshold": 5.45
            },
            "cond_text": "diem_giua_ky <= 5.45",
            "text": "diem_giua_ky <= 5.45  =>  LA: lop 1  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 5.45,
             "high": 6.7
            },
            "cond_text": "5.45 < diem_giua_ky <= 6.7",
            "text": "5.45 < diem_giua_ky <= 6.7  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "diem_giua_ky",
             "low": 6.7,
             "high": 7.8
            },
            "cond_text": "6.7 < diem_giua_ky <= 7.8",
            "text": "6.7 < diem_giua_ky <= 7.8  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "diem_giua_ky",
             "threshold": 7.8
            },
            "cond_text": "diem_giua_ky > 7.8",
            "text": "diem_giua_ky > 7.8  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           }
          ],
          "text": "ty_le_nop_bai > 91  [n=6, lop0=1, lop1=5, IG 0.65]"
         }
        ],
        "text": "thang_sinh > 9  [n=18, lop0=2, lop1=16, IG 0.1063]"
       }
      ],
      "text": "so_buoi_vang > 3  [n=85, lop0=5, lop1=80, IG 0.05837]"
     }
    ],
    "text": "GOC: tach theo so_buoi_vang  [n=400, lop0=294, lop1=106, IG 0.4485]"
   }
  },
  "pruned": {
   "meta": {
    "name": "CART + cat tia",
    "params": "cost-complexity, alpha=0.007031 (chon tren 20% train lam tap xac thuc)",
    "nodes": 7,
    "leaves": 4,
    "depth": 3
   },
   "root": {
    "leaf": false,
    "feature": "so_buoi_vang",
    "cond": {
     "type": "all",
     "feature": "so_buoi_vang"
    },
    "n": 400,
    "c0": 294,
    "c1": 106,
    "children": [
     {
      "leaf": false,
      "feature": "so_buoi_vang",
      "cond": {
       "type": "le",
       "feature": "so_buoi_vang",
       "threshold": 3.5
      },
      "cond_text": "so_buoi_vang <= 3.5 (Dung)",
      "gain": 0.01275,
      "n": 315,
      "c0": 289,
      "c1": 26,
      "children": [
       {
        "leaf": false,
        "feature": "ty_le_nop_bai",
        "cond": {
         "type": "le",
         "feature": "ty_le_nop_bai",
         "threshold": 59.5
        },
        "cond_text": "ty_le_nop_bai <= 59.5 (Dung)",
        "gain": 0.2454,
        "n": 48,
        "c0": 35,
        "c1": 13,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 9,
          "c0": 0,
          "c1": 9,
          "cond": {
           "type": "le",
           "feature": "diem_giua_ky",
           "threshold": 5.05
          },
          "cond_text": "diem_giua_ky <= 5.05 (Dung)",
          "text": "diem_giua_ky <= 5.05 (Dung)  =>  LA: lop 1  [n=9, lop0=0, lop1=9]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 39,
          "c0": 35,
          "c1": 4,
          "cond": {
           "type": "gt",
           "feature": "diem_giua_ky",
           "threshold": 5.05
          },
          "cond_text": "diem_giua_ky > 5.05 (Sai)",
          "text": "diem_giua_ky > 5.05 (Sai)  =>  LA: lop 0  [n=39, lop0=35, lop1=4]"
         }
        ],
        "text": "ty_le_nop_bai <= 59.5 (Dung)  [n=48, lop0=35, lop1=13, giam Gini 0.2454]"
       },
       {
        "leaf": true,
        "label": 0,
        "n": 267,
        "c0": 254,
        "c1": 13,
        "cond": {
         "type": "gt",
         "feature": "ty_le_nop_bai",
         "threshold": 59.5
        },
        "cond_text": "ty_le_nop_bai > 59.5 (Sai)",
        "text": "ty_le_nop_bai > 59.5 (Sai)  =>  LA: lop 0  [n=267, lop0=254, lop1=13]"
       }
      ],
      "text": "so_buoi_vang <= 3.5 (Dung)  [n=315, lop0=289, lop1=26, giam Gini 0.01275]"
     },
     {
      "leaf": true,
      "label": 1,
      "n": 85,
      "c0": 5,
      "c1": 80,
      "cond": {
       "type": "gt",
       "feature": "so_buoi_vang",
       "threshold": 3.5
      },
      "cond_text": "so_buoi_vang > 3.5 (Sai)",
      "text": "so_buoi_vang > 3.5 (Sai)  =>  LA: lop 1  [n=85, lop0=5, lop1=80]"
     }
    ],
    "text": "GOC: tach theo so_buoi_vang  [n=400, lop0=294, lop1=106, giam Gini 0.2468]"
   }
  }
 },
 "tree03": {
  "cart": {
   "meta": {
    "name": "CART",
    "params": "Gini, maxDepth=khong gioi han, minSplit=2, minLeaf=1",
    "nodes": 285,
    "leaves": 143,
    "depth": 17
   },
   "root": {
    "leaf": false,
    "feature": "x3",
    "cond": {
     "type": "all",
     "feature": "x3"
    },
    "n": 1200,
    "c0": 662,
    "c1": 538,
    "children": [
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "le",
       "feature": "x3",
       "threshold": 1.134
      },
      "cond_text": "x3 <= 1.134 (Dung)",
      "gain": 0.1301,
      "n": 844,
      "c0": 580,
      "c1": 264,
      "children": [
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "le",
         "feature": "x1",
         "threshold": 0.4039
        },
        "cond_text": "x1 <= 0.4039 (Dung)",
        "gain": 0.01357,
        "n": 487,
        "c0": 441,
        "c1": 46,
        "children": [
         {
          "leaf": false,
          "feature": "x3",
          "cond": {
           "type": "le",
           "feature": "x3",
           "threshold": 0.998
          },
          "cond_text": "x3 <= 0.998 (Dung)",
          "gain": 0.003549,
          "n": 476,
          "c0": 437,
          "c1": 39,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x2",
             "threshold": -2.965
            },
            "cond_text": "x2 <= -2.965 (Dung)",
            "text": "x2 <= -2.965 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": false,
            "feature": "x2",
            "cond": {
             "type": "gt",
             "feature": "x2",
             "threshold": -2.965
            },
            "cond_text": "x2 > -2.965 (Sai)",
            "gain": 0.001854,
            "n": 475,
            "c0": 437,
            "c1": 38,
            "children": [
             {
              "leaf": false,
              "feature": "x4",
              "cond": {
               "type": "le",
               "feature": "x4",
               "threshold": 1.619
              },
              "cond_text": "x4 <= 1.619 (Dung)",
              "gain": 0.001788,
              "n": 364,
              "c0": 341,
              "c1": 23,
              "children": [
               {
                "leaf": false,
                "feature": "x1",
                "cond": {
                 "type": "le",
                 "feature": "x1",
                 "threshold": -2.488
                },
                "cond_text": "x1 <= -2.488 (Dung)",
                "gain": 0.03509,
                "n": 51,
                "c0": 44,
                "c1": 7,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x1",
                  "cond": {
                   "type": "le",
                   "feature": "x1",
                   "threshold": -2.534
                  },
                  "cond_text": "x1 <= -2.534 (Dung)",
                  "gain": 0.03773,
                  "n": 45,
                  "c0": 41,
                  "c1": 4,
                  "children": [
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 1,
                    "c0": 0,
                    "c1": 1,
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": -2.814
                    },
                    "cond_text": "x2 <= -2.814 (Dung)",
                    "text": "x2 <= -2.814 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                   },
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": -2.814
                    },
                    "cond_text": "x2 > -2.814 (Sai)",
                    "gain": 0.01029,
                    "n": 44,
                    "c0": 41,
                    "c1": 3,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x3",
                      "cond": {
                       "type": "le",
                       "feature": "x3",
                       "threshold": -2.53
                      },
                      "cond_text": "x3 <= -2.53 (Dung)",
                      "gain": 0.4444,
                      "n": 3,
                      "c0": 2,
                      "c1": 1,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 2,
                        "c0": 2,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -0.3618
                        },
                        "cond_text": "x2 <= -0.3618 (Dung)",
                        "text": "x2 <= -0.3618 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                       },
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 1,
                        "c0": 0,
                        "c1": 1,
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -0.3618
                        },
                        "cond_text": "x2 > -0.3618 (Sai)",
                        "text": "x2 > -0.3618 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                       }
                      ],
                      "text": "x3 <= -2.53 (Dung)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                     },
                     {
                      "leaf": false,
                      "feature": "x3",
                      "cond": {
                       "type": "gt",
                       "feature": "x3",
                       "threshold": -2.53
                      },
                      "cond_text": "x3 > -2.53 (Sai)",
                      "gain": 0.009178,
                      "n": 41,
                      "c0": 39,
                      "c1": 2,
                      "children": [
                       {
                        "leaf": false,
                        "feature": "x4",
                        "cond": {
                         "type": "le",
                         "feature": "x4",
                         "threshold": -1.392
                        },
                        "cond_text": "x4 <= -1.392 (Dung)",
                        "gain": 0.113,
                        "n": 14,
                        "c0": 12,
                        "c1": 2,
                        "children": [
                         {
                          "leaf": false,
                          "feature": "x4",
                          "cond": {
                           "type": "le",
                           "feature": "x4",
                           "threshold": -1.514
                          },
                          "cond_text": "x4 <= -1.514 (Dung)",
                          "gain": 0.03945,
                          "n": 13,
                          "c0": 12,
                          "c1": 1,
                          "children": [
                           {
                            "leaf": true,
                            "label": 0,
                            "n": 10,
                            "c0": 10,
                            "c1": 0,
                            "cond": {
                             "type": "le",
                             "feature": "x2",
                             "threshold": 1.14
                            },
                            "cond_text": "x2 <= 1.14 (Dung)",
                            "text": "x2 <= 1.14 (Dung)  =>  LA: lop 0  [n=10, lop0=10, lop1=0]"
                           },
                           {
                            "leaf": false,
                            "feature": "x2",
                            "cond": {
                             "type": "gt",
                             "feature": "x2",
                             "threshold": 1.14
                            },
                            "cond_text": "x2 > 1.14 (Sai)",
                            "gain": 0.4444,
                            "n": 3,
                            "c0": 2,
                            "c1": 1,
                            "children": [
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 1,
                              "c0": 0,
                              "c1": 1,
                              "cond": {
                               "type": "le",
                               "feature": "x2",
                               "threshold": 1.355
                              },
                              "cond_text": "x2 <= 1.355 (Dung)",
                              "text": "x2 <= 1.355 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                             },
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 2,
                              "c0": 2,
                              "c1": 0,
                              "cond": {
                               "type": "gt",
                               "feature": "x2",
                               "threshold": 1.355
                              },
                              "cond_text": "x2 > 1.355 (Sai)",
                              "text": "x2 > 1.355 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                             }
                            ],
                            "text": "x2 > 1.14 (Sai)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                           }
                          ],
                          "text": "x4 <= -1.514 (Dung)  [n=13, lop0=12, lop1=1, giam Gini 0.03945]"
                         },
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 1,
                          "c0": 0,
                          "c1": 1,
                          "cond": {
                           "type": "gt",
                           "feature": "x4",
                           "threshold": -1.514
                          },
                          "cond_text": "x4 > -1.514 (Sai)",
                          "text": "x4 > -1.514 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                         }
                        ],
                        "text": "x4 <= -1.392 (Dung)  [n=14, lop0=12, lop1=2, giam Gini 0.113]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 27,
                        "c0": 27,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x4",
                         "threshold": -1.392
                        },
                        "cond_text": "x4 > -1.392 (Sai)",
                        "text": "x4 > -1.392 (Sai)  =>  LA: lop 0  [n=27, lop0=27, lop1=0]"
                       }
                      ],
                      "text": "x3 > -2.53 (Sai)  [n=41, lop0=39, lop1=2, giam Gini 0.009178]"
                     }
                    ],
                    "text": "x2 > -2.814 (Sai)  [n=44, lop0=41, lop1=3, giam Gini 0.01029]"
                   }
                  ],
                  "text": "x1 <= -2.534 (Dung)  [n=45, lop0=41, lop1=4, giam Gini 0.03773]"
                 },
                 {
                  "leaf": false,
                  "feature": "x1",
                  "cond": {
                   "type": "gt",
                   "feature": "x1",
                   "threshold": -2.534
                  },
                  "cond_text": "x1 > -2.534 (Sai)",
                  "gain": 0.25,
                  "n": 6,
                  "c0": 3,
                  "c1": 3,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": 2.375
                    },
                    "cond_text": "x2 <= 2.375 (Dung)",
                    "gain": 0.375,
                    "n": 4,
                    "c0": 3,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "le",
                       "feature": "x2",
                       "threshold": -0.0428
                      },
                      "cond_text": "x2 <= -0.0428 (Dung)",
                      "text": "x2 <= -0.0428 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 3,
                      "c0": 3,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "x2",
                       "threshold": -0.0428
                      },
                      "cond_text": "x2 > -0.0428 (Sai)",
                      "text": "x2 > -0.0428 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                     }
                    ],
                    "text": "x2 <= 2.375 (Dung)  [n=4, lop0=3, lop1=1, giam Gini 0.375]"
                   },
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 2,
                    "c0": 0,
                    "c1": 2,
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": 2.375
                    },
                    "cond_text": "x2 > 2.375 (Sai)",
                    "text": "x2 > 2.375 (Sai)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                   }
                  ],
                  "text": "x1 > -2.534 (Sai)  [n=6, lop0=3, lop1=3, giam Gini 0.25]"
                 }
                ],
                "text": "x1 <= -2.488 (Dung)  [n=51, lop0=44, lop1=7, giam Gini 0.03509]"
               },
               {
                "leaf": false,
                "feature": "x1",
                "cond": {
                 "type": "gt",
                 "feature": "x1",
                 "threshold": -2.488
                },
                "cond_text": "x1 > -2.488 (Sai)",
                "gain": 0.001352,
                "n": 313,
                "c0": 297,
                "c1": 16,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x2",
                  "cond": {
                   "type": "le",
                   "feature": "x2",
                   "threshold": -1.995
                  },
                  "cond_text": "x2 <= -1.995 (Dung)",
                  "gain": 0.07619,
                  "n": 43,
                  "c0": 38,
                  "c1": 5,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": -2.07
                    },
                    "cond_text": "x2 <= -2.07 (Dung)",
                    "gain": 0.01069,
                    "n": 41,
                    "c0": 38,
                    "c1": 3,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "le",
                       "feature": "x4",
                       "threshold": -2.385
                      },
                      "cond_text": "x4 <= -2.385 (Dung)",
                      "gain": 0.4444,
                      "n": 3,
                      "c0": 2,
                      "c1": 1,
                      "children": [
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 1,
                        "c0": 0,
                        "c1": 1,
                        "cond": {
                         "type": "le",
                         "feature": "x1",
                         "threshold": -1.36
                        },
                        "cond_text": "x1 <= -1.36 (Dung)",
                        "text": "x1 <= -1.36 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 2,
                        "c0": 2,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x1",
                         "threshold": -1.36
                        },
                        "cond_text": "x1 > -1.36 (Sai)",
                        "text": "x1 > -1.36 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                       }
                      ],
                      "text": "x4 <= -2.385 (Dung)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                     },
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "gt",
                       "feature": "x4",
                       "threshold": -2.385
                      },
                      "cond_text": "x4 > -2.385 (Sai)",
                      "gain": 0.009497,
                      "n": 38,
                      "c0": 36,
                      "c1": 2,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 24,
                        "c0": 24,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -2.346
                        },
                        "cond_text": "x2 <= -2.346 (Dung)",
                        "text": "x2 <= -2.346 (Dung)  =>  LA: lop 0  [n=24, lop0=24, lop1=0]"
                       },
                       {
                        "leaf": false,
                        "feature": "x2",
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -2.346
                        },
                        "cond_text": "x2 > -2.346 (Sai)",
                        "gain": 0.113,
                        "n": 14,
                        "c0": 12,
                        "c1": 2,
                        "children": [
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 1,
                          "c0": 0,
                          "c1": 1,
                          "cond": {
                           "type": "le",
                           "feature": "x2",
                           "threshold": -2.329
                          },
                          "cond_text": "x2 <= -2.329 (Dung)",
                          "text": "x2 <= -2.329 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                         },
                         {
                          "leaf": false,
                          "feature": "x2",
                          "cond": {
                           "type": "gt",
                           "feature": "x2",
                           "threshold": -2.329
                          },
                          "cond_text": "x2 > -2.329 (Sai)",
                          "gain": 0.06509,
                          "n": 13,
                          "c0": 12,
                          "c1": 1,
                          "children": [
                           {
                            "leaf": false,
                            "feature": "x3",
                            "cond": {
                             "type": "le",
                             "feature": "x3",
                             "threshold": -2.57
                            },
                            "cond_text": "x3 <= -2.57 (Dung)",
                            "gain": 0.5,
                            "n": 2,
                            "c0": 1,
                            "c1": 1,
                            "children": [
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 1,
                              "c0": 0,
                              "c1": 1,
                              "cond": {
                               "type": "le",
                               "feature": "x1",
                               "threshold": -0.1163
                              },
                              "cond_text": "x1 <= -0.1163 (Dung)",
                              "text": "x1 <= -0.1163 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                             },
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 1,
                              "c0": 1,
                              "c1": 0,
                              "cond": {
                               "type": "gt",
                               "feature": "x1",
                               "threshold": -0.1163
                              },
                              "cond_text": "x1 > -0.1163 (Sai)",
                              "text": "x1 > -0.1163 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                             }
                            ],
                            "text": "x3 <= -2.57 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                           },
                           {
                            "leaf": true,
                            "label": 0,
                            "n": 11,
                            "c0": 11,
                            "c1": 0,
                            "cond": {
                             "type": "gt",
                             "feature": "x3",
                             "threshold": -2.57
                            },
                            "cond_text": "x3 > -2.57 (Sai)",
                            "text": "x3 > -2.57 (Sai)  =>  LA: lop 0  [n=11, lop0=11, lop1=0]"
                           }
                          ],
                          "text": "x2 > -2.329 (Sai)  [n=13, lop0=12, lop1=1, giam Gini 0.06509]"
                         }
                        ],
                        "text": "x2 > -2.346 (Sai)  [n=14, lop0=12, lop1=2, giam Gini 0.113]"
                       }
                      ],
                      "text": "x4 > -2.385 (Sai)  [n=38, lop0=36, lop1=2, giam Gini 0.009497]"
                     }
                    ],
                    "text": "x2 <= -2.07 (Dung)  [n=41, lop0=38, lop1=3, giam Gini 0.01069]"
                   },
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 2,
                    "c0": 0,
                    "c1": 2,
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": -2.07
                    },
                    "cond_text": "x2 > -2.07 (Sai)",
                    "text": "x2 > -2.07 (Sai)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                   }
                  ],
                  "text": "x2 <= -1.995 (Dung)  [n=43, lop0=38, lop1=5, giam Gini 0.07619]"
                 },
                 {
                  "leaf": false,
                  "feature": "x2",
                  "cond": {
                   "type": "gt",
                   "feature": "x2",
                   "threshold": -1.995
                  },
                  "cond_text": "x2 > -1.995 (Sai)",
                  "gain": 0.001691,
                  "n": 270,
                  "c0": 259,
                  "c1": 11,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x3",
                    "cond": {
                     "type": "le",
                     "feature": "x3",
                     "threshold": 0.9224
                    },
                    "cond_text": "x3 <= 0.9224 (Dung)",
                    "gain": 0.00119,
                    "n": 259,
                    "c0": 250,
                    "c1": 9,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "le",
                       "feature": "x4",
                       "threshold": -2.42
                      },
                      "cond_text": "x4 <= -2.42 (Dung)",
                      "gain": 0.05741,
                      "n": 29,
                      "c0": 26,
                      "c1": 3,
                      "children": [
                       {
                        "leaf": false,
                        "feature": "x1",
                        "cond": {
                         "type": "le",
                         "feature": "x1",
                         "threshold": 0.2687
                        },
                        "cond_text": "x1 <= 0.2687 (Dung)",
                        "gain": 0.02154,
                        "n": 28,
                        "c0": 26,
                        "c1": 2,
                        "children": [
                         {
                          "leaf": false,
                          "feature": "x3",
                          "cond": {
                           "type": "le",
                           "feature": "x3",
                           "threshold": -1.282
                          },
                          "cond_text": "x3 <= -1.282 (Dung)",
                          "gain": 0.1512,
                          "n": 9,
                          "c0": 7,
                          "c1": 2,
                          "children": [
                           {
                            "leaf": false,
                            "feature": "x2",
                            "cond": {
                             "type": "le",
                             "feature": "x2",
                             "threshold": 1.887
                            },
                            "cond_text": "x2 <= 1.887 (Dung)",
                            "gain": 0.2188,
                            "n": 8,
                            "c0": 7,
                            "c1": 1,
                            "children": [
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 7,
                              "c0": 7,
                              "c1": 0,
                              "cond": {
                               "type": "le",
                               "feature": "x3",
                               "threshold": -1.432
                              },
                              "cond_text": "x3 <= -1.432 (Dung)",
                              "text": "x3 <= -1.432 (Dung)  =>  LA: lop 0  [n=7, lop0=7, lop1=0]"
                             },
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 1,
                              "c0": 0,
                              "c1": 1,
                              "cond": {
                               "type": "gt",
                               "feature": "x3",
                               "threshold": -1.432
                              },
                              "cond_text": "x3 > -1.432 (Sai)",
                              "text": "x3 > -1.432 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                             }
                            ],
                            "text": "x2 <= 1.887 (Dung)  [n=8, lop0=7, lop1=1, giam Gini 0.2188]"
                           },
                           {
                            "leaf": true,
                            "label": 1,
                            "n": 1,
                            "c0": 0,
                            "c1": 1,
                            "cond": {
                             "type": "gt",
                             "feature": "x2",
                             "threshold": 1.887
                            },
                            "cond_text": "x2 > 1.887 (Sai)",
                            "text": "x2 > 1.887 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                           }
                          ],
                          "text": "x3 <= -1.282 (Dung)  [n=9, lop0=7, lop1=2, giam Gini 0.1512]"
                         },
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 19,
                          "c0": 19,
                          "c1": 0,
                          "cond": {
                           "type": "gt",
                           "feature": "x3",
                           "threshold": -1.282
                          },
                          "cond_text": "x3 > -1.282 (Sai)",
                          "text": "x3 > -1.282 (Sai)  =>  LA: lop 0  [n=19, lop0=19, lop1=0]"
                         }
                        ],
                        "text": "x1 <= 0.2687 (Dung)  [n=28, lop0=26, lop1=2, giam Gini 0.02154]"
                       },
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 1,
                        "c0": 0,
                        "c1": 1,
                        "cond": {
                         "type": "gt",
                         "feature": "x1",
                         "threshold": 0.2687
                        },
                        "cond_text": "x1 > 0.2687 (Sai)",
                        "text": "x1 > 0.2687 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                       }
                      ],
                      "text": "x4 <= -2.42 (Dung)  [n=29, lop0=26, lop1=3, giam Gini 0.05741]"
                     },
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "gt",
                       "feature": "x4",
                       "threshold": -2.42
                      },
                      "cond_text": "x4 > -2.42 (Sai)",
                      "gain": 0.0007121,
                      "n": 230,
                      "c0": 224,
                      "c1": 6,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 79,
                        "c0": 79,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -0.3982
                        },
                        "cond_text": "x2 <= -0.3982 (Dung)",
                        "text": "x2 <= -0.3982 (Dung)  =>  LA: lop 0  [n=79, lop0=79, lop1=0]"
                       },
                       {
                        "leaf": false,
                        "feature": "x2",
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -0.3982
                        },
                        "cond_text": "x2 > -0.3982 (Sai)",
                        "gain": 0.01649,
                        "n": 151,
                        "c0": 145,
                        "c1": 6,
                        "children": [
                         {
                          "leaf": false,
                          "feature": "x2",
                          "cond": {
                           "type": "le",
                           "feature": "x2",
                           "threshold": -0.2924
                          },
                          "cond_text": "x2 <= -0.2924 (Dung)",
                          "gain": 0.18,
                          "n": 11,
                          "c0": 7,
                          "c1": 4,
                          "children": [
                           {
                            "leaf": false,
                            "feature": "x4",
                            "cond": {
                             "type": "le",
                             "feature": "x4",
                             "threshold": -0.0469
                            },
                            "cond_text": "x4 <= -0.0469 (Dung)",
                            "gain": 0.1512,
                            "n": 9,
                            "c0": 7,
                            "c1": 2,
                            "children": [
                             {
                              "leaf": false,
                              "feature": "x2",
                              "cond": {
                               "type": "le",
                               "feature": "x2",
                               "threshold": -0.3056
                              },
                              "cond_text": "x2 <= -0.3056 (Dung)",
                              "gain": 0.09375,
                              "n": 8,
                              "c0": 7,
                              "c1": 1,
                              "children": [
                               {
                                "leaf": false,
                                "feature": "x4",
                                "cond": {
                                 "type": "le",
                                 "feature": "x4",
                                 "threshold": -1.765
                                },
                                "cond_text": "x4 <= -1.765 (Dung)",
                                "gain": 0.5,
                                "n": 2,
                                "c0": 1,
                                "c1": 1,
                                "children": [
                                 {
                                  "leaf": true,
                                  "label": 0,
                                  "n": 1,
                                  "c0": 1,
                                  "c1": 0,
                                  "cond": {
                                   "type": "le",
                                   "feature": "x1",
                                   "threshold": -0.7147
                                  },
                                  "cond_text": "x1 <= -0.7147 (Dung)",
                                  "text": "x1 <= -0.7147 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                                 },
                                 {
                                  "leaf": true,
                                  "label": 1,
                                  "n": 1,
                                  "c0": 0,
                                  "c1": 1,
                                  "cond": {
                                   "type": "gt",
                                   "feature": "x1",
                                   "threshold": -0.7147
                                  },
                                  "cond_text": "x1 > -0.7147 (Sai)",
                                  "text": "x1 > -0.7147 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                                 }
                                ],
                                "text": "x4 <= -1.765 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                               },
                               {
                                "leaf": true,
                                "label": 0,
                                "n": 6,
                                "c0": 6,
                                "c1": 0,
                                "cond": {
                                 "type": "gt",
                                 "feature": "x4",
                                 "threshold": -1.765
                                },
                                "cond_text": "x4 > -1.765 (Sai)",
                                "text": "x4 > -1.765 (Sai)  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
                               }
                              ],
                              "text": "x2 <= -0.3056 (Dung)  [n=8, lop0=7, lop1=1, giam Gini 0.09375]"
                             },
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 1,
                              "c0": 0,
                              "c1": 1,
                              "cond": {
                               "type": "gt",
                               "feature": "x2",
                               "threshold": -0.3056
                              },
                              "cond_text": "x2 > -0.3056 (Sai)",
                              "text": "x2 > -0.3056 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                             }
                            ],
                            "text": "x4 <= -0.0469 (Dung)  [n=9, lop0=7, lop1=2, giam Gini 0.1512]"
                           },
                           {
                            "leaf": true,
                            "label": 1,
                            "n": 2,
                            "c0": 0,
                            "c1": 2,
                            "cond": {
                             "type": "gt",
                             "feature": "x4",
                             "threshold": -0.0469
                            },
                            "cond_text": "x4 > -0.0469 (Sai)",
                            "text": "x4 > -0.0469 (Sai)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                           }
                          ],
                          "text": "x2 <= -0.2924 (Dung)  [n=11, lop0=7, lop1=4, giam Gini 0.18]"
                         },
                         {
                          "leaf": false,
                          "feature": "x2",
                          "cond": {
                           "type": "gt",
                           "feature": "x2",
                           "threshold": -0.2924
                          },
                          "cond_text": "x2 > -0.2924 (Sai)",
                          "gain": 0.0008939,
                          "n": 140,
                          "c0": 138,
                          "c1": 2,
                          "children": [
                           {
                            "leaf": false,
                            "feature": "x1",
                            "cond": {
                             "type": "le",
                             "feature": "x1",
                             "threshold": -2.279
                            },
                            "cond_text": "x1 <= -2.279 (Dung)",
                            "gain": 0.1528,
                            "n": 12,
                            "c0": 11,
                            "c1": 1,
                            "children": [
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 11,
                              "c0": 11,
                              "c1": 0,
                              "cond": {
                               "type": "le",
                               "feature": "x1",
                               "threshold": -2.288
                              },
                              "cond_text": "x1 <= -2.288 (Dung)",
                              "text": "x1 <= -2.288 (Dung)  =>  LA: lop 0  [n=11, lop0=11, lop1=0]"
                             },
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 1,
                              "c0": 0,
                              "c1": 1,
                              "cond": {
                               "type": "gt",
                               "feature": "x1",
                               "threshold": -2.288
                              },
                              "cond_text": "x1 > -2.288 (Sai)",
                              "text": "x1 > -2.288 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                             }
                            ],
                            "text": "x1 <= -2.279 (Dung)  [n=12, lop0=11, lop1=1, giam Gini 0.1528]"
                           },
                           {
                            "leaf": false,
                            "feature": "x1",
                            "cond": {
                             "type": "gt",
                             "feature": "x1",
                             "threshold": -2.279
                            },
                            "cond_text": "x1 > -2.279 (Sai)",
                            "gain": 0.0005882,
                            "n": 128,
                            "c0": 127,
                            "c1": 1,
                            "children": [
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 106,
                              "c0": 106,
                              "c1": 0,
                              "cond": {
                               "type": "le",
                               "feature": "x2",
                               "threshold": 2.338
                              },
                              "cond_text": "x2 <= 2.338 (Dung)",
                              "text": "x2 <= 2.338 (Dung)  =>  LA: lop 0  [n=106, lop0=106, lop1=0]"
                             },
                             {
                              "leaf": false,
                              "feature": "x2",
                              "cond": {
                               "type": "gt",
                               "feature": "x2",
                               "threshold": 2.338
                              },
                              "cond_text": "x2 > 2.338 (Sai)",
                              "gain": 0.08678,
                              "n": 22,
                              "c0": 21,
                              "c1": 1,
                              "children": [
                               {
                                "leaf": true,
                                "label": 1,
                                "n": 1,
                                "c0": 0,
                                "c1": 1,
                                "cond": {
                                 "type": "le",
                                 "feature": "x2",
                                 "threshold": 2.367
                                },
                                "cond_text": "x2 <= 2.367 (Dung)",
                                "text": "x2 <= 2.367 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                               },
                               {
                                "leaf": true,
                                "label": 0,
                                "n": 21,
                                "c0": 21,
                                "c1": 0,
                                "cond": {
                                 "type": "gt",
                                 "feature": "x2",
                                 "threshold": 2.367
                                },
                                "cond_text": "x2 > 2.367 (Sai)",
                                "text": "x2 > 2.367 (Sai)  =>  LA: lop 0  [n=21, lop0=21, lop1=0]"
                               }
                              ],
                              "text": "x2 > 2.338 (Sai)  [n=22, lop0=21, lop1=1, giam Gini 0.08678]"
                             }
                            ],
                            "text": "x1 > -2.279 (Sai)  [n=128, lop0=127, lop1=1, giam Gini 0.0005882]"
                           }
                          ],
                          "text": "x2 > -0.2924 (Sai)  [n=140, lop0=138, lop1=2, giam Gini 0.0008939]"
                         }
                        ],
                        "text": "x2 > -0.3982 (Sai)  [n=151, lop0=145, lop1=6, giam Gini 0.01649]"
                       }
                      ],
                      "text": "x4 > -2.42 (Sai)  [n=230, lop0=224, lop1=6, giam Gini 0.0007121]"
                     }
                    ],
                    "text": "x3 <= 0.9224 (Dung)  [n=259, lop0=250, lop1=9, giam Gini 0.00119]"
                   },
                   {
                    "leaf": false,
                    "feature": "x3",
                    "cond": {
                     "type": "gt",
                     "feature": "x3",
                     "threshold": 0.9224
                    },
                    "cond_text": "x3 > 0.9224 (Sai)",
                    "gain": 0.1763,
                    "n": 11,
                    "c0": 9,
                    "c1": 2,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x3",
                      "cond": {
                       "type": "le",
                       "feature": "x3",
                       "threshold": 0.9445
                      },
                      "cond_text": "x3 <= 0.9445 (Dung)",
                      "gain": 0.4444,
                      "n": 3,
                      "c0": 1,
                      "c1": 2,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 1,
                        "c0": 1,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "x1",
                         "threshold": -1.394
                        },
                        "cond_text": "x1 <= -1.394 (Dung)",
                        "text": "x1 <= -1.394 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                       },
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 2,
                        "c0": 0,
                        "c1": 2,
                        "cond": {
                         "type": "gt",
                         "feature": "x1",
                         "threshold": -1.394
                        },
                        "cond_text": "x1 > -1.394 (Sai)",
                        "text": "x1 > -1.394 (Sai)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                       }
                      ],
                      "text": "x3 <= 0.9445 (Dung)  [n=3, lop0=1, lop1=2, giam Gini 0.4444]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 8,
                      "c0": 8,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "x3",
                       "threshold": 0.9445
                      },
                      "cond_text": "x3 > 0.9445 (Sai)",
                      "text": "x3 > 0.9445 (Sai)  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
                     }
                    ],
                    "text": "x3 > 0.9224 (Sai)  [n=11, lop0=9, lop1=2, giam Gini 0.1763]"
                   }
                  ],
                  "text": "x2 > -1.995 (Sai)  [n=270, lop0=259, lop1=11, giam Gini 0.001691]"
                 }
                ],
                "text": "x1 > -2.488 (Sai)  [n=313, lop0=297, lop1=16, giam Gini 0.001352]"
               }
              ],
              "text": "x4 <= 1.619 (Dung)  [n=364, lop0=341, lop1=23, giam Gini 0.001788]"
             },
             {
              "leaf": false,
              "feature": "x4",
              "cond": {
               "type": "gt",
               "feature": "x4",
               "threshold": 1.619
              },
              "cond_text": "x4 > 1.619 (Sai)",
              "gain": 0.0136,
              "n": 111,
              "c0": 96,
              "c1": 15,
              "children": [
               {
                "leaf": true,
                "label": 1,
                "n": 1,
                "c0": 0,
                "c1": 1,
                "cond": {
                 "type": "le",
                 "feature": "x4",
                 "threshold": 1.622
                },
                "cond_text": "x4 <= 1.622 (Dung)",
                "text": "x4 <= 1.622 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
               },
               {
                "leaf": false,
                "feature": "x4",
                "cond": {
                 "type": "gt",
                 "feature": "x4",
                 "threshold": 1.622
                },
                "cond_text": "x4 > 1.622 (Sai)",
                "gain": 0.009499,
                "n": 110,
                "c0": 96,
                "c1": 14,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x1",
                  "cond": {
                   "type": "le",
                   "feature": "x1",
                   "threshold": -1.635
                  },
                  "cond_text": "x1 <= -1.635 (Dung)",
                  "gain": 0.006507,
                  "n": 45,
                  "c0": 43,
                  "c1": 2,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": -0.6943
                    },
                    "cond_text": "x2 <= -0.6943 (Dung)",
                    "gain": 0.09732,
                    "n": 17,
                    "c0": 15,
                    "c1": 2,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x2",
                      "cond": {
                       "type": "le",
                       "feature": "x2",
                       "threshold": -0.7736
                      },
                      "cond_text": "x2 <= -0.7736 (Dung)",
                      "gain": 0.02344,
                      "n": 16,
                      "c0": 15,
                      "c1": 1,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 12,
                        "c0": 12,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -1.212
                        },
                        "cond_text": "x2 <= -1.212 (Dung)",
                        "text": "x2 <= -1.212 (Dung)  =>  LA: lop 0  [n=12, lop0=12, lop1=0]"
                       },
                       {
                        "leaf": false,
                        "feature": "x2",
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -1.212
                        },
                        "cond_text": "x2 > -1.212 (Sai)",
                        "gain": 0.375,
                        "n": 4,
                        "c0": 3,
                        "c1": 1,
                        "children": [
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 1,
                          "c0": 0,
                          "c1": 1,
                          "cond": {
                           "type": "le",
                           "feature": "x2",
                           "threshold": -0.9795
                          },
                          "cond_text": "x2 <= -0.9795 (Dung)",
                          "text": "x2 <= -0.9795 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                         },
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 3,
                          "c0": 3,
                          "c1": 0,
                          "cond": {
                           "type": "gt",
                           "feature": "x2",
                           "threshold": -0.9795
                          },
                          "cond_text": "x2 > -0.9795 (Sai)",
                          "text": "x2 > -0.9795 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                         }
                        ],
                        "text": "x2 > -1.212 (Sai)  [n=4, lop0=3, lop1=1, giam Gini 0.375]"
                       }
                      ],
                      "text": "x2 <= -0.7736 (Dung)  [n=16, lop0=15, lop1=1, giam Gini 0.02344]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "gt",
                       "feature": "x2",
                       "threshold": -0.7736
                      },
                      "cond_text": "x2 > -0.7736 (Sai)",
                      "text": "x2 > -0.7736 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     }
                    ],
                    "text": "x2 <= -0.6943 (Dung)  [n=17, lop0=15, lop1=2, giam Gini 0.09732]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 28,
                    "c0": 28,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": -0.6943
                    },
                    "cond_text": "x2 > -0.6943 (Sai)",
                    "text": "x2 > -0.6943 (Sai)  =>  LA: lop 0  [n=28, lop0=28, lop1=0]"
                   }
                  ],
                  "text": "x1 <= -1.635 (Dung)  [n=45, lop0=43, lop1=2, giam Gini 0.006507]"
                 },
                 {
                  "leaf": false,
                  "feature": "x1",
                  "cond": {
                   "type": "gt",
                   "feature": "x1",
                   "threshold": -1.635
                  },
                  "cond_text": "x1 > -1.635 (Sai)",
                  "gain": 0.04192,
                  "n": 65,
                  "c0": 53,
                  "c1": 12,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x1",
                    "cond": {
                     "type": "le",
                     "feature": "x1",
                     "threshold": -1.51
                    },
                    "cond_text": "x1 <= -1.51 (Dung)",
                    "gain": 0.375,
                    "n": 4,
                    "c0": 1,
                    "c1": 3,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 1,
                      "c0": 1,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "x2",
                       "threshold": -2.335
                      },
                      "cond_text": "x2 <= -2.335 (Dung)",
                      "text": "x2 <= -2.335 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 3,
                      "c0": 0,
                      "c1": 3,
                      "cond": {
                       "type": "gt",
                       "feature": "x2",
                       "threshold": -2.335
                      },
                      "cond_text": "x2 > -2.335 (Sai)",
                      "text": "x2 > -2.335 (Sai)  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
                     }
                    ],
                    "text": "x1 <= -1.51 (Dung)  [n=4, lop0=1, lop1=3, giam Gini 0.375]"
                   },
                   {
                    "leaf": false,
                    "feature": "x1",
                    "cond": {
                     "type": "gt",
                     "feature": "x1",
                     "threshold": -1.51
                    },
                    "cond_text": "x1 > -1.51 (Sai)",
                    "gain": 0.02422,
                    "n": 61,
                    "c0": 52,
                    "c1": 9,
                    "children": [
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "le",
                       "feature": "x2",
                       "threshold": -2.694
                      },
                      "cond_text": "x2 <= -2.694 (Dung)",
                      "text": "x2 <= -2.694 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     },
                     {
                      "leaf": false,
                      "feature": "x2",
                      "cond": {
                       "type": "gt",
                       "feature": "x2",
                       "threshold": -2.694
                      },
                      "cond_text": "x2 > -2.694 (Sai)",
                      "gain": 0.01915,
                      "n": 60,
                      "c0": 52,
                      "c1": 8,
                      "children": [
                       {
                        "leaf": false,
                        "feature": "x4",
                        "cond": {
                         "type": "le",
                         "feature": "x4",
                         "threshold": 2.523
                        },
                        "cond_text": "x4 <= 2.523 (Dung)",
                        "gain": 0.0526,
                        "n": 39,
                        "c0": 31,
                        "c1": 8,
                        "children": [
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 15,
                          "c0": 15,
                          "c1": 0,
                          "cond": {
                           "type": "le",
                           "feature": "x4",
                           "threshold": 1.935
                          },
                          "cond_text": "x4 <= 1.935 (Dung)",
                          "text": "x4 <= 1.935 (Dung)  =>  LA: lop 0  [n=15, lop0=15, lop1=0]"
                         },
                         {
                          "leaf": false,
                          "feature": "x4",
                          "cond": {
                           "type": "gt",
                           "feature": "x4",
                           "threshold": 1.935
                          },
                          "cond_text": "x4 > 1.935 (Sai)",
                          "gain": 0.04444,
                          "n": 24,
                          "c0": 16,
                          "c1": 8,
                          "children": [
                           {
                            "leaf": true,
                            "label": 0,
                            "n": 4,
                            "c0": 4,
                            "c1": 0,
                            "cond": {
                             "type": "le",
                             "feature": "x3",
                             "threshold": -2.721
                            },
                            "cond_text": "x3 <= -2.721 (Dung)",
                            "text": "x3 <= -2.721 (Dung)  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
                           },
                           {
                            "leaf": false,
                            "feature": "x3",
                            "cond": {
                             "type": "gt",
                             "feature": "x3",
                             "threshold": -2.721
                            },
                            "cond_text": "x3 > -2.721 (Sai)",
                            "gain": 0.07121,
                            "n": 20,
                            "c0": 12,
                            "c1": 8,
                            "children": [
                             {
                              "leaf": false,
                              "feature": "x1",
                              "cond": {
                               "type": "le",
                               "feature": "x1",
                               "threshold": -0.1636
                              },
                              "cond_text": "x1 <= -0.1636 (Dung)",
                              "gain": 0.07746,
                              "n": 13,
                              "c0": 6,
                              "c1": 7,
                              "children": [
                               {
                                "leaf": false,
                                "feature": "x1",
                                "cond": {
                                 "type": "le",
                                 "feature": "x1",
                                 "threshold": -0.3199
                                },
                                "cond_text": "x1 <= -0.3199 (Dung)",
                                "gain": 0.155,
                                "n": 11,
                                "c0": 6,
                                "c1": 5,
                                "children": [
                                 {
                                  "leaf": false,
                                  "feature": "x1",
                                  "cond": {
                                   "type": "le",
                                   "feature": "x1",
                                   "threshold": -0.5849
                                  },
                                  "cond_text": "x1 <= -0.5849 (Dung)",
                                  "gain": 0.2604,
                                  "n": 8,
                                  "c0": 3,
                                  "c1": 5,
                                  "children": [
                                   {
                                    "leaf": true,
                                    "label": 0,
                                    "n": 2,
                                    "c0": 2,
                                    "c1": 0,
                                    "cond": {
                                     "type": "le",
                                     "feature": "x3",
                                     "threshold": -1.963
                                    },
                                    "cond_text": "x3 <= -1.963 (Dung)",
                                    "text": "x3 <= -1.963 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                                   },
                                   {
                                    "leaf": false,
                                    "feature": "x3",
                                    "cond": {
                                     "type": "gt",
                                     "feature": "x3",
                                     "threshold": -1.963
                                    },
                                    "cond_text": "x3 > -1.963 (Sai)",
                                    "gain": 0.2778,
                                    "n": 6,
                                    "c0": 1,
                                    "c1": 5,
                                    "children": [
                                     {
                                      "leaf": true,
                                      "label": 0,
                                      "n": 1,
                                      "c0": 1,
                                      "c1": 0,
                                      "cond": {
                                       "type": "le",
                                       "feature": "x1",
                                       "threshold": -1.461
                                      },
                                      "cond_text": "x1 <= -1.461 (Dung)",
                                      "text": "x1 <= -1.461 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                                     },
                                     {
                                      "leaf": true,
                                      "label": 1,
                                      "n": 5,
                                      "c0": 0,
                                      "c1": 5,
                                      "cond": {
                                       "type": "gt",
                                       "feature": "x1",
                                       "threshold": -1.461
                                      },
                                      "cond_text": "x1 > -1.461 (Sai)",
                                      "text": "x1 > -1.461 (Sai)  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
                                     }
                                    ],
                                    "text": "x3 > -1.963 (Sai)  [n=6, lop0=1, lop1=5, giam Gini 0.2778]"
                                   }
                                  ],
                                  "text": "x1 <= -0.5849 (Dung)  [n=8, lop0=3, lop1=5, giam Gini 0.2604]"
                                 },
                                 {
                                  "leaf": true,
                                  "label": 0,
                                  "n": 3,
                                  "c0": 3,
                                  "c1": 0,
                                  "cond": {
                                   "type": "gt",
                                   "feature": "x1",
                                   "threshold": -0.5849
                                  },
                                  "cond_text": "x1 > -0.5849 (Sai)",
                                  "text": "x1 > -0.5849 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                                 }
                                ],
                                "text": "x1 <= -0.3199 (Dung)  [n=11, lop0=6, lop1=5, giam Gini 0.155]"
                               },
                               {
                                "leaf": true,
                                "label": 1,
                                "n": 2,
                                "c0": 0,
                                "c1": 2,
                                "cond": {
                                 "type": "gt",
                                 "feature": "x1",
                                 "threshold": -0.3199
                                },
                                "cond_text": "x1 > -0.3199 (Sai)",
                                "text": "x1 > -0.3199 (Sai)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                               }
                              ],
                              "text": "x1 <= -0.1636 (Dung)  [n=13, lop0=6, lop1=7, giam Gini 0.07746]"
                             },
                             {
                              "leaf": false,
                              "feature": "x1",
                              "cond": {
                               "type": "gt",
                               "feature": "x1",
                               "threshold": -0.1636
                              },
                              "cond_text": "x1 > -0.1636 (Sai)",
                              "gain": 0.102,
                              "n": 7,
                              "c0": 6,
                              "c1": 1,
                              "children": [
                               {
                                "leaf": true,
                                "label": 0,
                                "n": 5,
                                "c0": 5,
                                "c1": 0,
                                "cond": {
                                 "type": "le",
                                 "feature": "x4",
                                 "threshold": 2.318
                                },
                                "cond_text": "x4 <= 2.318 (Dung)",
                                "text": "x4 <= 2.318 (Dung)  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
                               },
                               {
                                "leaf": false,
                                "feature": "x4",
                                "cond": {
                                 "type": "gt",
                                 "feature": "x4",
                                 "threshold": 2.318
                                },
                                "cond_text": "x4 > 2.318 (Sai)",
                                "gain": 0.5,
                                "n": 2,
                                "c0": 1,
                                "c1": 1,
                                "children": [
                                 {
                                  "leaf": true,
                                  "label": 1,
                                  "n": 1,
                                  "c0": 0,
                                  "c1": 1,
                                  "cond": {
                                   "type": "le",
                                   "feature": "x1",
                                   "threshold": 0.1171
                                  },
                                  "cond_text": "x1 <= 0.1171 (Dung)",
                                  "text": "x1 <= 0.1171 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                                 },
                                 {
                                  "leaf": true,
                                  "label": 0,
                                  "n": 1,
                                  "c0": 1,
                                  "c1": 0,
                                  "cond": {
                                   "type": "gt",
                                   "feature": "x1",
                                   "threshold": 0.1171
                                  },
                                  "cond_text": "x1 > 0.1171 (Sai)",
                                  "text": "x1 > 0.1171 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                                 }
                                ],
                                "text": "x4 > 2.318 (Sai)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                               }
                              ],
                              "text": "x1 > -0.1636 (Sai)  [n=7, lop0=6, lop1=1, giam Gini 0.102]"
                             }
                            ],
                            "text": "x3 > -2.721 (Sai)  [n=20, lop0=12, lop1=8, giam Gini 0.07121]"
                           }
                          ],
                          "text": "x4 > 1.935 (Sai)  [n=24, lop0=16, lop1=8, giam Gini 0.04444]"
                         }
                        ],
                        "text": "x4 <= 2.523 (Dung)  [n=39, lop0=31, lop1=8, giam Gini 0.0526]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 21,
                        "c0": 21,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x4",
                         "threshold": 2.523
                        },
                        "cond_text": "x4 > 2.523 (Sai)",
                        "text": "x4 > 2.523 (Sai)  =>  LA: lop 0  [n=21, lop0=21, lop1=0]"
                       }
                      ],
                      "text": "x2 > -2.694 (Sai)  [n=60, lop0=52, lop1=8, giam Gini 0.01915]"
                     }
                    ],
                    "text": "x1 > -1.51 (Sai)  [n=61, lop0=52, lop1=9, giam Gini 0.02422]"
                   }
                  ],
                  "text": "x1 > -1.635 (Sai)  [n=65, lop0=53, lop1=12, giam Gini 0.04192]"
                 }
                ],
                "text": "x4 > 1.622 (Sai)  [n=110, lop0=96, lop1=14, giam Gini 0.009499]"
               }
              ],
              "text": "x4 > 1.619 (Sai)  [n=111, lop0=96, lop1=15, giam Gini 0.0136]"
             }
            ],
            "text": "x2 > -2.965 (Sai)  [n=475, lop0=437, lop1=38, giam Gini 0.001854]"
           }
          ],
          "text": "x3 <= 0.998 (Dung)  [n=476, lop0=437, lop1=39, giam Gini 0.003549]"
         },
         {
          "leaf": false,
          "feature": "x3",
          "cond": {
           "type": "gt",
           "feature": "x3",
           "threshold": 0.998
          },
          "cond_text": "x3 > 0.998 (Sai)",
          "gain": 0.3037,
          "n": 11,
          "c0": 4,
          "c1": 7,
          "children": [
           {
            "leaf": false,
            "feature": "x3",
            "cond": {
             "type": "le",
             "feature": "x3",
             "threshold": 1.116
            },
            "cond_text": "x3 <= 1.116 (Dung)",
            "gain": 0.2188,
            "n": 8,
            "c0": 1,
            "c1": 7,
            "children": [
             {
              "leaf": true,
              "label": 0,
              "n": 1,
              "c0": 1,
              "c1": 0,
              "cond": {
               "type": "le",
               "feature": "x1",
               "threshold": -2.137
              },
              "cond_text": "x1 <= -2.137 (Dung)",
              "text": "x1 <= -2.137 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
             },
             {
              "leaf": true,
              "label": 1,
              "n": 7,
              "c0": 0,
              "c1": 7,
              "cond": {
               "type": "gt",
               "feature": "x1",
               "threshold": -2.137
              },
              "cond_text": "x1 > -2.137 (Sai)",
              "text": "x1 > -2.137 (Sai)  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
             }
            ],
            "text": "x3 <= 1.116 (Dung)  [n=8, lop0=1, lop1=7, giam Gini 0.2188]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x3",
             "threshold": 1.116
            },
            "cond_text": "x3 > 1.116 (Sai)",
            "text": "x3 > 1.116 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           }
          ],
          "text": "x3 > 0.998 (Sai)  [n=11, lop0=4, lop1=7, giam Gini 0.3037]"
         }
        ],
        "text": "x1 <= 0.4039 (Dung)  [n=487, lop0=441, lop1=46, giam Gini 0.01357]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "gt",
         "feature": "x1",
         "threshold": 0.4039
        },
        "cond_text": "x1 > 0.4039 (Sai)",
        "gain": 0.3196,
        "n": 357,
        "c0": 139,
        "c1": 218,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": 1.05
          },
          "cond_text": "x2 <= 1.05 (Dung)",
          "gain": 0.0132,
          "n": 241,
          "c0": 27,
          "c1": 214,
          "children": [
           {
            "leaf": false,
            "feature": "x3",
            "cond": {
             "type": "le",
             "feature": "x3",
             "threshold": 1.076
            },
            "cond_text": "x3 <= 1.076 (Dung)",
            "gain": 0.006791,
            "n": 239,
            "c0": 25,
            "c1": 214,
            "children": [
             {
              "leaf": false,
              "feature": "x1",
              "cond": {
               "type": "le",
               "feature": "x1",
               "threshold": 2.603
              },
              "cond_text": "x1 <= 2.603 (Dung)",
              "gain": 0.01087,
              "n": 195,
              "c0": 15,
              "c1": 180,
              "children": [
               {
                "leaf": false,
                "feature": "x2",
                "cond": {
                 "type": "le",
                 "feature": "x2",
                 "threshold": 1.002
                },
                "cond_text": "x2 <= 1.002 (Dung)",
                "gain": 0.003564,
                "n": 192,
                "c0": 13,
                "c1": 179,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x4",
                  "cond": {
                   "type": "le",
                   "feature": "x4",
                   "threshold": 1.673
                  },
                  "cond_text": "x4 <= 1.673 (Dung)",
                  "gain": 0.004354,
                  "n": 152,
                  "c0": 7,
                  "c1": 145,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x4",
                    "cond": {
                     "type": "le",
                     "feature": "x4",
                     "threshold": -1.079
                    },
                    "cond_text": "x4 <= -1.079 (Dung)",
                    "gain": 0.02899,
                    "n": 56,
                    "c0": 6,
                    "c1": 50,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "le",
                       "feature": "x4",
                       "threshold": -1.087
                      },
                      "cond_text": "x4 <= -1.087 (Dung)",
                      "gain": 0.0128,
                      "n": 55,
                      "c0": 5,
                      "c1": 50,
                      "children": [
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 24,
                        "c0": 0,
                        "c1": 24,
                        "cond": {
                         "type": "le",
                         "feature": "x3",
                         "threshold": -1.166
                        },
                        "cond_text": "x3 <= -1.166 (Dung)",
                        "text": "x3 <= -1.166 (Dung)  =>  LA: lop 1  [n=24, lop0=0, lop1=24]"
                       },
                       {
                        "leaf": false,
                        "feature": "x3",
                        "cond": {
                         "type": "gt",
                         "feature": "x3",
                         "threshold": -1.166
                        },
                        "cond_text": "x3 > -1.166 (Sai)",
                        "gain": 0.05507,
                        "n": 31,
                        "c0": 5,
                        "c1": 26,
                        "children": [
                         {
                          "leaf": false,
                          "feature": "x3",
                          "cond": {
                           "type": "le",
                           "feature": "x3",
                           "threshold": -0.6885
                          },
                          "cond_text": "x3 <= -0.6885 (Dung)",
                          "gain": 0.25,
                          "n": 6,
                          "c0": 3,
                          "c1": 3,
                          "children": [
                           {
                            "leaf": false,
                            "feature": "x1",
                            "cond": {
                             "type": "le",
                             "feature": "x1",
                             "threshold": 2.077
                            },
                            "cond_text": "x1 <= 2.077 (Dung)",
                            "gain": 0.375,
                            "n": 4,
                            "c0": 3,
                            "c1": 1,
                            "children": [
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 1,
                              "c0": 0,
                              "c1": 1,
                              "cond": {
                               "type": "le",
                               "feature": "x1",
                               "threshold": 0.6305
                              },
                              "cond_text": "x1 <= 0.6305 (Dung)",
                              "text": "x1 <= 0.6305 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                             },
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 3,
                              "c0": 3,
                              "c1": 0,
                              "cond": {
                               "type": "gt",
                               "feature": "x1",
                               "threshold": 0.6305
                              },
                              "cond_text": "x1 > 0.6305 (Sai)",
                              "text": "x1 > 0.6305 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                             }
                            ],
                            "text": "x1 <= 2.077 (Dung)  [n=4, lop0=3, lop1=1, giam Gini 0.375]"
                           },
                           {
                            "leaf": true,
                            "label": 1,
                            "n": 2,
                            "c0": 0,
                            "c1": 2,
                            "cond": {
                             "type": "gt",
                             "feature": "x1",
                             "threshold": 2.077
                            },
                            "cond_text": "x1 > 2.077 (Sai)",
                            "text": "x1 > 2.077 (Sai)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                           }
                          ],
                          "text": "x3 <= -0.6885 (Dung)  [n=6, lop0=3, lop1=3, giam Gini 0.25]"
                         },
                         {
                          "leaf": false,
                          "feature": "x3",
                          "cond": {
                           "type": "gt",
                           "feature": "x3",
                           "threshold": -0.6885
                          },
                          "cond_text": "x3 > -0.6885 (Sai)",
                          "gain": 0.03291,
                          "n": 25,
                          "c0": 2,
                          "c1": 23,
                          "children": [
                           {
                            "leaf": true,
                            "label": 1,
                            "n": 18,
                            "c0": 0,
                            "c1": 18,
                            "cond": {
                             "type": "le",
                             "feature": "x4",
                             "threshold": -1.775
                            },
                            "cond_text": "x4 <= -1.775 (Dung)",
                            "text": "x4 <= -1.775 (Dung)  =>  LA: lop 1  [n=18, lop0=0, lop1=18]"
                           },
                           {
                            "leaf": false,
                            "feature": "x4",
                            "cond": {
                             "type": "gt",
                             "feature": "x4",
                             "threshold": -1.775
                            },
                            "cond_text": "x4 > -1.775 (Sai)",
                            "gain": 0.4082,
                            "n": 7,
                            "c0": 2,
                            "c1": 5,
                            "children": [
                             {
                              "leaf": true,
                              "label": 0,
                              "n": 2,
                              "c0": 2,
                              "c1": 0,
                              "cond": {
                               "type": "le",
                               "feature": "x4",
                               "threshold": -1.639
                              },
                              "cond_text": "x4 <= -1.639 (Dung)",
                              "text": "x4 <= -1.639 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                             },
                             {
                              "leaf": true,
                              "label": 1,
                              "n": 5,
                              "c0": 0,
                              "c1": 5,
                              "cond": {
                               "type": "gt",
                               "feature": "x4",
                               "threshold": -1.639
                              },
                              "cond_text": "x4 > -1.639 (Sai)",
                              "text": "x4 > -1.639 (Sai)  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
                             }
                            ],
                            "text": "x4 > -1.775 (Sai)  [n=7, lop0=2, lop1=5, giam Gini 0.4082]"
                           }
                          ],
                          "text": "x3 > -0.6885 (Sai)  [n=25, lop0=2, lop1=23, giam Gini 0.03291]"
                         }
                        ],
                        "text": "x3 > -1.166 (Sai)  [n=31, lop0=5, lop1=26, giam Gini 0.05507]"
                       }
                      ],
                      "text": "x4 <= -1.087 (Dung)  [n=55, lop0=5, lop1=50, giam Gini 0.0128]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 1,
                      "c0": 1,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "x4",
                       "threshold": -1.087
                      },
                      "cond_text": "x4 > -1.087 (Sai)",
                      "text": "x4 > -1.087 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                     }
                    ],
                    "text": "x4 <= -1.079 (Dung)  [n=56, lop0=6, lop1=50, giam Gini 0.02899]"
                   },
                   {
                    "leaf": false,
                    "feature": "x4",
                    "cond": {
                     "type": "gt",
                     "feature": "x4",
                     "threshold": -1.079
                    },
                    "cond_text": "x4 > -1.079 (Sai)",
                    "gain": 0.003255,
                    "n": 96,
                    "c0": 1,
                    "c1": 95,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x2",
                      "cond": {
                       "type": "le",
                       "feature": "x2",
                       "threshold": -2.816
                      },
                      "cond_text": "x2 <= -2.816 (Dung)",
                      "gain": 0.2778,
                      "n": 6,
                      "c0": 1,
                      "c1": 5,
                      "children": [
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 5,
                        "c0": 0,
                        "c1": 5,
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -2.832
                        },
                        "cond_text": "x2 <= -2.832 (Dung)",
                        "text": "x2 <= -2.832 (Dung)  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 1,
                        "c0": 1,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -2.832
                        },
                        "cond_text": "x2 > -2.832 (Sai)",
                        "text": "x2 > -2.832 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                       }
                      ],
                      "text": "x2 <= -2.816 (Dung)  [n=6, lop0=1, lop1=5, giam Gini 0.2778]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 90,
                      "c0": 0,
                      "c1": 90,
                      "cond": {
                       "type": "gt",
                       "feature": "x2",
                       "threshold": -2.816
                      },
                      "cond_text": "x2 > -2.816 (Sai)",
                      "text": "x2 > -2.816 (Sai)  =>  LA: lop 1  [n=90, lop0=0, lop1=90]"
                     }
                    ],
                    "text": "x4 > -1.079 (Sai)  [n=96, lop0=1, lop1=95, giam Gini 0.003255]"
                   }
                  ],
                  "text": "x4 <= 1.673 (Dung)  [n=152, lop0=7, lop1=145, giam Gini 0.004354]"
                 },
                 {
                  "leaf": false,
                  "feature": "x4",
                  "cond": {
                   "type": "gt",
                   "feature": "x4",
                   "threshold": 1.673
                  },
                  "cond_text": "x4 > 1.673 (Sai)",
                  "gain": 0.05301,
                  "n": 40,
                  "c0": 6,
                  "c1": 34,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": 0.1738
                    },
                    "cond_text": "x2 <= 0.1738 (Dung)",
                    "gain": 0.07133,
                    "n": 27,
                    "c0": 1,
                    "c1": 26,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 1,
                      "c0": 1,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "x4",
                       "threshold": 1.778
                      },
                      "cond_text": "x4 <= 1.778 (Dung)",
                      "text": "x4 <= 1.778 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 26,
                      "c0": 0,
                      "c1": 26,
                      "cond": {
                       "type": "gt",
                       "feature": "x4",
                       "threshold": 1.778
                      },
                      "cond_text": "x4 > 1.778 (Sai)",
                      "text": "x4 > 1.778 (Sai)  =>  LA: lop 1  [n=26, lop0=0, lop1=26]"
                     }
                    ],
                    "text": "x2 <= 0.1738 (Dung)  [n=27, lop0=1, lop1=26, giam Gini 0.07133]"
                   },
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": 0.1738
                    },
                    "cond_text": "x2 > 0.1738 (Sai)",
                    "gain": 0.1187,
                    "n": 13,
                    "c0": 5,
                    "c1": 8,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x3",
                      "cond": {
                       "type": "le",
                       "feature": "x3",
                       "threshold": -1.944
                      },
                      "cond_text": "x3 <= -1.944 (Dung)",
                      "gain": 0.375,
                      "n": 4,
                      "c0": 3,
                      "c1": 1,
                      "children": [
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 3,
                        "c0": 3,
                        "c1": 0,
                        "cond": {
                         "type": "le",
                         "feature": "x1",
                         "threshold": 2.308
                        },
                        "cond_text": "x1 <= 2.308 (Dung)",
                        "text": "x1 <= 2.308 (Dung)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                       },
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 1,
                        "c0": 0,
                        "c1": 1,
                        "cond": {
                         "type": "gt",
                         "feature": "x1",
                         "threshold": 2.308
                        },
                        "cond_text": "x1 > 2.308 (Sai)",
                        "text": "x1 > 2.308 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                       }
                      ],
                      "text": "x3 <= -1.944 (Dung)  [n=4, lop0=3, lop1=1, giam Gini 0.375]"
                     },
                     {
                      "leaf": false,
                      "feature": "x3",
                      "cond": {
                       "type": "gt",
                       "feature": "x3",
                       "threshold": -1.944
                      },
                      "cond_text": "x3 > -1.944 (Sai)",
                      "gain": 0.1975,
                      "n": 9,
                      "c0": 2,
                      "c1": 7,
                      "children": [
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 6,
                        "c0": 0,
                        "c1": 6,
                        "cond": {
                         "type": "le",
                         "feature": "x3",
                         "threshold": -0.4859
                        },
                        "cond_text": "x3 <= -0.4859 (Dung)",
                        "text": "x3 <= -0.4859 (Dung)  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
                       },
                       {
                        "leaf": false,
                        "feature": "x3",
                        "cond": {
                         "type": "gt",
                         "feature": "x3",
                         "threshold": -0.4859
                        },
                        "cond_text": "x3 > -0.4859 (Sai)",
                        "gain": 0.4444,
                        "n": 3,
                        "c0": 2,
                        "c1": 1,
                        "children": [
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 2,
                          "c0": 2,
                          "c1": 0,
                          "cond": {
                           "type": "le",
                           "feature": "x2",
                           "threshold": 0.9616
                          },
                          "cond_text": "x2 <= 0.9616 (Dung)",
                          "text": "x2 <= 0.9616 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                         },
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 1,
                          "c0": 0,
                          "c1": 1,
                          "cond": {
                           "type": "gt",
                           "feature": "x2",
                           "threshold": 0.9616
                          },
                          "cond_text": "x2 > 0.9616 (Sai)",
                          "text": "x2 > 0.9616 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                         }
                        ],
                        "text": "x3 > -0.4859 (Sai)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                       }
                      ],
                      "text": "x3 > -1.944 (Sai)  [n=9, lop0=2, lop1=7, giam Gini 0.1975]"
                     }
                    ],
                    "text": "x2 > 0.1738 (Sai)  [n=13, lop0=5, lop1=8, giam Gini 0.1187]"
                   }
                  ],
                  "text": "x4 > 1.673 (Sai)  [n=40, lop0=6, lop1=34, giam Gini 0.05301]"
                 }
                ],
                "text": "x2 <= 1.002 (Dung)  [n=192, lop0=13, lop1=179, giam Gini 0.003564]"
               },
               {
                "leaf": false,
                "feature": "x2",
                "cond": {
                 "type": "gt",
                 "feature": "x2",
                 "threshold": 1.002
                },
                "cond_text": "x2 > 1.002 (Sai)",
                "gain": 0.4444,
                "n": 3,
                "c0": 2,
                "c1": 1,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 1,
                  "c0": 0,
                  "c1": 1,
                  "cond": {
                   "type": "le",
                   "feature": "x1",
                   "threshold": 1.14
                  },
                  "cond_text": "x1 <= 1.14 (Dung)",
                  "text": "x1 <= 1.14 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                 },
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 2,
                  "c0": 2,
                  "c1": 0,
                  "cond": {
                   "type": "gt",
                   "feature": "x1",
                   "threshold": 1.14
                  },
                  "cond_text": "x1 > 1.14 (Sai)",
                  "text": "x1 > 1.14 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                 }
                ],
                "text": "x2 > 1.002 (Sai)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
               }
              ],
              "text": "x1 <= 2.603 (Dung)  [n=195, lop0=15, lop1=180, giam Gini 0.01087]"
             },
             {
              "leaf": false,
              "feature": "x1",
              "cond": {
               "type": "gt",
               "feature": "x1",
               "threshold": 2.603
              },
              "cond_text": "x1 > 2.603 (Sai)",
              "gain": 0.03874,
              "n": 44,
              "c0": 10,
              "c1": 34,
              "children": [
               {
                "leaf": true,
                "label": 1,
                "n": 12,
                "c0": 0,
                "c1": 12,
                "cond": {
                 "type": "le",
                 "feature": "x2",
                 "threshold": -1.979
                },
                "cond_text": "x2 <= -1.979 (Dung)",
                "text": "x2 <= -1.979 (Dung)  =>  LA: lop 1  [n=12, lop0=0, lop1=12]"
               },
               {
                "leaf": false,
                "feature": "x2",
                "cond": {
                 "type": "gt",
                 "feature": "x2",
                 "threshold": -1.979
                },
                "cond_text": "x2 > -1.979 (Sai)",
                "gain": 0.0651,
                "n": 32,
                "c0": 10,
                "c1": 22,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x2",
                  "cond": {
                   "type": "le",
                   "feature": "x2",
                   "threshold": 0.5496
                  },
                  "cond_text": "x2 <= 0.5496 (Dung)",
                  "gain": 0.143,
                  "n": 24,
                  "c0": 10,
                  "c1": 14,
                  "children": [
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 7,
                    "c0": 0,
                    "c1": 7,
                    "cond": {
                     "type": "le",
                     "feature": "x4",
                     "threshold": -1.652
                    },
                    "cond_text": "x4 <= -1.652 (Dung)",
                    "text": "x4 <= -1.652 (Dung)  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
                   },
                   {
                    "leaf": false,
                    "feature": "x4",
                    "cond": {
                     "type": "gt",
                     "feature": "x4",
                     "threshold": -1.652
                    },
                    "cond_text": "x4 > -1.652 (Sai)",
                    "gain": 0.185,
                    "n": 17,
                    "c0": 10,
                    "c1": 7,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 6,
                      "c0": 6,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "x4",
                       "threshold": -0.7604
                      },
                      "cond_text": "x4 <= -0.7604 (Dung)",
                      "text": "x4 <= -0.7604 (Dung)  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
                     },
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "gt",
                       "feature": "x4",
                       "threshold": -0.7604
                      },
                      "cond_text": "x4 > -0.7604 (Sai)",
                      "gain": 0.3174,
                      "n": 11,
                      "c0": 4,
                      "c1": 7,
                      "children": [
                       {
                        "leaf": false,
                        "feature": "x2",
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -0.5781
                        },
                        "cond_text": "x2 <= -0.5781 (Dung)",
                        "gain": 0.32,
                        "n": 5,
                        "c0": 4,
                        "c1": 1,
                        "children": [
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 4,
                          "c0": 4,
                          "c1": 0,
                          "cond": {
                           "type": "le",
                           "feature": "x1",
                           "threshold": 2.877
                          },
                          "cond_text": "x1 <= 2.877 (Dung)",
                          "text": "x1 <= 2.877 (Dung)  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
                         },
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 1,
                          "c0": 0,
                          "c1": 1,
                          "cond": {
                           "type": "gt",
                           "feature": "x1",
                           "threshold": 2.877
                          },
                          "cond_text": "x1 > 2.877 (Sai)",
                          "text": "x1 > 2.877 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                         }
                        ],
                        "text": "x2 <= -0.5781 (Dung)  [n=5, lop0=4, lop1=1, giam Gini 0.32]"
                       },
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 6,
                        "c0": 0,
                        "c1": 6,
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -0.5781
                        },
                        "cond_text": "x2 > -0.5781 (Sai)",
                        "text": "x2 > -0.5781 (Sai)  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
                       }
                      ],
                      "text": "x4 > -0.7604 (Sai)  [n=11, lop0=4, lop1=7, giam Gini 0.3174]"
                     }
                    ],
                    "text": "x4 > -1.652 (Sai)  [n=17, lop0=10, lop1=7, giam Gini 0.185]"
                   }
                  ],
                  "text": "x2 <= 0.5496 (Dung)  [n=24, lop0=10, lop1=14, giam Gini 0.143]"
                 },
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 8,
                  "c0": 0,
                  "c1": 8,
                  "cond": {
                   "type": "gt",
                   "feature": "x2",
                   "threshold": 0.5496
                  },
                  "cond_text": "x2 > 0.5496 (Sai)",
                  "text": "x2 > 0.5496 (Sai)  =>  LA: lop 1  [n=8, lop0=0, lop1=8]"
                 }
                ],
                "text": "x2 > -1.979 (Sai)  [n=32, lop0=10, lop1=22, giam Gini 0.0651]"
               }
              ],
              "text": "x1 > 2.603 (Sai)  [n=44, lop0=10, lop1=34, giam Gini 0.03874]"
             }
            ],
            "text": "x3 <= 1.076 (Dung)  [n=239, lop0=25, lop1=214, giam Gini 0.006791]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x3",
             "threshold": 1.076
            },
            "cond_text": "x3 > 1.076 (Sai)",
            "text": "x3 > 1.076 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           }
          ],
          "text": "x2 <= 1.05 (Dung)  [n=241, lop0=27, lop1=214, giam Gini 0.0132]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.05
          },
          "cond_text": "x2 > 1.05 (Sai)",
          "gain": 0.004742,
          "n": 116,
          "c0": 112,
          "c1": 4,
          "children": [
           {
            "leaf": false,
            "feature": "x4",
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -2.85
            },
            "cond_text": "x4 <= -2.85 (Dung)",
            "gain": 0.4444,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "children": [
             {
              "leaf": true,
              "label": 0,
              "n": 2,
              "c0": 2,
              "c1": 0,
              "cond": {
               "type": "le",
               "feature": "x2",
               "threshold": 1.893
              },
              "cond_text": "x2 <= 1.893 (Dung)",
              "text": "x2 <= 1.893 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
             },
             {
              "leaf": true,
              "label": 1,
              "n": 1,
              "c0": 0,
              "c1": 1,
              "cond": {
               "type": "gt",
               "feature": "x2",
               "threshold": 1.893
              },
              "cond_text": "x2 > 1.893 (Sai)",
              "text": "x2 > 1.893 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
             }
            ],
            "text": "x4 <= -2.85 (Dung)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
           },
           {
            "leaf": false,
            "feature": "x4",
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": -2.85
            },
            "cond_text": "x4 > -2.85 (Sai)",
            "gain": 0.001048,
            "n": 113,
            "c0": 110,
            "c1": 3,
            "children": [
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "le",
               "feature": "x3",
               "threshold": -2.694
              },
              "cond_text": "x3 <= -2.694 (Dung)",
              "gain": 0.18,
              "n": 10,
              "c0": 9,
              "c1": 1,
              "children": [
               {
                "leaf": true,
                "label": 0,
                "n": 9,
                "c0": 9,
                "c1": 0,
                "cond": {
                 "type": "le",
                 "feature": "x3",
                 "threshold": -2.7
                },
                "cond_text": "x3 <= -2.7 (Dung)",
                "text": "x3 <= -2.7 (Dung)  =>  LA: lop 0  [n=9, lop0=9, lop1=0]"
               },
               {
                "leaf": true,
                "label": 1,
                "n": 1,
                "c0": 0,
                "c1": 1,
                "cond": {
                 "type": "gt",
                 "feature": "x3",
                 "threshold": -2.7
                },
                "cond_text": "x3 > -2.7 (Sai)",
                "text": "x3 > -2.7 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
               }
              ],
              "text": "x3 <= -2.694 (Dung)  [n=10, lop0=9, lop1=1, giam Gini 0.18]"
             },
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "gt",
               "feature": "x3",
               "threshold": -2.694
              },
              "cond_text": "x3 > -2.694 (Sai)",
              "gain": 0.001052,
              "n": 103,
              "c0": 101,
              "c1": 2,
              "children": [
               {
                "leaf": true,
                "label": 0,
                "n": 60,
                "c0": 60,
                "c1": 0,
                "cond": {
                 "type": "le",
                 "feature": "x3",
                 "threshold": -0.3869
                },
                "cond_text": "x3 <= -0.3869 (Dung)",
                "text": "x3 <= -0.3869 (Dung)  =>  LA: lop 0  [n=60, lop0=60, lop1=0]"
               },
               {
                "leaf": false,
                "feature": "x3",
                "cond": {
                 "type": "gt",
                 "feature": "x3",
                 "threshold": -0.3869
                },
                "cond_text": "x3 > -0.3869 (Sai)",
                "gain": 0.04329,
                "n": 43,
                "c0": 41,
                "c1": 2,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 1,
                  "c0": 0,
                  "c1": 1,
                  "cond": {
                   "type": "le",
                   "feature": "x3",
                   "threshold": -0.3622
                  },
                  "cond_text": "x3 <= -0.3622 (Dung)",
                  "text": "x3 <= -0.3622 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                 },
                 {
                  "leaf": false,
                  "feature": "x3",
                  "cond": {
                   "type": "gt",
                   "feature": "x3",
                   "threshold": -0.3622
                  },
                  "cond_text": "x3 > -0.3622 (Sai)",
                  "gain": 0.006803,
                  "n": 42,
                  "c0": 41,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": 1.409
                    },
                    "cond_text": "x2 <= 1.409 (Dung)",
                    "gain": 0.2778,
                    "n": 6,
                    "c0": 5,
                    "c1": 1,
                    "children": [
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 5,
                      "c0": 5,
                      "c1": 0,
                      "cond": {
                       "type": "le",
                       "feature": "x1",
                       "threshold": 1.664
                      },
                      "cond_text": "x1 <= 1.664 (Dung)",
                      "text": "x1 <= 1.664 (Dung)  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 1,
                      "c0": 0,
                      "c1": 1,
                      "cond": {
                       "type": "gt",
                       "feature": "x1",
                       "threshold": 1.664
                      },
                      "cond_text": "x1 > 1.664 (Sai)",
                      "text": "x1 > 1.664 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                     }
                    ],
                    "text": "x2 <= 1.409 (Dung)  [n=6, lop0=5, lop1=1, giam Gini 0.2778]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 36,
                    "c0": 36,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": 1.409
                    },
                    "cond_text": "x2 > 1.409 (Sai)",
                    "text": "x2 > 1.409 (Sai)  =>  LA: lop 0  [n=36, lop0=36, lop1=0]"
                   }
                  ],
                  "text": "x3 > -0.3622 (Sai)  [n=42, lop0=41, lop1=1, giam Gini 0.006803]"
                 }
                ],
                "text": "x3 > -0.3869 (Sai)  [n=43, lop0=41, lop1=2, giam Gini 0.04329]"
               }
              ],
              "text": "x3 > -2.694 (Sai)  [n=103, lop0=101, lop1=2, giam Gini 0.001052]"
             }
            ],
            "text": "x4 > -2.85 (Sai)  [n=113, lop0=110, lop1=3, giam Gini 0.001048]"
           }
          ],
          "text": "x2 > 1.05 (Sai)  [n=116, lop0=112, lop1=4, giam Gini 0.004742]"
         }
        ],
        "text": "x1 > 0.4039 (Sai)  [n=357, lop0=139, lop1=218, giam Gini 0.3196]"
       }
      ],
      "text": "x3 <= 1.134 (Dung)  [n=844, lop0=580, lop1=264, giam Gini 0.1301]"
     },
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "gt",
       "feature": "x3",
       "threshold": 1.134
      },
      "cond_text": "x3 > 1.134 (Sai)",
      "gain": 0.08879,
      "n": 356,
      "c0": 82,
      "c1": 274,
      "children": [
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "le",
         "feature": "x2",
         "threshold": 1.045
        },
        "cond_text": "x2 <= 1.045 (Dung)",
        "gain": 0.006531,
        "n": 233,
        "c0": 18,
        "c1": 215,
        "children": [
         {
          "leaf": false,
          "feature": "x3",
          "cond": {
           "type": "le",
           "feature": "x3",
           "threshold": 2.152
          },
          "cond_text": "x3 <= 2.152 (Dung)",
          "gain": 0.01537,
          "n": 121,
          "c0": 16,
          "c1": 105,
          "children": [
           {
            "leaf": false,
            "feature": "x2",
            "cond": {
             "type": "le",
             "feature": "x2",
             "threshold": -2.168
            },
            "cond_text": "x2 <= -2.168 (Dung)",
            "gain": 0.09298,
            "n": 22,
            "c0": 7,
            "c1": 15,
            "children": [
             {
              "leaf": true,
              "label": 0,
              "n": 2,
              "c0": 2,
              "c1": 0,
              "cond": {
               "type": "le",
               "feature": "x3",
               "threshold": 1.265
              },
              "cond_text": "x3 <= 1.265 (Dung)",
              "text": "x3 <= 1.265 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
             },
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "gt",
               "feature": "x3",
               "threshold": 1.265
              },
              "cond_text": "x3 > 1.265 (Sai)",
              "gain": 0.08167,
              "n": 20,
              "c0": 5,
              "c1": 15,
              "children": [
               {
                "leaf": false,
                "feature": "x4",
                "cond": {
                 "type": "le",
                 "feature": "x4",
                 "threshold": -0.9943
                },
                "cond_text": "x4 <= -0.9943 (Dung)",
                "gain": 0.2133,
                "n": 5,
                "c0": 3,
                "c1": 2,
                "children": [
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 2,
                  "c0": 2,
                  "c1": 0,
                  "cond": {
                   "type": "le",
                   "feature": "x2",
                   "threshold": -2.708
                  },
                  "cond_text": "x2 <= -2.708 (Dung)",
                  "text": "x2 <= -2.708 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                 },
                 {
                  "leaf": false,
                  "feature": "x2",
                  "cond": {
                   "type": "gt",
                   "feature": "x2",
                   "threshold": -2.708
                  },
                  "cond_text": "x2 > -2.708 (Sai)",
                  "gain": 0.4444,
                  "n": 3,
                  "c0": 1,
                  "c1": 2,
                  "children": [
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 2,
                    "c0": 0,
                    "c1": 2,
                    "cond": {
                     "type": "le",
                     "feature": "x3",
                     "threshold": 2.02
                    },
                    "cond_text": "x3 <= 2.02 (Dung)",
                    "text": "x3 <= 2.02 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 1,
                    "c0": 1,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "x3",
                     "threshold": 2.02
                    },
                    "cond_text": "x3 > 2.02 (Sai)",
                    "text": "x3 > 2.02 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                   }
                  ],
                  "text": "x2 > -2.708 (Sai)  [n=3, lop0=1, lop1=2, giam Gini 0.4444]"
                 }
                ],
                "text": "x4 <= -0.9943 (Dung)  [n=5, lop0=3, lop1=2, giam Gini 0.2133]"
               },
               {
                "leaf": false,
                "feature": "x4",
                "cond": {
                 "type": "gt",
                 "feature": "x4",
                 "threshold": -0.9943
                },
                "cond_text": "x4 > -0.9943 (Sai)",
                "gain": 0.1422,
                "n": 15,
                "c0": 2,
                "c1": 13,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 12,
                  "c0": 0,
                  "c1": 12,
                  "cond": {
                   "type": "le",
                   "feature": "x4",
                   "threshold": 1.563
                  },
                  "cond_text": "x4 <= 1.563 (Dung)",
                  "text": "x4 <= 1.563 (Dung)  =>  LA: lop 1  [n=12, lop0=0, lop1=12]"
                 },
                 {
                  "leaf": false,
                  "feature": "x4",
                  "cond": {
                   "type": "gt",
                   "feature": "x4",
                   "threshold": 1.563
                  },
                  "cond_text": "x4 > 1.563 (Sai)",
                  "gain": 0.4444,
                  "n": 3,
                  "c0": 2,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 1,
                    "c0": 0,
                    "c1": 1,
                    "cond": {
                     "type": "le",
                     "feature": "x1",
                     "threshold": -1.317
                    },
                    "cond_text": "x1 <= -1.317 (Dung)",
                    "text": "x1 <= -1.317 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 2,
                    "c0": 2,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "x1",
                     "threshold": -1.317
                    },
                    "cond_text": "x1 > -1.317 (Sai)",
                    "text": "x1 > -1.317 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                   }
                  ],
                  "text": "x4 > 1.563 (Sai)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                 }
                ],
                "text": "x4 > -0.9943 (Sai)  [n=15, lop0=2, lop1=13, giam Gini 0.1422]"
               }
              ],
              "text": "x3 > 1.265 (Sai)  [n=20, lop0=5, lop1=15, giam Gini 0.08167]"
             }
            ],
            "text": "x2 <= -2.168 (Dung)  [n=22, lop0=7, lop1=15, giam Gini 0.09298]"
           },
           {
            "leaf": false,
            "feature": "x2",
            "cond": {
             "type": "gt",
             "feature": "x2",
             "threshold": -2.168
            },
            "cond_text": "x2 > -2.168 (Sai)",
            "gain": 0.01687,
            "n": 99,
            "c0": 9,
            "c1": 90,
            "children": [
             {
              "leaf": true,
              "label": 0,
              "n": 1,
              "c0": 1,
              "c1": 0,
              "cond": {
               "type": "le",
               "feature": "x1",
               "threshold": -2.912
              },
              "cond_text": "x1 <= -2.912 (Dung)",
              "text": "x1 <= -2.912 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
             },
             {
              "leaf": false,
              "feature": "x1",
              "cond": {
               "type": "gt",
               "feature": "x1",
               "threshold": -2.912
              },
              "cond_text": "x1 > -2.912 (Sai)",
              "gain": 0.01739,
              "n": 98,
              "c0": 8,
              "c1": 90,
              "children": [
               {
                "leaf": false,
                "feature": "x3",
                "cond": {
                 "type": "le",
                 "feature": "x3",
                 "threshold": 2.144
                },
                "cond_text": "x3 <= 2.144 (Dung)",
                "gain": 0.01168,
                "n": 97,
                "c0": 7,
                "c1": 90,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x1",
                  "cond": {
                   "type": "le",
                   "feature": "x1",
                   "threshold": 2.686
                  },
                  "cond_text": "x1 <= 2.686 (Dung)",
                  "gain": 0.004228,
                  "n": 92,
                  "c0": 5,
                  "c1": 87,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x1",
                    "cond": {
                     "type": "le",
                     "feature": "x1",
                     "threshold": 1.213
                    },
                    "cond_text": "x1 <= 1.213 (Dung)",
                    "gain": 0.005986,
                    "n": 70,
                    "c0": 2,
                    "c1": 68,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x4",
                      "cond": {
                       "type": "le",
                       "feature": "x4",
                       "threshold": -1.674
                      },
                      "cond_text": "x4 <= -1.674 (Dung)",
                      "gain": 0.1073,
                      "n": 15,
                      "c0": 2,
                      "c1": 13,
                      "children": [
                       {
                        "leaf": false,
                        "feature": "x3",
                        "cond": {
                         "type": "le",
                         "feature": "x3",
                         "threshold": 2.0
                        },
                        "cond_text": "x3 <= 2 (Dung)",
                        "gain": 0.03741,
                        "n": 14,
                        "c0": 1,
                        "c1": 13,
                        "children": [
                         {
                          "leaf": false,
                          "feature": "x2",
                          "cond": {
                           "type": "le",
                           "feature": "x2",
                           "threshold": -1.838
                          },
                          "cond_text": "x2 <= -1.838 (Dung)",
                          "gain": 0.4444,
                          "n": 3,
                          "c0": 1,
                          "c1": 2,
                          "children": [
                           {
                            "leaf": true,
                            "label": 1,
                            "n": 2,
                            "c0": 0,
                            "c1": 2,
                            "cond": {
                             "type": "le",
                             "feature": "x2",
                             "threshold": -2.045
                            },
                            "cond_text": "x2 <= -2.045 (Dung)",
                            "text": "x2 <= -2.045 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                           },
                           {
                            "leaf": true,
                            "label": 0,
                            "n": 1,
                            "c0": 1,
                            "c1": 0,
                            "cond": {
                             "type": "gt",
                             "feature": "x2",
                             "threshold": -2.045
                            },
                            "cond_text": "x2 > -2.045 (Sai)",
                            "text": "x2 > -2.045 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                           }
                          ],
                          "text": "x2 <= -1.838 (Dung)  [n=3, lop0=1, lop1=2, giam Gini 0.4444]"
                         },
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 11,
                          "c0": 0,
                          "c1": 11,
                          "cond": {
                           "type": "gt",
                           "feature": "x2",
                           "threshold": -1.838
                          },
                          "cond_text": "x2 > -1.838 (Sai)",
                          "text": "x2 > -1.838 (Sai)  =>  LA: lop 1  [n=11, lop0=0, lop1=11]"
                         }
                        ],
                        "text": "x3 <= 2 (Dung)  [n=14, lop0=1, lop1=13, giam Gini 0.03741]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 1,
                        "c0": 1,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x3",
                         "threshold": 2.0
                        },
                        "cond_text": "x3 > 2 (Sai)",
                        "text": "x3 > 2 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                       }
                      ],
                      "text": "x4 <= -1.674 (Dung)  [n=15, lop0=2, lop1=13, giam Gini 0.1073]"
                     },
                     {
                      "leaf": true,
                      "label": 1,
                      "n": 55,
                      "c0": 0,
                      "c1": 55,
                      "cond": {
                       "type": "gt",
                       "feature": "x4",
                       "threshold": -1.674
                      },
                      "cond_text": "x4 > -1.674 (Sai)",
                      "text": "x4 > -1.674 (Sai)  =>  LA: lop 1  [n=55, lop0=0, lop1=55]"
                     }
                    ],
                    "text": "x1 <= 1.213 (Dung)  [n=70, lop0=2, lop1=68, giam Gini 0.005986]"
                   },
                   {
                    "leaf": false,
                    "feature": "x1",
                    "cond": {
                     "type": "gt",
                     "feature": "x1",
                     "threshold": 1.213
                    },
                    "cond_text": "x1 > 1.213 (Sai)",
                    "gain": 0.08881,
                    "n": 22,
                    "c0": 3,
                    "c1": 19,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x1",
                      "cond": {
                       "type": "le",
                       "feature": "x1",
                       "threshold": 1.642
                      },
                      "cond_text": "x1 <= 1.642 (Dung)",
                      "gain": 0.4444,
                      "n": 3,
                      "c0": 2,
                      "c1": 1,
                      "children": [
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 1,
                        "c0": 0,
                        "c1": 1,
                        "cond": {
                         "type": "le",
                         "feature": "x2",
                         "threshold": -0.9147
                        },
                        "cond_text": "x2 <= -0.9147 (Dung)",
                        "text": "x2 <= -0.9147 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 2,
                        "c0": 2,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x2",
                         "threshold": -0.9147
                        },
                        "cond_text": "x2 > -0.9147 (Sai)",
                        "text": "x2 > -0.9147 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                       }
                      ],
                      "text": "x1 <= 1.642 (Dung)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                     },
                     {
                      "leaf": false,
                      "feature": "x1",
                      "cond": {
                       "type": "gt",
                       "feature": "x1",
                       "threshold": 1.642
                      },
                      "cond_text": "x1 > 1.642 (Sai)",
                      "gain": 0.04709,
                      "n": 19,
                      "c0": 1,
                      "c1": 18,
                      "children": [
                       {
                        "leaf": false,
                        "feature": "x3",
                        "cond": {
                         "type": "le",
                         "feature": "x3",
                         "threshold": 1.27
                        },
                        "cond_text": "x3 <= 1.27 (Dung)",
                        "gain": 0.5,
                        "n": 2,
                        "c0": 1,
                        "c1": 1,
                        "children": [
                         {
                          "leaf": true,
                          "label": 0,
                          "n": 1,
                          "c0": 1,
                          "c1": 0,
                          "cond": {
                           "type": "le",
                           "feature": "x1",
                           "threshold": 2.277
                          },
                          "cond_text": "x1 <= 2.277 (Dung)",
                          "text": "x1 <= 2.277 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                         },
                         {
                          "leaf": true,
                          "label": 1,
                          "n": 1,
                          "c0": 0,
                          "c1": 1,
                          "cond": {
                           "type": "gt",
                           "feature": "x1",
                           "threshold": 2.277
                          },
                          "cond_text": "x1 > 2.277 (Sai)",
                          "text": "x1 > 2.277 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                         }
                        ],
                        "text": "x3 <= 1.27 (Dung)  [n=2, lop0=1, lop1=1, giam Gini 0.5]"
                       },
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 17,
                        "c0": 0,
                        "c1": 17,
                        "cond": {
                         "type": "gt",
                         "feature": "x3",
                         "threshold": 1.27
                        },
                        "cond_text": "x3 > 1.27 (Sai)",
                        "text": "x3 > 1.27 (Sai)  =>  LA: lop 1  [n=17, lop0=0, lop1=17]"
                       }
                      ],
                      "text": "x1 > 1.642 (Sai)  [n=19, lop0=1, lop1=18, giam Gini 0.04709]"
                     }
                    ],
                    "text": "x1 > 1.213 (Sai)  [n=22, lop0=3, lop1=19, giam Gini 0.08881]"
                   }
                  ],
                  "text": "x1 <= 2.686 (Dung)  [n=92, lop0=5, lop1=87, giam Gini 0.004228]"
                 },
                 {
                  "leaf": false,
                  "feature": "x1",
                  "cond": {
                   "type": "gt",
                   "feature": "x1",
                   "threshold": 2.686
                  },
                  "cond_text": "x1 > 2.686 (Sai)",
                  "gain": 0.48,
                  "n": 5,
                  "c0": 2,
                  "c1": 3,
                  "children": [
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 2,
                    "c0": 2,
                    "c1": 0,
                    "cond": {
                     "type": "le",
                     "feature": "x1",
                     "threshold": 2.795
                    },
                    "cond_text": "x1 <= 2.795 (Dung)",
                    "text": "x1 <= 2.795 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                   },
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 3,
                    "c0": 0,
                    "c1": 3,
                    "cond": {
                     "type": "gt",
                     "feature": "x1",
                     "threshold": 2.795
                    },
                    "cond_text": "x1 > 2.795 (Sai)",
                    "text": "x1 > 2.795 (Sai)  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
                   }
                  ],
                  "text": "x1 > 2.686 (Sai)  [n=5, lop0=2, lop1=3, giam Gini 0.48]"
                 }
                ],
                "text": "x3 <= 2.144 (Dung)  [n=97, lop0=7, lop1=90, giam Gini 0.01168]"
               },
               {
                "leaf": true,
                "label": 0,
                "n": 1,
                "c0": 1,
                "c1": 0,
                "cond": {
                 "type": "gt",
                 "feature": "x3",
                 "threshold": 2.144
                },
                "cond_text": "x3 > 2.144 (Sai)",
                "text": "x3 > 2.144 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
               }
              ],
              "text": "x1 > -2.912 (Sai)  [n=98, lop0=8, lop1=90, giam Gini 0.01739]"
             }
            ],
            "text": "x2 > -2.168 (Sai)  [n=99, lop0=9, lop1=90, giam Gini 0.01687]"
           }
          ],
          "text": "x3 <= 2.152 (Dung)  [n=121, lop0=16, lop1=105, giam Gini 0.01537]"
         },
         {
          "leaf": false,
          "feature": "x3",
          "cond": {
           "type": "gt",
           "feature": "x3",
           "threshold": 2.152
          },
          "cond_text": "x3 > 2.152 (Sai)",
          "gain": 0.002219,
          "n": 112,
          "c0": 2,
          "c1": 110,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 87,
            "c0": 0,
            "c1": 87,
            "cond": {
             "type": "le",
             "feature": "x1",
             "threshold": 1.539
            },
            "cond_text": "x1 <= 1.539 (Dung)",
            "text": "x1 <= 1.539 (Dung)  =>  LA: lop 1  [n=87, lop0=0, lop1=87]"
           },
           {
            "leaf": false,
            "feature": "x1",
            "cond": {
             "type": "gt",
             "feature": "x1",
             "threshold": 1.539
            },
            "cond_text": "x1 > 1.539 (Sai)",
            "gain": 0.07053,
            "n": 25,
            "c0": 2,
            "c1": 23,
            "children": [
             {
              "leaf": true,
              "label": 0,
              "n": 1,
              "c0": 1,
              "c1": 0,
              "cond": {
               "type": "le",
               "feature": "x1",
               "threshold": 1.572
              },
              "cond_text": "x1 <= 1.572 (Dung)",
              "text": "x1 <= 1.572 (Dung)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
             },
             {
              "leaf": false,
              "feature": "x1",
              "cond": {
               "type": "gt",
               "feature": "x1",
               "threshold": 1.572
              },
              "cond_text": "x1 > 1.572 (Sai)",
              "gain": 0.006944,
              "n": 24,
              "c0": 1,
              "c1": 23,
              "children": [
               {
                "leaf": false,
                "feature": "x1",
                "cond": {
                 "type": "le",
                 "feature": "x1",
                 "threshold": 2.205
                },
                "cond_text": "x1 <= 2.205 (Dung)",
                "gain": 0.2188,
                "n": 8,
                "c0": 1,
                "c1": 7,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 7,
                  "c0": 0,
                  "c1": 7,
                  "cond": {
                   "type": "le",
                   "feature": "x1",
                   "threshold": 2.125
                  },
                  "cond_text": "x1 <= 2.125 (Dung)",
                  "text": "x1 <= 2.125 (Dung)  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
                 },
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 1,
                  "c0": 1,
                  "c1": 0,
                  "cond": {
                   "type": "gt",
                   "feature": "x1",
                   "threshold": 2.125
                  },
                  "cond_text": "x1 > 2.125 (Sai)",
                  "text": "x1 > 2.125 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                 }
                ],
                "text": "x1 <= 2.205 (Dung)  [n=8, lop0=1, lop1=7, giam Gini 0.2188]"
               },
               {
                "leaf": true,
                "label": 1,
                "n": 16,
                "c0": 0,
                "c1": 16,
                "cond": {
                 "type": "gt",
                 "feature": "x1",
                 "threshold": 2.205
                },
                "cond_text": "x1 > 2.205 (Sai)",
                "text": "x1 > 2.205 (Sai)  =>  LA: lop 1  [n=16, lop0=0, lop1=16]"
               }
              ],
              "text": "x1 > 1.572 (Sai)  [n=24, lop0=1, lop1=23, giam Gini 0.006944]"
             }
            ],
            "text": "x1 > 1.539 (Sai)  [n=25, lop0=2, lop1=23, giam Gini 0.07053]"
           }
          ],
          "text": "x3 > 2.152 (Sai)  [n=112, lop0=2, lop1=110, giam Gini 0.002219]"
         }
        ],
        "text": "x2 <= 1.045 (Dung)  [n=233, lop0=18, lop1=215, giam Gini 0.006531]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "gt",
         "feature": "x2",
         "threshold": 1.045
        },
        "cond_text": "x2 > 1.045 (Sai)",
        "gain": 0.3268,
        "n": 123,
        "c0": 64,
        "c1": 59,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": 0.3997
          },
          "cond_text": "x1 <= 0.3997 (Dung)",
          "gain": 0.0232,
          "n": 65,
          "c0": 9,
          "c1": 56,
          "children": [
           {
            "leaf": false,
            "feature": "x4",
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": 2.782
            },
            "cond_text": "x4 <= 2.782 (Dung)",
            "gain": 0.02523,
            "n": 64,
            "c0": 8,
            "c1": 56,
            "children": [
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "le",
               "feature": "x3",
               "threshold": 2.37
              },
              "cond_text": "x3 <= 2.37 (Dung)",
              "gain": 0.02225,
              "n": 43,
              "c0": 2,
              "c1": 41,
              "children": [
               {
                "leaf": true,
                "label": 1,
                "n": 36,
                "c0": 0,
                "c1": 36,
                "cond": {
                 "type": "le",
                 "feature": "x2",
                 "threshold": 2.682
                },
                "cond_text": "x2 <= 2.682 (Dung)",
                "text": "x2 <= 2.682 (Dung)  =>  LA: lop 1  [n=36, lop0=0, lop1=36]"
               },
               {
                "leaf": false,
                "feature": "x2",
                "cond": {
                 "type": "gt",
                 "feature": "x2",
                 "threshold": 2.682
                },
                "cond_text": "x2 > 2.682 (Sai)",
                "gain": 0.2177,
                "n": 7,
                "c0": 2,
                "c1": 5,
                "children": [
                 {
                  "leaf": false,
                  "feature": "x2",
                  "cond": {
                   "type": "le",
                   "feature": "x2",
                   "threshold": 2.74
                  },
                  "cond_text": "x2 <= 2.74 (Dung)",
                  "gain": 0.4444,
                  "n": 3,
                  "c0": 2,
                  "c1": 1,
                  "children": [
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 1,
                    "c0": 0,
                    "c1": 1,
                    "cond": {
                     "type": "le",
                     "feature": "x1",
                     "threshold": -2.374
                    },
                    "cond_text": "x1 <= -2.374 (Dung)",
                    "text": "x1 <= -2.374 (Dung)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                   },
                   {
                    "leaf": true,
                    "label": 0,
                    "n": 2,
                    "c0": 2,
                    "c1": 0,
                    "cond": {
                     "type": "gt",
                     "feature": "x1",
                     "threshold": -2.374
                    },
                    "cond_text": "x1 > -2.374 (Sai)",
                    "text": "x1 > -2.374 (Sai)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
                   }
                  ],
                  "text": "x2 <= 2.74 (Dung)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
                 },
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 4,
                  "c0": 0,
                  "c1": 4,
                  "cond": {
                   "type": "gt",
                   "feature": "x2",
                   "threshold": 2.74
                  },
                  "cond_text": "x2 > 2.74 (Sai)",
                  "text": "x2 > 2.74 (Sai)  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
                 }
                ],
                "text": "x2 > 2.682 (Sai)  [n=7, lop0=2, lop1=5, giam Gini 0.2177]"
               }
              ],
              "text": "x3 <= 2.37 (Dung)  [n=43, lop0=2, lop1=41, giam Gini 0.02225]"
             },
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "gt",
               "feature": "x3",
               "threshold": 2.37
              },
              "cond_text": "x3 > 2.37 (Sai)",
              "gain": 0.1074,
              "n": 21,
              "c0": 6,
              "c1": 15,
              "children": [
               {
                "leaf": true,
                "label": 0,
                "n": 2,
                "c0": 2,
                "c1": 0,
                "cond": {
                 "type": "le",
                 "feature": "x3",
                 "threshold": 2.434
                },
                "cond_text": "x3 <= 2.434 (Dung)",
                "text": "x3 <= 2.434 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
               },
               {
                "leaf": false,
                "feature": "x3",
                "cond": {
                 "type": "gt",
                 "feature": "x3",
                 "threshold": 2.434
                },
                "cond_text": "x3 > 2.434 (Sai)",
                "gain": 0.07978,
                "n": 19,
                "c0": 4,
                "c1": 15,
                "children": [
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 9,
                  "c0": 0,
                  "c1": 9,
                  "cond": {
                   "type": "le",
                   "feature": "x2",
                   "threshold": 2.085
                  },
                  "cond_text": "x2 <= 2.085 (Dung)",
                  "text": "x2 <= 2.085 (Dung)  =>  LA: lop 1  [n=9, lop0=0, lop1=9]"
                 },
                 {
                  "leaf": false,
                  "feature": "x2",
                  "cond": {
                   "type": "gt",
                   "feature": "x2",
                   "threshold": 2.085
                  },
                  "cond_text": "x2 > 2.085 (Sai)",
                  "gain": 0.2133,
                  "n": 10,
                  "c0": 4,
                  "c1": 6,
                  "children": [
                   {
                    "leaf": false,
                    "feature": "x2",
                    "cond": {
                     "type": "le",
                     "feature": "x2",
                     "threshold": 2.65
                    },
                    "cond_text": "x2 <= 2.65 (Dung)",
                    "gain": 0.2222,
                    "n": 6,
                    "c0": 4,
                    "c1": 2,
                    "children": [
                     {
                      "leaf": false,
                      "feature": "x2",
                      "cond": {
                       "type": "le",
                       "feature": "x2",
                       "threshold": 2.402
                      },
                      "cond_text": "x2 <= 2.402 (Dung)",
                      "gain": 0.4444,
                      "n": 3,
                      "c0": 1,
                      "c1": 2,
                      "children": [
                       {
                        "leaf": true,
                        "label": 1,
                        "n": 2,
                        "c0": 0,
                        "c1": 2,
                        "cond": {
                         "type": "le",
                         "feature": "x1",
                         "threshold": -0.4825
                        },
                        "cond_text": "x1 <= -0.4825 (Dung)",
                        "text": "x1 <= -0.4825 (Dung)  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
                       },
                       {
                        "leaf": true,
                        "label": 0,
                        "n": 1,
                        "c0": 1,
                        "c1": 0,
                        "cond": {
                         "type": "gt",
                         "feature": "x1",
                         "threshold": -0.4825
                        },
                        "cond_text": "x1 > -0.4825 (Sai)",
                        "text": "x1 > -0.4825 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
                       }
                      ],
                      "text": "x2 <= 2.402 (Dung)  [n=3, lop0=1, lop1=2, giam Gini 0.4444]"
                     },
                     {
                      "leaf": true,
                      "label": 0,
                      "n": 3,
                      "c0": 3,
                      "c1": 0,
                      "cond": {
                       "type": "gt",
                       "feature": "x2",
                       "threshold": 2.402
                      },
                      "cond_text": "x2 > 2.402 (Sai)",
                      "text": "x2 > 2.402 (Sai)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
                     }
                    ],
                    "text": "x2 <= 2.65 (Dung)  [n=6, lop0=4, lop1=2, giam Gini 0.2222]"
                   },
                   {
                    "leaf": true,
                    "label": 1,
                    "n": 4,
                    "c0": 0,
                    "c1": 4,
                    "cond": {
                     "type": "gt",
                     "feature": "x2",
                     "threshold": 2.65
                    },
                    "cond_text": "x2 > 2.65 (Sai)",
                    "text": "x2 > 2.65 (Sai)  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
                   }
                  ],
                  "text": "x2 > 2.085 (Sai)  [n=10, lop0=4, lop1=6, giam Gini 0.2133]"
                 }
                ],
                "text": "x3 > 2.434 (Sai)  [n=19, lop0=4, lop1=15, giam Gini 0.07978]"
               }
              ],
              "text": "x3 > 2.37 (Sai)  [n=21, lop0=6, lop1=15, giam Gini 0.1074]"
             }
            ],
            "text": "x4 <= 2.782 (Dung)  [n=64, lop0=8, lop1=56, giam Gini 0.02523]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 2.782
            },
            "cond_text": "x4 > 2.782 (Sai)",
            "text": "x4 > 2.782 (Sai)  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           }
          ],
          "text": "x1 <= 0.3997 (Dung)  [n=65, lop0=9, lop1=56, giam Gini 0.0232]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 0.3997
          },
          "cond_text": "x1 > 0.3997 (Sai)",
          "gain": 0.008651,
          "n": 58,
          "c0": 55,
          "c1": 3,
          "children": [
           {
            "leaf": false,
            "feature": "x4",
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": 2.839
            },
            "cond_text": "x4 <= 2.839 (Dung)",
            "gain": 0.007159,
            "n": 55,
            "c0": 53,
            "c1": 2,
            "children": [
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "le",
               "feature": "x3",
               "threshold": 1.234
              },
              "cond_text": "x3 <= 1.234 (Dung)",
              "gain": 0.375,
              "n": 4,
              "c0": 3,
              "c1": 1,
              "children": [
               {
                "leaf": true,
                "label": 0,
                "n": 3,
                "c0": 3,
                "c1": 0,
                "cond": {
                 "type": "le",
                 "feature": "x3",
                 "threshold": 1.184
                },
                "cond_text": "x3 <= 1.184 (Dung)",
                "text": "x3 <= 1.184 (Dung)  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
               },
               {
                "leaf": true,
                "label": 1,
                "n": 1,
                "c0": 0,
                "c1": 1,
                "cond": {
                 "type": "gt",
                 "feature": "x3",
                 "threshold": 1.184
                },
                "cond_text": "x3 > 1.184 (Sai)",
                "text": "x3 > 1.184 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
               }
              ],
              "text": "x3 <= 1.234 (Dung)  [n=4, lop0=3, lop1=1, giam Gini 0.375]"
             },
             {
              "leaf": false,
              "feature": "x3",
              "cond": {
               "type": "gt",
               "feature": "x3",
               "threshold": 1.234
              },
              "cond_text": "x3 > 1.234 (Sai)",
              "gain": 0.004833,
              "n": 51,
              "c0": 50,
              "c1": 1,
              "children": [
               {
                "leaf": false,
                "feature": "x2",
                "cond": {
                 "type": "le",
                 "feature": "x2",
                 "threshold": 1.399
                },
                "cond_text": "x2 <= 1.399 (Dung)",
                "gain": 0.2449,
                "n": 7,
                "c0": 6,
                "c1": 1,
                "children": [
                 {
                  "leaf": true,
                  "label": 0,
                  "n": 6,
                  "c0": 6,
                  "c1": 0,
                  "cond": {
                   "type": "le",
                   "feature": "x2",
                   "threshold": 1.357
                  },
                  "cond_text": "x2 <= 1.357 (Dung)",
                  "text": "x2 <= 1.357 (Dung)  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
                 },
                 {
                  "leaf": true,
                  "label": 1,
                  "n": 1,
                  "c0": 0,
                  "c1": 1,
                  "cond": {
                   "type": "gt",
                   "feature": "x2",
                   "threshold": 1.357
                  },
                  "cond_text": "x2 > 1.357 (Sai)",
                  "text": "x2 > 1.357 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
                 }
                ],
                "text": "x2 <= 1.399 (Dung)  [n=7, lop0=6, lop1=1, giam Gini 0.2449]"
               },
               {
                "leaf": true,
                "label": 0,
                "n": 44,
                "c0": 44,
                "c1": 0,
                "cond": {
                 "type": "gt",
                 "feature": "x2",
                 "threshold": 1.399
                },
                "cond_text": "x2 > 1.399 (Sai)",
                "text": "x2 > 1.399 (Sai)  =>  LA: lop 0  [n=44, lop0=44, lop1=0]"
               }
              ],
              "text": "x3 > 1.234 (Sai)  [n=51, lop0=50, lop1=1, giam Gini 0.004833]"
             }
            ],
            "text": "x4 <= 2.839 (Dung)  [n=55, lop0=53, lop1=2, giam Gini 0.007159]"
           },
           {
            "leaf": false,
            "feature": "x4",
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 2.839
            },
            "cond_text": "x4 > 2.839 (Sai)",
            "gain": 0.4444,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "children": [
             {
              "leaf": true,
              "label": 0,
              "n": 2,
              "c0": 2,
              "c1": 0,
              "cond": {
               "type": "le",
               "feature": "x1",
               "threshold": 2.469
              },
              "cond_text": "x1 <= 2.469 (Dung)",
              "text": "x1 <= 2.469 (Dung)  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
             },
             {
              "leaf": true,
              "label": 1,
              "n": 1,
              "c0": 0,
              "c1": 1,
              "cond": {
               "type": "gt",
               "feature": "x1",
               "threshold": 2.469
              },
              "cond_text": "x1 > 2.469 (Sai)",
              "text": "x1 > 2.469 (Sai)  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
             }
            ],
            "text": "x4 > 2.839 (Sai)  [n=3, lop0=2, lop1=1, giam Gini 0.4444]"
           }
          ],
          "text": "x1 > 0.3997 (Sai)  [n=58, lop0=55, lop1=3, giam Gini 0.008651]"
         }
        ],
        "text": "x2 > 1.045 (Sai)  [n=123, lop0=64, lop1=59, giam Gini 0.3268]"
       }
      ],
      "text": "x3 > 1.134 (Sai)  [n=356, lop0=82, lop1=274, giam Gini 0.08879]"
     }
    ],
    "text": "GOC: tach theo x3  [n=1200, lop0=662, lop1=538, giam Gini 0.0871]"
   }
  },
  "id3": {
   "meta": {
    "name": "ID3",
    "params": "Entropy, 4 nhom/dac trung (phan vi)",
    "nodes": 301,
    "leaves": 226,
    "depth": 4
   },
   "root": {
    "leaf": false,
    "feature": "x3",
    "cond": {
     "type": "all",
     "feature": "x3"
    },
    "n": 1200,
    "c0": 662,
    "c1": 538,
    "children": [
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "le",
       "feature": "x3",
       "threshold": -1.498
      },
      "cond_text": "x3 <= -1.498",
      "gain": 0.1967,
      "n": 300,
      "c0": 212,
      "c1": 88,
      "children": [
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "le",
         "feature": "x1",
         "threshold": -1.543
        },
        "cond_text": "x1 <= -1.543",
        "gain": 0.03503,
        "n": 77,
        "c0": 75,
        "c1": 2,
        "children": [
         {
          "leaf": true,
          "label": 0,
          "n": 23,
          "c0": 23,
          "c1": 0,
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "text": "x2 <= -1.517  =>  LA: lop 0  [n=23, lop0=23, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.06696,
          "n": 17,
          "c0": 16,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 7,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=8, lop0=7, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=17, lop0=16, lop1=1, IG 0.06696]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "gain": 0.1745,
          "n": 14,
          "c0": 13,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 5,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           }
          ],
          "text": "-0.014 < x2 <= 1.538  [n=14, lop0=13, lop1=1, IG 0.1745]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 23,
          "c0": 23,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "text": "x2 > 1.538  =>  LA: lop 0  [n=23, lop0=23, lop1=0]"
         }
        ],
        "text": "x1 <= -1.543  [n=77, lop0=75, lop1=2, IG 0.03503]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "range",
         "feature": "x1",
         "low": -1.543,
         "high": -0.03625
        },
        "cond_text": "-1.543 < x1 <= -0.03625",
        "gain": 0.06096,
        "n": 74,
        "c0": 64,
        "c1": 10,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.05468,
          "n": 20,
          "c0": 16,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 6,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=8, lop0=6, lop1=2]"
           }
          ],
          "text": "x2 <= -1.517  [n=20, lop0=16, lop1=4, IG 0.05468]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.1352,
          "n": 19,
          "c0": 17,
          "c1": 2,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 7,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=7, lop0=7, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=19, lop0=17, lop1=2, IG 0.1352]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 16,
          "c0": 16,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "text": "-0.014 < x2 <= 1.538  =>  LA: lop 0  [n=16, lop0=16, lop1=0]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "gain": 0.1752,
          "n": 19,
          "c0": 15,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 9,
            "c0": 7,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=9, lop0=7, lop1=2]"
           }
          ],
          "text": "x2 > 1.538  [n=19, lop0=15, lop1=4, IG 0.1752]"
         }
        ],
        "text": "-1.543 < x1 <= -0.03625  [n=74, lop0=64, lop1=10, IG 0.06096]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "range",
         "feature": "x1",
         "low": -0.03625,
         "high": 1.643
        },
        "cond_text": "-0.03625 < x1 <= 1.643",
        "gain": 0.2729,
        "n": 72,
        "c0": 40,
        "c1": 32,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.1658,
          "n": 18,
          "c0": 8,
          "c1": 10,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 3,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=5, lop0=3, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 3,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=6, lop0=3, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           }
          ],
          "text": "x2 <= -1.517  [n=18, lop0=8, lop1=10, IG 0.1658]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.3599,
          "n": 14,
          "c0": 2,
          "c1": 12,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 0,
            "c1": 5,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=14, lop0=2, lop1=12, IG 0.3599]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "gain": 0.0368,
          "n": 20,
          "c0": 11,
          "c1": 9,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 4,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=6, lop0=4, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 3,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=6, lop0=3, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 2,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=5, lop0=2, lop1=3]"
           }
          ],
          "text": "-0.014 < x2 <= 1.538  [n=20, lop0=11, lop1=9, IG 0.0368]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "gain": 0.09139,
          "n": 20,
          "c0": 19,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 5,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 6,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
           }
          ],
          "text": "x2 > 1.538  [n=20, lop0=19, lop1=1, IG 0.09139]"
         }
        ],
        "text": "-0.03625 < x1 <= 1.643  [n=72, lop0=40, lop1=32, IG 0.2729]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "gt",
         "feature": "x1",
         "threshold": 1.643
        },
        "cond_text": "x1 > 1.643",
        "gain": 0.4148,
        "n": 77,
        "c0": 33,
        "c1": 44,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.07945,
          "n": 18,
          "c0": 1,
          "c1": 17,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 0,
            "c1": 7,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 1,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=7, lop0=1, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           }
          ],
          "text": "x2 <= -1.517  [n=18, lop0=1, lop1=17, IG 0.07945]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.102,
          "n": 14,
          "c0": 2,
          "c1": 12,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=14, lop0=2, lop1=12, IG 0.102]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "gain": 0.04152,
          "n": 21,
          "c0": 8,
          "c1": 13,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 3,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=7, lop0=3, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 3,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=6, lop0=3, lop1=3]"
           }
          ],
          "text": "-0.014 < x2 <= 1.538  [n=21, lop0=8, lop1=13, IG 0.04152]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "gain": 0.08988,
          "n": 24,
          "c0": 22,
          "c1": 2,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 9,
            "c0": 8,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=9, lop0=8, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 8,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
           }
          ],
          "text": "x2 > 1.538  [n=24, lop0=22, lop1=2, IG 0.08988]"
         }
        ],
        "text": "x1 > 1.643  [n=77, lop0=33, lop1=44, IG 0.4148]"
       }
      ],
      "text": "x3 <= -1.498  [n=300, lop0=212, lop1=88, IG 0.1967]"
     },
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "range",
       "feature": "x3",
       "low": -1.498,
       "high": -0.0058
      },
      "cond_text": "-1.498 < x3 <= -0.0058",
      "gain": 0.1652,
      "n": 300,
      "c0": 203,
      "c1": 97,
      "children": [
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "le",
         "feature": "x1",
         "threshold": -1.543
        },
        "cond_text": "x1 <= -1.543",
        "gain": 0.01766,
        "n": 82,
        "c0": 72,
        "c1": 10,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.07601,
          "n": 21,
          "c0": 18,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 6,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
           }
          ],
          "text": "x2 <= -1.517  [n=21, lop0=18, lop1=3, IG 0.07601]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.2137,
          "n": 21,
          "c0": 17,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 8,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 9,
            "c0": 6,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=9, lop0=6, lop1=3]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=21, lop0=17, lop1=4, IG 0.2137]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "gain": 0.04904,
          "n": 22,
          "c0": 20,
          "c1": 2,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 10,
            "c0": 9,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=10, lop0=9, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           }
          ],
          "text": "-0.014 < x2 <= 1.538  [n=22, lop0=20, lop1=2, IG 0.04904]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "gain": 0.07945,
          "n": 18,
          "c0": 17,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 6,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=7, lop0=6, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           }
          ],
          "text": "x2 > 1.538  [n=18, lop0=17, lop1=1, IG 0.07945]"
         }
        ],
        "text": "x1 <= -1.543  [n=82, lop0=72, lop1=10, IG 0.01766]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "range",
         "feature": "x1",
         "low": -1.543,
         "high": -0.03625
        },
        "cond_text": "-1.543 < x1 <= -0.03625",
        "gain": 0.106,
        "n": 71,
        "c0": 64,
        "c1": 7,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.2111,
          "n": 18,
          "c0": 15,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 6,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=4, lop0=2, lop1=2]"
           }
          ],
          "text": "x2 <= -1.517  [n=18, lop0=15, lop1=3, IG 0.2111]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.03946,
          "n": 18,
          "c0": 14,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=18, lop0=14, lop1=4, IG 0.03946]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 15,
          "c0": 15,
          "c1": 0,
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "text": "-0.014 < x2 <= 1.538  =>  LA: lop 0  [n=15, lop0=15, lop1=0]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 20,
          "c0": 20,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "text": "x2 > 1.538  =>  LA: lop 0  [n=20, lop0=20, lop1=0]"
         }
        ],
        "text": "-1.543 < x1 <= -0.03625  [n=71, lop0=64, lop1=7, IG 0.106]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "range",
         "feature": "x1",
         "low": -0.03625,
         "high": 1.643
        },
        "cond_text": "-0.03625 < x1 <= 1.643",
        "gain": 0.231,
        "n": 67,
        "c0": 29,
        "c1": 38,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.3117,
          "n": 13,
          "c0": 2,
          "c1": 11,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 0,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           }
          ],
          "text": "x2 <= -1.517  [n=13, lop0=2, lop1=11, IG 0.3117]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.1568,
          "n": 20,
          "c0": 6,
          "c1": 14,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 8,
            "c0": 2,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=8, lop0=2, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=20, lop0=6, lop1=14, IG 0.1568]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "gain": 0.06569,
          "n": 25,
          "c0": 12,
          "c1": 13,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 5,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=8, lop0=5, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 3,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=7, lop0=3, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 2,
            "c1": 5,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=7, lop0=2, lop1=5]"
           }
          ],
          "text": "-0.014 < x2 <= 1.538  [n=25, lop0=12, lop1=13, IG 0.06569]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 9,
          "c0": 9,
          "c1": 0,
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "text": "x2 > 1.538  =>  LA: lop 0  [n=9, lop0=9, lop1=0]"
         }
        ],
        "text": "-0.03625 < x1 <= 1.643  [n=67, lop0=29, lop1=38, IG 0.231]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "gt",
         "feature": "x1",
         "threshold": 1.643
        },
        "cond_text": "x1 > 1.643",
        "gain": 0.3378,
        "n": 80,
        "c0": 38,
        "c1": 42,
        "children": [
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": -1.517
          },
          "cond_text": "x2 <= -1.517",
          "gain": 0.003702,
          "n": 20,
          "c0": 4,
          "c1": 16,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           }
          ],
          "text": "x2 <= -1.517  [n=20, lop0=4, lop1=16, IG 0.003702]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -1.517,
           "high": -0.014
          },
          "cond_text": "-1.517 < x2 <= -0.014",
          "gain": 0.2195,
          "n": 21,
          "c0": 4,
          "c1": 17,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 0,
            "c1": 7,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 3,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=7, lop0=3, lop1=4]"
           }
          ],
          "text": "-1.517 < x2 <= -0.014  [n=21, lop0=4, lop1=17, IG 0.2195]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "range",
           "feature": "x2",
           "low": -0.014,
           "high": 1.538
          },
          "cond_text": "-0.014 < x2 <= 1.538",
          "gain": 0.1852,
          "n": 18,
          "c0": 10,
          "c1": 8,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 5,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=7, lop0=5, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 3,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=5, lop0=3, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           }
          ],
          "text": "-0.014 < x2 <= 1.538  [n=18, lop0=10, lop1=8, IG 0.1852]"
         },
         {
          "leaf": false,
          "feature": "x2",
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.538
          },
          "cond_text": "x2 > 1.538",
          "gain": 0.1043,
          "n": 21,
          "c0": 20,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 5,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 7,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=7, lop0=7, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           }
          ],
          "text": "x2 > 1.538  [n=21, lop0=20, lop1=1, IG 0.1043]"
         }
        ],
        "text": "x1 > 1.643  [n=80, lop0=38, lop1=42, IG 0.3378]"
       }
      ],
      "text": "-1.498 < x3 <= -0.0058  [n=300, lop0=203, lop1=97, IG 0.1652]"
     },
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "range",
       "feature": "x3",
       "low": -0.0058,
       "high": 1.508
      },
      "cond_text": "-0.0058 < x3 <= 1.508",
      "gain": 0.07174,
      "n": 301,
      "c0": 185,
      "c1": 116,
      "children": [
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "le",
         "feature": "x2",
         "threshold": -1.517
        },
        "cond_text": "x2 <= -1.517",
        "gain": 0.3292,
        "n": 84,
        "c0": 37,
        "c1": 47,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.3357,
          "n": 16,
          "c0": 10,
          "c1": 6,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           }
          ],
          "text": "x1 <= -1.543  [n=16, lop0=10, lop1=6, IG 0.3357]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "gain": 0.08388,
          "n": 22,
          "c0": 19,
          "c1": 3,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 6,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 6,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=7, lop0=6, lop1=1]"
           }
          ],
          "text": "-1.543 < x1 <= -0.03625  [n=22, lop0=19, lop1=3, IG 0.08388]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.04272,
          "n": 26,
          "c0": 7,
          "c1": 19,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 3,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=7, lop0=3, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 2,
            "c1": 5,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=7, lop0=2, lop1=5]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=26, lop0=7, lop1=19, IG 0.04272]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.1487,
          "n": 20,
          "c0": 1,
          "c1": 19,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 0,
            "c1": 6,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 8,
            "c0": 0,
            "c1": 8,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=8, lop0=0, lop1=8]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           }
          ],
          "text": "x1 > 1.643  [n=20, lop0=1, lop1=19, IG 0.1487]"
         }
        ],
        "text": "x2 <= -1.517  [n=84, lop0=37, lop1=47, IG 0.3292]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "range",
         "feature": "x2",
         "low": -1.517,
         "high": -0.014
        },
        "cond_text": "-1.517 < x2 <= -0.014",
        "gain": 0.178,
        "n": 79,
        "c0": 48,
        "c1": 31,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.183,
          "n": 26,
          "c0": 22,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 6,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=6, lop0=6, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 3,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=5, lop0=3, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 7,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=7, lop0=7, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 6,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=8, lop0=6, lop1=2]"
           }
          ],
          "text": "x1 <= -1.543  [n=26, lop0=22, lop1=4, IG 0.183]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "gain": 0.03647,
          "n": 23,
          "c0": 16,
          "c1": 7,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 4,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=6, lop0=4, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 4,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=7, lop0=4, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           }
          ],
          "text": "-1.543 < x1 <= -0.03625  [n=23, lop0=16, lop1=7, IG 0.03647]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.5465,
          "n": 15,
          "c0": 7,
          "c1": 8,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=15, lop0=7, lop1=8, IG 0.5465]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.03762,
          "n": 15,
          "c0": 3,
          "c1": 12,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           }
          ],
          "text": "x1 > 1.643  [n=15, lop0=3, lop1=12, IG 0.03762]"
         }
        ],
        "text": "-1.517 < x2 <= -0.014  [n=79, lop0=48, lop1=31, IG 0.178]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "range",
         "feature": "x2",
         "low": -0.014,
         "high": 1.538
        },
        "cond_text": "-0.014 < x2 <= 1.538",
        "gain": 0.1843,
        "n": 69,
        "c0": 41,
        "c1": 28,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.1104,
          "n": 17,
          "c0": 16,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 4,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=4, lop0=4, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 5,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           }
          ],
          "text": "x1 <= -1.543  [n=17, lop0=16, lop1=1, IG 0.1104]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "gain": 0.18,
          "n": 16,
          "c0": 8,
          "c1": 8,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 2,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=2, lop0=2, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 3,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=5, lop0=3, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 2,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=6, lop0=2, lop1=4]"
           }
          ],
          "text": "-1.543 < x1 <= -0.03625  [n=16, lop0=8, lop1=8, IG 0.18]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.2479,
          "n": 17,
          "c0": 11,
          "c1": 6,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 3,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=5, lop0=3, lop1=2]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=17, lop0=11, lop1=6, IG 0.2479]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.03184,
          "n": 19,
          "c0": 6,
          "c1": 13,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 8,
            "c0": 2,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=8, lop0=2, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           }
          ],
          "text": "x1 > 1.643  [n=19, lop0=6, lop1=13, IG 0.03184]"
         }
        ],
        "text": "-0.014 < x2 <= 1.538  [n=69, lop0=41, lop1=28, IG 0.1843]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "gt",
         "feature": "x2",
         "threshold": 1.538
        },
        "cond_text": "x2 > 1.538",
        "gain": 0.107,
        "n": 69,
        "c0": 59,
        "c1": 10,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.06321,
          "n": 19,
          "c0": 12,
          "c1": 7,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 5,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=7, lop0=5, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 5,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=7, lop0=5, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=2, lop0=1, lop1=1]"
           }
          ],
          "text": "x1 <= -1.543  [n=19, lop0=12, lop1=7, IG 0.06321]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "gain": 0.1981,
          "n": 7,
          "c0": 6,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 2,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=2, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           }
          ],
          "text": "-1.543 < x1 <= -0.03625  [n=7, lop0=6, lop1=1, IG 0.1981]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.07662,
          "n": 25,
          "c0": 24,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 6,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=7, lop0=6, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 7,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=7, lop0=7, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 8,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=25, lop0=24, lop1=1, IG 0.07662]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.109,
          "n": 18,
          "c0": 17,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 0,
            "c0": 0,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=0, lop0=0, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 4,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=5, lop0=4, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 10,
            "c0": 10,
            "c1": 0,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=10, lop0=10, lop1=0]"
           }
          ],
          "text": "x1 > 1.643  [n=18, lop0=17, lop1=1, IG 0.109]"
         }
        ],
        "text": "x2 > 1.538  [n=69, lop0=59, lop1=10, IG 0.107]"
       }
      ],
      "text": "-0.0058 < x3 <= 1.508  [n=301, lop0=185, lop1=116, IG 0.07174]"
     },
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "gt",
       "feature": "x3",
       "threshold": 1.508
      },
      "cond_text": "x3 > 1.508",
      "gain": 0.1301,
      "n": 299,
      "c0": 62,
      "c1": 237,
      "children": [
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "le",
         "feature": "x2",
         "threshold": -1.517
        },
        "cond_text": "x2 <= -1.517",
        "gain": 0.06896,
        "n": 65,
        "c0": 4,
        "c1": 61,
        "children": [
         {
          "leaf": false,
          "feature": "x4",
          "cond": {
           "type": "le",
           "feature": "x4",
           "threshold": -1.489
          },
          "cond_text": "x4 <= -1.489",
          "gain": 0.2434,
          "n": 16,
          "c0": 3,
          "c1": 13,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 1,
            "c1": 3,
            "cond": {
             "type": "le",
             "feature": "x1",
             "threshold": -1.543
            },
            "cond_text": "x1 <= -1.543",
            "text": "x1 <= -1.543  =>  LA: lop 1  [n=4, lop0=1, lop1=3]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 0,
            "c1": 5,
            "cond": {
             "type": "range",
             "feature": "x1",
             "low": -1.543,
             "high": -0.03625
            },
            "cond_text": "-1.543 < x1 <= -0.03625",
            "text": "-1.543 < x1 <= -0.03625  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 2,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x1",
             "low": -0.03625,
             "high": 1.643
            },
            "cond_text": "-0.03625 < x1 <= 1.643",
            "text": "-0.03625 < x1 <= 1.643  =>  LA: lop 1  [n=4, lop0=2, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x1",
             "threshold": 1.643
            },
            "cond_text": "x1 > 1.643",
            "text": "x1 > 1.643  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           }
          ],
          "text": "x4 <= -1.489  [n=16, lop0=3, lop1=13, IG 0.2434]"
         },
         {
          "leaf": false,
          "feature": "x4",
          "cond": {
           "type": "range",
           "feature": "x4",
           "low": -1.489,
           "high": -0.01115
          },
          "cond_text": "-1.489 < x4 <= -0.01115",
          "gain": 0.08629,
          "n": 25,
          "c0": 1,
          "c1": 24,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 0,
            "c1": 6,
            "cond": {
             "type": "le",
             "feature": "x1",
             "threshold": -1.543
            },
            "cond_text": "x1 <= -1.543",
            "text": "x1 <= -1.543  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 0,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x1",
             "low": -1.543,
             "high": -0.03625
            },
            "cond_text": "-1.543 < x1 <= -0.03625",
            "text": "-1.543 < x1 <= -0.03625  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 0,
            "c1": 7,
            "cond": {
             "type": "range",
             "feature": "x1",
             "low": -0.03625,
             "high": 1.643
            },
            "cond_text": "-0.03625 < x1 <= 1.643",
            "text": "-0.03625 < x1 <= 1.643  =>  LA: lop 1  [n=7, lop0=0, lop1=7]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "gt",
             "feature": "x1",
             "threshold": 1.643
            },
            "cond_text": "x1 > 1.643",
            "text": "x1 > 1.643  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           }
          ],
          "text": "-1.489 < x4 <= -0.01115  [n=25, lop0=1, lop1=24, IG 0.08629]"
         },
         {
          "leaf": true,
          "label": 1,
          "n": 14,
          "c0": 0,
          "c1": 14,
          "cond": {
           "type": "range",
           "feature": "x4",
           "low": -0.01115,
           "high": 1.526
          },
          "cond_text": "-0.01115 < x4 <= 1.526",
          "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=14, lop0=0, lop1=14]"
         },
         {
          "leaf": true,
          "label": 1,
          "n": 10,
          "c0": 0,
          "c1": 10,
          "cond": {
           "type": "gt",
           "feature": "x4",
           "threshold": 1.526
          },
          "cond_text": "x4 > 1.526",
          "text": "x4 > 1.526  =>  LA: lop 1  [n=10, lop0=0, lop1=10]"
         }
        ],
        "text": "x2 <= -1.517  [n=65, lop0=4, lop1=61, IG 0.06896]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "range",
         "feature": "x2",
         "low": -1.517,
         "high": -0.014
        },
        "cond_text": "-1.517 < x2 <= -0.014",
        "gain": 0.05543,
        "n": 77,
        "c0": 7,
        "c1": 70,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.1352,
          "n": 19,
          "c0": 2,
          "c1": 17,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 0,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           }
          ],
          "text": "x1 <= -1.543  [n=19, lop0=2, lop1=17, IG 0.1352]"
         },
         {
          "leaf": true,
          "label": 1,
          "n": 21,
          "c0": 0,
          "c1": 21,
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "text": "-1.543 < x1 <= -0.03625  =>  LA: lop 1  [n=21, lop0=0, lop1=21]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.06088,
          "n": 22,
          "c0": 4,
          "c1": 18,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 8,
            "c0": 2,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=8, lop0=2, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=22, lop0=4, lop1=18, IG 0.06088]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.1127,
          "n": 15,
          "c0": 1,
          "c1": 14,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 0,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 0,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 0,
            "c1": 6,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=6, lop0=0, lop1=6]"
           }
          ],
          "text": "x1 > 1.643  [n=15, lop0=1, lop1=14, IG 0.1127]"
         }
        ],
        "text": "-1.517 < x2 <= -0.014  [n=77, lop0=7, lop1=70, IG 0.05543]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "range",
         "feature": "x2",
         "low": -0.014,
         "high": 1.538
        },
        "cond_text": "-0.014 < x2 <= 1.538",
        "gain": 0.1523,
        "n": 80,
        "c0": 12,
        "c1": 68,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.1134,
          "n": 14,
          "c0": 1,
          "c1": 13,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 1,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=5, lop0=1, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 5,
            "c0": 0,
            "c1": 5,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=5, lop0=0, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           }
          ],
          "text": "x1 <= -1.543  [n=14, lop0=1, lop1=13, IG 0.1134]"
         },
         {
          "leaf": true,
          "label": 1,
          "n": 27,
          "c0": 0,
          "c1": 27,
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "text": "-1.543 < x1 <= -0.03625  =>  LA: lop 1  [n=27, lop0=0, lop1=27]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.1228,
          "n": 15,
          "c0": 2,
          "c1": 13,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 0,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=2, lop0=0, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 1,
            "c1": 2,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=3, lop0=1, lop1=2]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=15, lop0=2, lop1=13, IG 0.1228]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.0703,
          "n": 24,
          "c0": 9,
          "c1": 15,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 10,
            "c0": 3,
            "c1": 7,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=10, lop0=3, lop1=7]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 2,
            "c1": 4,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=6, lop0=2, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 1,
            "c0": 0,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=1, lop0=0, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 4,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=7, lop0=4, lop1=3]"
           }
          ],
          "text": "x1 > 1.643  [n=24, lop0=9, lop1=15, IG 0.0703]"
         }
        ],
        "text": "-0.014 < x2 <= 1.538  [n=80, lop0=12, lop1=68, IG 0.1523]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "gt",
         "feature": "x2",
         "threshold": 1.538
        },
        "cond_text": "x2 > 1.538",
        "gain": 0.4569,
        "n": 77,
        "c0": 39,
        "c1": 38,
        "children": [
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": -1.543
          },
          "cond_text": "x1 <= -1.543",
          "gain": 0.09214,
          "n": 18,
          "c0": 3,
          "c1": 15,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 2,
            "c0": 1,
            "c1": 1,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=2, lop0=1, lop1=1]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 7,
            "c0": 1,
            "c1": 6,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=7, lop0=1, lop1=6]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 3,
            "c0": 0,
            "c1": 3,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=3, lop0=0, lop1=3]"
           }
          ],
          "text": "x1 <= -1.543  [n=18, lop0=3, lop1=15, IG 0.09214]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -1.543,
           "high": -0.03625
          },
          "cond_text": "-1.543 < x1 <= -0.03625",
          "gain": 0.274,
          "n": 20,
          "c0": 2,
          "c1": 18,
          "children": [
           {
            "leaf": true,
            "label": 1,
            "n": 4,
            "c0": 0,
            "c1": 4,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 1  [n=4, lop0=0, lop1=4]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 6,
            "c0": 1,
            "c1": 5,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 1  [n=6, lop0=1, lop1=5]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 1,
            "n": 9,
            "c0": 0,
            "c1": 9,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 1  [n=9, lop0=0, lop1=9]"
           }
          ],
          "text": "-1.543 < x1 <= -0.03625  [n=20, lop0=2, lop1=18, IG 0.274]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "range",
           "feature": "x1",
           "low": -0.03625,
           "high": 1.643
          },
          "cond_text": "-0.03625 < x1 <= 1.643",
          "gain": 0.1059,
          "n": 23,
          "c0": 19,
          "c1": 4,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 3,
            "c1": 2,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=5, lop0=3, lop1=2]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 5,
            "c0": 5,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=5, lop0=5, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 6,
            "c0": 5,
            "c1": 1,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=6, lop0=5, lop1=1]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 7,
            "c0": 6,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=7, lop0=6, lop1=1]"
           }
          ],
          "text": "-0.03625 < x1 <= 1.643  [n=23, lop0=19, lop1=4, IG 0.1059]"
         },
         {
          "leaf": false,
          "feature": "x1",
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 1.643
          },
          "cond_text": "x1 > 1.643",
          "gain": 0.1345,
          "n": 16,
          "c0": 15,
          "c1": 1,
          "children": [
           {
            "leaf": true,
            "label": 0,
            "n": 8,
            "c0": 8,
            "c1": 0,
            "cond": {
             "type": "le",
             "feature": "x4",
             "threshold": -1.489
            },
            "cond_text": "x4 <= -1.489",
            "text": "x4 <= -1.489  =>  LA: lop 0  [n=8, lop0=8, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 3,
            "c0": 3,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -1.489,
             "high": -0.01115
            },
            "cond_text": "-1.489 < x4 <= -0.01115",
            "text": "-1.489 < x4 <= -0.01115  =>  LA: lop 0  [n=3, lop0=3, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 1,
            "c0": 1,
            "c1": 0,
            "cond": {
             "type": "range",
             "feature": "x4",
             "low": -0.01115,
             "high": 1.526
            },
            "cond_text": "-0.01115 < x4 <= 1.526",
            "text": "-0.01115 < x4 <= 1.526  =>  LA: lop 0  [n=1, lop0=1, lop1=0]"
           },
           {
            "leaf": true,
            "label": 0,
            "n": 4,
            "c0": 3,
            "c1": 1,
            "cond": {
             "type": "gt",
             "feature": "x4",
             "threshold": 1.526
            },
            "cond_text": "x4 > 1.526",
            "text": "x4 > 1.526  =>  LA: lop 0  [n=4, lop0=3, lop1=1]"
           }
          ],
          "text": "x1 > 1.643  [n=16, lop0=15, lop1=1, IG 0.1345]"
         }
        ],
        "text": "x2 > 1.538  [n=77, lop0=39, lop1=38, IG 0.4569]"
       }
      ],
      "text": "x3 > 1.508  [n=299, lop0=62, lop1=237, IG 0.1301]"
     }
    ],
    "text": "GOC: tach theo x3  [n=1200, lop0=662, lop1=538, IG 0.1223]"
   }
  },
  "pruned": {
   "meta": {
    "name": "CART + cat tia",
    "params": "cost-complexity, alpha=0.01133 (chon tren 20% train lam tap xac thuc)",
    "nodes": 11,
    "leaves": 6,
    "depth": 3
   },
   "root": {
    "leaf": false,
    "feature": "x3",
    "cond": {
     "type": "all",
     "feature": "x3"
    },
    "n": 1200,
    "c0": 662,
    "c1": 538,
    "children": [
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "le",
       "feature": "x3",
       "threshold": 1.134
      },
      "cond_text": "x3 <= 1.134 (Dung)",
      "gain": 0.1301,
      "n": 844,
      "c0": 580,
      "c1": 264,
      "children": [
       {
        "leaf": true,
        "label": 0,
        "n": 487,
        "c0": 441,
        "c1": 46,
        "cond": {
         "type": "le",
         "feature": "x1",
         "threshold": 0.4039
        },
        "cond_text": "x1 <= 0.4039 (Dung)",
        "text": "x1 <= 0.4039 (Dung)  =>  LA: lop 0  [n=487, lop0=441, lop1=46]"
       },
       {
        "leaf": false,
        "feature": "x1",
        "cond": {
         "type": "gt",
         "feature": "x1",
         "threshold": 0.4039
        },
        "cond_text": "x1 > 0.4039 (Sai)",
        "gain": 0.3196,
        "n": 357,
        "c0": 139,
        "c1": 218,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 241,
          "c0": 27,
          "c1": 214,
          "cond": {
           "type": "le",
           "feature": "x2",
           "threshold": 1.05
          },
          "cond_text": "x2 <= 1.05 (Dung)",
          "text": "x2 <= 1.05 (Dung)  =>  LA: lop 1  [n=241, lop0=27, lop1=214]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 116,
          "c0": 112,
          "c1": 4,
          "cond": {
           "type": "gt",
           "feature": "x2",
           "threshold": 1.05
          },
          "cond_text": "x2 > 1.05 (Sai)",
          "text": "x2 > 1.05 (Sai)  =>  LA: lop 0  [n=116, lop0=112, lop1=4]"
         }
        ],
        "text": "x1 > 0.4039 (Sai)  [n=357, lop0=139, lop1=218, giam Gini 0.3196]"
       }
      ],
      "text": "x3 <= 1.134 (Dung)  [n=844, lop0=580, lop1=264, giam Gini 0.1301]"
     },
     {
      "leaf": false,
      "feature": "x3",
      "cond": {
       "type": "gt",
       "feature": "x3",
       "threshold": 1.134
      },
      "cond_text": "x3 > 1.134 (Sai)",
      "gain": 0.08879,
      "n": 356,
      "c0": 82,
      "c1": 274,
      "children": [
       {
        "leaf": true,
        "label": 1,
        "n": 233,
        "c0": 18,
        "c1": 215,
        "cond": {
         "type": "le",
         "feature": "x2",
         "threshold": 1.045
        },
        "cond_text": "x2 <= 1.045 (Dung)",
        "text": "x2 <= 1.045 (Dung)  =>  LA: lop 1  [n=233, lop0=18, lop1=215]"
       },
       {
        "leaf": false,
        "feature": "x2",
        "cond": {
         "type": "gt",
         "feature": "x2",
         "threshold": 1.045
        },
        "cond_text": "x2 > 1.045 (Sai)",
        "gain": 0.3268,
        "n": 123,
        "c0": 64,
        "c1": 59,
        "children": [
         {
          "leaf": true,
          "label": 1,
          "n": 65,
          "c0": 9,
          "c1": 56,
          "cond": {
           "type": "le",
           "feature": "x1",
           "threshold": 0.3997
          },
          "cond_text": "x1 <= 0.3997 (Dung)",
          "text": "x1 <= 0.3997 (Dung)  =>  LA: lop 1  [n=65, lop0=9, lop1=56]"
         },
         {
          "leaf": true,
          "label": 0,
          "n": 58,
          "c0": 55,
          "c1": 3,
          "cond": {
           "type": "gt",
           "feature": "x1",
           "threshold": 0.3997
          },
          "cond_text": "x1 > 0.3997 (Sai)",
          "text": "x1 > 0.3997 (Sai)  =>  LA: lop 0  [n=58, lop0=55, lop1=3]"
         }
        ],
        "text": "x2 > 1.045 (Sai)  [n=123, lop0=64, lop1=59, giam Gini 0.3268]"
       }
      ],
      "text": "x3 > 1.134 (Sai)  [n=356, lop0=82, lop1=274, giam Gini 0.08879]"
     }
    ],
    "text": "GOC: tach theo x3  [n=1200, lop0=662, lop1=538, giam Gini 0.0871]"
   }
  }
 },
 "stats_student": [
  {
   "phien_ban": "CART",
   "so_nut": "107",
   "so_la": "54",
   "do_sau": "12",
   "acc_train": "1.0000",
   "acc_test": "0.8200",
   "xay_ms": "0.4706",
   "du_doan_us": "4.36",
   "tn": "61",
   "fp": "11",
   "fn": "7",
   "tp": "21",
   "tham_so": "Gini, maxDepth=khong gioi han, minSplit=2, minLeaf=1"
  },
  {
   "phien_ban": "ID3",
   "so_nut": "137",
   "so_la": "103",
   "do_sau": "4",
   "acc_train": "0.9575",
   "acc_test": "0.8900",
   "xay_ms": "0.1559",
   "du_doan_us": "1.87",
   "tn": "68",
   "fp": "4",
   "fn": "7",
   "tp": "21",
   "tham_so": "Entropy, 4 nhom/dac trung (phan vi)"
  },
  {
   "phien_ban": "CART + cat tia",
   "so_nut": "7",
   "so_la": "4",
   "do_sau": "3",
   "acc_train": "0.9450",
   "acc_test": "0.9400",
   "xay_ms": "0.9282",
   "du_doan_us": "1.06",
   "tn": "72",
   "fp": "0",
   "fn": "6",
   "tp": "22",
   "tham_so": "cost-complexity, alpha=0.007031 (chon tren 20% train lam tap xac thuc)"
  }
 ],
 "stats_03": [
  {
   "phien_ban": "CART",
   "so_nut": "285",
   "so_la": "143",
   "do_sau": "17",
   "acc_train": "1.0000",
   "acc_test": "0.8533",
   "xay_ms": "2.9082",
   "du_doan_us": "25.60",
   "tn": "144",
   "fp": "22",
   "fn": "22",
   "tp": "112",
   "tham_so": "Gini, maxDepth=khong gioi han, minSplit=2, minLeaf=1"
  },
  {
   "phien_ban": "ID3",
   "so_nut": "301",
   "so_la": "226",
   "do_sau": "4",
   "acc_train": "0.8533",
   "acc_test": "0.8067",
   "xay_ms": "0.6089",
   "du_doan_us": "8.10",
   "tn": "139",
   "fp": "27",
   "fn": "31",
   "tp": "103",
   "tham_so": "Entropy, 4 nhom/dac trung (phan vi)"
  },
  {
   "phien_ban": "CART + cat tia",
   "so_nut": "11",
   "so_la": "6",
   "do_sau": "3",
   "acc_train": "0.9108",
   "acc_test": "0.9167",
   "xay_ms": "6.8219",
   "du_doan_us": "5.26",
   "tn": "155",
   "fp": "11",
   "fn": "14",
   "tp": "120",
   "tham_so": "cost-complexity, alpha=0.01133 (chon tren 20% train lam tap xac thuc)"
  }
 ]
};
