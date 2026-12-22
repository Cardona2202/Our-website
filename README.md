# Our-website

## Date photo albums

Run the generator once to create a folder for every date. Then put each date's photos in its matching folder inside `image`:

- `image/first-date`
- `image/first-movie-date`
- `image/beach-time`
- `image/city-light`
- `image/tierras-altas-dongvalenz-cafe`

Supported image formats are JPG, JPEG, PNG, WebP, and GIF. Videos can be MP4, WebM, or OGV; MP4 is recommended. Run this from the `Our-website` folder after adding or removing media:

```powershell
node .\generate-album.js
```

The script finds supported images and videos in each date folder and updates `date-album-photos.js`. Each date's **View Details** button shows them in the existing album design; videos play using browser controls. Include the updated file when publishing the site.