"""
Generate crisp, human-designed developer UI dashboard mockups for portfolio projects.
Resolution: 1600x1000 (16:10 aspect ratio).
Clean macOS window chrome, real metrics, dark mode, high-end SaaS typography and styling.
"""

import os
import math
from PIL import Image, ImageDraw, ImageFont

OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "assets", "projects")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Fonts
FONTS_DIR = "C:/Windows/Fonts"
def get_font(name, size):
    path = os.path.join(FONTS_DIR, name)
    if os.path.exists(path):
        try:
            return ImageFont.truetype(path, size)
        except Exception:
            pass
    return ImageFont.load_default()

font_ui_bold = lambda s: get_font("segoeuib.ttf", s)
font_ui_reg = lambda s: get_font("segoeui.ttf", s)
font_mono = lambda s: get_font("consola.ttf", s)
font_mono_b = lambda s: get_font("consolab.ttf", s)

def draw_window_frame(draw, width, height, title, subtitle="", app_icon_color=(56, 189, 248), bg_color=(13, 17, 23), bar_color=(22, 27, 34)):
    # Outer background
    draw.rectangle([0, 0, width, height], fill=bg_color)
    
    # Top title bar
    bar_h = 56
    draw.rectangle([0, 0, width, bar_h], fill=bar_color)
    draw.line([0, bar_h, width, bar_h], fill=(48, 54, 61), width=1)
    
    # Window controls (macOS style dots)
    dots = [
        (26, 28, (255, 95, 87)),   # Red
        (48, 28, (255, 189, 46)),  # Yellow
        (70, 28, (39, 201, 63))    # Green
    ]
    for x, y, c in dots:
        draw.ellipse([x - 7, y - 7, x + 7, y + 7], fill=c)
        
    # App Logo / Title
    f_title = font_ui_bold(17)
    f_sub = font_mono(13)
    draw.rectangle([110, 18, 126, 34], fill=app_icon_color)
    draw.text((136, 18), title, font=f_title, fill=(240, 246, 252))
    
    if subtitle:
        draw.text((136 + int(draw.textlength(title, font=f_title)) + 14, 21), f"/  {subtitle}", font=f_sub, fill=(139, 148, 158))
        
    # Top right status badge
    draw.rounded_rectangle([width - 240, 14, width - 24, 42], radius=14, fill=(33, 38, 45), outline=(48, 54, 61))
    draw.ellipse([width - 224, 24, width - 214, 34], fill=(34, 197, 94))
    draw.text((width - 204, 20), "SYSTEM OPERATIONAL", font=font_mono_b(11), fill=(187, 247, 208))

def draw_sidebar(draw, width, height, active_idx=0, items=None, accent=(45, 212, 191)):
    if items is None:
        items = ["Overview", "Analytics", "Models", "Pipelines", "Logs", "Settings"]
    
    side_w = 240
    draw.rectangle([0, 56, side_w, height], fill=(18, 22, 30))
    draw.line([side_w, 56, side_w, height], fill=(36, 42, 54), width=1)
    
    f_label = font_ui_reg(14)
    f_section = font_mono(11)
    
    draw.text((28, 80), "WORKSPACE / CONSOLE", font=f_section, fill=(100, 116, 139))
    
    y = 110
    for i, item in enumerate(items):
        is_active = (i == active_idx)
        if is_active:
            draw.rounded_rectangle([16, y - 6, side_w - 16, y + 32], radius=8, fill=(30, 41, 59), outline=(45, 212, 191), width=1)
            draw.rectangle([16, y + 2, 20, y + 24], fill=accent)
            draw.text((36, y + 4), item, font=font_ui_bold(14), fill=(248, 250, 252))
        else:
            draw.text((36, y + 4), item, font=f_label, fill=(148, 163, 184))
        y += 48
        
    # Bottom user/version info
    draw.line([20, height - 70, side_w - 20, height - 70], fill=(36, 42, 54), width=1)
    draw.ellipse([26, height - 52, 50, height - 28], fill=(51, 65, 85))
    draw.text((33, height - 48), "CP", font=font_mono_b(12), fill=(226, 232, 240))
    draw.text((60, height - 52), "Chathuka P.", font=font_ui_bold(13), fill=(226, 232, 240))
    draw.text((60, height - 34), "Engineer v2.4.0", font=font_mono(11), fill=(100, 116, 139))
    return side_w

