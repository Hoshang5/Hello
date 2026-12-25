# ينزّل صور الأسئلة (شكل الدولة) وصور الأجوبة (العلم)
# شغّله بجانب seenjeem.html:  python download_maps.py
import os, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
codes = "sa eg it fr es gb de us ca mx br ar cl co pe ve cn in jp ru tr ir iq sy jo lb ps ye om ae qa kw ly tn dz ma sd so za au nz gr pt nl be ch se no dk pl ua ie is pk af id kr th ng cu bh mg cy ke et at fi cz hu ro bg rs hr ba al by mt kz uz tm mn np bd lk mm vn kh la my ph sg kp ge am az mr ml ne td sn gh ci cm cd ao tz ug mz zm zw na bw dj km bo py uy ec pa cr gt hn jm do ht pg fj sk si lu ad li mc sm va me mk md lt lv ee il kg tj bt mv bn tl bj bf bi cv cf cg gq er sz ga gm gn gw ls lr mw mu rw st sc sl ss tg ag bs bb bz dm sv gd ni kn lc vc tt gy sr ki mh fm nr pw ws sb to tv vu".split()
os.makedirs("images/maps", exist_ok=True)
failed = []
for cc in codes:
    for suffix, url in (("q", f"https://raw.githubusercontent.com/djaiss/mapsicon/master/all/{cc}/1024.png"),
                        ("a", f"https://flagcdn.com/w640/{cc}.png")):
        path = f"images/maps/{cc}_{suffix}.png"
        if os.path.exists(path):
            continue
        try:
            with urllib.request.urlopen(url, timeout=30) as r:
                data = r.read()
            with open(path, "wb") as f:
                f.write(data)
        except Exception as e:
            failed.append(f"{path}  ({e})")
print("تم. الصور الناقصة:", len(failed))
print("\n".join(failed))
