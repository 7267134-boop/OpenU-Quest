#!/usr/bin/env python3
"""
OpenU Quest ETL Packager
חולץ אוטומטית פרקים, תתי-פרקים, כרטיסיות 3D ושאלות אמריקאיות מתוך אתרי הסיכום ב-HTML
ומייצר קובצי *.quest.json ו-*.deck.json מודולריים.
"""
import json
from pathlib import Path
from bs4 import BeautifulSoup

def convert_chapter_html(html_file: str, course_id: str = "20594_os", chapter_num: int = 1):
    p = Path(html_file)
    soup = BeautifulSoup(p.read_text(encoding="utf-8"), "html.parser")
    title = soup.title.get_text(strip=True) if soup.title else f"Chapter {chapter_num}"
    subchapters = []
    for i, tab in enumerate(soup.select(".tab-content"), start=1):
        h = tab.find(["h1", "h2", "h3"])
        sub_title = h.get_text(strip=True) if h else f"{chapter_num}.{i}"
        cards = [b.get_text(" ", strip=True) for b in tab.select(".concept-box, .thought-box, .tip-box")]
        subchapters.append({
            "subchapterId": f"{chapter_num}.{i}",
            "title": sub_title,
            "xpReward": 50,
            "studyCards": cards[:5]
        })
    return {"courseId": course_id, "chapterId": chapter_num, "title": title, "subchapters": subchapters}

if __name__ == "__main__":
    print("Ready to package OpenU HTML summaries into Quest JSONs!")
