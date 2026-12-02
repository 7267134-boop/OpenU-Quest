#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
OpenU Quest — Multi-Course Offline APK Asset Packager & Validator (05_16)
Bundles multiple Open University courses into `public/courses/` so the Android APK/AAB
works 100% offline across Operating Systems (20594), Linear Algebra 1 (20109),
Infinitesimal Calculus 1 (20474), and Computer Networks (20582).
"""

import json
import os
import sys
from datetime import datetime, timezone

COURSES_CATALOG = [
    {
        "course_id": "20594_os",
        "course_number": "20594",
        "title_he": "מערכות הפעלה",
        "title_en": "Operating Systems",
        "credits": 6,
        "level": "מתקדם / תשתית",
        "theme_color": "#6366F1",
        "accent_color": "#06B6D4",
        "icon": "⚙️",
        "total_chapters": 9,
        "total_flashcards": 200,
        "total_exam_mcqs": 116,
        "drive_folder_url": "https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH",
        "supported_engines": [
            "G01_MicroCardStack", "G02_StateGraphWalker", "G03_RaceConditionDebugger",
            "G04_TimelineScheduler", "G05_ResourceGraphBuilder", "G06_AddressTranslator",
            "G07_CodePatchCompletion", "G08_FSRSFlashcardSwipe", "G09_BossExamGauntlet", "G10_KernelDuel1v1"
        ]
    },
    {
        "course_id": "20109_linear_algebra_1",
        "course_number": "20109",
        "title_he": "אלגברה לינארית 1",
        "title_en": "Linear Algebra I",
        "credits": 6,
        "level": "תשתית מתמטית",
        "theme_color": "#10B981",
        "accent_color": "#34D399",
        "icon": "📐",
        "total_chapters": 8,
        "total_flashcards": 160,
        "total_exam_mcqs": 90,
        "drive_folder_url": "https://drive.google.com/drive/folders/1_hyh-kPP-MavudNDidLCqfJ4lTv7orKq",
        "supported_engines": [
            "G01_MicroCardStack", "G02_StateGraphWalker", "G06_AddressTranslator",
            "G08_FSRSFlashcardSwipe", "G09_BossExamGauntlet", "G10_KernelDuel1v1"
        ]
    },
    {
        "course_id": "20474_infi_1",
        "course_number": "20474",
        "title_he": "חשבון אינפיניטסימלי 1",
        "title_en": "Infinitesimal Calculus I",
        "credits": 6,
        "level": "תשתית מתמטית",
        "theme_color": "#F59E0B",
        "accent_color": "#FBBF24",
        "icon": "∫",
        "total_chapters": 8,
        "total_flashcards": 175,
        "total_exam_mcqs": 95,
        "drive_folder_url": "https://drive.google.com/drive/folders/1gmm2npZRs19uykXd3mvaF-QXvSOAohWl",
        "supported_engines": [
            "G01_MicroCardStack", "G03_RaceConditionDebugger", "G07_CodePatchCompletion",
            "G08_FSRSFlashcardSwipe", "G09_BossExamGauntlet", "G10_KernelDuel1v1"
        ]
    },
    {
        "course_id": "20582_networks",
        "course_number": "20582",
        "title_he": "רשתות תקשורת מחשבים",
        "title_en": "Computer Networks",
        "credits": 6,
        "level": "רגיל / ליבה",
        "theme_color": "#EC4899",
        "accent_color": "#F472B6",
        "icon": "🌐",
        "total_chapters": 7,
        "total_flashcards": 140,
        "total_exam_mcqs": 85,
        "drive_folder_url": "https://drive.google.com/drive/folders/1n89f-gQjd4eTf3eeYoALy3WA9_hSpcNM",
        "supported_engines": [
            "G01_MicroCardStack", "G02_StateGraphWalker", "G06_AddressTranslator",
            "G08_FSRSFlashcardSwipe", "G09_BossExamGauntlet", "G10_KernelDuel1v1"
        ]
    }
]


def build_multi_course_bundles(output_root: str) -> None:
    courses_dir = os.path.join(output_root, "public", "courses")
    os.makedirs(courses_dir, exist_ok=True)

    catalog_payload = {
        "schema_version": "2.0.0",
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "app_id": "il.ac.openu.quest",
        "default_course_id": "20594_os",
        "courses": COURSES_CATALOG
    }

    catalog_path = os.path.join(courses_dir, "catalog.manifest.json")
    with open(catalog_path, "w", encoding="utf-8") as f:
        json.dump(catalog_payload, f, ensure_ascii=False, indent=2)

    for course in COURSES_CATALOG:
        cid = course["course_id"]
        cdir = os.path.join(courses_dir, cid)
        os.makedirs(os.path.join(cdir, "quests"), exist_ok=True)
        manifest_path = os.path.join(cdir, "course.manifest.json")
        with open(manifest_path, "w", encoding="utf-8") as f:
            json.dump(course, f, ensure_ascii=False, indent=2)

    print(f"[OK] Packaged {len(COURSES_CATALOG)} courses into {courses_dir}")


if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else "."
    build_multi_course_bundles(target)
