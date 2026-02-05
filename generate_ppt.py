"""
PowerPoint Generator for Secure Exam Platform
This script generates a professional PowerPoint presentation
"""

try:
    from pptx import Presentation
    from pptx.util import Inches, Pt
    from pptx.enum.text import PP_ALIGN
    from pptx.dml.color import RGBColor
except ImportError:
    print("Installing required package: python-pptx")
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "python-pptx"])
    from pptx import Presentation
    from pptx.util import Inches, Pt
    from pptx.enum.text import PP_ALIGN
    from pptx.dml.color import RGBColor

# Create presentation
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

# Define color scheme
PRIMARY_COLOR = RGBColor(102, 126, 234)  # #667eea
SECONDARY_COLOR = RGBColor(118, 75, 162)  # #764ba2
TEXT_COLOR = RGBColor(51, 51, 51)
LIGHT_BG = RGBColor(248, 249, 250)

def add_title_slide(prs, title, subtitle):
    """Add a title slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank layout
    
    # Add background
    background = slide.shapes.add_shape(
        1,  # Rectangle
        0, 0, prs.slide_width, prs.slide_height
    )
    background.fill.solid()
    background.fill.fore_color.rgb = PRIMARY_COLOR
    background.line.fill.background()
    
    # Add title
    title_box = slide.shapes.add_textbox(
        Inches(1), Inches(2.5), Inches(8), Inches(1)
    )
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(54)
    title_para.font.bold = True
    title_para.font.color.rgb = RGBColor(255, 255, 255)
    title_para.alignment = PP_ALIGN.CENTER
    
    # Add subtitle
    subtitle_box = slide.shapes.add_textbox(
        Inches(1), Inches(4), Inches(8), Inches(1)
    )
    subtitle_frame = subtitle_box.text_frame
    subtitle_frame.text = subtitle
    subtitle_para = subtitle_frame.paragraphs[0]
    subtitle_para.font.size = Pt(28)
    subtitle_para.font.color.rgb = RGBColor(255, 255, 255)
    subtitle_para.alignment = PP_ALIGN.CENTER

def add_content_slide(prs, title, content_items):
    """Add a content slide with bullet points"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    
    # Add title
    title_box = slide.shapes.add_textbox(
        Inches(0.5), Inches(0.5), Inches(9), Inches(0.8)
    )
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(40)
    title_para.font.bold = True
    title_para.font.color.rgb = PRIMARY_COLOR
    
    # Add content
    content_box = slide.shapes.add_textbox(
        Inches(0.8), Inches(1.8), Inches(8.5), Inches(5)
    )
    text_frame = content_box.text_frame
    text_frame.word_wrap = True
    
    for item in content_items:
        p = text_frame.add_paragraph()
        p.text = item
        p.font.size = Pt(18)
        p.font.color.rgb = TEXT_COLOR
        p.level = 0
        p.space_before = Pt(12)

