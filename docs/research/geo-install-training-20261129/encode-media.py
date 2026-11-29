"""Run after capture-frames.ego.mjs. No image/video generation API is used."""
from pathlib import Path
import subprocess, shutil

frames=Path('/tmp/coffee-install-training-frames-20261129')
output=Path(__file__).resolve().parent
assert len(list(frames.glob('frame-*.png')))==90
ffmpeg='/opt/homebrew/bin/ffmpeg'
pattern=str(frames/'frame-%03d.png')
subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-framerate','20','-i',pattern,
 '-filter_complex','[0:v]split[a][b];[a]palettegen=max_colors=256:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle',
 '-loop','0','-y',str(output/'coffee-install-training-guide.gif')],check=True)
subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-framerate','20','-i',pattern,
 '-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart','-an','-y',
 str(output/'coffee-install-training-guide.mp4')],check=True)
shutil.copy2(frames/'frame-052.png',output/'coffee-install-training-guide.png')
