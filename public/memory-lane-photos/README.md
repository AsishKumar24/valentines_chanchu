# Memory Lane Photos

This folder contains the photos used in the **Memory Lane** 3D carousel section.

## How to Add Your Photos

1. **Add 7 photos** to this folder named:
   - `1.avif`
   - `2.avif`
   - `3.avif`
   - `4.avif`
   - `5.avif`
   - `6.avif`
   - `7.avif`

2. The photos should be in **AVIF format** for best performance (you can also use JPG/PNG and just name them .avif, or convert them)

3. After adding photos, update the memory data in:
   - `/src/data/memories.ts`
   
   Set the `photoIndex` to match the photo numbers (1-7) you want to use for each memory.

## Converting Images to AVIF (Optional)

You can use online tools like:
- [Squoosh.app](https://squoosh.app)
- [CloudConvert](https://cloudconvert.com/avif-converter)

Or just rename your JPG/PNG files to .avif and they'll still work!

## Current Setup

The carousel currently displays **7 photos**. If you want to show more or fewer photos, edit:
- Line 66 in `/src/components/ui/3d-carousel.tsx`
- Change: `const photoIndices = Array.from({ length: 7 }, (_, i) => i + 1)`
- Update the `7` to your desired number of photos
