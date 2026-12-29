#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Chuyen 3 file cay_*.txt do chuong trinh C++ xuat ra thanh demo/trees.js
de web demo (index.html) ve duong di du doan.

Cach dung:
    python3 demo/export_trees.py
"""
import re
import sys
import json
import pathlib

COUNT_RE = re.compile(r"\[n=(\d+),\s*lop0=(\d+),\s*lop1=(\d+)(?:,\s*([^\]]+))?\]")
LEAF_RE = re.compile(r"LA:\s*lop\s*([01])")


def parse_condition(text, kind):
    text = text.strip()
    # CART: bo hau to "(Dung)" / "(Sai)"
    if kind == "CART":
        text = re.sub(r"\s*\((Dung|Sai)\)\s*$", "", text).strip()
    # ID3: (moi gia tri)
    m = re.match(r"^([A-Za-z0-9_]+)\s*\(moi gia tri\)$", text)
    if m:
        return {"type": "all", "feature": m.group(1)}
    # range: a < f <= b
    m = re.match(r"^([-0-9.eE]+)\s*<\s*([A-Za-z0-9_]+)\s*<=\s*([-0-9.eE]+)$", text)
    if m:
        return {"type": "range", "feature": m.group(2),
                "low": float(m.group(1)), "high": float(m.group(3))}
    # f <= t  /  f > t
    m = re.match(r"^([A-Za-z0-9_]+)\s*(<=|>)\s*([-0-9.eE]+)$", text)
    if m:
        return {"type": "le" if m.group(2) == "<=" else "gt",
                "feature": m.group(1), "threshold": float(m.group(3))}
    return {"type": "all", "feature": text}


def parse_tree_file(path, kind):
    text = pathlib.Path(path).read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()

    meta = {"name": path.stem, "params": "", "nodes": 0, "leaves": 0, "depth": 0}
    root = None
    stack = []  # stack[d] = node o do sau d (root la d = -1? ta dung d tuong doi)

    for raw in lines:
        line = raw.rstrip()
        if not line.strip():
            continue
        if line.startswith("==="):
            m = re.match(r"===\s*Cay\s+(.+?)\s*\((.*)\)\s*===", line)
            if m:
                meta["name"] = m.group(1).strip()
                meta["params"] = m.group(2).strip()
            continue
        if line.startswith("So nut:"):
            m = re.search(r"So nut:\s*(\d+)\s*\|\s*so la:\s*(\d+)\s*\|\s*do sau:\s*(\d+)", line)
            if m:
                meta["nodes"], meta["leaves"], meta["depth"] = map(int, m.groups())
            continue

        # Root leaf
        if line.startswith("GOC LA LA:"):
            lf = LEAF_RE.search(line)
            cnt = COUNT_RE.search(line)
            c = tuple(map(int, cnt.groups()[:3])) if cnt else (0, 0, 0)
            root = {
                "leaf": True,
                "label": int(lf.group(1)) if lf else 0,
                "n": c[0], "c0": c[1], "c1": c[2],
                "text": line.strip(),
            }
            continue

        # Root internal
        if line.startswith("GOC:"):
            m = re.match(r"GOC:\s*tach theo\s+([A-Za-z0-9_]+)", line)
            fname = m.group(1) if m else "?"
            cnt = COUNT_RE.search(line)
            c = tuple(map(int, cnt.groups()[:3])) if cnt else (0, 0, 0)
            root = {
                "leaf": False,
                "feature": fname,
                "cond": {"type": "all", "feature": fname},
                "n": c[0], "c0": c[1], "c1": c[2],
                "children": [],
                "text": line.strip(),
            }
            stack = [root]
            continue

        if root is None:
            continue

        # Xac dinh do sau thut le: dem cac nhom 4 ky tu "|   " hoac "    "
        depth = 0
        rest = line
        while rest.startswith("|   ") or rest.startswith("    "):
            depth += 1
            rest = rest[4:]
        if rest.startswith("|-- "):
            rest = rest[4:]
        elif rest.startswith("`-- "):
            rest = rest[4:]
        else:
            continue

        # Tach dieu kien va phan con lai
        is_leaf = "=>  LA:" in rest or "=> LA:" in rest
        if is_leaf:
            cond_text = rest.split("=>")[0].strip()
        elif "  [" in rest:
            cond_text = rest.split("  [")[0].strip()
        else:
            cond_text = rest.strip()

        cond = parse_condition(cond_text, kind)
        cnt = COUNT_RE.search(rest)
        c = tuple(map(int, cnt.groups()[:3])) if cnt else (0, 0, 0)
        gain_m = re.search(r"(?:giam Gini|IG)\s+([-0-9.eE]+)", rest)
        gain = float(gain_m.group(1)) if gain_m else None

        if is_leaf:
            lf = LEAF_RE.search(rest)
            node = {
                "leaf": True,
                "label": int(lf.group(1)) if lf else 0,
                "n": c[0], "c0": c[1], "c1": c[2],
                "cond": cond,
                "cond_text": cond_text,
                "text": rest.strip(),
            }
        else:
            node = {
                "leaf": False,
                "feature": cond.get("feature"),
                "cond": cond,
                "cond_text": cond_text,
                "gain": gain,
                "n": c[0], "c0": c[1], "c1": c[2],
                "children": [],
                "text": rest.strip(),
            }

        # Gan vao cha o stack[depth-1] (neu depth == 0 thi cha la root)
        parent = root if depth == 0 else stack[depth - 1]
        parent["children"].append(node)

        if not is_leaf:
            # cap nhat stack de node nay la cha cho cac dong sau
            stack = stack[:depth + 1]
            if len(stack) <= depth:
                stack.extend([None] * (depth + 1 - len(stack)))
            stack[depth] = node

    return {"meta": meta, "root": root}


def main():
    base = pathlib.Path("ket_qua/ung_dung")
    out = pathlib.Path("demo/trees.js")
    data = {"student": {}, "tree03": {}}

    # Du lieu ung dung sinh vien
    for key, fname, kind in [
        ("cart", "cay_cart.txt", "CART"),
        ("id3", "cay_id3.txt", "ID3"),
        ("pruned", "cay_cart_cat_tia.txt", "CART"),
    ]:
        p = base / fname
        if p.exists():
            data["student"][key] = parse_tree_file(p, kind)
        else:
            print(f"[Canh bao] Khong thay {p}")

    # Du lieu de 03_Tree (neu co)
    base03 = pathlib.Path("ket_qua/03_Tree")
    for key, fname, kind in [
        ("cart", "cay_cart.txt", "CART"),
        ("id3", "cay_id3.txt", "ID3"),
        ("pruned", "cay_cart_cat_tia.txt", "CART"),
    ]:
        p = base03 / fname
        if p.exists():
            data["tree03"][key] = parse_tree_file(p, kind)

    # Thong ke tu so_sanh.csv
    def read_csv_stats(path):
        rows = []
        p = pathlib.Path(path)
        if not p.exists():
            return rows
        lines = p.read_text(encoding="utf-8").splitlines()
        if not lines:
            return rows
        header = [h.strip() for h in lines[0].split(",")]
        for ln in lines[1:]:
            if not ln.strip():
                continue
            parts = []
            cur = ""
            inq = False
            for ch in ln:
                if ch == '"':
                    inq = not inq
                elif ch == ',' and not inq:
                    parts.append(cur.strip())
                    cur = ""
                else:
                    cur += ch
            parts.append(cur.strip())
            if len(parts) >= len(header):
                rows.append(dict(zip(header, parts)))
        return rows

    data["stats_student"] = read_csv_stats("ket_qua/ung_dung/so_sanh.csv")
    data["stats_03"] = read_csv_stats("ket_qua/03_Tree/so_sanh.csv")

    out.write_text("window.TREES_DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print("Da ghi", out)
    print("  student:", list(data["student"].keys()))
    print("  tree03 :", list(data["tree03"].keys()))
    if data["stats_student"]:
        print("  stats_student:", [r.get("phien_ban") for r in data["stats_student"]])


if __name__ == "__main__":
    main()
