import re
with open(r'c:\codeacks\Scroll Down Animation\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

css = re.search(r'<style>(.*?)</style>', html, re.DOTALL).group(1)

tailwind = '''@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .headline-font {
    font-family: var(--font-orbitron), sans-serif;
  }
}
'''

# Replace "Orbitron" and "Manrope" with var(--font-orbitron) and var(--font-manrope)
css = css.replace('"Orbitron", sans-serif', 'var(--font-orbitron), sans-serif')
css = css.replace('"Manrope", sans-serif', 'var(--font-manrope), sans-serif')

with open(r'c:\codeacks\Scroll Down Animation\scroll-hero\src\app\globals.css', 'w', encoding='utf-8') as f:
    f.write(tailwind + '\n' + css)