def add_two_column_slide(prs, title, left_items, right_items):
    """Add a two-column slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    
    # Add title
    title_box = slide.shapes.add_textbox(
        Inches(0.5), Inches(0.5), Inches(9), Inches(0.8)
    )
    title_frame = title_box.text_frame
    title_frame.text = title
    title_para = title_frame.paragraphs[0]
    title_para.font.size = Pt(40)
    title_para.font.bold = True
    title_para.font.color.rgb = PRIMARY_COLOR
    
    # Left column
    left_box = slide.shapes.add_textbox(
        Inches(0.5), Inches(1.8), Inches(4.5), Inches(5)
    )
    left_frame = left_box.text_frame
    for item in left_items:
        p = left_frame.add_paragraph()
        p.text = item
        p.font.size = Pt(16)
        p.font.color.rgb = TEXT_COLOR
        p.space_before = Pt(10)
    
    # Right column
    right_box = slide.shapes.add_textbox(
        Inches(5.2), Inches(1.8), Inches(4.5), Inches(5)
    )
    right_frame = right_box.text_frame
    for item in right_items:
        p = right_frame.add_paragraph()
        p.text = item
        p.font.size = Pt(16)
        p.font.color.rgb = TEXT_COLOR
        p.space_before = Pt(10)

# Slide 1: Title
add_title_slide(prs, "🎓 Secure Exam Platform", "A Full-Stack Online Examination System")

# Slide 2: Project Overview
add_content_slide(prs, "📋 Project Overview", [
    "🎯 Purpose: Comprehensive online examination platform with role-based access",
    "👥 Target Users: Students and Administrators",
    "🔐 Security: Secure authentication with bcrypt password hashing",
    "⏱️ Features: Timed exams, auto-submission, real-time result tracking",
    "💾 Database: MongoDB for persistent data storage",
    "🌐 Architecture: Full MERN stack implementation"
])

# Slide 3: Key Features
add_content_slide(prs, "✨ Key Features", [
    "🔑 Authentication System - Secure login/signup with role-based access",
    "📝 Exam Management - Create, edit, and manage exams with MCQs",
    "⏰ Timer System - Real-time countdown with auto-submission",
    "📊 Results Dashboard - View and manage exam results with analytics",
    "👨‍🎓 Student Management - Admin can view and manage all students",
    "🛡️ Protected Routes - Secure routing to prevent unauthorized access"
])

# Slide 4: Technology Stack - Frontend
add_two_column_slide(prs, "🛠️ Technology Stack",
    [
        "Frontend Technologies:",
        "• React 18.2.0",
        "• React Router v6",
        "• CSS3 for styling",
        "• Context API for state",
        "• Protected Routes"
    ],
    [
        "Backend Technologies:",
        "• Node.js runtime",
        "• Express.js framework",
        "• MongoDB database",
        "• Bcrypt for passwords",
        "• Mongoose ODM",
        "• CORS middleware"
    ]
)

# Slide 5: System Architecture
add_content_slide(prs, "🏗️ System Architecture", [
    "Frontend Layer (Port 3000):",
    "  • React Components, Admin Components, Context API, Protected Routes",
    "",
    "Backend Layer (Port 5001):",
    "  • Express Server, Authentication Routes, Exam Routes, Result Routes",
    "",
    "Database Layer:",
    "  • MongoDB (secure-exam database)",
    "  • User Model, Exam Model, Result Model"
])

# Slide 6: User Roles
add_content_slide(prs, "👥 User Roles & Permissions", [
    "👨‍💼 Admin:",
    "  • Create and manage exams, View all results, Manage students",
    "  • Monitor performance, Manage questions, Full system access",
    "",
    "👨‍🎓 Student:",
    "  • Take exams, View personal results, Access dashboard, Submit answers"
])

# Slide 7: Database Schema
add_content_slide(prs, "💾 Database Schema", [
    "User Collection: name, email, password (hashed), role (student/admin)",
    "",
    "Exam Collection: title, question, options[], answer, duration",
    "",
    "Result Collection: name, email, score, totalQuestions, date"
])

# Slide 8: API Endpoints
add_content_slide(prs, "🔌 API Endpoints", [
    "Authentication API (/api/auth):",
    "  • POST /signup - Register new user",
    "  • POST /login - Authenticate user with role",
    "",
    "Exam API (/api/exam):",
    "  • GET / - Fetch all exams, GET /:id - Fetch exam",
    "  • POST /create - Create exam, POST /submit - Submit answers",
    "",
    "Results API (/api/results):",
    "  • POST /add-result - Save result, GET /all-results - Fetch results"
])

# Slide 9: Security Features
add_content_slide(prs, "🔐 Security Features", [
    "🔒 Password Hashing: Bcrypt encryption for all passwords",
    "🛡️ Protected Routes: Authentication required for sensitive pages",
    "👤 Role-Based Access: Different permissions for each user type",
    "🌐 CORS Protection: Controlled cross-origin requests",
    "✅ Input Validation: Server-side validation for all inputs",
    "🔑 Session Management: LocalStorage for user sessions"
])

# Slide 10: Exam Flow
add_content_slide(prs, "📝 Exam Taking Flow", [
    "Step 1: Student Login",
    "  • Student enters credentials and selects role",
    "  • System validates against database",
    "",
    "Step 2: Select Exam → Step 3: Take Exam",
    "  • Timer starts automatically",
    "  • Student selects answers",
    "  • Auto-submit when timer reaches zero",
    "",
    "Step 4: View Results",
    "  • Score calculated and stored in database"
])

# Slide 11: Future Enhancements
add_content_slide(prs, "🚀 Future Enhancements", [
    "📱 Mobile App - React Native for iOS and Android",
    "🎥 Proctoring - AI-powered webcam monitoring",
    "📊 Analytics - Advanced performance insights",
    "💬 Chat Support - Real-time communication",
    "📄 PDF Reports - Generate and download reports",
    "🌍 Multi-language - Support for multiple languages"
])

# Slide 12: Conclusion
add_title_slide(prs, "🎯 Project Success!", 
    "Full-Stack Secure Examination Platform\n\nThank You! 🙏")

# Save presentation
output_file = "Secure_Exam_Presentation.pptx"
prs.save(output_file)
print(f"✅ PowerPoint presentation created successfully: {output_file}")
print(f"📍 Location: {output_file}")
print("\n🎉 You can now open this file in Microsoft PowerPoint or Google Slides!")
