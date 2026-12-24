import cv2,numpy as np,base64
S=2.576
def warp(f,q,W,H):
    im=cv2.imread(f);src=np.float32(q)*S;dst=np.float32([[0,0],[W,0],[W,H],[0,H]])
    return cv2.warpPerspective(im,cv2.getPerspectiveTransform(src,dst),(W,H),flags=cv2.INTER_AREA)
U='/mnt/user-data/uploads/'
W,H=384,196
faces={
 'S':warp(U+'2b6758e2-image.jpg',[(180,192),(883,195),(842,502),(203,512)],W,H),
 'N':warp(U+'83a20141-image.jpg',[(116,110),(838,150),(797,482),(166,486)],W,H),
 'E':warp(U+'ab1d3305-image.jpg',[(22,100),(902,152),(800,513),(82,470)],W,H),
 'W':warp(U+'89d458b5-image.jpg',[(108,140),(836,200),(770,498),(128,462)],W,H),
}
T=warp(U+'ca359495-image.jpg',[(197,45),(640,63),(665,518),(145,515)],384,384)
# top: fill everything that isn't wood (rod, arm, ring) row by row, since the grain runs left-right
hsv=cv2.cvtColor(T,cv2.COLOR_BGR2HSV);yy,xx=np.mgrid[0:384,0:384]
bad=((hsv[...,1]<70)|(hsv[...,2]<45)).astype(np.uint8)
bad|=(((xx-192)**2+(yy-192)**2)<128**2).astype(np.uint8)
bad[290:384,140:225]=1
bad=cv2.dilate(bad,np.ones((7,7),np.uint8))
out=T.astype(np.float32)
for y in range(384):
    row=bad[y];x=0
    while x<384:
        if row[x]:
            s=x
            while x<384 and row[x]: x+=1
            a=out[y,s-1] if s>0 else None; b=out[y,x] if x<384 else None
            if a is None: a=b
            if b is None: b=a
            if a is None: continue
            for k in range(s,x): t=(k-s+1)/(x-s+1); out[y,k]=a*(1-t)+b*t
        else: x+=1
T=cv2.GaussianBlur(out.astype(np.uint8),(1,1),0)
faces['T']=T
for k,im in faces.items(): cv2.imwrite(f'tex_{k}.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,72])
import os;print({k:os.path.getsize(f'tex_{k}.jpg') for k in faces})
sheet=np.full((196*2+384+20,384*2+10,3),40,np.uint8)
sheet[0:196,0:384]=faces['S'];sheet[0:196,394:778]=faces['N'];sheet[206:402,0:384]=faces['E'];sheet[206:402,394:778]=faces['W'];sheet[412:796,0:384]=T
cv2.imwrite('sheet.jpg',sheet)
