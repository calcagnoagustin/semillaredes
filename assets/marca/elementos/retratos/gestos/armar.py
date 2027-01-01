"""Arma hoja-con-ropa-caras-originales.png.
Toma la hoja con ropa (ChatGPT) y le pega encima, sin ningun generador, las caras de la hoja original.
Uso: python3 armar.py   (desde esta carpeta; necesita opencv-python y numpy)"""
import cv2, numpy as np
N=cv2.imread('hoja-original-sin-ropa.png'); C=cv2.imread('hoja-con-ropa-chatgpt.png')
# Caja de cada cara en la hoja original (x0,y0,x1,y1), de izquierda a derecha y de arriba a abajo
boxes=[(85,40,245,285),(335,40,520,235),(635,40,805,290),(890,40,1070,290),(1175,50,1335,280),
(55,390,245,690),(320,410,500,640),(585,395,750,600),(860,400,1050,630),(1190,400,1360,620),
(50,760,245,1000),(400,760,565,1020),(740,770,930,1000),(1140,765,1290,960)]
out=C.copy()
for (x0,y0,x1,y1) in boxes:
    t=N[y0:y1,x0:x1]; best=None
    X0=max(0,x0-60);Y0=max(0,y0-60);R=C[Y0:min(1086,y1+80),X0:min(1448,x1+80)]
    for s in np.arange(0.90,1.101,0.01):   # busca donde cae esa cara en la hoja con ropa
        ts=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC)
        if R.shape[0]<ts.shape[0] or R.shape[1]<ts.shape[1]: continue
        _,v,_,loc=cv2.minMaxLoc(cv2.matchTemplate(R,ts,cv2.TM_CCOEFF_NORMED))
        if best is None or v>best[0]: best=(v,round(float(s),2),X0+loc[0],Y0+loc[1])
    _,s,px,py=best; face=t
    if s>=0.99:   # fila de arriba: misma escala, la cara va pixel por pixel
        R2=C[max(0,y0-8):y1+8,max(0,x0-8):x1+8]; _,v,_,loc=cv2.minMaxLoc(cv2.matchTemplate(R2,t,cv2.TM_CCOEFF_NORMED)); px=max(0,x0-8)+loc[0]; py=max(0,y0-8)+loc[1]
    else: face=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    h,w=face.shape[:2]; mask=np.zeros((h,w),np.float32)
    cv2.ellipse(mask,(w//2,h//2),(w//2-10,h//2-10),0,0,360,1.0,-1); mask=cv2.GaussianBlur(mask,(0,0),5)[...,None]
    out[py:py+h,px:px+w]=(face*mask+out[py:py+h,px:px+w]*(1-mask)).astype(np.uint8)
cv2.imwrite('hoja-con-ropa-caras-originales.png',out)
