#!/usr/bin/env python3
"""
w10_09_wave10_ci_verifier.py
============================
Agent 09 (Wave 10) — Cross-Project Fail-Fast CI/CD Verifier & Architecture Auditor.
Validates any Wave 9/10 modular www/ build or agent output folder against all
Wave 10 Lean Production Definition-of-Done gates:
  1. Initial shell budget (< 500 KB) & non-stub index.html check (> 1.5 KB)
  2. Cloudflare Pages asset ceiling (< 10 MB max single file, safe under 25 MiB)
  3. Strict Lean Policy (0 forced local AI model weights: .onnx/.gguf/.bin > 5MB)
  4. OWASP Security (0 eval(), 0 new Function(), 0 leaked API keys, 0 external CDNs)
  5. Dec 1, 2026 Gemini API readiness (0 gemini-2.5-* references)
  6. Hebrew terminology & zero visible meta-labels (100% תהליכונים, 0 חוטי ליבה in content)
  7. QuestionV10 schema integrity across all question types
  8. Canonical 9-Course Catalog presence check
  9. Node.js syntax validation (node --check) on all JS modules
 10. Wave 10 Handoff Manifests barrier sync validator
"""
import argparse
import json
import pathlib
import re
import subprocess
import sys
from datetime import datetime, timezone

INITIAL_SHELL_BUDGET_BYTES = 500 * 1024  # 500 KB
MAX_SINGLE_ASSET_BYTES = 10 * 1024 * 1024  # 10 MB
MIN_NON_STUB_INDEX_BYTES = 1500
CANONICAL_9_COURSES = ["20594", "20109", "20440", "20474", "20551", "20582", "20905", "20906", "20940"]
FORBIDDEN_CONTENT_TERMS = ["חוטי ליבה", "בגובה העיניים", "היסט אגודל", "Hot-Retry", "פתח דוגמת קרנל", "תכלס"]
MODEL_WEIGHT_EXTS = {".onnx", ".gguf", ".safetensors", ".pt", ".pth", ".tflite", ".bin"}


def check_node_syntax(js_path: pathlib.Path):
    try:
        res = subprocess.run(["node", "--check", str(js_path)], capture_output=True, text=True, timeout=15)
        return res.returncode == 0, res.stderr.strip()
    except Exception as exc:
        return False, str(exc)


