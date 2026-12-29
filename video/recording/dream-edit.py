import subprocess,sys
# title first; every change fades to black and back; the loop also passes through black
segs=[(3.0,8.0),(83.6,88.6),(128.6,136.6),(31.5,49.7),(71.8,77.8)]
D=1.4; E=0.6
f=[]
for i,(a,b) in enumerate(segs):
    f.append(f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps=30,crop=2304:1440,setsar=1,format=yuv420p[s{i}]")
cur='s0';T=segs[0][1]-segs[0][0]
for i in range(len(segs)-1):
    off=T-D;out=f"x{i}"
    f.append(f"[{cur}][s{i+1}]xfade=transition=fadeblack:duration={D}:offset={off:.3f}[{out}]")
    cur=out;T=off+(segs[i+1][1]-segs[i+1][0])
f.append(f"[{cur}]fade=t=in:st=0:d={E},fade=t=out:st={T-E:.3f}:d={E}[v]")
print("total",T,file=sys.stderr)
subprocess.run(["ffmpeg","-v","error","-y","-i","film.mp4","-filter_complex",";".join(f),"-map","[v]","-c:v","libx264","-crf",sys.argv[1],"-preset","medium","-maxrate","14M","-bufsize","28M","-pix_fmt","yuv420p","-an","-movflags","+faststart","dream-black.mp4"],check=True)
