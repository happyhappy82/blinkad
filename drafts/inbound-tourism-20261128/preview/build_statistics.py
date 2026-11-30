#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Render a deterministic, exportable statistical table and zero-based chart."""
from pathlib import Path
import json
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.font_manager import FontProperties


def main():
    root = Path(__file__).resolve().parent.parent
    data = json.loads((root / "assets/japan-october-comparison-v1.json").read_text())
    previous, current = data["previous"], data["current"]
    assert current - previous == data["increase"]
    assert round((current / previous - 1) * 100, 1) == data["yoy_pct"]
    font = FontProperties(fname="/System/Library/Fonts/AppleSDGothicNeo.ttc")
    plt.rcParams["axes.unicode_minus"] = False
    ink, muted, purple, line = "#252231", "#686372", "#6036BD", "#E9E4F0"
    fig = plt.figure(figsize=(10, 8.2), dpi=180, facecolor="white")

    def text(x, y, value, size=16, color=ink, **kwargs):
        return fig.text(x, y, value, fontsize=size, fontproperties=font,
                        color=color, **kwargs)

    text(.07, .94, "BLINKAD  /  2026년 10월 관광 통계", 12, muted)
    text(.07, .873, "10월 일본인 방한객 비교", 27)
    text(.07, .80, "전년 동월 대비", 17, muted)
    text(.93, .793, "+21.6%", 34, purple, ha="right")

    ax = fig.add_axes([.22, .43, .66, .29])
    ax.barh([1, 0], [previous, current], height=.43,
            color=["#CFC5E4", purple], zorder=3)
    ax.set_xlim(0, 440000)
    ax.set_ylim(-.65, 1.7)
    ax.set_yticks([1, 0], ["2025년 10월", "2026년 10월"],
                  fontproperties=font, fontsize=16, color=ink)
    ax.set_xticks([0, 100000, 200000, 300000, 400000],
                  ["0", "10만", "20만", "30만", "40만"],
                  fontproperties=font, fontsize=12, color=muted)
    ax.tick_params(axis="both", length=0, pad=12)
    ax.xaxis.grid(True, color=line, zorder=0)
    for spine in ax.spines.values():
        spine.set_visible(False)
    for y, number in [(1, previous), (0, current)]:
        ax.text(number + 8000, y, f"{number:,}", va="center",
                fontsize=18, fontproperties=font, color=ink)

    table_ax = fig.add_axes([.07, .145, .86, .205])
    table_ax.axis("off")
    table = table_ax.table(
        cellText=[["2025년 10월", f"{previous:,}명"],
                  ["2026년 10월", f"{current:,}명"]],
        colLabels=["기준 월", "일본인 방한객"],
        cellLoc="left", colLoc="left", bbox=[0, 0, 1, 1],
        colWidths=[.48, .52])
    table.auto_set_font_size(False)
    for (row, col), cell in table.get_celld().items():
        cell.set_edgecolor(line)
        cell.set_linewidth(.7)
        cell.PAD = .1
        cell.set_facecolor("#F6F2FB" if row == 0 else "white")
        cell.get_text().set_fontproperties(font)
        cell.get_text().set_fontsize(16)
        cell.get_text().set_color(purple if row == 2 else ink)

    text(.07, .097, "1년 전 같은 달보다 68,295명 증가", 18, purple)
    text(.07, .049, "출처: 한국관광공사, 2026년 10월 한국관광통계 · 2026.11.25 공표", 10, muted)
    text(.93, .049, "단위: 명", 10, muted, ha="right")
    output = root / "assets/japan-october-comparison-v1.png"
    fig.savefig(output, dpi=180, facecolor="white")
    plt.close(fig)
    print(json.dumps({"output": str(output), "pixels": [1800, 1476],
                      "baseline": 0, "data": data}, ensure_ascii=False))


if __name__ == "__main__":
    main()
