@echo off
echo Creating video from images, audio, and subtitles...

ffmpeg -y ^
-loop 1 -t 5 -i demo/images/login.png ^
-loop 1 -t 5 -i demo/images/admin.png ^
-loop 1 -t 5 -i demo/images/doctor.png ^
-loop 1 -t 5 -i demo/images/patient.png ^
-i demo/narration.mp3 ^
-filter_complex ^
"[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,zoompan=z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080,fade=t=out:st=4:d=1[v0]; ^
 [1:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,zoompan=z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080,fade=t=in:st=0:d=1,fade=t=out:st=4:d=1[v1]; ^
 [2:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,zoompan=z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080,fade=t=in:st=0:d=1,fade=t=out:st=4:d=1[v2]; ^
 [3:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,zoompan=z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080,fade=t=in:st=0:d=1[v3]; ^
 [v0][v1][v2][v3]concat=n=4:v=1:a=0,format=yuv420p[v]" ^
-map "[v]" -map 4:a -vf "subtitles=demo/narration.srt" -c:v libx264 -c:a aac -shortest final_hospital_demo.mp4

echo Done! Video saved as final_hospital_demo.mp4
