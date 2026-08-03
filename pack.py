import shutil
import os

base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
source = os.path.join(base, 'battle-log', 'dist')
output = os.path.join(base, 'battle-log-dist')

print(f"Source: {source}")
print(f"Output: {output}")
print(f"Exists: {os.path.exists(source)}")

if os.path.exists(source):
    shutil.make_archive(output, 'zip', source)
    print("Done!")
else:
    print("Source not found")
