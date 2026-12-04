from pathlib import Path
import re

p = Path(r"D:\Zar-e-fishan\web\frontend\src\data\blogs.js")
text = p.read_text(encoding="utf-8")

# Remove any existing author lines first to avoid duplicates
text = re.sub(r"\n\s*author: 'Zar-e-Fishan Interiors',", "", text)

text = re.sub(
    r"(readTime: '[^']*',)",
    r"\1\n    author: 'Zar-e-Fishan Interiors',",
    text,
)

p.write_text(text, encoding="utf-8")
print("author count:", text.count("author: 'Zar-e-Fishan Interiors'"))
