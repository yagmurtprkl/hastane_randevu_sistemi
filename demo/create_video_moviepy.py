from moviepy import ImageClip, AudioFileClip, CompositeVideoClip, concatenate_videoclips
from PIL import Image, ImageDraw, ImageFont
import numpy as np
import os

# Configuration
IMAGES = [
    "demo/images/login.png",
    "demo/images/admin.png",
    "demo/images/doctor.png",
    "demo/images/patient.png"
]
AUDIO_FILE = "demo/narration.mp3"
SUBTITLE_FILE = "demo/narration.srt"
OUTPUT_FILE = "final_hospital_demo.mp4"
DURATION_PER_IMAGE = 5
CROSSFADE_DURATION = 1

def zoom_effect(clip, zoom_ratio=0.04):
    def effect(get_frame, t):
        img = Image.fromarray(get_frame(t))
        base_size = img.size
        new_size = [
            int(base_size[0] * (1 + (zoom_ratio * t))),
            int(base_size[1] * (1 + (zoom_ratio * t)))
        ]
        img = img.resize(new_size, Image.LANCZOS)
        x = (new_size[0] - base_size[0]) // 2
        y = (new_size[1] - base_size[1]) // 2
        img = img.crop([x, y, x + base_size[0], y + base_size[1]])
        return np.array(img)
    return clip.transform(effect) 

def create_subtitle_clip(text, duration, fontsize=40):
    # Create an image with text using PIL
    w, h = 1920, 1080
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Try to load a font, fallback to default
    try:
        font = ImageFont.truetype("arial.ttf", fontsize)
    except IOError:
        font = ImageFont.load_default()
    
    # Calculate text size and position
    try:
        left, top, right, bottom = draw.textbbox((0, 0), text, font=font)
        text_w, text_h = right - left, bottom - top
    except AttributeError:
        text_w, text_h = draw.textsize(text, font=font)
        
    x = (w - text_w) // 2
    y = h - text_h - 100  # Position at bottom
    
    # Draw text with outline/shadow for visibility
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
            
            # Convert to seconds
            def to_sec(t):
                h, m, s = t.split(':')
                return int(h) * 3600 + int(m) * 60 + float(s)
                
            start_sec = to_sec(start)
            end_sec = to_sec(end)
            text = ' '.join(lines[2:])
            subtitles.append((start_sec, end_sec, text))
    return subtitles

print("Creating video clips...")
clips = []
for img_path in IMAGES:
    if os.path.exists(img_path):
        clip = ImageClip(img_path).with_duration(DURATION_PER_IMAGE)
        # clip = zoom_effect(clip) # Disabling zoom for now to reduce complexity if transform fails
        clips.append(clip)
    else:
        print(f"Warning: Image not found {img_path}")

if not clips:
    print("No images found. Exiting.")
    exit(1)

# Create base video with crossfades
video = concatenate_videoclips(clips, method="compose", padding=-CROSSFADE_DURATION)
video = video.with_fps(24)

# Add Audio
if os.path.exists(AUDIO_FILE):
    print("Adding audio...")
    audio = AudioFileClip(AUDIO_FILE)
    # Loop audio if shorter than video, or cut if longer
    if audio.duration < video.duration:
        # audio = audio.looped(duration=video.duration) # looped might not exist, stick to manual loop if needed or just play once
        pass 
    else:
        audio = audio.subclipped(0, video.duration)
    video = video.with_audio(audio)
else:
    print("Audio file not found, creating silent video.")
    # No audio set

# Add Subtitles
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
