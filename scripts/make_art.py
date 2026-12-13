"""Generates the soft window-light studies used beneath photographs (needs Pillow + numpy)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

def study(path, base, lit, angle, panes, seed):
    W, H = 900, 1200
    mask = Image.new('L', (W * 2, H * 2), 0)
    d = ImageDraw.Draw(mask)
    x0, y0 = panes
    for col in range(2):
        for row in range(3):
            x, y = x0 + col * 270, y0 + row * 390
            d.polygon([(x, y), (x + 230, y), (x + 230, y + 350), (x, y + 350)], fill=255)
    mask = mask.transform(mask.size, Image.AFFINE, (1, angle, -angle * H, 0, 1, 0), resample=Image.BICUBIC)
    mask = mask.crop((W // 2, H // 2, W // 2 + W, H // 2 + H)).filter(ImageFilter.GaussianBlur(22))
    m = np.asarray(mask, dtype=float)[..., None] / 255
    yy, xx = np.mgrid[0:H, 0:W]
    shade = (1.07 - 0.22 * (yy / H) - 0.06 * (xx / W))[..., None]
    img = np.array(base) * (1 - m) + np.array(lit) * m
    img = img * shade + np.random.default_rng(seed).normal(0, 2.2, (H, W, 1))
    Image.fromarray(np.clip(img, 0, 255).astype('uint8')).save(path, quality=78, optimize=True)

study('public/art/light-1.jpg', (176, 160, 139), (226, 213, 192), 0.38, (620, 620), 1)
study('public/art/light-2.jpg', (196, 180, 157), (237, 227, 209), -0.30, (500, 760), 2)
study('public/art/light-3.jpg', (112, 96, 80), (190, 166, 137), 0.52, (760, 520), 3)
study('public/art/light-4.jpg', (209, 196, 176), (243, 236, 224), 0.22, (420, 900), 4)
