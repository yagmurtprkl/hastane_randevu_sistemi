import subprocess, os, sys
import imageio_ffmpeg as i

# Paths (adjust if needed)
CYPRESS_VIDEO = "cypress/videos/demo.cy.js.mp4"
AUDIO_FILE = "demo/narration_gtts.mp3"
SRT_FILE = "demo/narration.srt"
OUTPUT_FILE = "hospital_demo_final.mp4"

ffmpeg_exe = i.get_ffmpeg_exe()

if not os.path.exists(CYPRESS_VIDEO):
    print(f"Cypress video not found: {CYPRESS_VIDEO}")
    sys.exit(1)
if not os.path.exists(AUDIO_FILE):
    print(f"Audio file not found: {AUDIO_FILE}")
    sys.exit(1)
if not os.path.exists(SRT_FILE):
    print(f"SRT file not found: {SRT_FILE}")
    sys.exit(1)

# Step 1: merge video + audio (shortest)
temp_vo = "temp_vo.mp4"
cmd1 = [ffmpeg_exe, "-y", "-i", CYPRESS_VIDEO, "-i", AUDIO_FILE,
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-map", "0:v:0", "-map", "1:a:0", "-shortest", temp_vo]
print("Running ffmpeg (video+audio)...")
subprocess.run(cmd1, check=True)

# Step 2: burn subtitles
cmd2 = [ffmpeg_exe, "-y", "-i", temp_vo,
        "-vf", f"subtitles={SRT_FILE}:force_style='FontName=Arial,FontSize=20,PrimaryColour=&H00FFFFFF&'",
        "-c:a", "copy", OUTPUT_FILE]
print("Running ffmpeg (burn subtitles)...")
subprocess.run(cmd2, check=True)

# Cleanup
os.remove(temp_vo)
print(f"Final video created: {OUTPUT_FILE}")
