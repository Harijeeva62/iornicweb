# Image Placement Guide

## Quick Setup

1. ✅ **Images folder created** at: `public/images/`
2. 📝 **Code updated** to use local images instead of placeholders
3. 📋 **Place your images** in the folder with the exact names below

## Image List

Copy your images to `public/images/` with these exact filenames:

```
public/images/
├── bg_image_4x.webp         (1920×1080px - Hero background, optional)
├── bg_token_4x.webp         (1920×1080px - Token section background, optional)
├── bg_features_4x.webp      (1920×1080px - Features background, optional)
├── bg_contact_4x.webp       (1920×1080px - Contact background, optional)
├── image_4x.webp            (477×499px - Main hero illustration)
├── hero-image.png           (477×499px - Alternative hero image)
├── feature-1.png            (124×124px - Transaction fee icon)
├── feature-2.png            (124×124px - C2C icon)
├── feature-3.png            (124×124px - Security icon)
├── brand-1.png              (150×30px  - Partner logo)
├── brand-2.png              (150×30px  - Partner logo)
├── brand-3.png              (150×30px  - Partner logo)
├── brand-4.png              (150×30px  - Partner logo)
├── brand-5.png              (150×30px  - Partner logo)
├── brand-6.png              (150×30px  - Partner logo)
├── brand-7.png              (150×30px  - Partner logo)
├── brand-8.png              (150×30px  - Partner logo)
├── roadmap.png              (479×446px - Roadmap illustration)
├── team-1.png               (407×407px - Founder photo)
├── team-2.png               (407×407px - CEO photo)
├── team-3.png               (407×407px - Advisor photo)
└── allocation-chart.png     (650×611px - Token distribution chart)
```

## Where Each Image Appears

### � Background Images (Optional Enhancement)
These add depth and visual interest to sections:
- **bg_image_4x.webp** - Hero section background (with dark overlay)
- **bg_token_4x.webp** - Token sale section background (subtle opacity)
- **bg_features_4x.webp** - Features section background (very subtle)
- **bg_contact_4x.webp** - Contact form section background (slight overlay)

*Note: Background images are optional. Sections look great without them too!*

### 🎯 Hero Section (Top of page)
- **image_4x.webp** - Large crypto/blockchain illustration on the right side

### ⭐ Features Section (Core features)
- **feature-1.png** - "Lower transaction fee" icon
- **feature-2.png** - "C2C transactions" icon  
- **feature-3.png** - "Secure & flexibility" icon

### 🏢 Brands Section
- **brand-1.png to brand-8.png** - Partner/supporter company logos (scrolling marquee)

### 🗺️ Roadmap Section
- **roadmap.png** - Timeline illustration/graphic showing project phases

### 👥 Team Section
- **team-1.png** - Javier C. Emerson (Founder)
- **team-2.png** - Diego H. Redmond (CEO)
- **team-3.png** - Julian T. Beaumont (Head Advisor)

### 📊 Token Allocation Section
- **allocation-chart.png** - Pie chart or breakdown of token distribution

## Image Tips

### Quality
- Use high-resolution images (2x the stated dimensions for Retina displays)
- Ensure good contrast on dark backgrounds
- Keep branding consistent

### Format Recommendations
- **WEBP**: Background images (best compression, modern browsers) - Recommended!
- **JPG**: Photos (team members, hero image) - smaller file size
- **PNG**: Icons, logos, graphics with transparency
- **SVG**: Scalable vectors (best quality, smallest size) - update code to use .svg extension

### Background Image Tips
- Use **4x resolution** (1920×1080 or higher) for crisp display on all screens
- Background images should be **subtle patterns** or **abstract designs**
- Avoid busy images - they're displayed with low opacity
- Dark/gradient images work best with the dark theme
- Can use blockchain-themed patterns, crypto networks, or geometric designs

### Optimization
Before adding images, compress them:
- Use [TinyPNG](https://tinypng.com/) for PNG compression
- Use [Squoosh](https://squoosh.app/) for advanced optimization (convert to WebP!)
- Target: Keep each image under 200KB
- Background images can be 200-500KB (they're worth the quality)

## Alternative: Use Your Own Organization

If you prefer a different folder structure:

1. Update the image paths in `src/App.js`
2. Search for `/images/` and replace with your path
3. Example: `/assets/img/` or `/static/images/`

## Testing

After adding images:
1. Run `npm start`
2. Check browser console for 404 errors
3. Verify all images load correctly
4. Test on mobile devices

## Need Different Sizes?

If you want to use different image dimensions:
1. Update the CSS in `src/App.css`
2. Search for the relevant class names (e.g., `.hero-image img`, `.feature-icon`)
3. Adjust `width`, `height`, or `max-width` properties

Happy designing! 🚀