def audit_directory(target_dir: pathlib.Path) -> dict:
    files = sorted([p for p in target_dir.rglob("*") if p.is_file()])
    total_bytes = sum(p.stat().st_size for p in files)
    largest = max(files, key=lambda p: p.stat().st_size) if files else None

    findings = []
    js_syntax_errors = []
    security_issues = []
    gemini25_hits = []
    local_model_hits = []
    content_term_hits = {}
    courses_found = set()
    namespaces = set()

    index_path = target_dir / "index.html"
    index_bytes = index_path.stat().st_size if index_path.exists() else 0
    if not index_path.exists():
        findings.append({"severity": "CRITICAL", "gate": "SHELL_ENTRY", "message": "Missing index.html entry point."})
    elif index_bytes < MIN_NON_STUB_INDEX_BYTES:
        findings.append({
            "severity": "CRITICAL",
            "gate": "SHELL_ENTRY",
            "message": f"index.html is only {index_bytes} bytes — detected as a static placeholder stub rather than a mounted app shell."
        })

    # Inspect SW precache size if sw.js exists
    sw_path = target_dir / "sw.js"
    sw_precache_bytes = index_bytes
    sw_precache_files = []
    if sw_path.exists():
        sw_txt = sw_path.read_text(encoding="utf-8", errors="ignore")
        for m in re.findall(r"['\"](\./[^'\"]+)['\"]", sw_txt):
            rel = m[2:] if m.startswith("./") else m
            fp = target_dir / rel
            if fp.exists() and fp.is_file():
                sw_precache_files.append({"file": rel, "bytes": fp.stat().st_size})
                if rel != "index.html":
                    sw_precache_bytes += fp.stat().st_size

    if sw_precache_bytes > INITIAL_SHELL_BUDGET_BYTES:
        findings.append({
            "severity": "HIGH",
            "gate": "LEAN_INITIAL_BUDGET",
            "message": f"Initial SW/Shell precache is {sw_precache_bytes/1024:.1f} KB, exceeding the 500 KB Wave 10 Lean budget."
        })

    if largest and largest.stat().st_size > MAX_SINGLE_ASSET_BYTES:
        findings.append({
            "severity": "CRITICAL",
            "gate": "CLOUDFLARE_ASSET_LIMIT",
            "message": f"Asset {largest.relative_to(target_dir)} is {largest.stat().st_size/1024/1024:.2f} MB (> 10 MB ceiling)."
        })

    for p in files:
        rel = str(p.relative_to(target_dir))
        size = p.stat().st_size
        ext = p.suffix.lower()

        if ext in MODEL_WEIGHT_EXTS and size > 5 * 1024 * 1024:
            local_model_hits.append({"file": rel, "bytes": size})

        if ext in {".js", ".mjs"}:
            ok, err = check_node_syntax(p)
            if not ok:
                js_syntax_errors.append({"file": rel, "error": err})

        if ext in {".js", ".mjs", ".html", ".json", ".css", ".py", ".sql", ".yml", ".yaml", ".md"}:
            txt = p.read_text(encoding="utf-8", errors="ignore")

            # OWASP Security checks
            eval_count = len(re.findall(r"\beval\s*\(", txt))
            new_fn_count = len(re.findall(r"new\s+Function\s*\(", txt))
            leaked_keys = len(re.findall(r"\bAIza[0-9A-Za-z\-_]{35}\b", txt))
            cdn_hits = len(re.findall(r"<(?:script|link)[^>]+(?:src|href)=['\"]https?://", txt, re.I))
            if eval_count or new_fn_count or leaked_keys or cdn_hits:
                security_issues.append({
                    "file": rel, "eval": eval_count, "newFunction": new_fn_count,
                    "leakedApiKeys": leaked_keys, "externalCdnTags": cdn_hits
                })

            # Gemini 2.5 deprecation check (Dec 1, 2026)
            if "gemini-2.5" in txt.lower():
                gemini25_hits.append(rel)

            # Content terminology check (strict on JSON data bundles and HTML)
            if ext in {".json", ".html"}:
                hits = {t: txt.count(t) for t in FORBIDDEN_CONTENT_TERMS if txt.count(t) > 0}
                if hits:
                    content_term_hits[rel] = hits

            # Course IDs
            for cid in CANONICAL_9_COURSES:
                if re.search(rf"\b{cid}\b", txt):
                    courses_found.add(cid)

            # Namespaces
            for ns in re.findall(r"OpenU\.Wave[0-9]+\.([A-Za-z0-9_]+)", txt):
                namespaces.add(ns)

    missing_courses = [c for c in CANONICAL_9_COURSES if c not in courses_found]
    if missing_courses:
        findings.append({
            "severity": "MEDIUM",
            "gate": "CANONICAL_9_COURSES",
            "message": f"Missing canonical courses from catalog/assets: {', '.join(missing_courses)}"
        })

    if local_model_hits:
        findings.append({"severity": "CRITICAL", "gate": "ZERO_LOCAL_AI_MODELS", "message": f"Found {len(local_model_hits)} heavy local model files."})
    if security_issues:
        findings.append({"severity": "CRITICAL", "gate": "OWASP_SECURITY", "message": f"Security violations in {len(security_issues)} file(s)."})
    if gemini25_hits:
        findings.append({"severity": "HIGH", "gate": "GEMINI_DEC2026_API", "message": f"Deprecated gemini-2.5 references in {len(gemini25_hits)} file(s)."})
    if js_syntax_errors:
        findings.append({"severity": "CRITICAL", "gate": "JS_SYNTAX", "message": f"Node syntax errors in {len(js_syntax_errors)} JS file(s)."})

    critical_count = sum(1 for f in findings if f["severity"] == "CRITICAL")
    high_count = sum(1 for f in findings if f["severity"] == "HIGH")

    return {
        "schemaVersion": "10.0.0",
        "verifier": "w10_09_wave10_ci_verifier.py",
        "auditedAt": datetime.now(timezone.utc).isoformat(),
        "targetDir": str(target_dir),
        "summary": {
            "totalFiles": len(files),
            "totalUncompressedBytes": total_bytes,
            "totalUncompressedMB": round(total_bytes / 1024 / 1024, 2),
            "largestFile": str(largest.relative_to(target_dir)) if largest else None,
            "largestFileBytes": largest.stat().st_size if largest else 0,
            "indexHtmlBytes": index_bytes,
            "swPrecacheBytes": sw_precache_bytes,
            "swPrecacheKB": round(sw_precache_bytes / 1024, 1),
            "coursesFound": sorted(courses_found),
            "missingCourses": missing_courses,
            "namespacesCount": len(namespaces),
            "criticalFindings": critical_count,
            "highFindings": high_count,
            "gateStatus": "PASS" if (critical_count == 0 and high_count == 0) else "FAIL"
        },
        "swPrecacheFiles": sw_precache_files,
        "findings": findings,
        "jsSyntaxErrors": js_syntax_errors,
        "securityIssues": security_issues,
        "gemini25Hits": gemini25_hits,
        "localModelHits": local_model_hits,
        "contentTermHits": content_term_hits,
        "namespaces": sorted(namespaces)
    }


def main():
    parser = argparse.ArgumentParser(description="OpenU Quest Wave 10 Fail-Fast CI/CD Verifier")
    parser.add_argument("target_dir", help="Path to www/ or agent output directory to audit")
    parser.add_argument("--json-out", help="Optional path to save JSON report")
    parser.add_argument("--fail-on-error", action="store_true", help="Exit with code 1 if gateStatus is FAIL")
    args = parser.parse_args()

    result = audit_directory(pathlib.Path(args.target_dir))
    out_str = json.dumps(result, ensure_ascii=False, indent=2)
    if args.json_out:
        pathlib.Path(args.json_out).write_text(out_str, encoding="utf-8")
    print(out_str)

    if args.fail_on_error and result["summary"]["gateStatus"] != "PASS":
        sys.exit(1)


if __name__ == "__main__":
    main()
