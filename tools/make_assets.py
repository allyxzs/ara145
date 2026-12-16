#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 145 (PIL, determinístico).

Cena: dashboard verde escuro com a rosca do orçamento como herói;
no GIF, a fatia da poupança cresce até a meta de 20%.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(RAIZ, "assets")
W, H = 1280, 800
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

FUNDO = (7, 15, 3)
VIDRO = (18, 40, 8)
BORDA = (70, 110, 30)
TEXTO = (247, 254, 231)
SUAVE = (183, 201, 154)
LIMA = (163, 230, 53)


def fonte(tamanho, negrito=False):
    return ImageFont.truetype(SANS_B if negrito else SANS, tamanho)


def cena(poupanca_pct=10):
    img = Image.new("RGB", (W, H), FUNDO)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([780, -280, 1500, 260], fill=(42, 77, 14, 110))
    d.text((48, 36), "145", font=fonte(54, True), fill=LIMA)
    d.text((178, 46), "Finanças do Zero", font=fonte(33, True), fill=TEXTO)
    d.text((180, 92), "Orçamento, reserva e primeiros investimentos",
           font=fonte(18), fill=SUAVE)
    for i, rotulo in enumerate(["orçamento da demo", "meta 50/30/20",
                                "mês apertado"]):
        x = 780 + i * 156
        ativo = i == (1 if poupanca_pct >= 19 else 0)
        d.rounded_rectangle([x, 52, x + 146, 92], radius=20,
                            fill=LIMA if ativo else (23, 48, 6), outline=BORDA)
        d.text((x + 73, 72), rotulo, font=fonte(13, ativo),
               fill=(16, 36, 4) if ativo else (236, 252, 203), anchor="mm")
    d.rounded_rectangle([40, 150, 620, 750], radius=24, fill=VIDRO,
                        outline=BORDA, width=2)
    d.text((70, 176), "PARA ONDE VAI A RENDA", font=fonte(15, True),
           fill=(190, 242, 100))
    # rosca: essenciais 58%, desejos 20%, poupança variável, sobra resto
    fatias = [(58, (132, 204, 22)), (20, (250, 204, 21)),
              (poupanca_pct, (45, 212, 191)),
              (max(0, 22 - poupanca_pct), (54, 83, 20))]
    caixa = [120, 230, 540, 650]
    inicio = -90
    for pct, cor in fatias:
        fim = inicio + pct * 3.6
        d.pieslice(caixa, inicio, fim, fill=cor)
        inicio = fim
    d.ellipse([215, 325, 445, 555], fill=VIDRO)
    d.text((330, 420), "50/30/20", font=fonte(40, True), fill=TEXTO, anchor="mm")
    d.text((330, 462), "essenciais · desejos", font=fonte(16), fill=SUAVE,
           anchor="mm")
    d.text((330, 488), "poupança", font=fonte(16), fill=SUAVE, anchor="mm")
    d.rounded_rectangle([650, 150, 1240, 750], radius=24, fill=VIDRO,
                        outline=BORDA, width=2)
    d.text((690, 182), "MONTE SEU ORÇAMENTO", font=fonte(15, True),
           fill=(190, 242, 100))
    linhas = [("Renda mensal", "R$ 6.000", 0.75),
              ("Essenciais", "R$ 3.500 · 58%", 0.58),
              ("Desejos", "R$ 1.200 · 20%", 0.20),
              ("Poupança", f"{poupanca_pct}% da renda", poupanca_pct / 100)]
    for i, (rotulo, valor, fracao) in enumerate(linhas):
        y = 240 + i * 86
        d.text((690, y), rotulo, font=fonte(18), fill=(203, 217, 174))
        d.text((1200, y), valor, font=fonte(20, True), fill=TEXTO, anchor="ra")
        d.rounded_rectangle([690, y + 36, 1200, y + 48], radius=6,
                            fill=(255, 255, 255, 28))
        d.rounded_rectangle([690, y + 36, 690 + int(510 * fracao), y + 48],
                            radius=6, fill=LIMA)
    d.text((690, 610), "Reserva pronta em", font=fonte(18), fill=SUAVE)
    d.text((690, 640), "13 meses", font=fonte(54, True), fill=LIMA)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    cena(10).save(os.path.join(ASSETS, "print.png"))
    quadros = [cena(10 + int(10 * i / 15)).resize((820, 513))
               for i in range(16)]
    quadros += [cena(20).resize((820, 513))] * 2
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=130, loop=0)
    print("assets gerados: print.png, demo.gif")


if __name__ == "__main__":
    main()
