from moviepy import ImageClip, AudioFileClip, CompositeVideoClip, concatenate_videoclips
from PIL import Image, ImageDraw, ImageFont
from gtts import gTTS
import numpy as np
import os

# Configuration
IMAGES = [
    "demo/images/login.png",
    "demo/images/admin.png",
    "demo/images/doctor.png",
    "demo/images/patient.png"
]
AUDIO_FILE = "demo/narration_gtts.mp3"
SUBTITLE_FILE = "demo/narration.srt"
OUTPUT_FILE = "demo_video_final.mp4"
DURATION_PER_IMAGE = 13
CROSSFADE_DURATION = 1

# 1. Generate Audio using gTTS
print("Generating audio with gTTS...")
script_text = """
Welcome to the Hospital Appointment System, a comprehensive solution for modern healthcare management.
We begin at the secure login screen, which serves as the gateway for all users. Whether you are a patient seeking care, a doctor managing your schedule, or an administrator overseeing operations, this secure portal ensures your data is protected.
Once logged in as an administrator, you gain full control over the hospital's structure. The dashboard allows you to effortlessly manage hospital departments, add new specialized units, and oversee doctor profiles, ensuring the facility runs smoothly and efficiently.
For doctors, the system provides a dedicated workspace to streamline their daily workflow. They can view upcoming patient appointments, manage their availability slots, and update appointment statuses, allowing them to focus more on patient care rather than administrative tasks.
Finally, patients experience a seamless booking process. The user-friendly interface allows them to quickly select their preferred department, choose a doctor, and book an available time slot in just a few clicks, making healthcare access easier than ever before.
"""
tts = gTTS(text=script_text, lang='en', slow=False)
tts.save(AUDIO_FILE)
print(f"Audio saved to {AUDIO_FILE}")

# 2. Video Generation Functions
def create_subtitle_clip(text, duration, fontsize=40):
    w, h = 1920, 1080
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    try:
        font = ImageFont.truetype("arial.ttf", fontsize)
    except IOError:
        font = ImageFont.load_default()
    
    try:
        left, top, right, bottom = draw.textbbox((0, 0), text, font=font)
        text_w, text_h = right - left, bottom - top
    except AttributeError:
        text_w, text_h = draw.textsize(text, font=font)
        
    x = (w - text_w) // 2
    y = h - text_h - 100
    
    shadow_color = "black"
    text_color = "white"
    outline_width = 2
    
    for adj in range(-outline_width, outline_width+1):
        for adj2 in range(-outline_width, outline_width+1):
            draw.text((x+adj, y+adj2), text, font=font, fill=shadow_color)
            
    draw.text((x, y), text, font=font, fill=text_color)
    
    return ImageClip(np.array(img)).with_duration(duration)

def parse_srt(srt_file):
    subtitles = []
    if not os.path.exists(srt_file):
        return subtitles
    with open(srt_file, 'r') as f:
        content = f.read().split('\n\n')
    for block in content:
        lines = block.strip().split('\n')
        if len(lines) >= 3:
            times = lines[1].split(' --> ')
            start = times[0].replace(',', '.')
            end = times[1].replace(',', '.')
            def to_sec(t):
                h, m, s = t.split(':')
                return int(h) * 3600 + int(m) * 60 + float(s)
            subtitles.append((to_sec(start), to_sec(end), ' '.join(lines[2:])))
    return subtitles

# 3. Create Video
print("Creating video clips...")
clips = []
for img_path in IMAGES:
    if os.path.exists(img_path):
        clip = ImageClip(img_path).with_duration(DURATION_PER_IMAGE)
        clips.append(clip)
    else:
        print(f"Warning: Image not found {img_path}")

if not clips:
    exit(1)

video = concatenate_videoclips(clips, method="compose", padding=-CROSSFADE_DURATION)
video = video.with_fps(24)

if os.path.exists(AUDIO_FILE):
    print("Adding audio...")
    audio = AudioFileClip(AUDIO_FILE)
    if audio.duration < video.duration:
        pass 
    else:
        audio = audio.subclipped(0, video.duration)
    video = video.with_audio(audio)

print("Adding subtitles...")
subtitles = parse_srt(SUBTITLE_FILE)
subtitle_clips = []
for start, end, text in subtitles:
    if start < video.duration:
        duration = min(end - start, video.duration - start)
        txt_clip = create_subtitle_clip(text, duration)
        txt_clip = txt_clip.with_start(start)
        subtitle_clips.append(txt_clip)

if subtitle_clips:
    final_video = CompositeVideoClip([video] + subtitle_clips)
else:
    final_video = video

print(f"Exporting to {OUTPUT_FILE}...")
final_video.write_videofile(OUTPUT_FILE, codec='libx264', audio_codec='aac', fps=24)
print("Done!")
