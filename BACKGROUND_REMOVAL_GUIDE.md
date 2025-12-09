# Background Removal Guide

Your Digital Wardrobe now includes automatic background removal for uploaded clothing images!

## 🎯 What It Does

When users upload photos of clothing items, the app will:
1. Remove the background automatically
2. Keep only the clothing item
3. Make the background transparent
4. Display the item cleanly like a product photo

## 🚀 Quick Start - Choose Your Method

You have **3 options** for background removal, from simplest to most advanced:

### Option 1: Simple Background Removal (FREE - Recommended to start)

**Best for**: White/light backgrounds, getting started quickly

**Setup**: ✅ Already built-in! No setup needed.

**How it works**: Uses simple color detection to remove white/light backgrounds

**Pros**:
- ✅ Free
- ✅ Fast
- ✅ No API keys needed
- ✅ Works client-side

**Cons**:
- ❌ Only works well with white/light backgrounds
- ❌ Less accurate than AI methods

### Option 2: AI Background Removal - Client Side (FREE)

**Best for**: Any background, better quality, privacy

**Setup**: Install the library:

```bash
npm install @imgly/background-removal
```

**How it works**: Uses AI/ML models that run in your user's browser

**Pros**:
- ✅ Free
- ✅ Works with any background
- ✅ Better quality
- ✅ Privacy-friendly (client-side)

**Cons**:
- ❌ Slower (10-30 seconds)
- ❌ Uses user's device resources
- ❌ Downloads ~20MB of models first time

### Option 3: Remove.bg API (PAID - Best Quality)

**Best for**: Production use, best quality, fast processing

**Setup**:

1. Get API key from https://remove.bg/api
   - Free tier: 50 images/month
   - Paid: Starting at $9/month for 500 images

2. Add to your environment variables:

```env
# .env.local
REMOVE_BG_API_KEY=your-api-key-here
```

3. Add to Vercel (if deployed):
   - Vercel Dashboard > Your Project > Settings > Environment Variables
   - Add `REMOVE_BG_API_KEY` with your key

**Pros**:
- ✅ Best quality
- ✅ Fast (2-5 seconds)
- ✅ Works with any background
- ✅ No client-side processing

**Cons**:
- ❌ Costs money after free tier
- ❌ Requires API key
- ❌ Sends images to external service

---

## 📦 Installation & Setup

### Step 1: Choose Your Method

For testing/starting out:
```bash
# No installation needed! Simple method works out of the box
```

For better quality (recommended):
```bash
npm install @imgly/background-removal
```

For production (optional):
```bash
# Just add REMOVE_BG_API_KEY to your environment variables
```

### Step 2: Configure Supabase Storage (Required)

You need to set up Supabase Storage to store the processed images:

1. **Go to Supabase Dashboard** > Your Project > Storage

2. **Create a new bucket**:
   - Click "New bucket"
   - Name: `wardrobe-images`
   - Public bucket: ✅ Yes (so images are accessible)
   - Click "Create bucket"

3. **Set up bucket policies**:

Go to Storage > Policies > New Policy for `wardrobe-images`:

```sql
-- Allow public read access
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'wardrobe-images' );

-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'wardrobe-images' AND
  auth.role() = 'authenticated'
);

-- Allow users to delete their own uploads
CREATE POLICY "Users can delete own uploads"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'wardrobe-images' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
```

### Step 3: Update Environment Variables

Add to `.env.local`:

```env
# Existing Supabase variables
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
SUPABASE_SERVICE_ROLE_KEY=your-service-key

# Optional: For Remove.bg API
REMOVE_BG_API_KEY=your-remove-bg-key
```

---

## 💻 Usage

### For Users

1. **Upload an Image**:
   - Click the "+" or "Upload" button
   - Select a photo of your clothing item

2. **Choose Processing Method**:
   - **Simple**: Fast, works with white backgrounds
   - **Advanced AI**: Slower, works with any background

3. **Process**:
   - Click "Remove Background"
   - Wait for processing (5-30 seconds depending on method)

4. **Review & Save**:
   - See before/after comparison
   - Click "Use This Image" to save
   - Or "Try Again" if not satisfied

### For Developers

Import and use the component:

```typescript
import ImageUpload from '@/components/ImageUpload';

function YourComponent() {
    const handleImageProcessed = (blob: Blob, previewUrl: string) => {
        // Do something with the processed image
        console.log('Processed image:', previewUrl);

        // Upload to Supabase
        // Save to database
        // etc.
    };

    return (
        <ImageUpload
            onImageProcessed={handleImageProcessed}
            onCancel={() => console.log('Cancelled')}
        />
    );
}
```

Use utility functions directly:

```typescript
import {
    removeBackground,
    simpleBackgroundRemoval,
    resizeImage
} from '@/utils/backgroundRemoval';

// Simple removal
const blob = await simpleBackgroundRemoval(file);

// AI removal
const blob = await removeBackground(file, 'client');

// Resize image
const resized = await resizeImage(file, 800, 800);
```