# -------------------------------------------------------------
# 1. Decision Simulator AI
# -------------------------------------------------------------
def gen_decision_simulator():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (11, 15, 25))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "Decision-Simulator-AI", "Cognitive Multi-Agent Simulator", (168, 85, 247))
    side_w = draw_sidebar(draw, w, h, active_idx=1, items=["Simulation Hub", "Agent Telemetry", "Bias Analysis", "Decision Graph", "Heuristics", "Audit Logs"], accent=(168, 85, 247))
    
    # Header stats row
    cw = (w - side_w - 80) // 3
    stats = [
        ("ACTIVE AGENTS", "12 Agents", "+3 Parallel Instances", (34, 197, 94)),
        ("COGNITIVE BIAS INDEX", "0.082", "Low Systematic Skew", (168, 85, 247)),
        ("DECISION CONVERGENCE", "98.74%", "Optimal Equilibrium", (56, 189, 248))
    ]
    for i, (title, val, sub, col) in enumerate(stats):
        x1 = side_w + 30 + i * (cw + 16)
        x2 = x1 + cw
        draw.rounded_rectangle([x1, 80, x2, 175], radius=12, fill=(19, 24, 38), outline=(36, 45, 66))
        draw.text((x1 + 20, 96), title, font=font_mono(12), fill=(148, 163, 184))
        draw.text((x1 + 20, 120), val, font=font_ui_bold(26), fill=(248, 250, 252))
        draw.text((x1 + 20, 152), sub, font=font_ui_reg(12), fill=col)

    # Main Left Panel: Neural Decision Graph Visualizer
    panel1_x1 = side_w + 30
    panel1_x2 = side_w + 30 + int((w - side_w - 76) * 0.58)
    draw.rounded_rectangle([panel1_x1, 195, panel1_x2, h - 30], radius=14, fill=(17, 22, 34), outline=(36, 45, 66))
    draw.text((panel1_x1 + 24, 215), "MULTI-AGENT COGNITIVE PROBABILITY MAPPING", font=font_mono_b(13), fill=(168, 85, 247))
    
    # Graph nodes & connections
    nodes = [
        (panel1_x1 + 100, 360, "Agent A: Rational", (59, 130, 246)),
        (panel1_x1 + 100, 560, "Agent B: Risk-Averse", (236, 72, 153)),
        (panel1_x1 + 350, 460, "Mediator Hub (Gemini LLM)", (168, 85, 247)),
        (panel1_x1 + 600, 340, "Hypothesis Alpha (P=0.86)", (34, 197, 94)),
        (panel1_x1 + 600, 580, "Hypothesis Beta (P=0.14)", (234, 179, 8)),
    ]
    # Draw connections
    for n1 in [nodes[0], nodes[1]]:
        draw.line([n1[0], n1[1], nodes[2][0], nodes[2][1]], fill=(71, 85, 105), width=2)
    for n2 in [nodes[3], nodes[4]]:
        draw.line([nodes[2][0], nodes[2][1], n2[0], n2[1]], fill=(71, 85, 105), width=2)
        
    for nx, ny, label, color in nodes:
        draw.rounded_rectangle([nx - 90, ny - 32, nx + 90, ny + 32], radius=10, fill=(24, 31, 48), outline=color, width=2)
        draw.ellipse([nx - 74, ny - 8, nx - 58, ny + 8], fill=color)
        draw.text((nx - 48, ny - 8), label[:18], font=font_ui_bold(12), fill=(241, 245, 249))

    # Real-time console log at bottom of left panel
    draw.rounded_rectangle([panel1_x1 + 20, 690, panel1_x2 - 20, h - 50], radius=8, fill=(10, 13, 20), outline=(30, 38, 54))
    draw.text((panel1_x1 + 32, 704), "$ simulation.run(iterations=2500, temperature=0.35, eval_biases=True)", font=font_mono(12), fill=(56, 189, 248))
    draw.text((panel1_x1 + 32, 728), "[INFO] Evaluated Loss-Aversion heuristic: 0.041 delta", font=font_mono(12), fill=(148, 163, 184))
    draw.text((panel1_x1 + 32, 750), "[INFO] Confirmation bias threshold passed: p-value < 0.001", font=font_mono(12), fill=(187, 247, 208))
    draw.text((panel1_x1 + 32, 772), "[SUCCESS] Optimal cognitive consensus reached in 1.42s", font=font_mono(12), fill=(74, 222, 128))

    # Right Panel: Cognitive Bias Telemetry
    p2_x1 = panel1_x2 + 16
    p2_x2 = w - 30
    draw.rounded_rectangle([p2_x1, 195, p2_x2, h - 30], radius=14, fill=(17, 22, 34), outline=(36, 45, 66))
    draw.text((p2_x1 + 24, 215), "BIAS SPECTRUM TELEMETRY", font=font_mono_b(13), fill=(241, 245, 249))
    
    biases = [
        ("Confirmation Bias", 0.18, (34, 197, 94)),
        ("Anchoring Effect", 0.32, (56, 189, 248)),
        ("Framing Vulnerability", 0.12, (34, 197, 94)),
        ("Loss Aversion Skew", 0.54, (234, 179, 8)),
        ("Sunk Cost Fallacy", 0.08, (34, 197, 94)),
        ("Overconfidence Index", 0.24, (56, 189, 248))
    ]
    by = 265
    for b_name, b_pct, b_col in biases:
        draw.text((p2_x1 + 24, by), b_name, font=font_ui_reg(13), fill=(226, 232, 240))
        draw.text((p2_x2 - 80, by), f"{int(b_pct * 100)}%", font=font_mono_b(13), fill=b_col)
        # Bar track
        draw.rounded_rectangle([p2_x1 + 24, by + 24, p2_x2 - 24, by + 34], radius=5, fill=(30, 39, 58))
        draw.rounded_rectangle([p2_x1 + 24, by + 24, p2_x1 + 24 + int((p2_x2 - p2_x1 - 48) * b_pct), by + 34], radius=5, fill=b_col)
        by += 64

    # Save
    out_path = os.path.join(OUTPUT_DIR, "project_decision_simulator.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 2. BooKlink Book Club Platform
# -------------------------------------------------------------
def gen_booklink():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (15, 20, 30))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "BooKlink Club", "Reading Communities & Catalog Engine", (45, 212, 191), bg_color=(12, 17, 26), bar_color=(20, 26, 38))
    side_w = draw_sidebar(draw, w, h, active_idx=0, items=["Community Hub", "Reading Shelves", "Book Catalog", "Discussion Circles", "Challenges", "Analytics"], accent=(45, 212, 191))
    
    # Top Search & Action Bar
    draw.rounded_rectangle([side_w + 30, 75, side_w + 580, 115], radius=10, fill=(22, 29, 44), outline=(42, 54, 76))
    draw.text((side_w + 50, 86), "Search titles, authors, ISBNs, or community clubs...", font=font_ui_reg(13), fill=(100, 116, 139))
    
    draw.rounded_rectangle([w - 220, 75, w - 30, 115], radius=10, fill=(45, 212, 191))
    draw.text((w - 188, 86), "+ New Reading Club", font=font_ui_bold(13), fill=(12, 17, 26))

    # Books showcase grid (Top Shelf)
    shelf_x1 = side_w + 30
    shelf_x2 = w - 30
    draw.rounded_rectangle([shelf_x1, 140, shelf_x2, 480], radius=14, fill=(18, 24, 38), outline=(36, 48, 70))
    draw.text((shelf_x1 + 24, 160), "CURRENT COMMUNITY READING PICKS & PROGRESS", font=font_mono_b(13), fill=(45, 212, 191))
    
    books = [
        ("Neuromancer", "William Gibson", "Cyberpunk", "84% Read", 0.84, (56, 189, 248)),
        ("Clean Architecture", "Robert C. Martin", "Software Eng", "62% Read", 0.62, (168, 85, 247)),
        ("Designing Data-Intensive Apps", "Martin Kleppmann", "Distributed Sys", "91% Read", 0.91, (34, 197, 94)),
        ("Thinking, Fast and Slow", "Daniel Kahneman", "Behavioral", "45% Read", 0.45, (245, 158, 11)),
    ]
    
    bw = (shelf_x2 - shelf_x1 - 100) // 4
    for i, (btitle, bauthor, bgenre, bprog, bpct, bcolor) in enumerate(books):
        bx1 = shelf_x1 + 24 + i * (bw + 20)
        bx2 = bx1 + bw
        # Book mock card
        draw.rounded_rectangle([bx1, 200, bx2, 450], radius=10, fill=(26, 34, 52), outline=(48, 62, 88))
        # Book spine visual
        draw.rounded_rectangle([bx1 + 14, 214, bx2 - 14, 330], radius=8, fill=(35, 45, 68), outline=bcolor, width=1)
        draw.text((bx1 + 26, 230), bgenre.upper(), font=font_mono(10), fill=bcolor)
        draw.text((bx1 + 26, 254), btitle[:18], font=font_ui_bold(14), fill=(241, 245, 249))
        draw.text((bx1 + 26, 280), bauthor[:18], font=font_ui_reg(12), fill=(148, 163, 184))
        
        # Progress bar
        draw.text((bx1 + 14, 350), "Group Completion", font=font_ui_reg(11), fill=(148, 163, 184))
        draw.text((bx2 - 70, 350), bprog, font=font_mono_b(11), fill=(241, 245, 249))
        draw.rounded_rectangle([bx1 + 14, 372, bx2 - 14, 382], radius=5, fill=(40, 52, 76))
        draw.rounded_rectangle([bx1 + 14, 372, bx1 + 14 + int((bw - 28) * bpct), 382], radius=5, fill=bcolor)
        
        # Active discussion pill
        draw.rounded_rectangle([bx1 + 14, 400, bx2 - 14, 432], radius=6, fill=(20, 27, 42))
        draw.text((bx1 + 24, 408), "28 members online", font=font_mono(11), fill=(45, 212, 191))

    # Bottom Split: Live Discussions & Stats
    d_w = int((w - side_w - 76) * 0.62)
    # Left: Discussions
    draw.rounded_rectangle([shelf_x1, 505, shelf_x1 + d_w, h - 30], radius=14, fill=(18, 24, 38), outline=(36, 48, 70))
    draw.text((shelf_x1 + 24, 525), "LIVE READER DISCUSSIONS & NOTES", font=font_mono_b(13), fill=(241, 245, 249))
    
    posts = [
        ("Sarah Jenkins", "Chapter 4: Partitioning Strategies", "The consensus trade-offs discussed in Kleppmann's book align perfectly with DynamoDB's consistency model.", "12m ago"),
        ("Alex Mercer", "Gibson's Sprawl Trilogy Concept", "Notice how the construct of cyberspace was envisioned before the public web even existed in early 80s.", "34m ago"),
        ("Devon Cross", "Clean Arch / Boundaries Discussion", "Dependency inversion between application core and database schemas saved our microservice refactor.", "1h ago"),
    ]
    py = 565
    for author, topic, snippet, time_ago in posts:
        draw.rounded_rectangle([shelf_x1 + 20, py, shelf_x1 + d_w - 20, py + 95], radius=8, fill=(24, 32, 48), outline=(40, 52, 74))
        draw.text((shelf_x1 + 36, py + 12), author, font=font_ui_bold(13), fill=(45, 212, 191))
        draw.text((shelf_x1 + 180, py + 14), topic, font=font_mono(11), fill=(226, 232, 240))
        draw.text((shelf_x1 + d_w - 100, py + 14), time_ago, font=font_mono(11), fill=(100, 116, 139))
        draw.text((shelf_x1 + 36, py + 40), snippet[:95] + "...", font=font_ui_reg(12), fill=(148, 163, 184))
        py += 110

    # Right: Reading stats
    rx1 = shelf_x1 + d_w + 16
    rx2 = w - 30
    draw.rounded_rectangle([rx1, 505, rx2, h - 30], radius=14, fill=(18, 24, 38), outline=(36, 48, 70))
    draw.text((rx1 + 24, 525), "PLATFORM METRICS", font=font_mono_b(13), fill=(45, 212, 191))
    
    m_items = [
        ("Total Active Readers", "4,820", "+18% this month"),
        ("Finished Titles", "1,240", "Across 34 clubs"),
        ("Weekly Reading Time", "18,420 hrs", "Avg 4.8 hrs/user"),
    ]
    my = 570
    for m_label, m_val, m_sub in m_items:
        draw.rounded_rectangle([rx1 + 20, my, rx2 - 20, my + 85], radius=8, fill=(24, 32, 48), outline=(40, 52, 74))
        draw.text((rx1 + 34, my + 14), m_label, font=font_ui_reg(12), fill=(148, 163, 184))
        draw.text((rx1 + 34, my + 34), m_val, font=font_ui_bold(22), fill=(248, 250, 252))
        draw.text((rx1 + 34, my + 62), m_sub, font=font_mono(11), fill=(45, 212, 191))
        my += 100

    out_path = os.path.join(OUTPUT_DIR, "project_booklink.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 3. VenomGuard / Snake Venom Classifier
# -------------------------------------------------------------
def gen_snake_classifier():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (10, 14, 20))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "VenomGuard Diagnostics", "Computer Vision Herpetology Classifier", (239, 68, 68), bg_color=(9, 13, 20), bar_color=(17, 24, 36))
    side_w = draw_sidebar(draw, w, h, active_idx=0, items=["Specimen Scan", "Neural Classifier", "Species Database", "Antivenom Protocols", "Dataset Logs", "Diagnostics"], accent=(239, 68, 68))
    
    # Left 60%: High Tech Specimen Viewport
    view_x1 = side_w + 30
    view_x2 = side_w + 30 + int((w - side_w - 76) * 0.58)
    draw.rounded_rectangle([view_x1, 80, view_x2, h - 30], radius=14, fill=(14, 20, 30), outline=(32, 44, 64))
    
    # Header of viewport
    draw.text((view_x1 + 24, 102), "SPECIMEN SCANNER / NEURAL INFERENCE ENGINE", font=font_mono_b(13), fill=(56, 189, 248))
    draw.rounded_rectangle([view_x2 - 170, 94, view_x2 - 24, 126], radius=6, fill=(34, 197, 94, 40), outline=(34, 197, 94))
    draw.text((view_x2 - 156, 102), "PYTORCH CNN ACTIVE", font=font_mono_b(10), fill=(187, 247, 208))
    
    # Viewport center display: Dark diagnostic area with subtle grid lines
    dp_x1 = view_x1 + 20
    dp_y1 = 145
    dp_x2 = view_x2 - 20
    dp_y2 = 620
    draw.rectangle([dp_x1, dp_y1, dp_x2, dp_y2], fill=(7, 10, 16))
    
    # Grid lines
    for gy in range(dp_y1, dp_y2, 50):
        draw.line([dp_x1, gy, dp_x2, gy], fill=(16, 24, 36), width=1)
    for gx in range(dp_x1, dp_x2, 50):
        draw.line([gx, dp_y1, gx, dp_y2], fill=(16, 24, 36), width=1)
        
    # Medical crosshair in center
    cx = (dp_x1 + dp_x2) // 2
    cy = (dp_y1 + dp_y2) // 2
    draw.line([cx - 100, cy, cx + 100, cy], fill=(56, 189, 248), width=1)
    draw.line([cx, cy - 80, cx, cy + 80], fill=(56, 189, 248), width=1)
    draw.ellipse([cx - 40, cy - 40, cx + 40, cy + 40], outline=(56, 189, 248), width=1)
    
    # Bounding Box simulation (Targeting Specimen)
    bb_x1 = cx - 180
    bb_y1 = cy - 130
    bb_x2 = cx + 180
    bb_y2 = cy + 130
    draw.rectangle([bb_x1, bb_y1, bb_x2, bb_y2], outline=(239, 68, 68), width=2)
    
    # Corner brackets on bounding box
    cw_b = 20
    for bx, by in [(bb_x1, bb_y1), (bb_x2, bb_y1), (bb_x1, bb_y2), (bb_x2, bb_y2)]:
        dx = cw_b if bx == bb_x1 else -cw_b
        dy = cw_b if by == bb_y1 else -cw_b
        draw.line([bx, by, bx + dx, by], fill=(239, 68, 68), width=3)
        draw.line([bx, by, bx, by + dy], fill=(239, 68, 68), width=3)
        
    # Tag on bounding box
    draw.rectangle([bb_x1, bb_y1 - 28, bb_x1 + 220, bb_y1], fill=(239, 68, 68))
    draw.text((bb_x1 + 8, bb_y1 - 22), "TARGET: Naja naja (Cobra)", font=font_mono_b(11), fill=(255, 255, 255))
    
    # Viewport telemetry overlay text
    draw.text((dp_x1 + 20, dp_y1 + 18), "FPS: 60.0  |  RES: 1920x1080  |  EXPOSURE: AUTO", font=font_mono(11), fill=(100, 116, 139))
    draw.text((dp_x1 + 20, dp_y2 - 32), "LATENCY: 14.2ms  |  CUDA CORE UTIL: 38%", font=font_mono(11), fill=(100, 116, 139))

    # Bottom of Left Panel: Live Telemetry Stream
    draw.rounded_rectangle([view_x1 + 20, 650, view_x2 - 20, h - 50], radius=8, fill=(10, 14, 22), outline=(26, 36, 52))
    draw.text((view_x1 + 34, 666), "[INFERENCE] Feature Extractor: ResNet-50 / Scale Texture Pattern Matching", font=font_mono(12), fill=(148, 163, 184))
    draw.text((view_x1 + 34, 692), "[DETECTION] Dorsal scales: Keeled pattern verified | Head Morphology: Distinct Hood", font=font_mono(12), fill=(187, 247, 208))
    draw.text((view_x1 + 34, 718), "[ALERT] High Neurotoxic hazard classified with extreme confidence", font=font_mono_b(12), fill=(248, 113, 113))

    # Right Panel: Diagnosis & Medical Protocols
    diag_x1 = view_x2 + 16
    diag_x2 = w - 30
    draw.rounded_rectangle([diag_x1, 80, diag_x2, h - 30], radius=14, fill=(14, 20, 30), outline=(32, 44, 64))
    draw.text((diag_x1 + 24, 102), "DIAGNOSTIC VERDICT", font=font_mono_b(13), fill=(241, 245, 249))
    
    # Big Verdict Card (Red / Warning)
    draw.rounded_rectangle([diag_x1 + 20, 140, diag_x2 - 20, 270], radius=10, fill=(45, 14, 18), outline=(239, 68, 68))
    draw.text((diag_x1 + 36, 156), "CRITICAL CLASSIFICATION", font=font_mono(11), fill=(252, 165, 165))
    draw.text((diag_x1 + 36, 178), "VENOMOUS", font=font_ui_bold(32), fill=(248, 113, 113))
    draw.text((diag_x1 + 36, 225), "Confidence: 98.64%  (Neurotoxic Elapidae)", font=font_mono_b(13), fill=(254, 202, 202))

    # Toxin breakdown
    draw.text((diag_x1 + 24, 300), "PREDICTED TOXIN CONSTITUENTS", font=font_mono_b(12), fill=(148, 163, 184))
    toxins = [
        ("Postsynaptic Neurotoxins", 0.94, (239, 68, 68)),
        ("Cardiotoxins / Cytotoxins", 0.78, (249, 115, 22)),
        ("Phospholipase A2", 0.62, (234, 179, 8)),
    ]
    ty = 330
    for tname, tpct, tcol in toxins:
        draw.text((diag_x1 + 24, ty), tname, font=font_ui_reg(13), fill=(226, 232, 240))
        draw.text((diag_x2 - 70, ty), f"{int(tpct * 100)}%", font=font_mono_b(12), fill=tcol)
        draw.rounded_rectangle([diag_x1 + 24, ty + 22, diag_x2 - 24, ty + 30], radius=4, fill=(28, 38, 54))
        draw.rounded_rectangle([diag_x1 + 24, ty + 22, diag_x1 + 24 + int((diag_x2 - diag_x1 - 48) * tpct), ty + 30], radius=4, fill=tcol)
        ty += 56

    # Immediate First-Aid & Antivenom Protocol
    draw.rounded_rectangle([diag_x1 + 20, ty + 20, diag_x2 - 20, h - 50], radius=10, fill=(20, 28, 42), outline=(40, 56, 80))
    draw.text((diag_x1 + 36, ty + 38), "EMERGENCY CLINICAL PROTOCOL", font=font_mono_b(12), fill=(45, 212, 191))
    draw.text((diag_x1 + 36, ty + 64), "1. Immobilize limb immediately using pressure splint.", font=font_ui_reg(12), fill=(226, 232, 240))
    draw.text((diag_x1 + 36, ty + 88), "2. DO NOT apply arterial tourniquet or incisions.", font=font_ui_reg(12), fill=(248, 113, 113))
    draw.text((diag_x1 + 36, ty + 112), "3. Administer Polyvalent Antivenom (Serum Institute).", font=font_ui_reg(12), fill=(226, 232, 240))
    draw.text((diag_x1 + 36, ty + 136), "4. Monitor respiration; prepare for mechanical vent.", font=font_ui_reg(12), fill=(226, 232, 240))

    out_path = os.path.join(OUTPUT_DIR, "project_snake_classifier.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 4. EmberCrown Cinematic AI Video Studio
# -------------------------------------------------------------
def gen_embercrown():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (14, 14, 18))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "EmberCrown Studios", "AI Generative Cinema & VFX Timeline", (245, 158, 11), bg_color=(12, 12, 16), bar_color=(20, 20, 26))
    side_w = draw_sidebar(draw, w, h, active_idx=2, items=["Media Pool", "Diffusion Gen", "Timeline Editor", "Color Timing", "Neural Audio", "Deliver"], accent=(245, 158, 11))
    
    # Top Split: Left Preview Monitor (16:9 Cinema View) + Right Inspector
    m_w = int((w - side_w - 76) * 0.64)
    mx1 = side_w + 30
    mx2 = mx1 + m_w
    my1 = 75
    my2 = 530
    draw.rounded_rectangle([mx1, my1, mx2, my2], radius=12, fill=(8, 8, 11), outline=(34, 34, 44))
    
    # Cinema Viewport inside monitor
    cx1 = mx1 + 16
    cx2 = mx2 - 16
    cy1 = my1 + 45
    cy2 = my2 - 45
    draw.rectangle([cx1, cy1, cx2, cy2], fill=(4, 4, 6))
    
    # Letterbox aspect ratio lines
    draw.line([cx1, cy1 + 35, cx2, cy1 + 35], fill=(20, 20, 28), width=1)
    draw.line([cx1, cy2 - 35, cx2, cy2 - 35], fill=(20, 20, 28), width=1)
    
    # Center cinematic visual simulation (Atmospheric celestial horizon / flare)
    scx = (cx1 + cx2) // 2
    scy = (cy1 + cy2) // 2
    # Draw luminous celestial glow
    for rad in range(120, 10, -10):
        draw.ellipse([scx - rad*2, scy - rad, scx + rad*2, scy + rad], fill=(int(245 * (rad/120)*0.15), int(158 * (rad/120)*0.1), int(50 * (rad/120)*0.05)))
    draw.ellipse([scx - 40, scy - 40, scx + 40, scy + 40], fill=(255, 230, 180))
    # Horizontal anamorphic lens flare
    draw.line([cx1 + 50, scy, cx2 - 50, scy], fill=(245, 158, 11), width=2)
    draw.line([cx1 + 100, scy - 1, cx2 - 100, scy - 1], fill=(255, 240, 200), width=1)
    
    # Viewport overlays
    draw.text((mx1 + 24, my1 + 16), "REEL_EPISODE_02_4K_60FPS.PRORES  |  TIME: 00:04:18:14", font=font_mono(11), fill=(160, 160, 180))
    draw.rounded_rectangle([mx2 - 110, my1 + 12, mx2 - 20, my1 + 34], radius=4, fill=(245, 158, 11))
    draw.text((mx2 - 96, my1 + 17), "REC 709 HDR", font=font_mono_b(10), fill=(12, 12, 16))

    # Right Inspector: Model & Generation Parameters
    rx1 = mx2 + 16
    rx2 = w - 30
    draw.rounded_rectangle([rx1, my1, rx2, my2], radius=12, fill=(18, 18, 24), outline=(34, 34, 44))
    draw.text((rx1 + 20, my1 + 16), "DIFFUSION ENGINE PARAMS", font=font_mono_b(12), fill=(245, 158, 11))
    
    params = [
        ("Base Model", "Kling 1.5 HD / Runway Gen-3"),
        ("Motion Bucket", "84 (High Cinematic Speed)"),
        ("Camera Trajectory", "Dolly Zoom In + 15 deg Tilt"),
        ("CFG Guidance", "7.5 (Prompt Fidelity)"),
        ("Neural Audio", "ElevenLabs Spatial Voice Model"),
        ("Render Status", "Finished 4K ProRes 422 HQ"),
    ]
    py = my1 + 55
    for plabel, pval in params:
        draw.text((rx1 + 20, py), plabel, font=font_ui_reg(12), fill=(140, 140, 160))
        draw.text((rx1 + 20, py + 18), pval, font=font_mono_b(12), fill=(240, 240, 250))
        draw.line([rx1 + 20, py + 42, rx2 - 20, py + 42], fill=(28, 28, 38), width=1)
        py += 56

    # Bottom Area: Multi-Track Video Timeline Editor
    t_y1 = 550
    t_y2 = h - 30
    draw.rounded_rectangle([side_w + 30, t_y1, w - 30, t_y2], radius=12, fill=(18, 18, 24), outline=(34, 34, 44))
    
    # Timeline ruler
    draw.rectangle([side_w + 30, t_y1, w - 30, t_y1 + 36], fill=(24, 24, 32))
    draw.line([side_w + 30, t_y1 + 36, w - 30, t_y1 + 36], fill=(40, 40, 52), width=1)
    for ti in range(0, 12):
        tx = side_w + 140 + ti * 100
        if tx < w - 60:
            draw.line([tx, t_y1 + 18, tx, t_y1 + 36], fill=(80, 80, 100), width=1)
            draw.text((tx - 15, t_y1 + 4), f"00:0{ti}:00", font=font_mono(10), fill=(140, 140, 160))
            
    # Tracks: V2, V1, A1, A2
    tracks = [
        ("V2 (VFX Flare)", [(140, 380, (245, 158, 11)), (450, 750, (234, 88, 12))]),
        ("V1 (Cinema Cam)", [(140, 600, (59, 130, 246)), (620, 1100, (14, 165, 233))]),
        ("A1 (Dialogue)", [(140, 500, (34, 197, 94)), (520, 980, (16, 185, 129))]),
        ("A2 (Orchestra)", [(140, 1150, (168, 85, 247))]),
    ]
    ty = t_y1 + 48
    for track_name, clips in tracks:
        draw.text((side_w + 42, ty + 12), track_name, font=font_mono_b(11), fill=(160, 160, 180))
        draw.line([side_w + 30, ty + 42, w - 30, ty + 42], fill=(28, 28, 38), width=1)
        for cx1_off, cx2_off, c_col in clips:
            cx_start = side_w + 140 + cx1_off
            cx_end = side_w + 140 + cx2_off
            if cx_end > w - 40: cx_end = w - 40
            draw.rounded_rectangle([cx_start, ty + 4, cx_end, ty + 38], radius=6, fill=c_col, outline=(255, 255, 255, 60))
            # Clip title
            draw.text((cx_start + 10, ty + 12), "Diffusion_Clip_Seq", font=font_mono(10), fill=(255, 255, 255))
        ty += 46

    # Playhead cursor
    playhead_x = side_w + 480
    draw.line([playhead_x, t_y1, playhead_x, t_y2], fill=(239, 68, 68), width=2)
    draw.polygon([(playhead_x - 6, t_y1), (playhead_x + 6, t_y1), (playhead_x, t_y1 + 10)], fill=(239, 68, 68))

    out_path = os.path.join(OUTPUT_DIR, "project_embercrown.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 5. NeuroMatrix RAG Knowledge Agent Hub
# -------------------------------------------------------------
def gen_neuromatrix_rag():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (10, 16, 26))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "NeuroMatrix RAG", "Multi-Vector Enterprise Semantic Agent", (139, 92, 246), bg_color=(9, 14, 24), bar_color=(16, 24, 38))
    side_w = draw_sidebar(draw, w, h, active_idx=1, items=["Vector Index", "Agent Pipelines", "Query Explorer", "Chunk Manager", "Embedding Models", "Metrics"], accent=(139, 92, 246))
    
    # Top KPI Metrics
    cw = (w - side_w - 80) // 3
    stats = [
        ("VECTOR CHUNKS INDEXED", "1,842,910", "Pinecone + Qdrant Clusters", (139, 92, 246)),
        ("QUERY LATENCY (P99)", "38.2 ms", "Hybrid Dense + Sparse Search", (34, 197, 94)),
        ("CONTEXT RELEVANCE (RAGAS)", "0.964", "Faithfulness & Hallucination Guard", (56, 189, 248))
    ]
    for i, (title, val, sub, col) in enumerate(stats):
        x1 = side_w + 30 + i * (cw + 16)
        x2 = x1 + cw
        draw.rounded_rectangle([x1, 75, x2, 170], radius=12, fill=(16, 23, 38), outline=(32, 44, 68))
        draw.text((x1 + 20, 92), title, font=font_mono(12), fill=(148, 163, 184))
        draw.text((x1 + 20, 116), val, font=font_ui_bold(26), fill=(248, 250, 252))
        draw.text((x1 + 20, 148), sub, font=font_ui_reg(12), fill=col)

    # Main Left Panel: Semantic Query Simulator & Pipeline
    p1_x1 = side_w + 30
    p1_x2 = side_w + 30 + int((w - side_w - 76) * 0.58)
    draw.rounded_rectangle([p1_x1, 190, p1_x2, h - 30], radius=14, fill=(15, 22, 36), outline=(32, 44, 68))
    draw.text((p1_x1 + 24, 212), "SEMANTIC RETRIEVAL & CITATION ENGINE", font=font_mono_b(13), fill=(139, 92, 246))
    
    # Query input box
    draw.rounded_rectangle([p1_x1 + 20, 245, p1_x2 - 20, 305], radius=8, fill=(22, 32, 50), outline=(56, 189, 248), width=1)
    draw.text((p1_x1 + 36, 258), "USER QUERY:", font=font_mono_b(10), fill=(56, 189, 248))
    draw.text((p1_x1 + 36, 276), '"What are the consistency guarantees of Paxos versus Raft under network partitions?"', font=font_ui_reg(13), fill=(241, 245, 249))

    # Retrieved Chunks
    draw.text((p1_x1 + 24, 325), "TOP RANKED EMBEDDING MATCHES (COSINE SIMILARITY)", font=font_mono(11), fill=(148, 163, 184))
    
    chunks = [
        ("Doc: Distributed-Consensus-Whitepaper.pdf", "0.942", "In Raft, leader election requires strict majority confirmation before log replication commits, preventing split-brain...", (34, 197, 94)),
        ("Doc: Leslie-Lamport-Paxos-Made-Simple.pdf", "0.918", "Phase 1b ensures that once a value has been chosen by quorum, any subsequent proposal will learn of that value...", (56, 189, 248)),
        ("Doc: MIT-6.824-Lecture-Notes.pdf", "0.875", "Both protocols achieve identical safety guarantees, but Raft's single-leader decomposition simplifies state transfer...", (139, 92, 246)),
    ]
    cy = 355
    for cdoc, csim, ctext, ccol in chunks:
        draw.rounded_rectangle([p1_x1 + 20, cy, p1_x2 - 20, cy + 96], radius=8, fill=(20, 29, 46), outline=(36, 50, 76))
        draw.text((p1_x1 + 34, cy + 12), cdoc, font=font_mono_b(12), fill=ccol)
        draw.rounded_rectangle([p1_x2 - 120, cy + 10, p1_x2 - 32, cy + 34], radius=4, fill=(30, 42, 66))
        draw.text((p1_x2 - 110, cy + 14), f"SIM: {csim}", font=font_mono_b(11), fill=ccol)
        draw.text((p1_x1 + 34, cy + 40), ctext[:100] + "...", font=font_ui_reg(12), fill=(148, 163, 184))
        cy += 110

    # Synthesis Agent Response
    draw.rounded_rectangle([p1_x1 + 20, cy + 10, p1_x2 - 20, h - 50], radius=8, fill=(12, 17, 28), outline=(30, 42, 64))
    draw.text((p1_x1 + 34, cy + 26), "[SYNTHESIS AGENT] Grounded Answer with 3 Verified Citations:", font=font_mono_b(11), fill=(34, 197, 94))
    draw.text((p1_x1 + 34, cy + 50), "Both Paxos and Raft guarantee linearizability under asynchronous network partitions.", font=font_ui_reg(12), fill=(226, 232, 240))
    draw.text((p1_x1 + 34, cy + 70), "Raft enforces state convergence via strong leaders, whereas Paxos permits dual-phase quorum proposals.", font=font_ui_reg(12), fill=(148, 163, 184))

    # Right Panel: Vector Space Projection & Pipeline Graph
    p2_x1 = p1_x2 + 16
    p2_x2 = w - 30
    draw.rounded_rectangle([p2_x1, 190, p2_x2, h - 30], radius=14, fill=(15, 22, 36), outline=(32, 44, 68))
    draw.text((p2_x1 + 24, 212), "EMBEDDING CLUSTER TOPOLOGY", font=font_mono_b(13), fill=(241, 245, 249))
    
    # 2D scatter plot simulation
    sp_x1 = p2_x1 + 20
    sp_y1 = 250
    sp_x2 = p2_x2 - 20
    sp_y2 = 560
    draw.rectangle([sp_x1, sp_y1, sp_x2, sp_y2], fill=(10, 14, 24))
    
    # Clusters of vector points
    import random
    random.seed(42)
    for _ in range(80):
        # Cluster 1: Consensus
        px = int(sp_x1 + 100 + random.gauss(0, 35))
        py = int(sp_y1 + 100 + random.gauss(0, 35))
        if sp_x1 < px < sp_x2 and sp_y1 < py < sp_y2:
            draw.ellipse([px-3, py-3, px+3, py+3], fill=(139, 92, 246))
    for _ in range(70):
        # Cluster 2: Databases
        px = int(sp_x1 + 280 + random.gauss(0, 30))
        py = int(sp_y1 + 180 + random.gauss(0, 30))
        if sp_x1 < px < sp_x2 and sp_y1 < py < sp_y2:
            draw.ellipse([px-3, py-3, px+3, py+3], fill=(56, 189, 248))
    for _ in range(60):
        # Cluster 3: Neural Networks
        px = int(sp_x1 + 160 + random.gauss(0, 25))
        py = int(sp_y1 + 240 + random.gauss(0, 25))
        if sp_x1 < px < sp_x2 and sp_y1 < py < sp_y2:
            draw.ellipse([px-3, py-3, px+3, py+3], fill=(34, 197, 94))
            
    # Active query point
    draw.ellipse([sp_x1 + 115, sp_y1 + 115, sp_x1 + 131, sp_y1 + 131], fill=(239, 68, 68), outline=(255, 255, 255), width=2)
    draw.text((sp_x1 + 140, sp_y1 + 118), "Query Vector", font=font_mono_b(11), fill=(239, 68, 68))

    # Pipeline stages below scatter
    draw.text((p2_x1 + 24, 590), "EXECUTION GRAPH", font=font_mono_b(12), fill=(148, 163, 184))
    stages = [
        ("1. Chunker", "RecursiveCharacterTextSplitter", "2ms"),
        ("2. Embedder", "text-embedding-3-large (1536d)", "18ms"),
        ("3. Retriever", "Hybrid BM25 + Vector KNN", "12ms"),
        ("4. Re-ranker", "Cohere Rerank-v3 Engine", "6ms"),
    ]
    sy = 620
    for sname, sdesc, stime in stages:
        draw.rounded_rectangle([p2_x1 + 20, sy, p2_x2 - 20, sy + 56], radius=6, fill=(20, 29, 46), outline=(32, 44, 68))
        draw.text((p2_x1 + 32, sy + 10), sname, font=font_ui_bold(12), fill=(241, 245, 249))
        draw.text((p2_x1 + 32, sy + 30), sdesc, font=font_mono(10), fill=(148, 163, 184))
        draw.text((p2_x2 - 70, sy + 18), stime, font=font_mono_b(11), fill=(34, 197, 94))
        sy += 66

    out_path = os.path.join(OUTPUT_DIR, "project_neuromatrix_rag.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 6. ApexCloud Observability & Kubernetes Console
# -------------------------------------------------------------
def gen_apexcloud():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (13, 17, 23))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "ApexCloud Observability", "Kubernetes Mesh & Distributed Telemetry", (56, 189, 248), bg_color=(10, 14, 20), bar_color=(18, 24, 34))
    side_w = draw_sidebar(draw, w, h, active_idx=0, items=["Clusters", "Pod Topology", "APM Tracing", "Metrics & Logs", "Alerts", "Service Mesh"], accent=(56, 189, 248))
    
    # 4 Quick stats cards across top
    cw = (w - side_w - 90) // 4
    stats = [
        ("INGRESS TRAFFIC", "24.8k req/s", "+12.4% vs peak", (34, 197, 94)),
        ("CLUSTER HEALTH", "100% HEALTHY", "48 / 48 Nodes Ready", (56, 189, 248)),
        ("P99 RESPONSE TIME", "22.4 ms", "SLA Threshold: 100ms", (34, 197, 94)),
        ("ACTIVE CONTAINERS", "342 Pods", "Auto-Scaled Across 3 AZs", (168, 85, 247))
    ]
    for i, (title, val, sub, col) in enumerate(stats):
        x1 = side_w + 30 + i * (cw + 14)
        x2 = x1 + cw
        draw.rounded_rectangle([x1, 75, x2, 170], radius=12, fill=(18, 24, 36), outline=(32, 44, 66))
        draw.text((x1 + 18, 92), title, font=font_mono(11), fill=(148, 163, 184))
        draw.text((x1 + 18, 116), val, font=font_ui_bold(22), fill=(248, 250, 252))
        draw.text((x1 + 18, 148), sub, font=font_ui_reg(11), fill=col)

    # Line Chart 1: Cluster Request Rate & Latency
    chart_x1 = side_w + 30
    chart_x2 = side_w + 30 + int((w - side_w - 76) * 0.62)
    draw.rounded_rectangle([chart_x1, 190, chart_x2, 540], radius=14, fill=(16, 22, 34), outline=(32, 44, 66))
    draw.text((chart_x1 + 24, 210), "REAL-TIME INGRESS TRAFFIC & CPU PRESSURE (LAST 60M)", font=font_mono_b(12), fill=(56, 189, 248))
    
    # Chart plotting area
    c_area_x1 = chart_x1 + 24
    c_area_y1 = 250
    c_area_x2 = chart_x2 - 24
    c_area_y2 = 510
    draw.rectangle([c_area_x1, c_area_y1, c_area_x2, c_area_y2], fill=(11, 15, 24))
    
    # Chart grid lines
    for gy in range(c_area_y1, c_area_y2, 50):
        draw.line([c_area_x1, gy, c_area_x2, gy], fill=(22, 30, 46), width=1)
        
    # Draw smooth wave curves
    points_req = []
    points_cpu = []
    num_pts = 40
    step = (c_area_x2 - c_area_x1) / num_pts
    for i in range(num_pts + 1):
        x = c_area_x1 + i * step
        # Request wave
        y_req = c_area_y2 - 60 - int(math.sin(i * 0.4) * 50 + math.cos(i * 0.8) * 30 + 60)
        # CPU wave
        y_cpu = c_area_y2 - 30 - int(math.sin(i * 0.3 + 1) * 35 + 40)
        points_req.append((x, y_req))
        points_cpu.append((x, y_cpu))
        
    # Draw curves
    for i in range(len(points_req) - 1):
        draw.line([points_req[i], points_req[i+1]], fill=(56, 189, 248), width=3)
        draw.line([points_cpu[i], points_cpu[i+1]], fill=(34, 197, 94), width=2)
        
    draw.text((c_area_x1 + 16, c_area_y1 + 14), "● Ingress Req/sec", font=font_mono_b(11), fill=(56, 189, 248))
    draw.text((c_area_x1 + 170, c_area_y1 + 14), "● CPU Core %", font=font_mono_b(11), fill=(34, 197, 94))

    # Right Panel: Pod Status & Nodes Matrix
    p2_x1 = chart_x2 + 16
    p2_x2 = w - 30
    draw.rounded_rectangle([p2_x1, 190, p2_x2, 540], radius=14, fill=(16, 22, 34), outline=(32, 44, 66))
    draw.text((p2_x1 + 24, 210), "POD MATRIX TOPOLOGY", font=font_mono_b(12), fill=(241, 245, 249))
    
    # Grid of Pod blocks
    pod_x = p2_x1 + 24
    pod_y = 250
    for r in range(6):
        for c in range(10):
            bx = pod_x + c * 32
            by = pod_y + r * 32
            color = (34, 197, 94) if not (r == 3 and c == 7) else (234, 179, 8)
            draw.rounded_rectangle([bx, by, bx + 24, by + 24], radius=4, fill=color)
            
    draw.text((p2_x1 + 24, 465), "Active Microservices:", font=font_ui_reg(12), fill=(148, 163, 184))
    draw.text((p2_x1 + 24, 490), "auth-svc (12) | api-gw (24) | payment-svc (8) | search (16)", font=font_mono(10), fill=(226, 232, 240))

    # Bottom Area: Live Kubernetes Distributed Traces
    draw.rounded_rectangle([side_w + 30, 560, w - 30, h - 30], radius=14, fill=(16, 22, 34), outline=(32, 44, 66))
    draw.text((side_w + 54, 580), "LIVE DISTRIBUTED TRACES & SPAN DURATION (OPENTELEMETRY)", font=font_mono_b(12), fill=(34, 197, 94))
    
    traces = [
        ("TRACE #49281a", "POST /api/v2/checkout", "200 OK", "18.4ms", "api-gateway -> auth -> stripe-adapter -> db-writer"),
        ("TRACE #49281b", "GET /api/v1/recommendations", "200 OK", "34.1ms", "api-gateway -> neural-ranker -> redis-cache"),
        ("TRACE #49281c", "PUT /api/v1/user/profile", "200 OK", "12.8ms", "api-gateway -> user-service -> postgres-replica"),
        ("TRACE #49281d", "GET /api/v2/search?q=vector", "200 OK", "26.5ms", "api-gateway -> qdrant-cluster -> rerank-svc"),
    ]
    ty = 615
    for tid, tend, tstat, tlat, tmesh in traces:
        draw.rounded_rectangle([side_w + 46, ty, w - 46, ty + 60], radius=6, fill=(22, 30, 46), outline=(36, 48, 72))
        draw.text((side_w + 60, ty + 12), tid, font=font_mono_b(11), fill=(56, 189, 248))
        draw.text((side_w + 180, ty + 12), tend, font=font_mono(12), fill=(241, 245, 249))
        draw.text((side_w + 440, ty + 12), tstat, font=font_mono_b(11), fill=(34, 197, 94))
        draw.text((side_w + 520, ty + 12), f"Latency: {tlat}", font=font_mono(11), fill=(234, 179, 8))
        draw.text((side_w + 60, ty + 36), f"Span Flow: {tmesh}", font=font_mono(10), fill=(148, 163, 184))
        ty += 70

    out_path = os.path.join(OUTPUT_DIR, "project_apexcloud.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 7. VisionFlow Edge AI & Video Analytics
# -------------------------------------------------------------
def gen_visionflow():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (10, 14, 22))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "VisionFlow Edge AI", "TensorRT Video Analytics & Object Tracking", (16, 185, 129), bg_color=(8, 12, 18), bar_color=(15, 22, 32))
    side_w = draw_sidebar(draw, w, h, active_idx=0, items=["Quad Feeds", "TensorRT Pipeline", "Object Tracker", "Bounding Analytics", "Heatmaps", "Edge Devices"], accent=(16, 185, 129))
    
    # 4-Camera Grid Viewport
    grid_x1 = side_w + 30
    grid_x2 = side_w + 30 + int((w - side_w - 76) * 0.68)
    draw.rounded_rectangle([grid_x1, 75, grid_x2, h - 30], radius=14, fill=(14, 19, 28), outline=(28, 38, 56))
    draw.text((grid_x1 + 24, 95), "EDGE CAM ARRAYS (NVIDIA JETSON ORIN CLUSTER)", font=font_mono_b(12), fill=(16, 185, 129))
    
    # 4 video sub-quadrants
    qw = (grid_x2 - grid_x1 - 60) // 2
    qh = (h - 30 - 130 - 30) // 2
    cams = [
        ("CAM_01: Perimeter North", 0, 0),
        ("CAM_02: Transit Gate B", 1, 0),
        ("CAM_03: Warehouse Floor", 0, 1),
        ("CAM_04: Logistics Dock", 1, 1),
    ]
    for cname, col_i, row_i in cams:
        qx1 = grid_x1 + 20 + col_i * (qw + 20)
        qy1 = 130 + row_i * (qh + 20)
        qx2 = qx1 + qw
        qy2 = qy1 + qh
        draw.rectangle([qx1, qy1, qx2, qy2], fill=(6, 9, 14), outline=(35, 48, 70), width=1)
        draw.text((qx1 + 12, qy1 + 12), cname, font=font_mono(11), fill=(148, 163, 184))
        draw.text((qx2 - 90, qy1 + 12), "LIVE 60FPS", font=font_mono_b(10), fill=(16, 185, 129))
        
        # Draw mock detection bounding boxes
        qcx = (qx1 + qx2) // 2
        qcy = (qy1 + qy2) // 2
        draw.rectangle([qcx - 50, qcy - 40, qcx + 50, qcy + 40], outline=(16, 185, 129), width=2)
        draw.text((qcx - 48, qcy - 56), "Person 0.96", font=font_mono(10), fill=(16, 185, 129))
        
        if row_i == 0 and col_i == 1:
            draw.rectangle([qcx + 60, qcy - 20, qcx + 140, qcy + 60], outline=(56, 189, 248), width=2)
            draw.text((qcx + 62, qcy - 36), "Vehicle 0.98", font=font_mono(10), fill=(56, 189, 248))

    # Right Inspector: Edge Metrics & Model Latency
    rx1 = grid_x2 + 16
    rx2 = w - 30
    draw.rounded_rectangle([rx1, 75, rx2, h - 30], radius=14, fill=(14, 19, 28), outline=(28, 38, 56))
    draw.text((rx1 + 20, 95), "HARDWARE ACCELERATION", font=font_mono_b(12), fill=(241, 245, 249))
    
    stats_edge = [
        ("Engine", "TensorRT 8.6 / FP16"),
        ("Inference Latency", "8.2 ms"),
        ("GPU Utilization", "74% (Jetson Orin)"),
        ("Detections / min", "1,840 objects"),
        ("Memory Footprint", "1.8 GB VRAM"),
    ]
    ey = 140
    for elabel, evalue in stats_edge:
        draw.text((rx1 + 20, ey), elabel, font=font_ui_reg(12), fill=(148, 163, 184))
        draw.text((rx1 + 20, ey + 18), evalue, font=font_mono_b(13), fill=(16, 185, 129))
        draw.line([rx1 + 20, ey + 42, rx2 - 20, ey + 42], fill=(28, 38, 56), width=1)
        ey += 58

    # Detected classes chart
    draw.text((rx1 + 20, ey + 10), "DETECTED CLASS PROPORTIONS", font=font_mono_b(11), fill=(148, 163, 184))
    classes = [
        ("Pedestrians", 0.64, (16, 185, 129)),
        ("Vehicles / Trucks", 0.28, (56, 189, 248)),
        ("Equipment", 0.08, (245, 158, 11)),
    ]
    cy = ey + 45
    for cname, cpct, ccol in classes:
        draw.text((rx1 + 20, cy), cname, font=font_ui_reg(12), fill=(226, 232, 240))
        draw.text((rx2 - 60, cy), f"{int(cpct*100)}%", font=font_mono_b(12), fill=ccol)
        draw.rounded_rectangle([rx1 + 20, cy + 20, rx2 - 20, cy + 28], radius=4, fill=(24, 32, 48))
        draw.rounded_rectangle([rx1 + 20, cy + 20, rx1 + 20 + int((rx2 - rx1 - 40) * cpct), cy + 28], radius=4, fill=ccol)
        cy += 50

    out_path = os.path.join(OUTPUT_DIR, "project_visionflow.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 8. SynapseStudio Neural Audio Workstation
# -------------------------------------------------------------
def gen_synapsestudio():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (16, 14, 22))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "SynapseStudio Audio", "Neural Voice Synthesis & Spectral Mastering", (217, 70, 239), bg_color=(12, 10, 18), bar_color=(20, 17, 28))
    side_w = draw_sidebar(draw, w, h, active_idx=2, items=["Voice Models", "Text to Speech", "Spectral Mixer", "Phoneme Editor", "Audio FX", "Export"], accent=(217, 70, 239))
    
    # Top Split: Audio Spectrogram Waterfall
    spec_x1 = side_w + 30
    spec_x2 = w - 30
    draw.rounded_rectangle([spec_x1, 75, spec_x2, 480], radius=14, fill=(16, 14, 24), outline=(36, 30, 52))
    draw.text((spec_x1 + 24, 95), "NEURAL SPECTRAL FREQUENCY WATERFALL & FORMANT VISUALIZER", font=font_mono_b(12), fill=(217, 70, 239))
    
    # Spectrogram box
    sp_x1 = spec_x1 + 20
    sp_y1 = 130
    sp_x2 = spec_x2 - 20
    sp_y2 = 450
    draw.rectangle([sp_x1, sp_y1, sp_x2, sp_y2], fill=(8, 6, 14))
    
    # Draw harmonic frequency bands
    for fy in range(sp_y1 + 20, sp_y2 - 20, 30):
        draw.line([sp_x1, fy, sp_x2, fy], fill=(24, 18, 36), width=1)
        
    # Draw smooth wave curves mimicking speech formant harmonics
    num_steps = 100
    sw = (sp_x2 - sp_x1) / num_steps
    for h_idx, (freq_mult, hcol) in enumerate([(1.0, (217, 70, 239)), (2.0, (168, 85, 247)), (3.5, (56, 189, 248))]):
        pts = []
        for i in range(num_steps + 1):
            x = sp_x1 + i * sw
            # Speech formant envelope modulation
            env = math.sin((i / num_steps) * math.pi) ** 2
            y = (sp_y1 + sp_y2) // 2 + int(math.sin(i * 0.3 * freq_mult) * 60 * env) + (h_idx * 30 - 30)
            pts.append((x, y))
        for i in range(len(pts) - 1):
            draw.line([pts[i], pts[i+1]], fill=hcol, width=2)
            
    draw.text((sp_x1 + 20, sp_y1 + 14), "Fundamental (F0): 132 Hz  |  Formant F1: 650 Hz  |  Formant F2: 1850 Hz", font=font_mono(11), fill=(160, 150, 180))

    # Bottom Split: 4-Stem Audio Channel Mixer
    stems = [
        ("Vocal Lead (ElevenLabs)", "Neural Voice clone model v3", 0.85, (217, 70, 239)),
        ("Atmospheric Texture", "Granular synth pads + reverb", 0.65, (168, 85, 247)),
        ("Cinematic Sub-Bass", "32 Hz Sine Drone Oscillator", 0.78, (56, 189, 248)),
        ("Spatial Dialogue Foley", "Binaural 3D panning suite", 0.55, (34, 197, 94)),
    ]
    mix_w = (spec_x2 - spec_x1 - 60) // 4
    for i, (sname, sdesc, slevel, scol) in enumerate(stems):
        sx1 = spec_x1 + i * (mix_w + 20)
        sx2 = sx1 + mix_w
        sy1 = 505
        sy2 = h - 30
        draw.rounded_rectangle([sx1, sy1, sx2, sy2], radius=12, fill=(16, 14, 24), outline=(36, 30, 52))
        draw.text((sx1 + 16, sy1 + 18), sname[:20], font=font_ui_bold(13), fill=(240, 235, 250))
        draw.text((sx1 + 16, sy1 + 38), sdesc[:24], font=font_mono(10), fill=(140, 130, 160))
        
        # Fader track
        fx = sx1 + mix_w // 2
        draw.rounded_rectangle([fx - 6, sy1 + 80, fx + 6, sy2 - 60], radius=4, fill=(28, 22, 40))
        # Fader position
        fader_y = int(sy2 - 60 - ((sy2 - 140) * slevel))
        draw.rounded_rectangle([fx - 24, fader_y - 12, fx + 24, fader_y + 12], radius=6, fill=scol)
        draw.line([fx - 18, fader_y, fx + 18, fader_y], fill=(255, 255, 255), width=2)
        
        draw.text((sx1 + 16, sy2 - 40), f"{int(slevel * 100)}% GAIN", font=font_mono_b(11), fill=scol)

    out_path = os.path.join(OUTPUT_DIR, "project_synapsestudio.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

# -------------------------------------------------------------
# 9. Nipun ERP Supply Chain & Logistics Ledger
# -------------------------------------------------------------
def gen_nipun_erp():
    w, h = 1600, 1000
    img = Image.new("RGB", (w, h), (12, 17, 28))
    draw = ImageDraw.Draw(img)
    draw_window_frame(draw, w, h, "Nipun Logistics ERP", "Supply Chain & Multi-Warehouse Ledger", (245, 158, 11), bg_color=(10, 14, 24), bar_color=(16, 22, 36))
    side_w = draw_sidebar(draw, w, h, active_idx=0, items=["Inventory Ledger", "Purchase Orders", "Suppliers", "Fleet Tracking", "Warehouses", "Financials"], accent=(245, 158, 11))
    
    # 4 Quick KPI cards
    cw = (w - side_w - 90) // 4
    stats = [
        ("TOTAL INVENTORY VAL", "$1,482,900", "+8.4% this quarter", (34, 197, 94)),
        ("ACTIVE DISPATCHES", "84 Shipments", "On schedule: 97.6%", (56, 189, 248)),
        ("WAREHOUSE CAPACITY", "82.4% Full", "Colombo + Kandy Hubs", (245, 158, 11)),
        ("OUTSTANDING INVOICES", "$42,180", "12 Pending Settlement", (239, 68, 68))
    ]
    for i, (title, val, sub, col) in enumerate(stats):
        x1 = side_w + 30 + i * (cw + 14)
        x2 = x1 + cw
        draw.rounded_rectangle([x1, 75, x2, 170], radius=12, fill=(16, 23, 38), outline=(32, 45, 70))
        draw.text((x1 + 18, 92), title, font=font_mono(11), fill=(148, 163, 184))
        draw.text((x1 + 18, 116), val, font=font_ui_bold(22), fill=(248, 250, 252))
        draw.text((x1 + 18, 148), sub, font=font_ui_reg(11), fill=col)

    # Orders & Logistics Data Table
    tbl_x1 = side_w + 30
    tbl_x2 = w - 30
    draw.rounded_rectangle([tbl_x1, 190, tbl_x2, h - 30], radius=14, fill=(16, 23, 38), outline=(32, 45, 70))
    draw.text((tbl_x1 + 24, 212), "RECENT CONSIGNMENTS & INVENTORY MOVEMENTS", font=font_mono_b(12), fill=(245, 158, 11))
    
    # Table header
    th_y = 250
    draw.rectangle([tbl_x1 + 20, th_y, tbl_x2 - 20, th_y + 40], fill=(22, 32, 52))
    draw.text((tbl_x1 + 36, th_y + 12), "CONSIGNMENT ID", font=font_mono_b(11), fill=(148, 163, 184))
    draw.text((tbl_x1 + 220, th_y + 12), "DESTINATION HUB", font=font_mono_b(11), fill=(148, 163, 184))
    draw.text((tbl_x1 + 440, th_y + 12), "CATEGORY / SKU", font=font_mono_b(11), fill=(148, 163, 184))
    draw.text((tbl_x1 + 680, th_y + 12), "QUANTITY", font=font_mono_b(11), fill=(148, 163, 184))
    draw.text((tbl_x1 + 860, th_y + 12), "STATUS", font=font_mono_b(11), fill=(148, 163, 184))
    draw.text((tbl_x1 + 1060, th_y + 12), "VALUE", font=font_mono_b(11), fill=(148, 163, 184))

    rows = [
        ("PO-2026-8812", "Colombo Central Terminal", "Industrial Fasteners (SKU-A9)", "14,000 units", "IN TRANSIT", (56, 189, 248), "$28,400"),
        ("PO-2026-8813", "Kandy Regional Depot", "Precision Micro-Bearings", "5,200 units", "DELIVERED", (34, 197, 94), "$16,800"),
        ("PO-2026-8814", "Galle Maritime Hub", "Stainless Steel Hydraulic Tubing", "2,800 meters", "DISPATCHED", (245, 158, 11), "$42,100"),
        ("PO-2026-8815", "Negombo Air Cargo", "Electronic Sensor Modules", "850 units", "CUSTOMS CLEAR", (168, 85, 247), "$19,500"),
        ("PO-2026-8816", "Jaffna Distribution", "Heavy Duty Conveyor Belts", "1,200 units", "PROCESSING", (245, 158, 11), "$31,200"),
        ("PO-2026-8817", "Kurunegala Supply Store", "Pneumatic Valves (SKU-V4)", "3,400 units", "DELIVERED", (34, 197, 94), "$14,350"),
    ]
    ry = th_y + 50
    for r_id, r_dest, r_sku, r_qty, r_stat, r_col, r_val in rows:
        draw.line([tbl_x1 + 20, ry + 46, tbl_x2 - 20, ry + 46], fill=(26, 37, 58), width=1)
        draw.text((tbl_x1 + 36, ry + 14), r_id, font=font_mono_b(12), fill=(56, 189, 248))
        draw.text((tbl_x1 + 220, ry + 14), r_dest, font=font_ui_reg(12), fill=(241, 245, 249))
        draw.text((tbl_x1 + 440, ry + 14), r_sku, font=font_ui_reg(12), fill=(148, 163, 184))
        draw.text((tbl_x1 + 680, ry + 14), r_qty, font=font_mono(12), fill=(226, 232, 240))
        
        # Status pill
        draw.rounded_rectangle([tbl_x1 + 854, ry + 8, tbl_x1 + 990, ry + 36], radius=6, fill=(24, 34, 54), outline=r_col)
        draw.text((tbl_x1 + 866, ry + 14), r_stat, font=font_mono_b(10), fill=r_col)
        
        draw.text((tbl_x1 + 1060, ry + 14), r_val, font=font_mono_b(12), fill=(248, 250, 252))
        ry += 56

    out_path = os.path.join(OUTPUT_DIR, "project_nipun_erp.png")
    img.save(out_path, quality=95)
    print("Saved", out_path)

if __name__ == "__main__":
    print("Generating 9 human-designed developer project preview screenshots...")
    gen_decision_simulator()
    gen_booklink()
    gen_snake_classifier()
    gen_embercrown()
    gen_neuromatrix_rag()
    gen_apexcloud()
    gen_visionflow()
    gen_synapsestudio()
    gen_nipun_erp()
    print("All 9 project images generated successfully!")