---

## 🎨 Customization

### Adjust Background Detection

Edit `src/utils/backgroundRemoval.ts`:

```typescript
// Change the threshold for "white" detection
// Current: r > 200 && g > 200 && b > 200
// More aggressive: r > 180 && g > 180 && b > 180
// Less aggressive: r > 220 && g > 220 && b > 220
```

### Change Image Size

Edit `src/components/ImageUpload.tsx`:

```typescript
// Current: 800x800
processedBlob = await resizeImage(
    new File([processedBlob], 'processed.png'),
    1200,  // Change width
    1200   // Change height
);
```

### Customize Processing UI

Edit `src/components/ImageUpload.module.css` to change colors, sizes, layout, etc.

---

## 📊 Comparison of Methods

| Feature | Simple | Client AI | Remove.bg API |
|---------|--------|-----------|---------------|
| **Cost** | Free | Free | $0.02-0.20/image |
| **Speed** | 1-2s | 10-30s | 2-5s |
| **Quality** | Basic | Good | Excellent |
| **Background Types** | White/light only | Any | Any |
| **Setup Complexity** | None | npm install | API key |
| **Privacy** | Client-side | Client-side | Server-side |
| **Best For** | Testing, simple photos | Production (free) | Production (paid) |

---

## 🐛 Troubleshooting

### "Background removal library not installed"

**Solution**: Install the library:
```bash
npm install @imgly/background-removal
```

### Images not uploading to Supabase

**Solution**:
1. Check Supabase Storage bucket exists (`wardrobe-images`)
2. Verify bucket is public
3. Check storage policies are set correctly
4. Verify environment variables are set

### Background removal too aggressive/not enough

**Solution**: Adjust the threshold in `simpleBackgroundRemoval` function:
- More aggressive: Lower the RGB values (e.g., 180)
- Less aggressive: Raise the RGB values (e.g., 220)

### Processing is slow

**Solution**:
- If using client AI: This is normal (10-30s)
- Consider using Remove.bg API for faster processing
- Or use simple method for white backgrounds

### "Failed to load image"

**Solution**:
- Check file is a valid image (PNG, JPG, WEBP)
- Check file size is under 10MB
- Try a different image file

---

## 💡 Tips for Best Results

### For Users

1. **Use good lighting**: Well-lit photos work best
2. **Solid backgrounds**: White, gray, or solid colors
3. **Center the item**: Keep clothing in the middle of frame
4. **Avoid shadows**: Minimize shadows on background
5. **High resolution**: Use good quality photos

### For Developers

1. **Start with simple method**: Test with simple, then upgrade
2. **Show progress indicators**: Background removal takes time
3. **Provide feedback**: Show before/after comparison
4. **Cache processed images**: Don't reprocess the same image
5. **Optimize for mobile**: Consider device capabilities

---

## 📈 Scaling Considerations

### For Small Teams (1-50 users)

- ✅ Use **Simple** or **Client AI** method
- ✅ Free
- ✅ No API limits
- ✅ Good enough quality

### For Growing Teams (50-500 users)

- ✅ Consider **Remove.bg API**
- ✅ Better quality & speed
- ✅ ~$50-100/month cost
- ✅ More professional results

### For Large Scale (500+ users)

- ✅ Use **Remove.bg API** or similar
- ✅ Consider bulk pricing
- ✅ Maybe self-host ML models
- ✅ Set up CDN for images

---

## 🔒 Privacy & Security

### Simple & Client AI Methods:
- ✅ All processing happens in user's browser
- ✅ Images never sent to external servers
- ✅ Complete privacy

### Remove.bg API:
- ⚠️ Images sent to Remove.bg servers
- ⚠️ Subject to their privacy policy
- ⚠️ Consider for internal use only

---

## 📚 Additional Resources

### Documentation:
- [@imgly/background-removal](https://www.npmjs.com/package/@imgly/background-removal)
- [Remove.bg API Docs](https://www.remove.bg/api)
- [Supabase Storage Docs](https://supabase.com/docs/guides/storage)

### Alternatives:
- [Cloudinary AI Background Removal](https://cloudinary.com/documentation/image_transformations#ai_based_background_removal)
- [imgix Background Removal](https://docs.imgix.com/apis/rendering/mask/bg-remove)
- [Clipping Magic API](https://clippingmagic.com/api)

---

## 🎉 You're All Set!

Your Digital Wardrobe now has professional-grade background removal built in!

**Next Steps**:
1. Test with a few sample images
2. Choose your preferred method
3. Share with your team
4. Start building your digital wardrobe!

Need help? Check the troubleshooting section or refer to the [USER_GUIDE.md](./USER_GUIDE.md)

---

*Last Updated: December 2025*
